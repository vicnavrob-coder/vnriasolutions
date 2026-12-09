import Link from 'next/link';
import type { CatalogItem } from '@/lib/catalog';
import ProductCover from './ProductCover';

export default function DigitalProductCard({ item }: { item: CatalogItem }) {
  return (
    <Link
      href={`/tienda/producto/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg"
    >
      <ProductCover item={item} />
      <div className="flex flex-1 flex-col p-5">
        {item.badge && (
          <span className="mb-2 self-start rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">{item.badge}</span>
        )}
        <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">{item.name}</h3>
        <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{item.description}</p>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
          {item.stats.prompts > 0 && <span>{item.stats.prompts} bloques para copiar</span>}
          {item.stats.pages > 0 && <span>≈ {item.stats.pages} págs.</span>}
          <span>PDF + online</span>
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">{item.price} €</span>
          <span className="text-sm font-semibold text-blue-600 group-hover:underline">Ver contenido →</span>
        </div>
      </div>
    </Link>
  );
}
