'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CONSENT_EVENT, readConsent, writeConsent, type Consent } from '@/lib/cookie-consent';

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(readConsent() === null);
    const onChange = (e: Event) => setOpen((e as CustomEvent<Consent>).detail === null);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="no-print fixed inset-x-0 bottom-0 z-[60] border-t border-slate-200 bg-white/95 backdrop-blur shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <p className="text-sm text-slate-600 flex-1">
          Usamos cookies de Google Analytics para saber qué contenido es útil, solo si las aceptas.{' '}
          <Link href="/legal/cookies" className="text-blue-600 underline">Más información</Link>
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => writeConsent('denied')}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            Rechazar
          </button>
          <button
            onClick={() => writeConsent('granted')}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
