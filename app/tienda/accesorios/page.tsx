'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PhysicalProduct } from '@/types/physical-product';

interface SearchResult {
  success: boolean;
  query?: string;
  page?: number;
  totalResults?: number;
  totalPages?: number;
  products?: PhysicalProduct[];
  error?: string;
}

export default function AccesoriosPage() {
  // Estados
  const [trendingProducts, setTrendingProducts] = useState<PhysicalProduct[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [page, setPage] = useState(1);

  // Cargar productos trending al inicio
  useEffect(() => {
    async function loadTrending() {
      try {
        const res = await fetch('/api/cj/trending');
        const data = await res.json();
        if (data.success && data.products) {
          setTrendingProducts(data.products);
        }
      } catch (error) {
        console.error('Error loading trending:', error);
      } finally {
        setLoading(false);
      }
    }
    loadTrending();
  }, []);

  // Debounce búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Ejecutar búsqueda
  const search = useCallback(async () => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setSearchResults(null);
      return;
    }

    setSearching(true);
    try {
      const res = await fetch(`/api/cj/search?q=${encodeURIComponent(debouncedQuery)}&page=${page}&limit=20`);
      const data = await res.json();
      setSearchResults(data);
    } catch (error) {
      setSearchResults({ success: false, error: 'Error al buscar' });
    } finally {
      setSearching(false);
    }
  }, [debouncedQuery, page]);

  useEffect(() => {
    search();
  }, [search]);

  // Handler de compra
  const handleBuy = async (product: PhysicalProduct) => {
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
        alert('Error al procesar. Inténtalo de nuevo.');
      }
    } catch (error) {
      alert('Error al procesar. Inténtalo de nuevo.');
    }
  };

  // Limpiar búsqueda
  const clearSearch = () => {
    setQuery('');
    setDebouncedQuery('');
    setSearchResults(null);
  };

  // Productos a mostrar (búsqueda o trending)
  const isSearching = debouncedQuery.length >= 2;
  const displayProducts = isSearching ? (searchResults?.products || []) : trendingProducts;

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

      {/* Hero + Buscador */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded mb-4">
            Productos físicos • Actualizado semanalmente
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Accesorios Tech
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            Los 20 productos más top de la semana + búsqueda en catálogo completo
          </p>

          {/* Buscador */}
          <div className="relative max-w-xl mx-auto mb-6">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar productos: auriculares, webcam, teclado..."
              className="w-full px-5 py-4 pr-24 text-lg border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {query && (
                <button
                  onClick={clearSearch}
                  className="p-2 text-slate-400 hover:text-slate-600 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              {searching ? (
                <svg className="w-6 h-6 text-slate-400 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
            </div>
          </div>

          {/* Sugerencias rápidas */}
          <div className="flex flex-wrap justify-center gap-2">
            {['earbuds', 'webcam', 'keyboard', 'mouse', 'charger', 'led', 'speaker'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1 text-sm bg-white border border-slate-200 rounded-full text-slate-600 hover:border-blue-500 hover:text-blue-600 transition"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap justify-center gap-3 text-sm mt-6">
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

      {/* Resultados */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header de sección */}
          <div className="flex items-center justify-between mb-6">
            {isSearching ? (
              <>
                <h2 className="text-xl font-bold text-slate-900">
                  {searchResults?.totalResults || 0} resultados para "{debouncedQuery}"
                </h2>
                <button
                  onClick={clearSearch}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  ← Ver productos top
                </button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  🔥 Top 20 de la semana
                </h2>
                <span className="text-sm text-slate-500">
                  {trendingProducts.length} productos
                </span>
              </>
            )}
          </div>

          {/* Loading inicial */}
          {loading && !isSearching && (
            <div className="text-center py-12">
              <svg className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-slate-500">Cargando productos...</p>
            </div>
          )}

          {/* Error en búsqueda */}
          {searchResults?.error && (
            <div className="text-center py-12">
              <p className="text-red-600">{searchResults.error}</p>
            </div>
          )}

          {/* Sin resultados de búsqueda */}
          {isSearching && searchResults?.success && searchResults.products?.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-600 text-lg">No encontramos productos para "{debouncedQuery}"</p>
              <p className="text-slate-500 mt-2">Prueba con otros términos en inglés (earbuds, webcam, charger...)</p>
            </div>
          )}

          {/* Grid de productos */}
          {displayProducts.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {displayProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all group"
                >
                  {/* Imagen */}
                  <div className="relative aspect-square bg-slate-100 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/EEE/31343C?text=Producto';
                      }}
                    />
                    {product.badge && (
                      <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded ${
                        product.badge === 'bestseller' ? 'bg-orange-500 text-white' :
                        product.badge === 'popular' ? 'bg-blue-500 text-white' :
                        product.badge === 'nuevo' ? 'bg-green-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {product.badge === 'bestseller' ? '🔥 Bestseller' :
                         product.badge === 'popular' ? '⭐ Popular' :
                         product.badge === 'nuevo' ? '✨ Nuevo' :
                         '💰 Oferta'}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2 mb-2 leading-tight">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                      <span>⭐ {product.rating}</span>
                      <span>•</span>
                      <span>{product.shippingDays}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-lg sm:text-xl font-bold text-slate-900">
                        {product.price.toFixed(2)}€
                      </span>
                      <button
                        onClick={() => handleBuy(product)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition"
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Paginación para búsqueda */}
          {isSearching && searchResults?.success && searchResults.totalPages && searchResults.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Anterior
              </button>
              <span className="px-4 py-2 text-slate-600">
                {page} / {searchResults.totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(searchResults.totalPages!, p + 1))}
                disabled={page === searchResults.totalPages}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      </section>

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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Actualizado Semanalmente</h3>
              <p className="text-sm text-slate-600">
                Los 20 productos top se actualizan cada lunes automáticamente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-600 mb-4">¿Buscas productos digitales?</p>
          <Link href="/tienda" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Ver prompts y cursos de IA
          </Link>
        </div>
      </section>
    </div>
  );
}
