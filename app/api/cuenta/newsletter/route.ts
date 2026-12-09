import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { upsertContact } from '@/lib/contacts';

// Alta o baja de la newsletter desde /cuenta (usuario con sesión de Google)
export async function POST(req: NextRequest) {
  const session = await getSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Inicia sesión' }, { status: 401 });
  const { subscribe } = await req.json().catch(() => ({}));
  if (typeof subscribe !== 'boolean') return NextResponse.json({ error: 'Petición no válida' }, { status: 400 });
  try {
    const r = await upsertContact({ email, name: session.user?.name, source: 'cuenta', newsletter: subscribe });
    return NextResponse.json({ ok: true, newsletter: r.newsletter });
  } catch (e) {
    console.error('NEWSLETTER_TOGGLE_FAILED', String(e));
    return NextResponse.json({ error: 'No se ha podido guardar. Inténtalo de nuevo.' }, { status: 503 });
  }
}
