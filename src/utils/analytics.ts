export type AnalyticsEventName =
  | 'registration_cta_click'
  | 'registration_form_submit'
  | 'external_booking_click'
  | 'whatsapp_contact_click';

const CONSENT_STORAGE_KEY = 'gcs_analytics_consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredAnalyticsConsent(): boolean | null {
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted') return true;
    if (val === 'denied') return false;
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(granted: boolean): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage errors in restricted contexts
  }

  if (granted) {
    initializeAnalyticsIfConfigured();
  }
}

let initialized = false;

export function initializeAnalyticsIfConfigured(): void {
  if (initialized) return;
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!gaId || getStoredAnalyticsConsent() !== true) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (getStoredAnalyticsConsent() !== true) return;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (gaId && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
