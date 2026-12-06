interface PriceTagProps {
  price: number;
  originalPrice?: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function PriceTag({
  price,
  originalPrice,
  currency = 'EUR',
  size = 'md',
}: PriceTagProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const discount = originalPrice
    ? Math.round((1 - price / originalPrice) * 100)
    : 0;

  return (
    <div className="flex items-center gap-2">
      {originalPrice && (
        <span className="text-gray-500 line-through text-sm">
          {currency === 'EUR' ? '\u20AC' : '$'}{originalPrice}
        </span>
      )}
      <span className={`font-black text-white ${sizeClasses[size]}`}>
        {currency === 'EUR' ? '\u20AC' : '$'}{price}
      </span>
      {discount > 0 && (
        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          -{discount}%
        </span>
      )}
    </div>
  );
}
