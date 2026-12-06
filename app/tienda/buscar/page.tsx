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

export default function BuscarPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Perform search
  const search = useCallback(async () => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setResults(null);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/cj/search?q=${encodeURIComponent(debouncedQuery)}&page=${page}&limit=20`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      setResults({ success: false, error: 'Error al buscar' });
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, page]);

  useEffect(() => {
    search();
  }, [search]);

  const handleBuy = async (product: PhysicalProduct) => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: product.slug,
          productType: 'physical',
          // Enviar datos del producto para checkout dinámico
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
            <span className="text-slate-900 font-medium">Buscar Productos</span>
          </nav>
        </div>
      </div>

      {/* Search Header */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Buscar Productos
          </h1>
          <p className="text-slate-600 mb-6">
            Busca entre miles de productos tech. Escribe lo que necesitas.
          </p>

          {/* Search Input */}
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej: auriculares bluetooth, webcam, cargador..."
              className="w-full px-5 py-4 pr-12 text-lg border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {loading ? (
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

          {/* Quick suggestions */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {['earbuds', 'webcam', 'keyboard', 'mouse', 'charger', 'led'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1 text-sm bg-white border border-slate-200 rounded-full text-slate-600 hover:border-blue-500 hover:text-blue-600 transition"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Results count */}
          {results?.success && results.products && (
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600">
                {results.totalResults} resultados para "<span className="font-medium">{results.query}</span>"
              </p>
              {results.totalPages && results.totalPages > 1 && (
                <p className="text-sm text-slate-500">
                  Página {results.page} de {results.totalPages}
                </p>
              )}
            </div>
          )}

          {/* Error */}
          {results?.error && (
            <div className="text-center py-12">
              <p className="text-red-600">{results.error}</p>
            </div>
          )}

          {/* No results */}
          {results?.success && results.products?.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-600 text-lg">No encontramos productos para "{results.query}"</p>
              <p className="text-slate-500 mt-2">Prueba con otros términos de búsqueda</p>
            </div>
          )}

          {/* Product Grid */}
          {results?.success && results.products && results.products.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {results.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all group"
                >
                  {/* Image */}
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
                  </div>

                  {/* Info */}
                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2 mb-2 leading-tight">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                      <span>Envío 7-15 días</span>
                      <span>•</span>
                      <span>Europa</span>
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

          {/* Pagination */}
          {results?.success && results.totalPages && results.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Anterior
              </button>
              <span className="px-4 py-2 text-slate-600">
                {page} / {results.totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(results.totalPages!, p + 1))}
                disabled={page === results.totalPages}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Siguiente
              </button>
            </div>
          )}

          {/* Empty state - no search yet */}
          {!results && !loading && (
            <div className="text-center py-12">
              <svg className="w-20 h-20 text-slate-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-slate-500 text-lg">Escribe algo para buscar productos</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 px-4 sm:px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Miles de productos</h3>
              <p className="text-sm text-slate-600">Catálogo actualizado diariamente</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Pago seguro</h3>
              <p className="text-sm text-slate-600">Con Stripe, 100% protegido</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Soporte</h3>
              <p className="text-sm text-slate-600">Te ayudamos con tu pedido</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
