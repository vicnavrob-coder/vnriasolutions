'use client';

import { trackCommerce } from './GoogleAnalytics';
import { useState } from 'react';

interface BuyButtonProps {
  productSlug: string;
  productType?: 'digital';
  children: React.ReactNode;
  className?: string;
  /** Estilo del panel de consentimiento: claro (tienda) u oscuro (ficha de producto) */
  tone?: 'light' | 'dark';
}

export default function BuyButton({
  productSlug,
  productType = 'digital',
  children,
  className = '',
  tone = 'light',
}: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [askConsent, setAskConsent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');

  const isDigital = productType === 'digital';

  const startCheckout = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug,
          productType,
          acceptImmediateDelivery: isDigital ? consent : undefined,
        }),
      });

      const data = await response.json();

      if (data.url) {
        if (data.sessionId?.startsWith('cs_live_') && typeof data.amount === 'number') {
          trackCommerce('begin_checkout', productSlug, data.amount / 100, data.currency);
        }
        window.location.href = data.url;
      } else {
        setError(data.error || 'No se pudo iniciar el pago. Inténtalo de nuevo.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error de conexión. Inténtalo de nuevo.');
      setLoading(false);
    }
  };

  const handleClick = () => {
    // Producto digital: antes de pagar se pide el consentimiento a la entrega inmediata
    if (isDigital && !askConsent) {
      setAskConsent(true);
      return;
    }
    startCheckout();
  };

  const dark = tone === 'dark';

  return (
    <div>
      {isDigital && askConsent && (
        <div
          className={`mb-3 rounded-lg border p-3 text-left text-xs leading-relaxed ${
            dark ? 'border-gray-700 bg-gray-800/60 text-gray-300' : 'border-slate-200 bg-slate-50 text-slate-600'
          }`}
        >
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>
              Quiero recibir el producto ahora y acepto que, al iniciarse la entrega, pierdo el derecho de
              desistimiento de 14 días. He leído las{' '}
              <a href="/legal/condiciones" target="_blank" className="underline">
                condiciones de venta
              </a>
              .
            </span>
          </label>
        </div>
      )}

      <button
        onClick={handleClick}
        disabled={loading || (isDigital && askConsent && !consent)}
        className={`${className} ${loading ? 'opacity-70 cursor-wait' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {loading ? 'Procesando...' : isDigital && askConsent ? 'Continuar al pago' : children}
      </button>

      {error && (
        <p role="alert" className={`mt-2 text-xs ${dark ? 'text-red-400' : 'text-red-600'}`}>
          {error}
        </p>
      )}
    </div>
  );
}
