"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  applyConsentDefaults,
  configGoogleTags,
  ensureDataLayer,
  googleTagConfigured,
  googleTagIds,
  syncConsentFromCookieYes,
} from "@/lib/google-tag";

/**
 * Loads gtag.js with Consent Mode defaults, syncs CookieYes categories,
 * and configs Ads / GA4 IDs when env vars are present.
 */
export function GoogleTag() {
  const ids = googleTagIds();
  const primaryId = ids[0];
  const enabled = googleTagConfigured();

  useEffect(() => {
    if (!enabled) return;
    ensureDataLayer();
    applyConsentDefaults();
    syncConsentFromCookieYes();

    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<{ categories?: Record<string, boolean> }>)
        .detail;
      syncConsentFromCookieYes(detail?.categories ?? null);
    };

    document.addEventListener("cookieyes_consent_update", onConsent);
    document.addEventListener("cookieyes_banner_load", onConsent);

    return () => {
      document.removeEventListener("cookieyes_consent_update", onConsent);
      document.removeEventListener("cookieyes_banner_load", onConsent);
    };
  }, [enabled]);

  if (!enabled || !primaryId) return null;

  return (
    <>
      <Script
        id="google-tag-consent-default"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'denied',
  functionality_storage:'granted',
  security_storage:'granted',
  wait_for_update:2000
});
gtag('js', new Date());
`,
        }}
      />
      <Script
        id="google-tag-gtagjs"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`}
        strategy="afterInteractive"
        onLoad={() => {
          ensureDataLayer();
          configGoogleTags();
          syncConsentFromCookieYes();
        }}
      />
    </>
  );
}
