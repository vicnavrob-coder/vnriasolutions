import { Metadata } from 'next';
import Link from 'next/link';
import { physicalProducts, getPhysicalProductsByCategory, getFeaturedPhysicalProducts } from '@/lib/cj-products';
import { physicalProductCategories, PhysicalProductCategory } from '@/types/physical-product';
import PhysicalProductCard from '@/components/tienda/PhysicalProductCard';
import Breadcrumb from '@/components/tienda/Breadcrumb';

export const metadata: Metadata = {
  title: 'Accesorios Tech para IA y Productividad | VNR IA Solutions',
  description: 'Descubre nuestra seleccion de accesorios tech: webcams, auriculares, teclados, cargadores y mas. Todo lo que necesitas para potenciar tu productividad con IA.',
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
    <div className="pt-20">
      <Breadcrumb
        items={[
          { label: 'Tienda', href: '/tienda' },
          { label: 'Accesorios Tech', href: '/tienda/accesorios' },
        ]}
      />

      {/* Hero */}
      <section className="py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-cyan-500/20 text-cyan-400 text-sm font-bold px-4 py-1 rounded-full mb-4">
            NUEVO
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Accesorios{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Tech
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-6">
            Todo lo que necesitas para potenciar tu productividad con IA
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full">Envio 7-15 dias</span>
            <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full">Garantia incluida</span>
            <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full">Pago seguro</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const count = getPhysicalProductsByCategory(cat.id).length;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full text-gray-400 hover:text-white hover:border-cyan-500 transition"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full">{count}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="px-4 py-8 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span>&#11088;</span> Mas Vendidos
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          <section key={cat.id} id={cat.id} className="px-4 py-10">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span>{cat.icon}</span>
                  {cat.name}
                </h2>
                <span className="text-gray-500 text-sm">{categoryProducts.length} productos</span>
              </div>
              <p className="text-gray-400 mb-6">{cat.description}</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryProducts.map((product) => (
                  <PhysicalProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Info Section */}
      <section className="px-4 py-12 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="p-6">
              <div className="text-4xl mb-3">&#128666;</div>
              <h3 className="text-lg font-bold text-white mb-2">Envio Internacional</h3>
              <p className="text-gray-400 text-sm">
                Enviamos a toda Europa. Entrega en 7-15 dias habiles.
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-3">&#128274;</div>
              <h3 className="text-lg font-bold text-white mb-2">Pago Seguro</h3>
              <p className="text-gray-400 text-sm">
                Paga con tarjeta de forma segura a traves de Stripe.
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-3">&#128172;</div>
              <h3 className="text-lg font-bold text-white mb-2">Soporte</h3>
              <p className="text-gray-400 text-sm">
                Contacta con nosotros para cualquier duda sobre tu pedido.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-12 text-center">
        <p className="text-gray-400 mb-2">¿No encuentras lo que buscas?</p>
        <Link href="/tienda" className="text-purple-400 hover:text-purple-300 font-medium">
          &#8592; Volver a productos digitales
        </Link>
      </section>
    </div>
  );
}
