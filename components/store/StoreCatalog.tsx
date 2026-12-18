'use client';

import { useMemo, useState } from 'react';
import type { CatalogItem } from '@/lib/catalog';
import DigitalProductCard from '@/components/DigitalProductCard';
import { norm } from '@/lib/search-match';

type Sort = 'relevancia' | 'precio-asc' | 'precio-desc' | 'contenido';

export default function StoreCatalog({ items }: { items: CatalogItem[] }) {
  const [sector, setSector] = useState('todos');
  const [category, setCategory] = useState('todas');
  const [sort, setSort] = useState<Sort>('relevancia');
  const [q, setQ] = useState('');

  const sectors = useMemo(() => {
    const m = new Map<string, CatalogItem['sector']>();
    items.forEach((i) => m.set(i.sector.id, i.sector));
    return Array.from(m.values());
  }, [items]);
  const categories = useMemo(() => {
    const m = new Map<string, string>();
    items.forEach((i) => m.set(i.category.id, i.category.name));
    return Array.from(m.entries());
  }, [items]);

  const visible = useMemo(() => {
    const terms = norm(q).split(/[^a-z0-9]+/).filter(t => t.length > 1 && !['de','la','el','para','con','en'].includes(t));
    let list = items.filter(
      (i) =>
        (sector === 'todos' || i.sector.id === sector) &&
        (category === 'todas' || i.category.id === category) &&
        terms.every(term => norm(`${i.name} ${i.shortDescription} ${i.description} ${i.sector.name} ${i.category.name}`).includes(term)),
    );
    if (sort === 'precio-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'precio-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'contenido') list = [...list].sort((a, b) => b.stats.pages - a.stats.pages);
    return list;
  }, [items, sector, category, sort, q]);

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
    }`;

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filtrar productos: marketing, exámenes, cuentos…"
            aria-label="Filtrar productos"
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 items-center">
          <label htmlFor="orden" className="text-sm text-slate-500">Ordenar</label>
          <select
            id="orden"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="relevancia">Destacados</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="contenido">Más contenido</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filtrar por perfil">
        <button onClick={() => setSector('todos')} className={chip(sector === 'todos')}>Todos los perfiles</button>
        {sectors.map((s) => (
          <button key={s.id} onClick={() => setSector(s.id)} className={chip(sector === s.id)}>
            <span aria-hidden="true">{s.icon}</span> {s.name}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filtrar por tipo">
        <button onClick={() => setCategory('todas')} className={chip(category === 'todas')}>Todos los tipos</button>
        {categories.map(([id, name]) => (
          <button key={id} onClick={() => setCategory(id)} className={chip(category === id)}>{name}</button>
        ))}
      </div>

      <p className="mt-4 mb-5 text-sm text-slate-500" aria-live="polite">
        {visible.length} producto{visible.length === 1 ? '' : 's'}
        {visible.length > 0 && (q || sector !== 'todos' || category !== 'todas') && (
          <button className="ml-4 text-blue-700 underline" onClick={() => { setSector('todos'); setCategory('todas'); setQ(''); }}>Quitar filtros</button>
        )}
      </p>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No hay productos con esos filtros.{' '}
          <button onClick={() => { setSector('todos'); setCategory('todas'); setQ(''); }} className="font-medium text-blue-600 underline">
            Quitar filtros
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((i) => (
            <DigitalProductCard key={i.slug} item={i} />
          ))}
        </div>
      )}
    </div>
  );
}
