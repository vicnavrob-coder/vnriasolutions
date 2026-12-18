'use client';

import { useEffect, useRef } from 'react';
import { CONSENT_EVENT, readConsent } from '@/lib/cookie-consent';
import { trackCommerce } from './GoogleAnalytics';

export default function CommerceEvent({ slug, value, currency = 'EUR', transaction, quantity = 1 }: {
  slug: string; value: number; currency?: string; transaction?: string; quantity?: number;
}) {
  const last = useRef('');
  useEffect(() => {
    function send() {
      const key = transaction ? 'vnr-purchase-' + transaction : slug;
      if (last.current === key || readConsent() !== 'granted') return;
      try {
        if (transaction && localStorage.getItem(key)) return;
      } catch { /* El navegador puede bloquear el almacenamiento. */ }
      if (trackCommerce(transaction ? 'purchase' : 'view_item', slug, value, currency, transaction, quantity)) {
        last.current = key;
        try {
          if (transaction) localStorage.setItem(key, '1');
        } catch { /* GA también deduplica por transaction_id. */ }
      }
    }
    send();
    window.addEventListener('vnr-ga-ready', send);
    window.addEventListener(CONSENT_EVENT, send);
    return () => {
      window.removeEventListener('vnr-ga-ready', send);
      window.removeEventListener(CONSENT_EVENT, send);
    };
  }, [slug, value, currency, transaction, quantity]);
  return null;
}
