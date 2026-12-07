'use client';

import { useState, useEffect } from 'react';
import { PhysicalProduct as Product, physicalProductCategories } from '@/types/physical-product';
import ProductModal from '@/components/tienda/ProductModal';
import Link from 'next/link';
import { getSortedArticles, categoryColors } from '@/lib/blog';


export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/cj/trending');
        const data = await res.json();
        if (data.success && data.products) {
          // Mostrar los 8 primeros productos destacados
          setProducts(data.products.slice(0, 8));
        }
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const handleBuy = async (product: Product) => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: product.slug,
          productType: 'physical',
          dynamicProduct: {
            name: product.name,
            price: product.price,
            image: product.images[0],
            cjSku: product.cjSku,
            cjPid: product.cjPid,
          },
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'No se pudo iniciar el pago. Inténtalo de nuevo.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero - Impactante y directo */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-12 pb-20 sm:pt-16 sm:pb-28 px-4 sm:px-6 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Envío directo a Europa
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Tecnología que
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              marca la diferencia
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Smartwatches, auriculares, gadgets y más. Productos seleccionados con envío incluido y pago seguro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tienda/accesorios"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-emerald-500/25"
            >
              Ver catálogo completo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="#productos"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              Ver destacados
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-slate-50 border-y border-slate-200 py-6 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">Calidad verificada</div>
                <div className="text-xs text-slate-500">Productos seleccionados</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">Pago seguro</div>
                <div className="text-xs text-slate-500">Stripe checkout</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">Envío incluido</div>
                <div className="text-xs text-slate-500">7-15 días a Europa</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">Soporte 24h</div>
                <div className="text-xs text-slate-500">WhatsApp directo</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos destacados - CON IMÁGENES REALES */}
      <section id="productos" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-4">
              Actualizado semanalmente
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Productos destacados
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Los gadgets más populares de esta semana, seleccionados por calidad y precio
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-slate-100 rounded-2xl animate-pulse">
                  <div className="aspect-square bg-slate-200 rounded-t-2xl" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-200 rounded w-1/2" />
                    <div className="h-8 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Grid de productos: misma estructura informativa que las guías */}
          {!loading && products.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product) => {
                const cat = physicalProductCategories[product.category] ?? physicalProductCategories.accesorios;
                const badge =
                  product.badge === 'bestseller' ? { label: 'Más vendido', cls: 'bg-orange-500' } :
                  product.badge === 'popular' ? { label: 'Popular', cls: 'bg-blue-600' } :
                  product.badge === 'nuevo' ? { label: 'Nuevo', cls: 'bg-emerald-600' } :
                  product.badge === 'oferta' ? { label: 'Oferta', cls: 'bg-red-600' } : null;
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300"
                  >
                    {/* Imagen */}
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      className="relative aspect-[4/3] bg-slate-100 overflow-hidden text-left"
                      aria-label={`Ver detalles de ${product.name}`}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/EEE/31343C?text=Producto';
                        }}
                      />
                      {badge && (
                        <span className={`absolute top-3 left-3 text-xs font-semibold text-white px-2.5 py-1 rounded-full shadow-sm ${badge.cls}`}>
                          {badge.label}
                        </span>
                      )}
                    </button>

                    {/* Información */}
                    <div className="flex flex-col flex-1 p-5">
                      <span className="self-start inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                        <span aria-hidden>{cat.icon}</span>
                        {cat.name}
                      </span>

                      <h3 className="font-semibold text-slate-900 mt-3 mb-2 leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors">
                        <button type="button" onClick={() => setSelected(product)} className="text-left">
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-sm text-slate-600 line-clamp-3 mb-4">{product.shortDescription}</p>

                      {product.features?.length > 0 && (
                        <ul className="space-y-1 mb-4">
                          {product.features.slice(0, 3).map((f) => (
                            <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                              <svg className="w-3.5 h-3.5 mt-0.5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                          Envío gratis · {product.shippingDays}
                        </div>
                        <div className="flex items-end justify-between gap-2 mb-4">
                          <div>
                            <span className="text-2xl font-bold text-slate-900">{product.price.toFixed(2)}€</span>
                            <span className="block text-xs text-slate-500">IVA incluido</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setSelected(product)}
                            className="border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-800 text-sm font-medium px-3 py-2.5 rounded-lg transition"
                          >
                            Ver detalles
                          </button>
                          <button
                            type="button"
                            onClick={() => handleBuy(product)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-3 py-2.5 rounded-lg transition"
                          >
                            Comprar
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-600 mb-2">Estamos actualizando el catálogo.</p>
              <p className="text-sm text-slate-500">Mientras tanto, echa un vistazo a todos los accesorios.</p>
            </div>
          )}

          {/* CTA Ver más */}
          <div className="text-center mt-12">
            <Link
              href="/tienda/accesorios"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105"
            >
              Ver todos los productos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8 text-center">
            Explora por categoría
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link
              href="/tienda/accesorios"
              className="group bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg hover:border-emerald-300 transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="font-semibold text-slate-900">Smartwatches</div>
              <div className="text-sm text-slate-500">Relojes inteligentes</div>
            </Link>
            <Link
              href="/tienda/accesorios"
              className="group bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg hover:border-emerald-300 transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0" />
                </svg>
              </div>
              <div className="font-semibold text-slate-900">Audio</div>
              <div className="text-sm text-slate-500">Auriculares y speakers</div>
            </Link>
            <Link
              href="/tienda/accesorios"
              className="group bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg hover:border-emerald-300 transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="font-semibold text-slate-900">Gadgets</div>
              <div className="text-sm text-slate-500">Tech útil</div>
            </Link>
            <Link
              href="/tienda/accesorios"
              className="group bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg hover:border-emerald-300 transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="font-semibold text-slate-900">Cargadores</div>
              <div className="text-sm text-slate-500">Power banks y cables</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Guías de IA (blog) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                Guías gratuitas
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Aprende a usar la IA</h2>
              <p className="text-lg text-slate-600 mt-2">Tutoriales y comparativas en español, sin tecnicismos.</p>
            </div>
            <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap">
              Ver todas las guías →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {getSortedArticles().slice(0, 4).map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:border-slate-300 transition-all"
              >
                <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded ${categoryColors[article.category]}`}>
                  {article.category}
                </span>
                <h3 className="font-semibold text-slate-900 mt-3 mb-2 leading-snug group-hover:text-blue-600 transition">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-3 mb-4">{article.description}</p>
                <span className="mt-auto text-sm text-slate-500">{article.readTime} de lectura</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Productos digitales - Secundario */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
            {/* Decoración */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <span className="inline-block text-sm font-semibold text-indigo-200 bg-white/10 px-3 py-1 rounded-full mb-4">
                Productos digitales
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Domina ChatGPT y Claude
              </h3>
              <p className="text-indigo-100 mb-6 max-w-lg">
                Prompts profesionales, cursos estructurados y recursos prácticos para multiplicar tu productividad con IA.
              </p>
              <Link
                href="/tienda"
                className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition"
              >
                Ver productos digitales
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            ¿Tienes alguna pregunta?
          </h2>
          <p className="text-slate-300 mb-8">
            Estamos aquí para ayudarte. Contáctanos por WhatsApp y te respondemos en minutos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta%20sobre%20un%20producto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Escribir por WhatsApp
            </a>
            <a
              href="mailto:VNR.IAsolutions@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-8 py-4 rounded-xl transition"
            >
              Enviar email
            </a>
          </div>
        </div>
      </section>
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} onBuy={handleBuy} />
      )}
    </div>
  );
}
