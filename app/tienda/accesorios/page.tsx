'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PhysicalProduct } from '@/types/physical-product';
import ProductModal from '@/components/tienda/ProductModal';

interface SearchResult {
  success: boolean;
  query?: string;
  page?: number;
  totalResults?: number;
  totalPages?: number;
  products?: PhysicalProduct[];
  error?: string;
}

// Card de producto estilo Amazon
function ProductCard({ product, onClick }: { product: PhysicalProduct; onClick: () => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={onClick}
      className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-lg hover:border-slate-300 transition group relative cursor-pointer"
    >
      {/* Badge */}
      {product.badge && (
        <span className={`absolute top-2 left-2 z-10 text-xs font-bold px-2 py-1 rounded ${
          product.badge === 'nuevo' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'
        }`}>
          {product.badge === 'nuevo' ? 'Nuevo' : 'Destacado'}
        </span>
      )}

      {/* Imagen */}
      <div className="relative aspect-square mb-3 bg-white flex items-center justify-center overflow-hidden rounded">
        <img
          src={imgError ? 'https://placehold.co/300x300/F7F7F7/999?text=Producto' : product.images[0]}
          alt={product.name}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      </div>

      {/* Info */}
      <div className="space-y-2">
        {/* Título */}
        <h3 className="text-sm font-medium text-slate-900 line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Precio */}
        <div className="pt-1">
          <span className="text-xl font-bold text-slate-900">
            {product.price.toFixed(2)}
          </span>
          <span className="text-xl font-bold text-slate-900"> €</span>
        </div>

        {/* Envío */}
        <div className="text-xs text-slate-500">
          <span className="text-emerald-700 font-medium">Envío gratis a la UE · IVA incl.</span>
        </div>

        {/* Ver detalles */}
        <div className="text-xs font-semibold text-blue-600 group-hover:underline">
          Ver detalles →
        </div>
      </div>
    </div>
  );
}

export default function AccesoriosPage() {
  const [trendingProducts, setTrendingProducts] = useState<PhysicalProduct[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<PhysicalProduct | null>(null);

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

  // Búsqueda que llega por URL (/tienda/accesorios?q=…), p. ej. desde el buscador global
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) setQuery(q.slice(0, 80));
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
      const res = await fetch(`/api/cj/search?q=${encodeURIComponent(debouncedQuery)}&page=${page}&limit=24`);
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

  const isSearching = debouncedQuery.length >= 2;
  const displayProducts = isSearching ? (searchResults?.products || []) : trendingProducts;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Modal de producto */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuy={handleBuy}
        />
      )}

      {/* Cabecera con buscador */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <nav className="text-sm text-slate-500 mb-3">
            <Link href="/tienda" className="hover:text-slate-900">Tienda</Link> <span aria-hidden="true">/</span> Accesorios tech
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Accesorios tech con envío a la UE</h1>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Auriculares, cargadores, altavoces, webcams y gadgets de escritorio. Precio final con IVA, envío gratuito y
            seguimiento del pedido.
          </p>
          <div className="mt-6 relative max-w-2xl">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca en todo el catálogo: auriculares, cargador, webcam…"
              aria-label="Buscar accesorios"
              className="w-full rounded-xl border border-slate-300 bg-white pl-12 pr-12 py-3.5 text-base outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searching && (
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24" aria-label="Buscando">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {query && !searching && (
              <button onClick={clearSearch} aria-label="Borrar búsqueda" className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {['auriculares', 'smartwatch', 'webcam', 'teclado', 'cargador', 'altavoz', 'ratón', 'lámpara'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:border-blue-300 hover:text-blue-700"
              >
                {term}
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>📦 Envío gratis a la UE</span>
            <span>⏱️ Entrega en 7-15 días hábiles</span>
            <span>🔒 Pago seguro con Stripe</span>
            <span>↩️ 14 días para devolver</span>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Título de sección */}
        <div className="mb-4">
          {isSearching ? (
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xl font-semibold text-slate-900">
                {searchResults?.totalResults || 0} resultados para «{debouncedQuery}»
              </h2>
              <button
                onClick={clearSearch}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                ← Volver a la selección
              </button>
            </div>
          ) : (
            <h2 className="text-xl font-semibold text-slate-900">
              Selección de la semana
            </h2>
          )}
        </div>

        {/* Loading */}
        {loading && !isSearching && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 animate-pulse">
                <div className="aspect-square bg-gray-200 rounded mb-3" />
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
                <div className="h-6 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Sin resultados */}
        {isSearching && searchResults?.success && searchResults.products?.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg text-slate-900">No encontramos resultados para "{debouncedQuery}"</p>
            <p className="text-sm text-slate-500 mt-2">Prueba con otra palabra, por ejemplo: auriculares, cargador o webcam.</p>
          </div>
        )}

        {/* Error de búsqueda */}
        {searchResults?.error && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-red-600">{searchResults.error}</p>
            <p className="text-sm text-slate-500 mt-2">Inténtalo de nuevo en unos segundos</p>
          </div>
        )}

        {/* Grid de productos estilo Amazon */}
        {displayProducts.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        )}

        {/* Paginación */}
        {isSearching && searchResults?.success && searchResults.totalPages && searchResults.totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-white border border-gray-300 rounded text-sm text-slate-900 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>
            <span className="px-4 py-2 text-sm text-slate-500">
              Página {page} de {searchResults.totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(searchResults.totalPages!, p + 1))}
              disabled={page === searchResults.totalPages}
              className="px-4 py-2 bg-white border border-gray-300 rounded text-sm text-slate-900 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente →
            </button>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="bg-slate-900 text-white py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl mb-2">📦</div>
              <h3 className="font-medium mb-1">Envío a la UE</h3>
              <p className="text-sm text-gray-400">Envío gratuito con seguimiento a los países de la Unión Europea</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-medium mb-1">Pago seguro</h3>
              <p className="text-sm text-gray-400">Paga con tarjeta de forma segura vía Stripe</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-medium mb-1">Soporte en español</h3>
              <p className="text-sm text-gray-400">Atención personalizada por WhatsApp o email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
