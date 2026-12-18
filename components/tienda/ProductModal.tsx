'use client';

import { useState, useEffect } from 'react';
import { PhysicalProduct } from '@/types/physical-product';

// Modal de detalle de producto
export default function ProductModal({
  product,
  onClose,
  onBuy
}: {
  product: PhysicalProduct;
  onClose: () => void;
  onBuy: (p: PhysicalProduct) => Promise<string | null>;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [imgError, setImgError] = useState<Record<number, boolean>>({});
  const [buyError, setBuyError] = useState<string | null>(null);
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
    setBuyError(null);
    try {
      const error = await onBuy(product);
      if (error) {
        setBuyError(error);
        setBuying(false);
      }
    } catch {
      setBuyError('No se pudo iniciar el pago. Inténtalo de nuevo.');
      setBuying(false);
    }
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
          <h2 className="text-lg font-medium text-slate-900 line-clamp-1">{product.name}</h2>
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
              <h1 className="text-xl md:text-2xl font-medium text-slate-900 leading-tight">
                {product.name}
              </h1>

              {/* Precio */}
              <div className="border-t border-b border-gray-200 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-medium text-[#B12704]">
                    {product.price.toFixed(2)}€
                  </span>
                  <span className="text-sm text-slate-500">IVA incluido</span>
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
                <span className="text-slate-900">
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
                  {buying ? 'Comprobando precio y envío…' : 'Comprar ahora'}
                </button>
                {buyError && <p role="alert" className="text-sm text-red-700">{buyError}</p>}
                <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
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
                  <h3 className="font-medium text-slate-900 mb-2">Características</h3>
                  <ul className="space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-900">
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
            <h3 className="font-medium text-slate-900 mb-3">Descripción del producto</h3>
            <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Especificaciones */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium text-slate-900 mb-3">Especificaciones técnicas</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="flex text-sm">
                    <span className="font-medium text-slate-500 w-32 flex-shrink-0">{spec.label}:</span>
                    <span className="text-slate-900">{spec.value}</span>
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

