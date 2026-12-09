'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function UnsubscribeClient({ e, t }: { e: string; t: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  if (!e || !t) {
    return <p className="mt-4 text-slate-600">Este enlace no es válido. Escríbenos a VNR.IAsolutions@gmail.com y te damos de baja.</p>;
  }
  if (state === 'done') {
    return (
      <div className="mt-4 text-slate-600">
        <p>Listo, ya no recibirás más emails de la newsletter.</p>
        <Link href="/" className="mt-4 inline-block text-blue-600 underline">Volver a la web</Link>
      </div>
    );
  }
  return (
    <div className="mt-4">
      <p className="text-slate-600">Pulsa el botón para dejar de recibir nuestros emails.</p>
      <button
        onClick={async () => {
          setState('loading');
          const res = await fetch('/api/baja', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ e, t }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok) setState('done');
          else {
            setState('error');
            setMsg(data.error || 'No se ha podido procesar la baja.');
          }
        }}
        disabled={state === 'loading'}
        className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
      >
        {state === 'loading' ? 'Procesando…' : 'Darme de baja'}
      </button>
      {state === 'error' && <p className="mt-3 text-sm text-red-600">{msg}</p>}
    </div>
  );
}
