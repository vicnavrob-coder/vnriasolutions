import { Metadata } from 'next';
import Link from 'next/link';
import { products } from '@/lib/products';
import { sectors } from '@/lib/sectors';
import { categories } from '@/lib/categories';
import BuyButton from '@/components/BuyButton';

export const metadata: Metadata = {
  title: 'Tienda de productos de IA: prompts, cursos y plantillas',
  description: 'Explora nuestra colección de prompts, cursos, ebooks y herramientas de IA para profesionales y empresas.',
  openGraph: {
    title: 'Tienda | VNR IA Solutions',
    description: 'Productos digitales de IA para profesionales',
    type: 'website',
  },
};

export default function TiendaPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Tienda de productos de IA
          </h1>
          <p className="text-lg text-slate-600">
            Prompts, cursos y herramientas para profesionales
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 px-4 sm:px-6 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-medium text-slate-500 text-center mb-6">
            Filtrar por categoría
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {Object.values(categories).map((cat) => (
              <Link
                key={cat.id}
                href={`/tienda?categoria=${cat.id}`}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition text-sm font-medium text-slate-700"
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Todos los productos
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.slug}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-slate-300 transition-all"
              >
                <div className="mb-4">
                  {product.category && (
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                      {product.category}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                  {product.shortDescription || product.description}
                </p>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-slate-900">€{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">€{product.originalPrice}</span>
                  )}
                </div>

                <BuyButton
                  productSlug={product.slug}
                  className="w-full py-3 rounded-lg font-medium text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                >
                  Comprar
                </BuyButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Productos por sector
            </h2>
            <p className="text-slate-600">
              Encuentra productos especializados para tu área
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.values(sectors).map((sector) => (
              <Link
                key={sector.id}
                href={`/tienda/${sector.id}`}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md hover:border-slate-300 transition-all group"
              >
                <span className="text-3xl mb-3 block">{sector.icon}</span>
                <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {sector.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {sector.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="block bg-white border border-slate-200 rounded-xl p-6 sm:p-8 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded mb-3 inline-block">
                  Productos físicos
                </span>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Accesorios Tech
                </h3>
                <p className="text-slate-600 mb-3">
                  Teclados, webcams, auriculares y más. Envío a toda Europa.
                </p>
                <span className="text-blue-600 font-medium inline-flex items-center gap-1">
                  Ver catálogo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-600 mb-4">
            ¿Tienes preguntas sobre algún producto?
          </p>
          <a
            href="mailto:VNR.IAsolutions@gmail.com"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            VNR.IAsolutions@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}
