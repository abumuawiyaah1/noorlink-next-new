/**
 * Tracked URLs for Instagram (bio, captions, stories).
 * Matches backend attribution: utm_source=ig, utm_medium=social.
 */

const SITE = "https://noorlink.co";

export type InstagramUtmCampaign =
  | "link_in_bio"
  | "organic_post"
  | "umrah_season"
  | "story"
  | "reel"
  | "educational"
  | "nye_12h_2026";

export function instagramTrackedUrl(
  path: string,
  campaign: InstagramUtmCampaign,
  query?: Record<string, string | undefined>,
  opts?: { medium?: string },
): string {
  const normalized = path.startsWith("http")
    ? new URL(path)
    : new URL(path.startsWith("/") ? path : `/${path}`, SITE);
  normalized.searchParams.set("utm_source", "ig");
  normalized.searchParams.set("utm_medium", opts?.medium ?? "social");
  normalized.searchParams.set("utm_campaign", campaign);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value) normalized.searchParams.set(key, value);
    }
  }
  return normalized.toString();
}

/** Primary bio link — Umrah path (first IG sale: Saudi plan via link-in-bio). */
export const INSTAGRAM_LINK_IN_BIO = instagramTrackedUrl(
  "/hajj-umrah",
  "link_in_bio",
  { promo: "INSIDER-UMRAH27", utm_content: "bio_umrah" },
);

export const INSTAGRAM_DESTINATIONS_LINK = instagramTrackedUrl(
  "/destinations",
  "link_in_bio",
  { utm_content: "bio_destinations" },
);

export const INSTAGRAM_USA_LINK = instagramTrackedUrl("/plans/usa", "organic_post", {
  promo: "INSIDER-DEC26",
  utm_content: "usa_holiday",
});

export const INSTAGRAM_UMRAH_POST_LINK = instagramTrackedUrl(
  "/hajj-umrah",
  "umrah_season",
  { promo: "INSIDER-UMRAH27", utm_content: "feed_umrah" },
);

/** NYE 12h burst — organic feed / reel caption link. */
export const INSTAGRAM_NYE_UMRAH_POST_LINK = instagramTrackedUrl(
  "/hajj-umrah",
  "nye_12h_2026",
  { promo: "INSIDER-UMRAH27", utm_content: "feed_post" },
);

export const INSTAGRAM_NYE_UMRAH_REEL_LINK = instagramTrackedUrl(
  "/hajj-umrah",
  "nye_12h_2026",
  { promo: "INSIDER-UMRAH27", utm_content: "reel_organic" },
);

/** Paste as destination URL in Meta Boost (paid social). */
export const INSTAGRAM_NYE_UMRAH_BOOST_LINK = instagramTrackedUrl(
  "/hajj-umrah",
  "nye_12h_2026",
  { promo: "INSIDER-UMRAH27", utm_content: "boost_reel" },
  { medium: "paid_social" },
);