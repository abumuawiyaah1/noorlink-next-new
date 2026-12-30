import { getPseoRegion } from "@/lib/pseo/content";
import { PSEO_DESTINATIONS } from "@/lib/pseo/seed";
import { isPseoIndexable } from "@/lib/pseo/quality";
import type { PseoDestination, PseoWave } from "@/lib/pseo/types";
import type { Locale } from "@/lib/i18n/config";

export type {
  PseoDestination,
  PseoFaqItem,
  PseoLocaleCopy,
  PseoWave,
} from "@/lib/pseo/types";
export { PSEO_DESTINATIONS } from "@/lib/pseo/seed";
export {
  getPseoAirports,
  formatPseoAirportList,
} from "@/lib/pseo/airports";
export {
  getPseoFaqs,
  getPseoClusterLinks,
  getPseoRegion,
  pseoFaqCopyFromDict,
} from "@/lib/pseo/content";
export {
  checkPseoHubQuality,
  getHubNote,
  getHubUniqueWordCount,
  isPseoIndexable,
  noteFieldSelfDuplicationRatio,
  PSEO_BANNED_NOTE_PATTERNS,
  PSEO_QUALITY,
} from "@/lib/pseo/quality";
export {
  ORGANIC_COMPARE_STRIP_LABELS,
  ORGANIC_COMPARE_STRIP_SLUGS,
  ORGANIC_FOOTER_HUB_LABELS,
  ORGANIC_FOOTER_HUB_SLUGS,
} from "@/lib/pseo/organic-crawl";
export {
  buildPseoBreadcrumbJsonLd,
  buildPseoFaqJsonLd,
  buildPseoIndexItemListJsonLd,
} from "@/lib/pseo/jsonld";

const WAVE_ORDER: Record<PseoWave, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
  F: 5,
  G: 6,
};

function compareByWaveThenSlug(a: PseoDestination, b: PseoDestination): number {
  const waveDiff = WAVE_ORDER[a.wave] - WAVE_ORDER[b.wave];
  if (waveDiff !== 0) return waveDiff;
  return a.slug.localeCompare(b.slug);
}

export function getAllPseoDestinations(): PseoDestination[] {
  return PSEO_DESTINATIONS;
}

/** Indexed hubs, Wave A → B → C first so crawl hits priority corridors first. */
export function getIndexedPseoDestinations(): PseoDestination[] {
  return PSEO_DESTINATIONS.filter(isPseoIndexable).sort(compareByWaveThenSlug);
}

/** Wave A indexed hubs — homepage / crawl-priority link lists. */
export function getWaveAIndexedPseoDestinations(): PseoDestination[] {
  return getIndexedPseoDestinations().filter((d) => d.wave === "A");
}

/**
 * Homepage organic crawl set: all Wave A plus high-intent Wave B converters.
 * Keeps the homepage list focused so crawl equity hits money corridors first.
 */
export const HOMEPAGE_PSEO_EXTRA_SLUGS = [
  "saudi-arabia",
  "usa",
  "japan",
  "uk",
  "germany",
  "india",
  "philippines",
  "spain",
  "france",
  "italy",
  "brazil",
  "canada",
] as const;

/** GSC inspection + SERP yield order — do not grow until Indexed share moves on these. */
export const ORGANIC_PRIORITY_SLUGS = [
  "turkey",
  "uae",
  "egypt",
  "saudi-arabia",
  "mexico",
  "thailand",
  "usa",
  "japan",
  "uk",
  "spain",
  "france",
  "colombia",
  "indonesia",
  "morocco",
] as const;

export function getOrganicPriorityPseoDestinations(): PseoDestination[] {
  const bySlug = new Map(
    getIndexedPseoDestinations().map((d) => [d.slug, d] as const),
  );
  const ordered: PseoDestination[] = [];
  for (const slug of ORGANIC_PRIORITY_SLUGS) {
    const dest = bySlug.get(slug);
    if (dest) ordered.push(dest);
  }
  return ordered;
}

export function getHomepagePseoDestinations(): PseoDestination[] {
  const extras = new Set<string>(HOMEPAGE_PSEO_EXTRA_SLUGS);
  return getIndexedPseoDestinations().filter(
    (d) => d.wave === "A" || extras.has(d.slug),
  );
}

export function getPseoDestination(slug: string): PseoDestination | null {
  const normalized = slug.trim().toLowerCase();
  return (
    PSEO_DESTINATIONS.find((d) => d.slug === normalized) ?? null
  );
}

