/**
 * Crawl-equity surfaces: footer + compare strip (GSC priority corridors).
 * Keep in sync with ORGANIC_PRIORITY_SLUGS — subset for chrome, not all 14.
 */

export const ORGANIC_FOOTER_HUB_SLUGS = [
  "turkey",
  "uae",
  "saudi-arabia",
  "usa",
  "egypt",
  "mexico",
] as const;

export type OrganicFooterHubSlug = (typeof ORGANIC_FOOTER_HUB_SLUGS)[number];

/** English labels for footer chrome (indexation-first; localized hub pages are EN today). */
export const ORGANIC_FOOTER_HUB_LABELS: Record<OrganicFooterHubSlug, string> =
  {
    turkey: "Turkey eSIM",
    uae: "UAE eSIM",
    "saudi-arabia": "Saudi & Umrah eSIM",
    usa: "USA eSIM",
    egypt: "Egypt eSIM",
    mexico: "Mexico eSIM",
  };

/** Compare page inline links — top money corridors. */
export const ORGANIC_COMPARE_STRIP_SLUGS = [
  "turkey",
  "uae",
  "saudi-arabia",
  "usa",
  "thailand",
] as const;

export const ORGANIC_COMPARE_STRIP_LABELS: Record<
  (typeof ORGANIC_COMPARE_STRIP_SLUGS)[number],
  string
> = {
  turkey: "Turkey eSIM guide",
  uae: "UAE eSIM guide",
  "saudi-arabia": "Saudi & Umrah eSIM guide",
  usa: "USA travel eSIM guide",
  thailand: "Thailand eSIM guide",
};