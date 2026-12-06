'use client';

import { useState } from 'react';

interface BuyButtonProps {
  productSlug: string;
  productType?: 'digital' | 'physical';
  children: React.ReactNode;
  className?: string;
}

export default function BuyButton({
  productSlug,
  productType = 'digital',
  children,
  className = '',
}: BuyButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug,
          productType,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Error al procesar el pago');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Inténtalo de nuevo.');
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      className={`${className} ${loading ? 'opacity-70 cursor-wait' : ''}`}
    >
      {loading ? 'Procesando...' : children}
    </button>
  );
}
