'use client';

import { useState } from 'react';

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
  badge?: 'nuevo' | 'popular' | 'oferta' | 'bestseller';
  discount?: number;
}

const badgeColors: Record<string, string> = {
  nuevo: 'bg-blue-500',
  popular: 'bg-purple-500',
  oferta: 'bg-red-500',
  bestseller: 'bg-slate-900',
};

const badgeLabels: Record<string, string> = {
  nuevo: 'NUEVO',
  popular: 'POPULAR',
  oferta: 'OFERTA',
  bestseller: 'DESTACADO',
};

export default function ProductImageGallery({ images, productName, badge, discount }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageError, setImageError] = useState(false);

  return (
    <div>
      {/* Main Image */}
      <div className="relative aspect-square bg-white border border-slate-200 rounded-2xl overflow-hidden mb-4">
        {badge && (
          <div className={`absolute top-4 left-4 ${badgeColors[badge]} px-3 py-1 text-xs font-bold text-white rounded z-10`}>
            {badgeLabels[badge]}
          </div>
        )}
        {discount && discount > 0 && (
          <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded z-10">
            -{discount}%
          </div>
        )}
        {!imageError && images.length > 0 ? (
          <img
            src={images[selectedImage]}
            alt={productName}
            className="w-full h-full object-contain p-4"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.slice(0, 5).map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition ${
                i === selectedImage ? 'border-blue-600' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <img
                src={img}
                alt={`${productName} ${i + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