/** Indexed hub for a plans country id (e.g. turkey → /esim/turkey). */
export function getIndexedPseoForCountry(
  countryId: string,
): PseoDestination | null {
  const normalized = countryId.trim().toLowerCase();
  const aliases: Record<string, string> = {
    "united-arab-emirates": "uae",
    saudi: "saudi-arabia",
    dominican: "dominican-republic",
    korea: "south-korea",
    "united-states": "usa",
    "united-kingdom": "uk",
    us: "usa",
    gb: "uk",
  };
  const slug = aliases[normalized] ?? normalized;
  const dest = getPseoDestination(slug);
  return dest && isPseoIndexable(dest) ? dest : null;
}

export function pseoHubPath(slug: string): string {
  return `/esim/${slug.trim().toLowerCase()}`;
}

export function getPseoAvailableLocales(dest: PseoDestination): Locale[] {
  return (Object.keys(dest.locales) as Locale[]).filter(
    (locale) => !!dest.locales[locale],
  );
}

/**
 * Locales safe to advertise in hreflang / sitemap for a hub.
 * Hub-specific notes are English-only today, so non-EN hub URLs stay
 * noindex — never point hreflang at those thin/noindex pages.
 * When translated hub notes ship, expand this beyond EN.
 */
export function getPseoIndexableLocales(dest: PseoDestination): Locale[] {
  // Reserved: when translated hub notes exist for a locale in dest.locales,
  // include that locale here so hreflang can advertise it.
  void dest;
  return ["en"];
}

/** Document title tuned for “{country} eSIM” query CTR + install benefit. */
export function pseoHubDocumentTitle(
  countryName: string,
  slug?: string,
): string {
  if (slug === "saudi-arabia") {
    return "Saudi Arabia & Umrah eSIM | Install before you fly | NoorLink";
  }
  if (slug === "turkey") {
    return "Turkey & Istanbul eSIM | Install before you fly | NoorLink";
  }
  if (slug === "uae") {
    return "UAE & Dubai eSIM | Install before you fly | NoorLink";
  }
  if (slug === "usa") {
    return "USA & NYC travel eSIM | Install before you fly | NoorLink";
  }
  return `${countryName} eSIM | Install before you fly | NoorLink`;
}

/** Meta description for hubs — price in snippet when we have a live floor. */
export function pseoHubMetaDescription(
  intro: string,
  opts?: { fromPriceUsd?: number | null },
): string {
  const maxLen = 160;
  const trimmed = intro.trim().replace(/\s+/g, " ");
  const price =
    opts?.fromPriceUsd != null && opts.fromPriceUsd > 0
      ? opts.fromPriceUsd.toFixed(2)
      : null;
  const prefix = price ? `Plans from $${price}. ` : "";
  const suffix = " Install before you fly — open live plans.";
  const budget = maxLen - prefix.length - suffix.length - 1; // room for trailing period on body
  const fallback = "Network tips, carriers, and install-before-you-fly steps";
  let body =
    budget >= 48
      ? trimmed.length <= budget
        ? trimmed
        : trimmed.slice(0, budget).trim().replace(/\s+\S*$/, "").replace(/[—–-]\s*$/, "")
      : fallback;
  if (!body) body = fallback;
  const out = `${prefix}${body}.${suffix}`;
  if (out.length <= maxLen) return out;
  return out.slice(0, maxLen).trim().replace(/\s+\S*$/, "");
}

/** Hub primary CTA → plans with organic attribution for GA4/checkout. */
export function pseoHubPlansHref(
  plansPath: string,
  hubSlug: string,
): string {
  const params = new URLSearchParams({
    utm_source: "pseo",
    utm_medium: "organic",
    utm_content: hubSlug.trim().toLowerCase(),
  });
  const separator = plansPath.includes("?") ? "&" : "?";
  return `${plansPath}${separator}${params.toString()}`;
}

export function getPseoLocaleCopy(dest: PseoDestination, locale: Locale) {
  return dest.locales[locale] ?? dest.locales.en;
}

/**
 * Related indexed hubs — same region first, then other corridors.
 * Within each bucket prefer earlier waves (A before C) for crawl flow.
 */
export function getRelatedIndexedPseo(
  slug: string,
  limit = 8,
): PseoDestination[] {
  const current = slug.trim().toLowerCase();
  const self = getPseoDestination(current);
  const region = self ? getPseoRegion(self) : null;
  const others = getIndexedPseoDestinations().filter((d) => d.slug !== current);
  const sameRegion = (
    region ? others.filter((d) => getPseoRegion(d) === region) : []
  ).sort(compareByWaveThenSlug);
  const sameRegionSet = new Set(sameRegion.map((d) => d.slug));
  const rest = others
    .filter((d) => !sameRegionSet.has(d.slug))
    .sort(compareByWaveThenSlug);
  return [...sameRegion, ...rest].slice(0, limit);
}
