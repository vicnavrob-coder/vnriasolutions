import Link from 'next/link';
import { sectors } from '@/lib/sectors';
import { categories } from '@/lib/categories';

export default function MegaMenu() {
  return (
    <div className="absolute top-full left-0 w-screen max-w-5xl bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-6 mt-2 -translate-x-1/4">
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
            Por Sector
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {Object.values(sectors).map((sector) => (
              <Link
                key={sector.id}
                href={`/tienda/${sector.slug}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition group"
              >
                <span className="text-2xl">{sector.icon}</span>
                <div>
                  <span className="text-white font-medium group-hover:text-purple-400 transition block text-sm">
                    {sector.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="border-l border-gray-800 pl-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
            Por Tipo
          </h3>
          <div className="space-y-2">
            {Object.values(categories).map((cat) => (
              <Link
                key={cat.id}
                href={`/tienda?categoria=${cat.slug}`}
                className="flex items-center gap-2 py-2 text-gray-400 hover:text-white transition text-sm"
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
        <span className="text-sm text-gray-500">
          +50 productos digitales disponibles
        </span>
        <Link
          href="/tienda"
          className="text-purple-400 hover:text-purple-300 font-medium text-sm flex items-center gap-1"
        >
          Ver todo el catalogo
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
