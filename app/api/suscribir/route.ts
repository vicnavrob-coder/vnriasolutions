import { NextRequest, NextResponse } from 'next/server';
import { readProductContent } from '@/lib/product-content';
import { EMAIL_RE, KIT_COOKIE, kitCookieValue, normalizeEmail, upsertContact } from '@/lib/contacts';

// Límite simple por IP (por instancia): evita altas masivas automáticas
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n++;
  return h.n > 5;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Petición no válida' }, { status: 400 });
  }

  // Campo trampa: los bots lo rellenan, las personas no lo ven
  if (typeof body.website === 'string' && body.website) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) {
    return NextResponse.json({ error: 'Demasiados intentos. Prueba en unos minutos.' }, { status: 429 });
  }

  const email = typeof body.email === 'string' ? normalizeEmail(body.email) : '';
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Introduce un email válido.' }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: 'Acepta la política de privacidad para suscribirte.' }, { status: 400 });
  }
  if (!process.env.STRIPE_SECRET_KEY || !(process.env.NEXTAUTH_SECRET || process.env.STRIPE_WEBHOOK_SECRET)
    || !readProductContent('kit-gratis')) {
    return NextResponse.json({ error: 'El kit no está disponible ahora. Prueba el generador gratis.' }, { status: 503 });
  }
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '';
  const source = typeof body.source === 'string' ? body.source.replace(/[^a-z0-9-]/gi, '').slice(0, 40) || 'web' : 'web';

  try {
    const r = await upsertContact({ email, name: name || null, source, newsletter: true });
    console.log('SUBSCRIBE', { source, created: r.created });
  } catch (e) {
    console.error('SUBSCRIBE_FAILED', String(e));
    return NextResponse.json({ error: 'No hemos podido guardar tu suscripción. Inténtalo de nuevo.' }, { status: 503 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(KIT_COOKIE, kitCookieValue(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}
