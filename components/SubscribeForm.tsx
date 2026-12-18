'use client';

import { trackEvent } from './GoogleAnalytics';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Props {
  source: string;
  tone?: 'light' | 'dark';
  buttonLabel?: string;
  /** Tras suscribirse, enlaza al kit gratuito (o recarga si ya estás en él) */
  successHref?: string;
  compact?: boolean;
}

export default function SubscribeForm({
  source,
  tone = 'light',
  buttonLabel = 'Quiero el kit gratis',
  successHref = '/kit-gratis',
  compact = false,
}: Props) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const dark = tone === 'dark';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setState('error');
      setMessage('Marca la casilla de privacidad para continuar.');
      return;
    }
    setState('loading');
    setMessage('');
    try {
      const res = await fetch('/api/suscribir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, source, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'No se ha podido completar la suscripción.');
      if (!website) trackEvent('newsletter_signup', 'engagement', source);
      setState('done');
      if (typeof window !== 'undefined' && window.location.pathname === successHref) router.refresh();
    } catch (err) {
      setState('error');
      setMessage(err instanceof Error ? err.message : 'Error de conexión.');
    }
  };

  if (state === 'done') {
    return (
      <div className={`rounded-xl p-4 ${dark ? 'bg-white/10 text-white' : 'bg-emerald-50 text-emerald-900 border border-emerald-200'}`}>
        <p className="font-semibold">¡Listo! Ya estás suscrito.</p>
        <p className={`text-sm mt-1 ${dark ? 'text-white/80' : 'text-emerald-800'}`}>
          Tu kit está desbloqueado en este navegador.{' '}
          <Link href={successHref} className="underline font-medium">Abrir el kit gratuito →</Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <div className={`flex ${compact ? 'flex-col sm:flex-row' : 'flex-col sm:flex-row'} gap-2`}>
        <label htmlFor={`email-${source}`} className="sr-only">Tu email</label>
        <input
          id={`email-${source}`}
          type="email"
          required
          autoComplete="email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`flex-1 min-w-0 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 ${
            dark
              ? 'bg-white/10 text-white placeholder-white/50 border border-white/20 focus:ring-white/40'
              : 'bg-white text-slate-900 placeholder-slate-400 border border-slate-300 focus:ring-blue-500'
          }`}
        />
        {/* Campo trampa anti-bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className={`rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-60 ${
            dark ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {state === 'loading' ? 'Enviando…' : buttonLabel}
        </button>
      </div>
      <label className={`mt-3 flex items-start gap-2 text-xs leading-relaxed cursor-pointer ${dark ? 'text-white/70' : 'text-slate-500'}`}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0"
        />
        <span>
          Acepto recibir la newsletter de VNR.IAsolutions (guías y novedades de IA, sin spam; puedes darte de baja cuando
          quieras) y la{' '}
          <a href="/legal/privacidad" target="_blank" className="underline">política de privacidad</a>.
        </span>
      </label>
      {state === 'error' && message && (
        <p role="alert" className={`mt-2 text-sm ${dark ? 'text-red-300' : 'text-red-600'}`}>{message}</p>
      )}
    </form>
  );
}
