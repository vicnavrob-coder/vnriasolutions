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

// Componente de estrellas estilo Amazon
function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'lg' }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const starSize = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`${starSize} ${
            i < fullStars
              ? 'text-[#FFA41C]'
              : i === fullStars && hasHalf
              ? 'text-[#FFA41C]'
              : 'text-gray-300'
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className={`ml-1 text-[#007185] ${size === 'lg' ? 'text-base' : 'text-sm'}`}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

// Modal de detalle de producto
function ProductModal({
  product,
  onClose,
  onBuy
}: {
  product: PhysicalProduct;
  onClose: () => void;
  onBuy: (p: PhysicalProduct) => void;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [imgError, setImgError] = useState<Record<number, boolean>>({});
  const [buying, setBuying] = useState(false);

  // Cerrar con ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevenir scroll del body
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleBuy = async () => {
    setBuying(true);
    await onBuy(product);
    setBuying(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header con botón cerrar */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10">
          <h2 className="text-lg font-medium text-[#0F1111] line-clamp-1">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 md:p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Columna izquierda: Imágenes */}
            <div>
              {/* Imagen principal */}
              <div className="aspect-square bg-white border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden mb-4">
                <img
                  src={imgError[selectedImage] ? 'https://placehold.co/500x500/F7F7F7/999?text=Producto' : product.images[selectedImage]}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                  onError={() => setImgError(prev => ({ ...prev, [selectedImage]: true }))}
                />
              </div>

              {/* Miniaturas */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`flex-shrink-0 w-16 h-16 border-2 rounded-md overflow-hidden ${
                        selectedImage === idx ? 'border-[#007185]' : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={imgError[idx] ? 'https://placehold.co/100x100/F7F7F7/999?text=...' : img}
                        alt={`${product.name} - imagen ${idx + 1}`}
                        className="w-full h-full object-contain"
                        onError={() => setImgError(prev => ({ ...prev, [idx]: true }))}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Columna derecha: Info */}
            <div className="space-y-4">
              {/* Badge */}
              {product.badge && (
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded ${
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

              {/* Título completo */}
              <h1 className="text-xl md:text-2xl font-medium text-[#0F1111] leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={product.rating || 4.5} size="lg" />
                <span className="text-sm text-[#007185]">({product.reviewCount || 0} valoraciones)</span>
              </div>

              {/* Precio */}
              <div className="border-t border-b border-gray-200 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-medium text-[#B12704]">
                    {product.price.toFixed(2)}€
                  </span>
                  <span className="text-sm text-[#565959]">IVA incluido</span>
                </div>
                <div className="mt-2 text-sm text-[#007600]">
                  <span className="font-medium">Envío GRATIS</span> a España y Europa
                </div>
              </div>

              {/* Entrega */}
              <div className="flex items-center gap-2 text-sm">
                <svg className="w-5 h-5 text-[#007185]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-[#0F1111]">
                  Entrega estimada: <span className="font-medium">{product.shippingDays}</span>
                </span>
              </div>

              {/* Stock */}
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-[#007600] rounded-full"></span>
                <span className="text-[#007600] font-medium">En stock</span>
              </div>

              {/* Botón comprar */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={handleBuy}
                  disabled={buying}
                  className="w-full bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] rounded-full py-3 px-6 text-base text-[#111] font-medium hover:from-[#f5d78e] hover:to-[#eeb933] active:from-[#f0c14b] active:to-[#e09f28] transition-all shadow-sm disabled:opacity-50"
                >
                  {buying ? 'Procesando...' : 'Comprar ahora'}
                </button>
                <div className="flex items-center justify-center gap-4 text-xs text-[#565959]">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Pago seguro
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Garantía incluida
                  </span>
                </div>
              </div>

              {/* Características */}
              {product.features && product.features.length > 0 && (
                <div className="pt-4 border-t border-gray-200">
                  <h3 className="font-medium text-[#0F1111] mb-2">Características</h3>
                  <ul className="space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-[#0F1111]">
                        <svg className="w-4 h-4 text-[#007600] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Descripción completa */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-medium text-[#0F1111] mb-3">Descripción del producto</h3>
            <p className="text-sm text-[#0F1111] leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Especificaciones */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium text-[#0F1111] mb-3">Especificaciones técnicas</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="flex text-sm">
                    <span className="font-medium text-[#565959] w-32 flex-shrink-0">{spec.label}:</span>
                    <span className="text-[#0F1111]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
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

        {/* Rating */}
        <div className="flex items-center gap-1">
          <StarRating rating={product.rating || 4.5} />
          <span className="text-xs text-[#007185]">({product.reviewCount || 0})</span>
        </div>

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
