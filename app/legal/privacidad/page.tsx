import type { Metadata } from 'next';
import LegalPage, { OwnerBlock } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  alternates: { canonical: '/legal/privacidad' },
};

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <OwnerBlock />

      <h2>Qué datos tratamos y para qué</h2>
      <ul>
        <li>
          <strong>Compras:</strong> nombre, email, dirección de facturación y, en productos físicos, dirección de
          envío y teléfono. Los usamos para cobrar, entregar el producto, enviarte el pedido y atenderte. Base legal:
          ejecución del contrato (art. 6.1.b RGPD) y obligaciones fiscales y contables (art. 6.1.c RGPD).
        </li>
        <li>
          <strong>Consultas:</strong> los datos que nos envíes por email o WhatsApp, para responderte. Base legal: tu
          solicitud (art. 6.1.b RGPD).
        </li>
        <li>
          <strong>Estadísticas:</strong> datos de navegación (páginas vistas, dispositivo, origen de la visita) con
          Google Analytics, solo si lo aceptas en el aviso de cookies. Base legal: consentimiento (art. 6.1.a RGPD).
          También usamos Vercel Web Analytics, que mide visitas de forma agregada sin cookies ni identificadores
          personales.
        </li>
      </ul>
      <p>No vendemos tus datos ni los usamos para publicidad personalizada.</p>

      <h2>Con quién se comparten</h2>
      <ul>
        <li>
          <strong>Stripe</strong> (pagos): procesa el pago y los datos de facturación. Stripe trata los datos de la
          tarjeta; nosotros no los vemos.
        </li>
        <li>
          <strong>CJ Dropshipping</strong> (almacén y envío de productos físicos): recibe el nombre, la dirección, el
          teléfono y el email del pedido para prepararlo y entregarlo. Opera desde China, por lo que esta
          transferencia internacional se realiza porque es necesaria para ejecutar el contrato que solicitas
          (art. 49.1.b RGPD). Los datos también llegan al transportista que entrega el paquete.
        </li>
        <li>
          <strong>Vercel</strong> (alojamiento web) y <strong>Google</strong> (Analytics, solo con tu
          consentimiento), con garantías del Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo.
        </li>
        <li>Administraciones públicas cuando la ley lo exija.</li>
      </ul>

      <h2>Cuánto tiempo los conservamos</h2>
      <ul>
        <li>Datos de compras: el tiempo que exige la normativa fiscal y mercantil (habitualmente 6 años o más).</li>
        <li>Consultas: hasta 2 años después del último contacto.</li>
        <li>Estadísticas de Google Analytics: 14 meses.</li>
      </ul>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus
        datos, y retirar tu consentimiento en cualquier momento, escribiendo a{' '}
        <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. Si crees que no hemos atendido bien tu solicitud,
        puedes reclamar ante la autoridad de protección de datos de tu país (en España, la Agencia Española de
        Protección de Datos, aepd.es).
      </p>

      <h2>Seguridad</h2>
      <p>
        Todo el sitio funciona con HTTPS. Los pagos se realizan en la pasarela de Stripe y el acceso a los productos
        digitales se valida en nuestro servidor con la sesión de pago.
      </p>

      <h2>Menores</h2>
      <p>El sitio no está dirigido a menores de 14 años.</p>
    </LegalPage>
  );
}
