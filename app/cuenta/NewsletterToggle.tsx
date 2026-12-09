'use client';

import { useState } from 'react';

export default function NewsletterToggle({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggle = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/cuenta/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribe: !on }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOn(data.newsletter);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : 'No se ha podido guardar.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-medium text-slate-900">Newsletter de VNR IA</p>
          <p className="text-sm text-slate-500">Guías nuevas, prompts y novedades de herramientas de IA. Sin spam.</p>
        </div>
        <button
          role="switch"
          aria-checked={on}
          onClick={toggle}
          disabled={saving}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${on ? 'bg-blue-600' : 'bg-slate-300'}`}
        >
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-1'}`} />
          <span className="sr-only">{on ? 'Darse de baja' : 'Suscribirse'}</span>
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
