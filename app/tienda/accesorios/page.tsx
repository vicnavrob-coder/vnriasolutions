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
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow group relative cursor-pointer"
    >
      {/* Badge */}
      {product.badge && (
        <span className={`absolute top-2 left-2 z-10 text-xs font-bold px-2 py-1 rounded ${
          product.badge === 'bestseller' ? 'bg-[#232F3E] text-white' :
          product.badge === 'popular' ? 'bg-[#FF9900] text-white' :
          product.badge === 'nuevo' ? 'bg-[#007185] text-white' :
          'bg-[#CC0C39] text-white'
        }`}>
          {product.badge === 'bestseller' ? 'Más vendido' :
           product.badge === 'popular' ? 'Popular' :
           product.badge === 'nuevo' ? 'Nuevo' :
           'Oferta'}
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
        <h3 className="text-sm text-[#0F1111] line-clamp-2 leading-tight group-hover:text-[#C7511F] transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Precio */}
        <div className="pt-1">
          <span className="text-xl font-medium text-[#B12704]">
            {product.price.toFixed(2)}
          </span>
          <span className="text-xl text-[#B12704]">€</span>
        </div>

        {/* Envío */}
        <div className="text-xs text-[#565959]">
          <span className="text-[#007600] font-medium">Envío GRATIS</span>
        </div>

        {/* Ver detalles */}
        <div className="text-xs text-[#007185] group-hover:underline">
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
    <div className="min-h-screen bg-[#EAEDED]">
      {/* Modal de producto */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuy={handleBuy}
        />
      )}

      {/* Header de búsqueda estilo Amazon */}
      <div className="bg-[#232F3E] sticky top-14 sm:top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            {/* Buscador */}
            <div className="flex-1 relative">
              <div className="flex">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar en todo el catálogo..."
                  className="flex-1 px-4 py-2.5 text-sm border-0 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#FEBD69]"
                />
                <button className="bg-[#FEBD69] hover:bg-[#F3A847] px-4 rounded-r-md transition-colors">
                  {searching ? (
                    <svg className="w-5 h-5 text-[#232F3E] animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-[#232F3E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  )}
                </button>
              </div>
              {query && (
                <button
                  onClick={clearSearch}
                  className="absolute right-14 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Sugerencias */}
          <div className="flex flex-wrap gap-2 mt-2">
            {['earbuds', 'smartwatch', 'webcam', 'keyboard', 'charger', 'speaker', 'mouse'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="text-xs text-[#CCCCCC] hover:text-white transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Breadcrumb y resultados */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <nav className="text-sm text-[#565959]">
              <Link href="/" className="hover:text-[#C7511F] hover:underline">Inicio</Link>
              <span className="mx-2">›</span>
              <Link href="/tienda" className="hover:text-[#C7511F] hover:underline">Tienda</Link>
              <span className="mx-2">›</span>
              <span className="text-[#C7511F]">Accesorios Tech</span>
            </nav>

            {isSearching ? (
              <div className="text-sm text-[#565959]">
                {searchResults?.totalResults || 0} resultados para "<span className="text-[#C7511F]">{debouncedQuery}</span>"
              </div>
            ) : (
              <div className="text-sm text-[#565959]">
                <span className="font-medium text-[#0F1111]">{trendingProducts.length}</span> productos destacados
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info envío */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center gap-4 md:gap-6 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#007185]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
            <span className="text-[#0F1111]"><span className="text-[#007600] font-medium">Envío gratis</span> a Europa</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#007185]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-[#0F1111]">Entrega en 7-15 días</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#007185]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-[#0F1111]">Pago 100% seguro</span>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Título de sección */}
        <div className="mb-4">
          {isSearching ? (
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h1 className="text-xl font-medium text-[#0F1111]">
                Resultados para "{debouncedQuery}"
              </h1>
              <button
                onClick={clearSearch}
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
              >
                ← Ver Top 20 de la semana
              </button>
            </div>
          ) : (
            <h1 className="text-xl font-medium text-[#0F1111]">
              🔥 Top 20 productos más vendidos esta semana
            </h1>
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
            <p className="text-lg text-[#0F1111]">No encontramos resultados para "{debouncedQuery}"</p>
            <p className="text-sm text-[#565959] mt-2">Prueba con otros términos en inglés (earbuds, webcam, charger...)</p>
          </div>
        )}

        {/* Error de búsqueda */}
        {searchResults?.error && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-[#CC0C39]">{searchResults.error}</p>
            <p className="text-sm text-[#565959] mt-2">Inténtalo de nuevo en unos segundos</p>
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
              className="px-4 py-2 bg-white border border-gray-300 rounded text-sm text-[#0F1111] hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>
            <span className="px-4 py-2 text-sm text-[#565959]">
              Página {page} de {searchResults.totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(searchResults.totalPages!, p + 1))}
              disabled={page === searchResults.totalPages}
              className="px-4 py-2 bg-white border border-gray-300 rounded text-sm text-[#0F1111] hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente →
            </button>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="bg-[#232F3E] text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl mb-2">📦</div>
              <h3 className="font-medium mb-1">Envío Internacional</h3>
              <p className="text-sm text-gray-400">Enviamos a toda Europa con seguimiento incluido</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-medium mb-1">Pago Seguro</h3>
              <p className="text-sm text-gray-400">Paga con tarjeta de forma segura vía Stripe</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-medium mb-1">Soporte en Español</h3>
              <p className="text-sm text-gray-400">Atención personalizada por WhatsApp o email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
