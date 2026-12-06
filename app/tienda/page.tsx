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
