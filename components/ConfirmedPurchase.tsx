import { createHash } from 'crypto';
import type Stripe from 'stripe';
import CommerceEvent from './CommerceEvent';

// Nunca pasar la sesión ni el enlace privado al componente cliente.
export default function ConfirmedPurchase({ session }: { session: Stripe.Checkout.Session }) {
  if (!session.livemode || session.payment_status !== 'paid' || !session.amount_total || !session.currency) return null;
  const transaction = createHash('sha256').update(session.id).digest('hex');
  return <CommerceEvent slug={session.metadata?.product_slug || 'accessory'}
    transaction={transaction} quantity={Number(session.metadata?.quantity) || 1}
    currency={session.currency.toUpperCase()} value={session.amount_total / 100} />;
}
