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
            page_location: window.location.href,
          });
        `}
      </Script>
    </>
  );
}

// Función para trackear eventos custom
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

// Eventos predefinidos para el sitio
export const AnalyticsEvents = {
  // Productos
  viewProduct: (productName: string, price: number) =>
    trackEvent('view_item', 'ecommerce', productName, price),

  addToCart: (productName: string, price: number) =>
    trackEvent('add_to_cart', 'ecommerce', productName, price),

  beginCheckout: (productName: string, price: number) =>
    trackEvent('begin_checkout', 'ecommerce', productName, price),

  purchase: (productName: string, price: number) =>
    trackEvent('purchase', 'ecommerce', productName, price),

  // Búsqueda
  search: (query: string) =>
    trackEvent('search', 'engagement', query),

  // Afiliados
  affiliateClick: (affiliateName: string) =>
    trackEvent('affiliate_click', 'monetization', affiliateName),

  // Newsletter
  newsletterSignup: () =>
    trackEvent('newsletter_signup', 'engagement'),
};
