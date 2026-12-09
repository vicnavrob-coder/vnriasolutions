import type { CatalogItem } from '@/lib/catalog';

// Portada generada para cada producto digital (sin imágenes de stock):
// color del sector, icono y la cifra que define el producto.
export default function ProductCover({ item, size = 'md' }: { item: CatalogItem; size?: 'md' | 'lg' }) {
  const c = item.sector.color;
  const lg = size === 'lg';
  return (
    <div
      className={`relative overflow-hidden ${lg ? 'rounded-2xl aspect-[4/3]' : 'aspect-[16/10]'} flex flex-col justify-between p-5 text-white`}
      style={{ background: `linear-gradient(135deg, ${c} 0%, ${c}cc 45%, #0f172a 100%)` }}
      aria-hidden="true"
    >
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute right-10 bottom-[-40px] h-24 w-24 rounded-full bg-white/10" />
      <div className="relative flex items-center justify-between">
        <span className={`${lg ? 'text-4xl' : 'text-3xl'}`}>{item.sector.icon}</span>
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur">{item.category.name}</span>
      </div>
      <div className="relative">
        <p className={`${lg ? 'text-4xl sm:text-5xl' : 'text-2xl'} font-extrabold leading-none tracking-tight`}>{item.headline}</p>
        <p className={`${lg ? 'text-base mt-2' : 'text-xs mt-1'} text-white/80 line-clamp-1`}>{item.sector.name}</p>
      </div>
    </div>
  );
}
