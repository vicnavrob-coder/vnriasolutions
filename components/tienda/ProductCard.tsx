import Link from 'next/link';
import { Product } from '@/types/product';
import PriceTag from './PriceTag';
import CategoryBadge from './CategoryBadge';
import CTAButton from './CTAButton';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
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
    bestseller: 'MAS VENDIDO',
  };

  return (
    <div
      className={`
        bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden
        hover:border-purple-500/50 transition-all duration-300 group
        ${variant === 'featured' ? 'ring-2 ring-purple-500' : ''}
      `}
    >
      {product.badge && (
        <div className={`${badgeColors[product.badge]} px-3 py-1 text-xs font-bold text-white`}>
          {badgeLabels[product.badge]}
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <CategoryBadge category={product.category} />
          {product.rating && (
            <div className="flex items-center gap-1 text-sm">
              <span className="text-amber-400">&#9733;</span>
              <span className="text-white font-medium">{product.rating}</span>
              <span className="text-gray-500">({product.reviewCount})</span>
            </div>
          )}
        </div>

        <Link href={`/tienda/producto/${product.slug}`}>
          <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition mb-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        <ul className="space-y-1 mb-6">
          {product.features.slice(0, 3).map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
              <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" />
          {product.stripePaymentLink ? (
            <CTAButton href={product.stripePaymentLink} text="Comprar" size="sm" />
          ) : (
            <Link
              href={`/tienda/producto/${product.slug}`}
              className="px-4 py-2 text-sm font-bold text-purple-400 hover:text-purple-300 transition"
            >
              Ver mas
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
