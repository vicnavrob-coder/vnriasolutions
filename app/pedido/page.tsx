import ConfirmedPurchase from '@/components/ConfirmedPurchase';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCheckoutSession, isSessionPaid, maskEmail } from '@/lib/stripe-session';
import { getCJOrderStatus } from '@/lib/cj-orders';

// Seguimiento de un pedido físico: pago en Stripe + estado y seguimiento en CJ.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Estado de tu pedido',
  robots: { index: false, follow: false },
};

const SUPPORT_EMAIL = 'VNR.IAsolutions@gmail.com';

// Estados de CJ → paso visible para el cliente
const STEPS = ['Pago confirmado', 'Preparando el pedido', 'Enviado', 'Entregado'];
function stepFor(cjStatus: string | null): number {
  switch (cjStatus) {
    case 'SHIPPED':
      return 2;
    case 'DELIVERED':
      return 3;
    case 'CREATED':
    case 'IN_CART':
    case 'UNPAID':
    case 'PENDING':
    case 'PROCESSING':
    case 'UNSHIPPED':
      return 1;
    default:
      return 0;
  }
}

export default async function PedidoPage({ searchParams }: { searchParams: { session_id?: string } }) {
  const session = await getCheckoutSession(searchParams.session_id);

  if (!session || session.metadata?.product_type !== 'physical') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Pedido no encontrado</h1>
        <p className="text-slate-600">Usa el enlace completo que apareció al terminar el pago.</p>
        <p className="mt-8 text-sm text-slate-500">
          ¿Necesitas ayuda? <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-600 font-medium">{SUPPORT_EMAIL}</a>
        </p>
      </div>
    );
  }

  if (!session.livemode) {
    return <h1 className="p-12 text-center text-xl">Pedido de prueba. No se realizará ningún envío.</h1>;
  }

  const paid = isSessionPaid(session);
  const expired = !paid && session.status === 'expired';
  const orderNumber = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id;
  const cj = paid && orderNumber ? await getCJOrderStatus(orderNumber) : null;
  const cancelled = cj?.status === 'CANCELLED' || cj?.status === 'CLOSED';
  const step = paid ? stepFor(cj?.status ?? null) : -1;
  const address = session.collected_information?.shipping_details?.address;
  const ref = session.id.slice(-12);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <p className="text-sm text-slate-500 mb-2">Pedido {ref}</p>
      <ConfirmedPurchase session={session} />
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{session.metadata.product_name ?? 'Tu pedido'}</h1>
      <p className="text-slate-600 mb-8">
        {maskEmail(session.customer_details?.email)}
        {address ? ` · Envío a ${address.city ?? ''} (${address.country ?? ''})` : ''}
      </p>

      {expired ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-700">
          Este pedido no llegó a pagarse y la sesión ha caducado. No se te ha cobrado nada.
        </div>
      ) : !paid ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
          Estamos esperando la confirmación del pago por parte de tu banco. En cuanto llegue, preparamos tu pedido.
        </div>
      ) : cancelled ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-900">
          Ha habido una incidencia con tu pedido. Escríbenos a {SUPPORT_EMAIL} con la referencia {ref} y lo
          solucionamos (o te devolvemos el dinero).
        </div>
      ) : (
        <ol className="space-y-4 mb-8">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-3">
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  i <= step ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {i <= step ? '✓' : i + 1}
              </span>
              <span className={i <= step ? 'text-slate-900 font-medium' : 'text-slate-400'}>{label}</span>
            </li>
          ))}
        </ol>
      )}

      {paid && !cancelled && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-700 space-y-2">
          {cj?.trackNumber ? (
            <>
              <p>
                Número de seguimiento: <strong className="font-mono">{cj.trackNumber}</strong>
                {cj.logisticName ? ` (${cj.logisticName})` : ''}
              </p>
              {cj.trackingUrl && (
                <a href={cj.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium">
                  Seguir el envío →
                </a>
              )}
            </>
          ) : (
            <p>
              El número de seguimiento aparecerá aquí cuando el paquete salga del almacén (normalmente en 2-5 días
              laborables). Entrega estimada: 7-15 días laborables.
            </p>
          )}
          <p className="text-sm text-slate-500 pt-2">
            Guarda esta página en marcadores para consultar el estado cuando quieras.
          </p>
        </div>
      )}

      <p className="mt-10 text-sm text-slate-500">
        ¿Dudas? Escríbenos a <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-600 font-medium">{SUPPORT_EMAIL}</a>{' '}
        indicando la referencia {ref}. <Link href="/tienda" className="text-blue-600 font-medium">Seguir comprando</Link>
      </p>
    </div>
  );
}
