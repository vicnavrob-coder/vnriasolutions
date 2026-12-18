import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import CookieSettingsButton from '@/components/CookieSettingsButton';

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Consulta qué cookies utiliza VNR.IAsolutions, para qué sirven y cómo gestionar tus preferencias de consentimiento.',
  alternates: { canonical: '/legal/cookies' },
};

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies">
      <p>
        Una cookie es un pequeño archivo que el sitio guarda en tu navegador. Solo usamos cookies de analítica si las
        aceptas en el aviso que aparece en tu primera visita.
      </p>

      <h2>Cookies que usamos</h2>
      <ul>
        <li>
          <strong>Preferencia de cookies</strong> (almacenamiento local <code>vnr-cookie-consent</code>): recuerda si
          aceptaste o rechazaste la analítica. Técnica, no requiere consentimiento.
        </li>
        <li>
          <strong>Google Analytics</strong> (<code>_ga</code>, <code>_ga_*</code>, duración hasta 2 años): estadísticas
          de uso del sitio. Solo se instalan si aceptas.
        </li>
        <li>
          <strong>Stripe</strong>: la página de pago, alojada en checkout.stripe.com, usa sus propias cookies técnicas
          para procesar el pago de forma segura y prevenir el fraude.
        </li>
      </ul>
      <p>Vercel Web Analytics y Speed Insights miden visitas y rendimiento sin cookies.</p>

      <h2>Cambiar tu elección</h2>
      <p>Puedes cambiar tu elección cuando quieras:</p>
      <CookieSettingsButton />
      <p>
        También puedes borrar las cookies desde la configuración de tu navegador. Más información en la{' '}
        <a href="/legal/privacidad">política de privacidad</a>.
      </p>
    </LegalPage>
  );
}
