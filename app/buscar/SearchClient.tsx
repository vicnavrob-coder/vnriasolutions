'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { SearchDoc, SearchKind } from '@/lib/search-index';
import { prepare, search } from '@/lib/search-match';

const KIND_LABEL: Record<SearchKind, string> = {
  guia: 'Guía',
  producto: 'Producto digital',
  accesorio: 'Accesorio',
  ayuda: 'Ayuda',
};
const KIND_STYLE: Record<SearchKind, string> = {
  guia: 'bg-blue-50 text-blue-700',
  producto: 'bg-violet-50 text-violet-700',
  accesorio: 'bg-emerald-50 text-emerald-700',
  ayuda: 'bg-slate-100 text-slate-700',
};
const FILTERS: { id: 'todo' | SearchKind; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'guia', label: 'Guías' },
  { id: 'producto', label: 'Productos digitales' },
  { id: 'accesorio', label: 'Accesorios' },
  { id: 'ayuda', label: 'Ayuda' },
];
const SUGGESTIONS = ['ChatGPT vs Claude', 'prompts marketing', 'profesores', 'TFG', 'Midjourney', 'finanzas', 'auriculares', 'herramientas gratis'];

export default function SearchClient({ docs }: { docs: SearchDoc[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get('q') || '';
  const [query, setQuery] = useState(initial);
  const [filter, setFilter] = useState<'todo' | SearchKind>('todo');
  const prepared = useMemo(() => prepare(docs), [docs]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setQuery(initial), [initial]);
  useEffect(() => inputRef.current?.focus(), []);

  // Mantiene la URL al día para poder compartir o volver a la búsqueda
  useEffect(() => {
    const t = setTimeout(() => {
      const q = query.trim();
      if (q !== (params.get('q') || '')) router.replace(q ? `/buscar?q=${encodeURIComponent(q)}` : '/buscar', { scroll: false });
    }, 400);
    return () => clearTimeout(t);
  }, [query, params, router]);

  const results = useMemo(() => search(prepared, query), [prepared, query]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { todo: results.length };
    for (const r of results) c[r.kind] = (c[r.kind] || 0) + 1;
    return c;
  }, [results]);
  const visible = filter === 'todo' ? results : results.filter((r) => r.kind === filter);
  const q = query.trim();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Buscar</h1>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          inputRef.current?.blur();
        }}
        className="relative"
      >
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busca una guía, un prompt, un tema o un accesorio…"
          aria-label="Buscar en la web"
          className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 py-4 text-base text-slate-900 shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>

      {!q && (
        <div className="mt-6">
          <p className="text-sm text-slate-500 mb-3">Búsquedas populares</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => setQuery(s)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-blue-300 hover:text-blue-700">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {q && (
        <>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar resultados">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                disabled={f.id !== 'todo' && !counts[f.id]}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-40 ${
                  filter === f.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {f.label} {counts[f.id] ? <span className="opacity-60">({counts[f.id]})</span> : null}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-slate-500" aria-live="polite">
            {visible.length === 0 ? `Sin resultados para «${q}».` : `${visible.length} resultado${visible.length === 1 ? '' : 's'} para «${q}»`}
          </p>

          <ul className="mt-4 space-y-3">
            {visible.map((r) => (
              <li key={r.url}>
                <Link href={r.url} className="block rounded-xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-blue-300 hover:shadow-sm transition">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${KIND_STYLE[r.kind]}`}>{KIND_LABEL[r.kind]}</span>
                    <span className="text-xs text-slate-500">{r.meta}</span>
                  </div>
                  <p className="font-semibold text-slate-900">{r.title}</p>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{r.description}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
            ¿Buscas un gadget concreto? Busca «{q}» en el{' '}
            <Link href={`/tienda/accesorios?q=${encodeURIComponent(q)}`} className="font-medium text-blue-600 underline">
              catálogo completo de accesorios
            </Link>{' '}
            (cientos de productos con envío a la UE).
          </div>
        </>
      )}
    </div>
  );
}
