// Lectura segura de una sesión de Stripe Checkout desde el servidor (páginas de
// descarga y de seguimiento). El session_id solo lo conoce quien pagó.
import Stripe from 'stripe';

let client: Stripe | null = null;
function stripe() {
  if (!client) client = new Stripe(process.env.STRIPE_SECRET_KEY!);
  return client;
}

export const SESSION_ID_PATTERN = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/;

export async function getCheckoutSession(sessionId: string | undefined | null) {
  if (!sessionId || !SESSION_ID_PATTERN.test(sessionId)) return null;
  try {
    return await stripe().checkout.sessions.retrieve(sessionId);
  } catch {
    return null;
  }
}

// Pagada, o gratuita con un cupón del 100 % (Stripe la marca como no_payment_required)
export function isSessionPaid(session: Pick<Stripe.Checkout.Session, 'payment_status'>): boolean {
  return session.payment_status === 'paid' || session.payment_status === 'no_payment_required';
}

// "victor@gmail.com" → "vi***@gmail.com"
export function maskEmail(email: string | null | undefined): string {
  if (!email) return '';
  const [user, domain] = email.split('@');
  return `${user.slice(0, 2)}***@${domain ?? ''}`;
}
