export type AnalyticsEventName =
  | "cta_click"
  | "category_click"
  | "product_click"
  | "language_switch"
  | "faq_toggle"
  | "delivery_inquiry_click"
  | "promo_click";

export interface AnalyticsPayload {
  label?: string;
  destination?: string;
  category?: string;
  productSku?: string;
  locale?: string;
  section?: string;
}

const CONSENT_STORAGE_KEY = "ferrotecnia_analytics_consent";

export function getAnalyticsConsent(): "accepted" | "essential_only" | "unset" {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "essential_only") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(choice: "accepted" | "essential_only"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage unavailability in private browsing
  }
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Privacy-conscious CTA and interaction tracking hook.
 * Only dispatches non-essential analytics events when consent is accepted.
 */
export function trackEvent(event: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  if (typeof window === "undefined") return;
  const consent = getAnalyticsConsent();
  if (consent !== "accepted") return;

  const eventRecord = {
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(eventRecord);
  }
}
