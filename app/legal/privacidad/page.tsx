import type { Metadata } from 'next';
import LegalPage, { OwnerBlock } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Conoce cómo trata VNR.IAsolutions tus datos personales, para qué se utilizan y cómo ejercer tus derechos de privacidad.',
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
          <strong>Compras:</strong> nombre, email, dirección de facturación y, en pedidos físicos anteriores, dirección de
          envío y teléfono. Los usamos para cobrar, entregar el producto, enviarte el pedido y atenderte. Base legal:
          ejecución del contrato (art. 6.1.b RGPD) y obligaciones fiscales y contables (art. 6.1.c RGPD).
        </li>
        <li>
          <strong>Cuenta con Google:</strong> si entras con Google recibimos tu nombre, email y foto de perfil (nunca tu
          contraseña). Los usamos para crear tu cuenta, mostrarte tus compras en «Mi cuenta» y desbloquear los recursos
          gratuitos. Base legal: ejecución del servicio que solicitas (art. 6.1.b RGPD).
        </li>
        <li>
          <strong>Newsletter:</strong> tu email (y tu nombre, si nos lo das), la fecha de tu consentimiento y desde qué
          página te suscribiste. Lo usamos para enviarte guías y novedades de IA y para darte acceso al kit gratuito. Base
          legal: tu consentimiento (art. 6.1.a RGPD), que puedes retirar cuando quieras desde el enlace de baja de cada
          email, desde «Mi cuenta» o escribiéndonos.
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
          <strong>Stripe</strong> (pagos y lista de contactos): procesa el pago y los datos de facturación (los datos de
          la tarjeta los trata Stripe; nosotros no los vemos) y guarda nuestra lista de clientes, usuarios registrados y
          suscriptores de la newsletter.
        </li>
        <li>
          <strong>CJ Dropshipping</strong> (solo para pedidos físicos anteriores): recibe el nombre, la dirección, el
          teléfono y el email del pedido para prepararlo y entregarlo. Opera desde China, por lo que esta
          transferencia internacional se realiza porque es necesaria para ejecutar el contrato que solicitas
          (art. 49.1.b RGPD). Los datos también llegan al transportista que entrega el paquete.
        </li>
        <li>
          <strong>Vercel</strong> (alojamiento web) y <strong>Google</strong> (inicio de sesión con Google, si lo usas, y
          Analytics, solo con tu consentimiento), con garantías del Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo.
        </li>
        <li>Administraciones públicas cuando la ley lo exija.</li>
      </ul>

      <h2>Cuánto tiempo los conservamos</h2>
      <ul>
        <li>Datos de compras: el tiempo que exige la normativa fiscal y mercantil (habitualmente 6 años o más).</li>
        <li>Cuenta y newsletter: mientras la mantengas; al darte de baja o pedir la supresión dejamos de usarlos y los
          borramos, salvo los asociados a compras que debamos conservar por ley.</li>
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
