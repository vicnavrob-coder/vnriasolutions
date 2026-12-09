import { NextRequest, NextResponse } from 'next/server';
import { normalizeEmail, upsertContact, verifySigned } from '@/lib/contacts';

// Baja de la newsletter con enlace firmado (/baja?e=<email en base64url>&t=<firma>).
// Admite POST de un clic (cabecera List-Unsubscribe-Post de los clientes de correo).
export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  let e = url.searchParams.get('e') || '';
  let t = url.searchParams.get('t') || '';
  if (!e || !t) {
    const body = await req.json().catch(() => ({}));
    e = body.e || '';
    t = body.t || '';
  }
  let email = '';
  try {
    email = normalizeEmail(Buffer.from(e, 'base64url').toString('utf8'));
  } catch {
    /* enlace roto */
  }
  if (!email || !verifySigned(`baja:${email}`, t)) {
    return NextResponse.json({ error: 'Enlace de baja no válido' }, { status: 400 });
  }
  try {
    await upsertContact({ email, source: 'baja', newsletter: false });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('UNSUBSCRIBE_FAILED', String(err));
    return NextResponse.json({ error: 'No se ha podido procesar la baja. Inténtalo de nuevo.' }, { status: 503 });
  }
}
