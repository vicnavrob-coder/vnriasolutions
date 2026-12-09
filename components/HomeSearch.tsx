'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const EXAMPLES = ['ChatGPT vs Claude', 'prompts para profesores', 'TFG con IA', 'Midjourney'];

export default function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const go = (v: string) => router.push(v.trim() ? `/buscar?q=${encodeURIComponent(v.trim())}` : '/buscar');
  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex rounded-2xl bg-white p-1.5 shadow-xl"
      >
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="¿Qué quieres hacer con IA? Ej.: preparar un examen"
          aria-label="Buscar guías, prompts y productos"
          className="min-w-0 flex-1 rounded-xl px-4 py-3 text-base text-slate-900 placeholder-slate-400 outline-none"
        />
        <button type="submit" className="rounded-xl bg-blue-600 px-5 sm:px-6 text-sm font-semibold text-white hover:bg-blue-700">
          Buscar
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        {EXAMPLES.map((e) => (
          <button key={e} onClick={() => go(e)} className="rounded-full border border-white/15 px-3 py-1 text-slate-300 hover:bg-white/10 hover:text-white">
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}
