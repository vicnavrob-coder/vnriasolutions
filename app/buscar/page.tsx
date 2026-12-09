import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildSearchIndex } from '@/lib/search-index';
import SearchClient from './SearchClient';

export const metadata: Metadata = {
  title: 'Buscar guías, prompts y accesorios',
  description: 'Busca en todas las guías de IA, packs de prompts, plantillas y accesorios de VNR IA Solutions.',
  alternates: { canonical: '/buscar' },
  robots: { index: false, follow: true },
};

export default function BuscarPage() {
  const docs = buildSearchIndex();
  return (
    <div className="bg-slate-50 min-h-[70vh]">
      <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-16 text-slate-500">Cargando buscador…</div>}>
        <SearchClient docs={docs} />
      </Suspense>
    </div>
  );
}
