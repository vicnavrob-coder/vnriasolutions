import { Metadata } from 'next';
import { products, getFeaturedProducts } from '@/lib/products';
import { sectors } from '@/lib/sectors';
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
  const featuredProducts = getFeaturedProducts();
  const allProducts = products;

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-purple-500/20 text-purple-400 text-sm font-medium px-4 py-1 rounded-full mb-4">
            +50 productos digitales
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Tienda de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400">
              Productos Digitales
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Prompts, cursos, ebooks y herramientas para dominar la IA en tu sector
          </p>
        </div>
      </section>

      {/* Sectores Grid */}
      <section className="px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>&#127919;</span> Explora por Sector
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.values(sectors).map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="px-4 py-12 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>&#128293;</span> Productos Destacados
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Catalogo Completo */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">
            Todos los Productos
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            &#128161; No encuentras lo que buscas?
          </h2>
          <p className="text-gray-400 mb-6">
            Estamos constantemente anadiendo nuevos productos. Suscribete para enterarte de las novedades.
          </p>
          <a
            href="/#newsletter"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-8 py-4 rounded-lg font-bold transition"
          >
            Suscribirme
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
