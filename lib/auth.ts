// Inicio de sesión con Google (NextAuth v4, sesión JWT sin base de datos).
// Al entrar, el usuario se guarda como contacto en Stripe (lib/contacts.ts).
// Variables en Vercel: GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET. NEXTAUTH_SECRET
// es opcional: si falta, se deriva de STRIPE_WEBHOOK_SECRET.
import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import crypto from 'crypto';
import { getServerSession } from 'next-auth';
import { upsertContact } from './contacts';

export const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

function authSecret(): string | undefined {
  if (process.env.NEXTAUTH_SECRET) return process.env.NEXTAUTH_SECRET;
  const base = process.env.STRIPE_WEBHOOK_SECRET;
  return base ? crypto.createHash('sha256').update(`vnr-nextauth:${base}`).digest('hex') : undefined;
}

export const authOptions: NextAuthOptions = {
  providers: googleEnabled
    ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
      ]
    : [],
  secret: authSecret(),
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 90 },
  pages: { signIn: '/entrar', error: '/entrar' },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      try {
        await upsertContact({ email: user.email, name: user.name, source: 'google', google: true });
      } catch (e) {
        // No bloqueamos el acceso si Stripe falla: se registra y se reintenta en el próximo acceso
        console.error('CONTACT_UPSERT_FAILED', String(e));
      }
      return true;
    },
  },
};

export function getSession() {
  return getServerSession(authOptions);
}
