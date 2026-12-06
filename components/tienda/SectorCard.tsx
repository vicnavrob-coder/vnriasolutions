import Link from 'next/link';
import { Sector } from '@/types/sector';
import { getProductsBySector } from '@/lib/products';

interface SectorCardProps {
  sector: Sector;
  showCount?: boolean;
}

export default function SectorCard({ sector, showCount = true }: SectorCardProps) {
  const productCount = getProductsBySector(sector.id).length;

  return (
    <Link
      href={`/tienda/${sector.slug}`}
      className="group block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
      style={{
        background: `linear-gradient(135deg, ${sector.color}10 0%, transparent 100%)`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl">{sector.icon}</span>
        {showCount && productCount > 0 && (
          <span className="bg-gray-800 text-gray-400 text-xs font-medium px-2 py-1 rounded-full">
            {productCount} productos
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition mb-2">
        {sector.name}
      </h3>

      <p className="text-sm text-gray-400 line-clamp-2">
        {sector.description}
      </p>

      <div className="mt-4 flex items-center gap-1 text-sm font-medium text-purple-400 group-hover:text-purple-300 transition">
        <span>Explorar</span>
        <svg
          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
