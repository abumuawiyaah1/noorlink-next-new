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
  ensureDataLayer();
  // Always go through window.gtag so gtag.js can process the queue.
  window.gtag!(...args);
}

export function ensureDataLayer(): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Match Google's snippet: push Arguments, not a JS Array.
    window.gtag = function gtagStub() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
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
    // CookieYes often resolves after first paint; give it time before gtag
    // drops conversion hits queued under denied consent.
    wait_for_update: 2000,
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

function parseCookieYesCookie(): CookieYesCategories | null {
  if (typeof document === "undefined") return null;
  try {
    const raw = document.cookie
      .split("; ")
      .find((row) => row.startsWith("cookieyes-consent="));
    if (!raw) return null;
    const value = decodeURIComponent(raw.slice("cookieyes-consent=".length));
    const parts = Object.fromEntries(
      value.split(",").map((piece) => {
        const [k, v] = piece.split(":");
        return [k, v];
      }),
    );
    return {
      advertisement: parts.advertisement === "yes",
      analytics: parts.analytics === "yes",
      functional: parts.functional === "yes",
      necessary: parts.necessary === "yes",
      performance: parts.performance === "yes",
    };
  } catch {
    return null;
  }
}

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
  return parseCookieYesCookie();
}

let googleTagsConfigured = false;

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

  // Re-config after ads consent so conversion transport starts under granted mode.
  if (ads === "granted" && googleTagsConfigured) {
    configGoogleTags({ force: true });
  }
}

/** True when CookieYes has granted advertisement (ad_storage). */
export function isAdsConsentGranted(): boolean {
  const cats = readCookieYesCategories();
  return Boolean(cats?.advertisement);
}

/**
 * Run `fn` only after ad consent is granted. Syncs Consent Mode first so
 * conversion hits are not queued while ad_storage is still denied.
 */
export function whenAdsConsentGranted(fn: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  let done = false;
  let interval = 0;
  let timeout = 0;

  const cleanup = () => {
    document.removeEventListener("cookieyes_consent_update", onConsent);
    document.removeEventListener("cookieyes_banner_load", onConsent);
    window.clearInterval(interval);
    window.clearTimeout(timeout);
  };

  const run = () => {
    if (done) return;
    if (!isAdsConsentGranted()) return;
    done = true;
    cleanup();
    syncConsentFromCookieYes();
    configGoogleTags({ force: true });
    fn();
  };

  const onConsent = (event: Event) => {
    const detail = (event as CustomEvent<{ categories?: CookieYesCategories }>)
      .detail;
    syncConsentFromCookieYes(detail?.categories ?? null);
    run();
  };

  // Prefer CookieYes events; also poll cookie briefly (API can lag).
  document.addEventListener("cookieyes_consent_update", onConsent);
  document.addEventListener("cookieyes_banner_load", onConsent);
  interval = window.setInterval(run, 250);
  timeout = window.setTimeout(() => {
    window.clearInterval(interval);
  }, 10000);

  // Already consented (returning visitor) — fire after sync.
  syncConsentFromCookieYes();
  run();

  return cleanup;
}

export function configGoogleTags(options?: { force?: boolean }): void {
  if (!googleTagConfigured()) return;
  ensureDataLayer();
  if (googleTagsConfigured && !options?.force) return;

  // Required by Google's install snippet — initializes the js timestamp.
  gtag("js", new Date());
  for (const id of googleTagIds()) {
    gtag("config", id, { send_page_view: true });
  }
  googleTagsConfigured = true;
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
const BEGIN_CHECKOUT_PENDING_KEY = "nl_gtag_begin_checkout_pending";

/** Fire once per checkout page session when a plan is present. */
export function trackBeginCheckout(params: BeginCheckoutParams = {}): void {
  if (!googleTagConfigured()) return;
  if (typeof window === "undefined") return;

  try {
    if (sessionStorage.getItem(BEGIN_CHECKOUT_DEDUP_KEY) === "1") return;
    if (sessionStorage.getItem(BEGIN_CHECKOUT_PENDING_KEY) === "1") return;
    sessionStorage.setItem(BEGIN_CHECKOUT_PENDING_KEY, "1");
  } catch {
    /* private mode — still fire */
  }

  whenAdsConsentGranted(() => {
    try {
      if (sessionStorage.getItem(BEGIN_CHECKOUT_DEDUP_KEY) === "1") return;
      sessionStorage.setItem(BEGIN_CHECKOUT_DEDUP_KEY, "1");
      sessionStorage.removeItem(BEGIN_CHECKOUT_PENDING_KEY);
    } catch {
      /* ignore */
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
  });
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
  const pendingKey = `${dedupeKey}_pending`;
  try {
    if (sessionStorage.getItem(dedupeKey) === "1") return;
    if (sessionStorage.getItem(pendingKey) === "1") return;
    sessionStorage.setItem(pendingKey, "1");
  } catch {
    /* private mode — still fire */
  }

  whenAdsConsentGranted(() => {
    try {
      if (sessionStorage.getItem(dedupeKey) === "1") return;
      sessionStorage.setItem(dedupeKey, "1");
      sessionStorage.removeItem(pendingKey);
    } catch {
      /* ignore */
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
  });
}
