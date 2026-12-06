import { Metadata } from 'next';
import Link from 'next/link';
import { getProductBySlug } from '@/lib/products';
import { sectors } from '@/lib/sectors';
import { categories } from '@/lib/categories';
import ProductCard from '@/components/tienda/ProductCard';
import SectorCard from '@/components/tienda/SectorCard';

export const metadata: Metadata = {
  title: 'Tienda de Productos Digitales de IA',
  description: 'Explora nuestra coleccion de prompts, cursos, ebooks y herramientas de IA para profesores, negocios, creativos, estudiantes y mas.',
  openGraph: {
    title: 'Tienda | VNR IA Solutions',
    description: 'Productos digitales de IA para todos los sectores',
    type: 'website',
  },
};

export default function TiendaPage() {
  // Solo 1 producto destacado principal
  const topProduct = getProductBySlug('mega-bundle-todo-incluido');

  return (
    <div className="pt-20">
      {/* Hero simplificado */}
      <section className="py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Productos de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400">
              Inteligencia Artificial
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Prompts, cursos y herramientas para dominar la IA
          </p>
        </div>
      </section>

      {/* Que tipo de producto buscas - ENTRADA CLARA */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-medium text-gray-400 text-center mb-6">
            ¿Que tipo de producto buscas?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.values(categories).map((cat) => (
              <Link
                key={cat.id}
                href={`/tienda?categoria=${cat.id}`}
                className="flex flex-col items-center gap-2 p-4 bg-gray-900 border border-gray-800 rounded-xl hover:border-purple-500 hover:bg-gray-800 transition text-center group"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sectores - NAVEGACION PRINCIPAL */}
      <section className="px-4 py-12 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Elige tu sector
            </h2>
            <p className="text-gray-400">
              Productos especializados para cada area
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.values(sectors).map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* NUEVO: Accesorios Tech - Productos Fisicos */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="block relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/50 via-purple-900/50 to-violet-900/50 border border-cyan-500/30 hover:border-cyan-400/50 transition-all group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0 text-6xl md:text-7xl">🎧</div>
              <div className="flex-1 text-center md:text-left">
                <span className="inline-block bg-cyan-500/20 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  NUEVO
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Accesorios Tech
                </h2>
                <p className="text-gray-400 mb-4 max-w-xl">
                  Teclados gaming, webcams 4K, auriculares pro, cargadores y mas. Productos fisicos con envio a Europa. Precios desde €12.99
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full">🎧 Audio</span>
                  <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full">📹 Video</span>
                  <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full">⌨️ Gaming</span>
                  <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full">🔋 Carga</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <span className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 rounded-xl transition">
                  Ver 20+ productos
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Producto Destacado - SOLO 1 */}
      {topProduct && (
        <section className="px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <span className="inline-block bg-amber-500/20 text-amber-400 text-sm font-bold px-4 py-1 rounded-full mb-2">
                RECOMENDADO
              </span>
              <h2 className="text-xl font-bold text-white">
                El pack mas completo
              </h2>
            </div>
            <ProductCard product={topProduct} variant="featured" />
          </div>
        </section>
      )}

      {/* CTA Final - Mas conciso */}
      <section className="px-4 py-12 text-center border-t border-gray-800">
        <p className="text-gray-400 mb-4">
          ¿Tienes dudas? Contactanos
        </p>
        <a
          href="mailto:VNR.IAsolutions@gmail.com"
          className="text-purple-400 hover:text-purple-300 font-medium"
        >
          VNR.IAsolutions@gmail.com
        </a>
      </section>
    </div>
  );
}
