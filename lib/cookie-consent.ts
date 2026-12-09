export type Consent = 'granted' | 'denied' | null;

export const CONSENT_KEY = 'vnr-cookie-consent';
export const CONSENT_EVENT = 'vnr-consent-change';

export function readConsent(): Consent {
  if (typeof window === 'undefined') return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  try {
    if (value) window.localStorage.setItem(CONSENT_KEY, value);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // almacenamiento bloqueado: la elección dura solo esta visita
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}
