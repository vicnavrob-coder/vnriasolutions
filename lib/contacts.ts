// Contactos (suscriptores y usuarios con cuenta) guardados como clientes de Stripe.
// Stripe ya es encargado del tratamiento (ver /legal/privacidad), los datos no
// salen a ningún servicio nuevo y compradores, suscriptores y usuarios de Google
// quedan en una sola lista exportable desde el panel de Stripe.
//
// Metadatos que usamos (prefijo vnr_):
//   vnr_newsletter  '1' suscrito / '0' dado de baja
//   vnr_consent_at  fecha ISO del consentimiento a la newsletter
//   vnr_source      dónde se registró (footer, kit, blog, google…)
//   vnr_google      '1' si ha entrado con Google
//   vnr_last_login  fecha ISO del último acceso con Google
import Stripe from 'stripe';
import crypto from 'crypto';

let client: Stripe | null = null;
function stripe(): Stripe {
  if (!client) client = new Stripe(process.env.STRIPE_SECRET_KEY || '');
  return client;
}

export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function findCustomer(email: string): Promise<Stripe.Customer | null> {
  const list = await stripe().customers.list({ email, limit: 10 });
  // Preferimos el que ya es contacto; si no, el más reciente (p. ej. un comprador)
  return list.data.find((c) => c.metadata?.vnr_source) || list.data[0] || null;
}

export interface ContactInput {
  email: string;
  name?: string | null;
  source: string;
  newsletter?: boolean; // true = alta con consentimiento; false = baja; undefined = no tocar
  google?: boolean;
}

export async function upsertContact(input: ContactInput): Promise<{ id: string; created: boolean; newsletter: boolean }> {
  const email = normalizeEmail(input.email);
  if (!EMAIL_RE.test(email)) throw new Error('INVALID_EMAIL');

  const now = new Date().toISOString();
  const existing = await findCustomer(email);
  const meta: Record<string, string> = {};
  if (!existing?.metadata?.vnr_source) meta.vnr_source = input.source.slice(0, 40);
  if (input.newsletter === true) {
    meta.vnr_newsletter = '1';
    if (existing?.metadata?.vnr_newsletter !== '1') meta.vnr_consent_at = now;
  } else if (input.newsletter === false) {
    meta.vnr_newsletter = '0';
  }
  if (input.google) {
    meta.vnr_google = '1';
    meta.vnr_last_login = now;
  }

  if (existing) {
    const updated = await stripe().customers.update(existing.id, {
      ...(input.name && !existing.name ? { name: input.name.slice(0, 100) } : {}),
      metadata: meta,
    });
    return { id: updated.id, created: false, newsletter: updated.metadata?.vnr_newsletter === '1' };
  }

  const created = await stripe().customers.create({
    email,
    ...(input.name ? { name: input.name.slice(0, 100) } : {}),
    metadata: meta,
  });
  return { id: created.id, created: true, newsletter: created.metadata?.vnr_newsletter === '1' };
}

export async function getContact(email: string) {
  const c = await findCustomer(normalizeEmail(email));
  if (!c) return null;
  return {
    id: c.id,
    name: c.name,
    newsletter: c.metadata?.vnr_newsletter === '1',
    consentAt: c.metadata?.vnr_consent_at || null,
  };
}

// ---- Firmas HMAC (cookie del kit y enlaces de baja) -------------------------

function signingKey(): string {
  const base = process.env.NEXTAUTH_SECRET || process.env.STRIPE_WEBHOOK_SECRET || '';
  if (!base) throw new Error('Falta un secreto para firmar');
  return `vnr-sign:${base}`;
}

export function signValue(value: string): string {
  return crypto.createHmac('sha256', signingKey()).update(value).digest('base64url');
}

export function verifySigned(value: string, signature: string): boolean {
  const expected = Buffer.from(signValue(value));
  const given = Buffer.from(signature || '');
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

// Cookie que desbloquea el kit gratuito tras suscribirse: "<email>.<firma>"
export const KIT_COOKIE = 'vnr_kit';

export function kitCookieValue(email: string): string {
  const e = normalizeEmail(email);
  return `${Buffer.from(e).toString('base64url')}.${signValue(`kit:${e}`)}`;
}

export function emailFromKitCookie(value: string | undefined): string | null {
  if (!value) return null;
  const [b64, sig] = value.split('.');
  if (!b64 || !sig) return null;
  try {
    const email = Buffer.from(b64, 'base64url').toString('utf8');
    return verifySigned(`kit:${email}`, sig) ? email : null;
  } catch {
    return null;
  }
}

export function unsubscribeToken(email: string): string {
  return signValue(`baja:${normalizeEmail(email)}`);
}

export function buildUnsubscribeUrl(base: string, email: string): string {
  const e = Buffer.from(normalizeEmail(email)).toString('base64url');
  return `${base}/baja?e=${e}&t=${unsubscribeToken(email)}`;
}

// ---- Compras del usuario (para /cuenta) --------------------------------------

export interface Purchase {
  sessionId: string;
  type: 'digital' | 'physical';
  name: string;
  amount: number;
  date: string;
}

export async function getPurchases(email: string): Promise<Purchase[]> {
  const e = normalizeEmail(email);
  const out: Purchase[] = [];
  // Las sesiones guardan el email tal como lo escribió el cliente: probamos ambos
  const variants = Array.from(new Set([email.trim(), e]));
  for (const v of variants) {
    const list = await stripe().checkout.sessions.list({ customer_details: { email: v }, limit: 100 });
    for (const s of list.data) {
      if (s.status !== 'complete') continue;
      if (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required') continue;
      if (out.some((p) => p.sessionId === s.id)) continue;
      out.push({
        sessionId: s.id,
        type: s.metadata?.product_type === 'physical' ? 'physical' : 'digital',
        name: s.metadata?.product_name || 'Producto',
        amount: (s.amount_total || 0) / 100,
        date: new Date(s.created * 1000).toISOString(),
      });
    }
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}
