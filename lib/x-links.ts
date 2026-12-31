/**
 * Tracked URLs for X (Twitter) bio and posts.
 * Attribution: utm_source=x, utm_medium=social (stored in order metadata_.attribution).
 */

const SITE = "https://noorlink.co";

/** Public profile — update if the live handle differs */
export const NOORLINK_X_HANDLE = "noorlinkesim";

export const NOORLINK_X_PROFILE_URL = `https://x.com/${NOORLINK_X_HANDLE}`;

export type XUtmCampaign =
  | "link_in_bio"
  | "organic_post"
  | "umrah_season"
  | "reply"
  | "educational"
  | "nye_12h_2026";

export function xTrackedUrl(
  path: string,
  campaign: XUtmCampaign,
  query?: Record<string, string | undefined>,
): string {
  const normalized = path.startsWith("http")
    ? new URL(path)
    : new URL(path.startsWith("/") ? path : `/${path}`, SITE);
  normalized.searchParams.set("utm_source", "x");
  normalized.searchParams.set("utm_medium", "social");
  normalized.searchParams.set("utm_campaign", campaign);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value) normalized.searchParams.set(key, value);
    }
  }
  return normalized.toString();
}

/** Primary profile link — Umrah + promo (mirror Instagram bio intent). */
export const X_LINK_IN_BIO = xTrackedUrl("/hajj-umrah", "link_in_bio", {
  promo: "INSIDER-UMRAH27",
  utm_content: "bio_umrah",
});

export const X_UMRAH_POST_LINK = xTrackedUrl("/hajj-umrah", "umrah_season", {
  promo: "INSIDER-UMRAH27",
  utm_content: "post_umrah",
});

export const X_DESTINATIONS_LINK = xTrackedUrl("/destinations", "organic_post", {
  utm_content: "destinations",
});

/** NYE 12h burst — spiritual Umrah (organic post). */
export const X_NYE_UMRAH_POST_LINK = xTrackedUrl("/hajj-umrah", "nye_12h_2026", {
  promo: "INSIDER-UMRAH27",
  utm_content: "post_nye",
});