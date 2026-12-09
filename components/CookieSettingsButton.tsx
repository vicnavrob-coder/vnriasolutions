'use client';

import { writeConsent } from '@/lib/cookie-consent';

export default function CookieSettingsButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => writeConsent(null)}
      className={className || 'px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50'}
    >
      Configurar cookies
    </button>
  );
}
