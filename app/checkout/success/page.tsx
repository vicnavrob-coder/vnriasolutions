import { redirect } from 'next/navigation';
import { getCheckoutSession } from '@/lib/stripe-session';

// Compatibilidad con enlaces antiguos: ahora Stripe redirige directamente a
// /descarga (digital) o /pedido (físico). Aquí se reenvía según la sesión.
export const dynamic = 'force-dynamic';

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const id = searchParams.session_id ?? '';
  const session = await getCheckoutSession(id);
  if (session?.metadata?.product_type === 'physical') redirect(`/pedido?session_id=${encodeURIComponent(id)}`);
  if (session?.metadata?.product_type === 'digital') redirect(`/descarga?session_id=${encodeURIComponent(id)}`);
  redirect('/tienda');
}
