import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession, googleEnabled } from '@/lib/auth';
import GoogleButton from '@/components/GoogleButton';
import SubscribeForm from '@/components/SubscribeForm';

export const metadata: Metadata = {
  title: 'Entrar',
  robots: { index: false, follow: false },
};

const ERRORS: Record<string, string> = {
  OAuthAccountNotLinked: 'Esa cuenta ya está asociada a otro método de acceso.',
  AccessDenied: 'Se ha cancelado el acceso con Google.',
  Configuration: 'El acceso con Google no está disponible en este momento.',
};

export default async function EntrarPage({ searchParams }: { searchParams: { callbackUrl?: string; error?: string } }) {
  const session = await getSession();
  const raw = searchParams.callbackUrl || '/cuenta';
  // Solo rutas internas como destino tras el acceso
  const callbackUrl = raw.startsWith('/') && !raw.startsWith('//') ? raw : '/cuenta';
  if (session?.user) redirect(callbackUrl);
  const error = searchParams.error ? ERRORS[searchParams.error] || 'No se ha podido iniciar sesión. Inténtalo de nuevo.' : '';

  return (
    <div className="bg-slate-50 min-h-[75vh] flex items-center">
      <div className="w-full max-w-md mx-auto px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Entra en tu cuenta</h1>
          <p className="mt-2 text-sm text-slate-600">
            Accede a tus compras en cualquier dispositivo, al kit gratuito de 25 prompts y a las novedades de IA.
          </p>

          {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          {googleEnabled ? (
            <div className="mt-6">
              <GoogleButton callbackUrl={callbackUrl} />
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                Solo usamos tu nombre, email y foto de perfil de Google. No publicamos nada en tu nombre. Más
                información en la <Link href="/legal/privacidad" className="underline">política de privacidad</Link>.
              </p>
            </div>
          ) : (
            <p className="mt-6 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              El acceso con Google se activará en breve. Mientras tanto, suscríbete con tu email para recibir el kit.
            </p>
          )}

          <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />o solo con tu email<span className="h-px flex-1 bg-slate-200" />
          </div>
          <SubscribeForm source="entrar" buttonLabel="Suscribirme" />

          <p className="mt-6 text-xs text-slate-500">
            ¿Compraste sin cuenta? Tu producto sigue en el enlace de la página de descarga. Si lo has perdido, entra con
            Google usando el mismo email de la compra y lo verás en «Mi cuenta».
          </p>
        </div>
      </div>
    </div>
  );
}
