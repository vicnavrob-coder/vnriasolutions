import { Metadata } from 'next';
import Link from 'next/link';
import { physicalProducts, getPhysicalProductsByCategory, getFeaturedPhysicalProducts } from '@/lib/cj-products';
import { physicalProductCategories, PhysicalProductCategory } from '@/types/physical-product';
import PhysicalProductCard from '@/components/tienda/PhysicalProductCard';
import Breadcrumb from '@/components/tienda/Breadcrumb';

export const metadata: Metadata = {
  title: 'Accesorios Tech para IA y Productividad | VNR IA Solutions',
  description: 'Descubre nuestra selección de accesorios tech: webcams, auriculares, teclados, cargadores y más. Todo lo que necesitas para potenciar tu productividad con IA.',
  openGraph: {
    title: 'Accesorios Tech | VNR IA Solutions',
    description: 'Accesorios tech para potenciar tu productividad',
    type: 'website',
  },
};

export default function AccesoriosPage() {
  const featuredProducts = getFeaturedPhysicalProducts();
  const categories = Object.values(physicalProductCategories);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/tienda" className="text-slate-500 hover:text-slate-900 transition">
              Tienda
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-medium">Accesorios Tech</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded mb-4">
            Productos físicos
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Accesorios Tech
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            Todo lo que necesitas para potenciar tu productividad con IA
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg">
              Envío 7-15 días
            </span>
            <span className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg">
              Garantía incluida
            </span>
            <span className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg">
              Pago seguro
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-4 sm:px-6 border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const count = getPhysicalProductsByCategory(cat.id).length;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-blue-500 hover:bg-blue-50 transition text-sm font-medium"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                    {count}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-12 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              Más vendidos
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <PhysicalProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products by Category */}
      {categories.map((cat) => {
        const categoryProducts = getPhysicalProductsByCategory(cat.id);
        if (categoryProducts.length === 0) return null;

        return (
          <section key={cat.id} id={cat.id} className="py-12 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>{cat.icon}</span>
                  {cat.name}
                </h2>
                <span className="text-slate-500 text-sm">{categoryProducts.length} productos</span>
              </div>
              <p className="text-slate-600 mb-6">{cat.description}</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {categoryProducts.map((product) => (
                  <PhysicalProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Info Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Envío Internacional</h3>
              <p className="text-sm text-slate-600">
                Enviamos a toda Europa. Entrega en 7-15 días hábiles.
              </p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Pago Seguro</h3>
              <p className="text-sm text-slate-600">
                Paga con tarjeta de forma segura a través de Stripe.
              </p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Soporte</h3>
              <p className="text-sm text-slate-600">
                Contacta con nosotros para cualquier duda sobre tu pedido.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-600 mb-4">¿No encuentras lo que buscas?</p>
          <Link href="/tienda" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Volver a productos digitales
          </Link>
        </div>
      </section>
    </div>
  );
}
