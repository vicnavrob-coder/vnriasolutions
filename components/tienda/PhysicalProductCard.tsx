'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PhysicalProduct, physicalProductCategories } from '@/types/physical-product';

interface PhysicalProductCardProps {
  product: PhysicalProduct;
  variant?: 'default' | 'compact' | 'featured';
}

export default function PhysicalProductCard({ product, variant = 'default' }: PhysicalProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const badgeColors: Record<string, string> = {
    nuevo: 'bg-blue-600',
    popular: 'bg-purple-600',
    oferta: 'bg-red-600',
    bestseller: 'bg-amber-600',
  };

  const badgeLabels: Record<string, string> = {
    nuevo: 'NUEVO',
    popular: 'POPULAR',
    oferta: 'OFERTA',
    bestseller: 'TOP VENTAS',
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const categoryInfo = physicalProductCategories[product.category];

  return (
    <div
      className={`
        bg-white border border-slate-200 rounded-xl overflow-hidden
        hover:shadow-lg hover:border-slate-300 transition-all duration-300 group
        ${variant === 'featured' ? 'ring-2 ring-blue-500' : ''}
      `}
    >
      {/* Badge */}
      {product.badge && (
        <div className={`${badgeColors[product.badge]} px-3 py-1 text-xs font-bold text-white`}>
          {badgeLabels[product.badge]}
        </div>
      )}

      {/* Image */}
      <Link href={`/tienda/accesorios/${product.slug}`} className="block">
        <div className="relative aspect-square bg-slate-100 overflow-hidden">
          {/* Loading skeleton */}
          {imageLoading && !imageError && (
            <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {!imageError && product.images.length > 0 ? (
            <img
              src={product.images[imageIndex]}
              alt={product.name}
              loading="lazy"
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageError(true);
                setImageLoading(false);
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Image dots - only show on hover/focus for cleaner mobile look */}
          {product.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-70 sm:opacity-100">
              {product.images.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setImageIndex(i);
                    setImageLoading(true);
                  }}
                  className={`w-2 h-2 rounded-full transition ${
                    i === imageIndex ? 'bg-slate-900' : 'bg-white/80'
                  }`}
                  aria-label={`Ver imagen ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* Discount badge */}
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
              -{discount}%
            </div>
          )}
        </div>
      </Link>

      <div className="p-3 sm:p-4">
        {/* Category & Rating - more compact on mobile */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">{categoryInfo?.icon}</span>
            <span className="text-xs text-slate-500 hidden sm:inline">{categoryInfo?.name}</span>
          </div>
          {product.rating && (
            <div className="flex items-center gap-1 text-xs">
              <span className="text-amber-500">★</span>
              <span className="text-slate-900 font-medium">{product.rating}</span>
              <span className="text-slate-400 hidden sm:inline">({product.reviewCount})</span>
            </div>
          )}
        </div>

        {/* Title */}
        <Link href={`/tienda/accesorios/${product.slug}`}>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition mb-1.5 sm:mb-2 line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </Link>

        {/* Description - hidden on very small screens */}
        <p className="text-slate-600 text-sm mb-2 sm:mb-3 line-clamp-2 hidden xs:block">
          {product.shortDescription}
        </p>

        {/* Features preview - only show on larger screens */}
        <ul className="space-y-1 mb-3 hidden sm:block">
          {product.features.slice(0, 2).map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
              <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="line-clamp-1">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-slate-200">
          <div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-lg sm:text-xl font-bold text-slate-900">{product.price.toFixed(2)}€</span>
              {product.originalPrice && (
                <span className="text-xs sm:text-sm text-slate-400 line-through">
                  {product.originalPrice.toFixed(2)}€
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500">{product.shippingDays}</span>
          </div>

          <Link
            href={`/tienda/accesorios/${product.slug}`}
            className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white px-3 sm:px-4 py-2 rounded-lg font-medium text-sm transition"
          >
            Ver
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
