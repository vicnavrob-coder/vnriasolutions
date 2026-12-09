import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { getContact, getPurchases, type Purchase } from '@/lib/contacts';
import NewsletterToggle from './NewsletterToggle';
import SignOutButton from './SignOutButton';

export const metadata: Metadata = { title: 'Mi cuenta', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function CuentaPage() {
  const session = await getSession();
  const email = session?.user?.email;
  if (!email) redirect('/entrar?callbackUrl=/cuenta');

  let purchases: Purchase[] = [];
  let newsletter = false;
  let loadError = false;
  try {
    const [p, c] = await Promise.all([getPurchases(email), getContact(email)]);
    purchases = p;
    newsletter = Boolean(c?.newsletter);
  } catch (e) {
    console.error('ACCOUNT_LOAD_FAILED', String(e));
    loadError = true;
  }

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        <div className="flex items-center gap-4">
          {session.user?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={session.user.image} alt="" className="w-14 h-14 rounded-full" referrerPolicy="no-referrer" />
          )}
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Hola{session.user?.name ? `, ${session.user.name.split(' ')[0]}` : ''}</h1>
            <p className="text-sm text-slate-500">{email}</p>
          </div>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Mis compras</h2>
          {loadError ? (
            <p className="text-sm text-red-600">No hemos podido cargar tus compras ahora mismo. Recarga la página en unos minutos.</p>
          ) : purchases.length === 0 ? (
            <div className="text-sm text-slate-600">
              <p>No hay compras asociadas a {email}.</p>
              <p className="mt-1">
                Si compraste con otro email, tu producto sigue disponible en el enlace de la página de descarga.{' '}
                <Link href="/tienda" className="text-blue-600 underline">Ver la tienda</Link>
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {purchases.map((p) => (
                <li key={p.sessionId} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-slate-900">{p.name}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(p.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })} ·{' '}
                      {p.amount.toFixed(2)} € · {p.type === 'digital' ? 'Producto digital' : 'Envío físico'}
                    </p>
                  </div>
                  <Link
                    href={`/${p.type === 'digital' ? 'descarga' : 'pedido'}?session_id=${p.sessionId}`}
                    className="inline-flex justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    {p.type === 'digital' ? 'Abrir producto' : 'Ver seguimiento'}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">Kit gratuito</h2>
          <p className="text-sm text-slate-600 mb-4">25 prompts listos para usar y una guía rápida para escribir los tuyos.</p>
          <Link href="/kit-gratis" className="inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Abrir el kit
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Preferencias</h2>
          {!loadError && <NewsletterToggle initial={newsletter} />}
          <p className="text-xs text-slate-500">
            Para descargar o eliminar tus datos escríbenos a VNR.IAsolutions@gmail.com desde este email. Más información en
            la <Link href="/legal/privacidad" className="underline">política de privacidad</Link>.
          </p>
          <SignOutButton />
        </section>
      </div>
    </div>
  );
}
