'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { CONSENT_EVENT, readConsent, type Consent } from '@/lib/cookie-consent';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Google Analytics solo se carga si el visitante acepta las cookies de analítica
export default function GoogleAnalytics() {
  const [consent, setConsent] = useState<Consent>(null);

  useEffect(() => {
    setConsent(readConsent());
    const onChange = (e: Event) => {
      const value = (e as CustomEvent<Consent>).detail;
      // Si retira el consentimiento con GA ya cargado, se recarga para descargarlo
      if (value !== 'granted' && (window as any).gtag) {
        (window as any).gtag('consent', 'update', { analytics_storage: 'denied' });
        window.location.reload();
        return;
      }
      setConsent(value);
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!GA_MEASUREMENT_ID || consent !== 'granted') {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_title: document.title,
            page_location: window.location.origin + window.location.pathname,
            page_referrer: document.referrer.split(/[?#]/)[0],
          });
          window.dispatchEvent(new Event('vnr-ga-ready'));
        `}
      </Script>
    </>
  );
}

export function trackEvent(action: string, category: string, label?: string) {
  if (readConsent() !== 'granted') return;
  try {
    (window as any).gtag?.('event', action, { event_category: category, event_label: label });
  } catch { /* La analítica nunca debe bloquear el formulario. */ }
}

export function trackCommerce(action: 'view_item' | 'begin_checkout' | 'purchase', slug: string,
  value: number, currency: string, transaction?: string, quantity = 1) {
  if (readConsent() !== 'granted' || !Number.isFinite(value)) return false;
  try {
    const tag = (window as any).gtag;
    if (!tag) return false;
    tag('event', action, {
      currency: currency.toUpperCase(), value, transaction_id: transaction,
      page_location: location.origin + location.pathname,
      items: [{ item_id: slug, price: value / quantity, quantity }],
    });
    return true;
  } catch { return false; }
}
