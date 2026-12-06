'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PhysicalProduct, physicalProductCategories } from '@/types/physical-product';

interface PhysicalProductCardProps {
  product: PhysicalProduct;
  variant?: 'default' | 'compact' | 'featured';
}

export default function PhysicalProductCard({ product, variant = 'default' }: PhysicalProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const badgeColors: Record<string, string> = {
    nuevo: 'bg-blue-500',
    popular: 'bg-purple-500',
    oferta: 'bg-red-500',
    bestseller: 'bg-amber-500',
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
        bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden
        hover:border-purple-500/50 transition-all duration-300 group
        ${variant === 'featured' ? 'ring-2 ring-purple-500' : ''}
      `}
    >
      {/* Badge */}
      {product.badge && (
        <div className={`${badgeColors[product.badge]} px-3 py-1 text-xs font-bold text-white`}>
          {badgeLabels[product.badge]}
        </div>
      )}

      {/* Image */}
      <div className="relative aspect-square bg-gray-800 overflow-hidden">
        {!imageError && product.images.length > 0 ? (
          <img
            src={product.images[imageIndex]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Image dots */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {product.images.slice(0, 4).map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  setImageIndex(i);
                }}
                className={`w-2 h-2 rounded-full transition ${
                  i === imageIndex ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </div>
        )}
      </div>

      <div className="p-4">
        {/* Category */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">{categoryInfo?.icon}</span>
          <span className="text-xs text-gray-500">{categoryInfo?.name}</span>
          {product.rating && (
            <div className="ml-auto flex items-center gap-1 text-xs">
              <span className="text-amber-400">&#9733;</span>
              <span className="text-white">{product.rating}</span>
              <span className="text-gray-500">({product.reviewCount})</span>
            </div>
          )}
        </div>

        {/* Title */}
        <Link href={`/tienda/accesorios/${product.slug}`}>
          <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Features preview */}
        <ul className="space-y-1 mb-4">
          {product.features.slice(0, 2).map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-gray-400">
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
        <div className="flex items-center justify-between pt-3 border-t border-gray-800">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black text-white">{product.price.toFixed(2)}€</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {product.originalPrice.toFixed(2)}€
                </span>
              )}
            </div>
            <span className="text-xs text-gray-500">{product.shippingDays}</span>
          </div>

          <Link
            href={`/tienda/accesorios/${product.slug}`}
            className="inline-flex items-center gap-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition"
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
