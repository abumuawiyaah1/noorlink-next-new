/**
 * Google tag helpers for Ads (+ optional GA4) conversion measurement.
 * Events no-op until NEXT_PUBLIC_GOOGLE_ADS_ID (and/or GA id) is set.
 */

import { debug } from "@/lib/debug";

export const GOOGLE_ADS_ID = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? ""
).trim();
export const GA_MEASUREMENT_ID = (
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ""
).trim();
export const ADS_PURCHASE_LABEL = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL ?? ""
).trim();
export const ADS_BEGIN_CHECKOUT_LABEL = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_BEGIN_CHECKOUT_LABEL ?? ""
).trim();

export function googleTagConfigured(): boolean {
  return Boolean(GOOGLE_ADS_ID || GA_MEASUREMENT_ID);
}

export function googleTagIds(): string[] {
  return [GOOGLE_ADS_ID, GA_MEASUREMENT_ID].filter(Boolean);
}

type GtagCommand = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagCommand;
  }
}

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag(...args);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

export function ensureDataLayer(): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtagStub(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
  }
}

/** Consent Mode v2 defaults — denied until CookieYes grants categories. */
export function applyConsentDefaults(): void {
  ensureDataLayer();
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500,
  });
}

type CookieYesCategories = {
  advertisement?: boolean;
  analytics?: boolean;
  functional?: boolean;
  necessary?: boolean;
  performance?: boolean;
  [key: string]: boolean | undefined;
};

function readCookieYesCategories(): CookieYesCategories | null {
  if (typeof window === "undefined") return null;
  const w = window as Window & {
    getCkyConsent?: () => { categories?: CookieYesCategories } | undefined;
  };
  try {
    const consent = w.getCkyConsent?.();
    if (consent?.categories) return consent.categories;
  } catch {
    /* ignore */
  }
  return null;
}

export function syncConsentFromCookieYes(
  categories?: CookieYesCategories | null,
): void {
  const cats = categories ?? readCookieYesCategories();
  if (!cats) return;

  const ads = cats.advertisement ? "granted" : "denied";
  const analytics = cats.analytics ? "granted" : "denied";

  ensureDataLayer();
  gtag("consent", "update", {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: analytics,
  });
  debug("google-tag", "consent update", { ads, analytics });
}

export function configGoogleTags(): void {
  if (!googleTagConfigured()) return;
  ensureDataLayer();
  for (const id of googleTagIds()) {
    gtag("config", id, { send_page_view: true });
  }
  debug("google-tag", "config", googleTagIds());
}

function sendAdsConversion(
  label: string,
  params?: Record<string, unknown>,
): void {
  if (!GOOGLE_ADS_ID || !label) return;
  gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
    ...params,
  });
}

export type BeginCheckoutParams = {
  value?: number;
  currency?: string;
  items?: { item_id?: string; item_name?: string; price?: number }[];
};

const BEGIN_CHECKOUT_DEDUP_KEY = "nl_gtag_begin_checkout";

/** Fire once per checkout page session when a plan is present. */
export function trackBeginCheckout(params: BeginCheckoutParams = {}): void {
  if (!googleTagConfigured()) return;
  if (typeof window === "undefined") return;

  try {
    if (sessionStorage.getItem(BEGIN_CHECKOUT_DEDUP_KEY) === "1") return;
    sessionStorage.setItem(BEGIN_CHECKOUT_DEDUP_KEY, "1");
  } catch {
    /* private mode — still fire */
  }

  ensureDataLayer();
  const payload = {
    currency: (params.currency || "USD").toUpperCase(),
    value: typeof params.value === "number" ? params.value : undefined,
    items: params.items,
  };

  gtag("event", "begin_checkout", payload);
  sendAdsConversion(ADS_BEGIN_CHECKOUT_LABEL, {
    value: payload.value,
    currency: payload.currency,
  });
  debug("google-tag", "begin_checkout", payload);
}

export type PurchaseParams = {
  transactionId: string;
  value: number;
  currency?: string;
  items?: { item_id?: string; item_name?: string; price?: number }[];
};

/** Fire once per transaction id (order number / payment id). */
export function trackPurchase(params: PurchaseParams): void {
  if (!googleTagConfigured()) return;
  if (typeof window === "undefined") return;

  const transactionId = params.transactionId.trim();
  if (!transactionId) return;

  const dedupeKey = `nl_gtag_purchase_${transactionId}`;
  try {
    if (sessionStorage.getItem(dedupeKey) === "1") return;
    sessionStorage.setItem(dedupeKey, "1");
  } catch {
    /* private mode — still fire */
  }

  ensureDataLayer();
  const currency = (params.currency || "USD").toUpperCase();
  const value = Number.isFinite(params.value) ? params.value : 0;
  const payload = {
    transaction_id: transactionId,
    value,
    currency,
    items: params.items,
  };

  gtag("event", "purchase", payload);
  sendAdsConversion(ADS_PURCHASE_LABEL, {
    value,
    currency,
    transaction_id: transactionId,
  });
  debug("google-tag", "purchase", payload);
}
