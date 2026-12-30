import { plansPathForCountry } from "@/lib/country-slugs";
import { LEARN_POSTS } from "@/lib/learn-posts";
import { COUNTRY_TEMPLATE_HINTS } from "@/lib/country-templates";
import { INSIDER_ISSUES } from "@/lib/insider-issues";
import { localizedPath } from "@/lib/i18n/path";
import { COMPARE_PAGES } from "@/lib/compare/data";
import {
  getIndexedPseoDestinations,
  getPseoIndexableLocales,
} from "@/lib/pseo";
import {
  REGIONAL_PRODUCTS,
  plansPathForRegion,
  type RegionalRouteSlug,
} from "@/lib/regional-products";
import { absoluteUrl, LOCALE_HREFLANG } from "@/lib/seo";

export type SitemapEntry = {
  url: string;
  lastModified?: Date;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
  alternates?: {
    languages?: Record<string, string>;
  };
};

const REGIONAL_ROUTE_SLUGS = new Set<RegionalRouteSlug>(
  Object.keys(REGIONAL_PRODUCTS) as RegionalRouteSlug[],
);

/** Country slugs that resolve to a regional product page instead of /plans/{slug}. */
const REGIONAL_COUNTRY_SLUGS = new Set([
  "europe",
  "eu",
  "schengen",
  "asia",
  "asia-pacific",
  "middle-east",
  "north-america",
  "africa",
  "south-america",
  "caribbean",
  "global",
  "worldwide",
  "world",
]);

function countryPlansPath(slug: string): string | null {
  if (slug === "saudi-arabia" || slug === "umrah" || slug === "hajj") {
    return "/hajj-umrah";
  }
  if (REGIONAL_COUNTRY_SLUGS.has(slug)) {
    const regional = slug as RegionalRouteSlug;
    if (REGIONAL_ROUTE_SLUGS.has(regional)) {
      return plansPathForRegion(regional);
    }
    if (slug === "eu" || slug === "schengen") return plansPathForRegion("europe");
    if (slug === "asia") return plansPathForRegion("asia-pacific");
    if (slug === "worldwide" || slug === "world") return plansPathForRegion("global");
    return null;
  }
  return plansPathForCountry(slug);
}

export function buildSitemapEntries(now = new Date()): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/destinations"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/hajj-umrah"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/learn"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/support"), changeFrequency: "monthly", priority: 0.5 },
    {
      url: absoluteUrl("/guides/nyc"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/guides/istanbul"),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: absoluteUrl("/help/before-you-fly"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/help/umrah-esim-before-you-fly"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/help/hajj-umrah-phone-check"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: absoluteUrl("/newsletter"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/partners"), changeFrequency: "monthly", priority: 0.4 },
    { url: absoluteUrl("/partners/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/refund"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/kyc"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/cookie-policy"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const countryPaths = new Set<string>();
  for (const hint of COUNTRY_TEMPLATE_HINTS) {
    const path = countryPlansPath(hint.slug);
    if (path) countryPaths.add(path);
  }
  for (const path of countryPaths) {
    entries.push({
      url: absoluteUrl(path),
      changeFrequency: "weekly",
      priority: 0.8,
      lastModified: now,
    });
  }

  for (const slug of Object.keys(REGIONAL_PRODUCTS) as RegionalRouteSlug[]) {
    entries.push({
      url: absoluteUrl(plansPathForRegion(slug)),
      changeFrequency: "weekly",
      priority: 0.85,
      lastModified: now,
    });
  }

  for (const post of LEARN_POSTS) {
    entries.push({
      url: absoluteUrl(`/learn/${post.slug}`),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const issue of INSIDER_ISSUES) {
    entries.push({
      url: absoluteUrl(`/newsletter/${issue.slug}`),
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  entries.push({
    url: absoluteUrl("/esim"),
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: now,
  });

  // pSEO hubs — only is_indexed rows (staged crawl release).
  // Wave A slightly higher priority so Google prefers those in the queue.
  for (const dest of getIndexedPseoDestinations()) {
    const bare = `/esim/${dest.slug}`;
    // Only indexable locales in hreflang (EN until translated hub notes exist).
    const locales = getPseoIndexableLocales(dest);
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[LOCALE_HREFLANG[locale]] = absoluteUrl(
        localizedPath(bare, locale),
      );
    }
    languages["x-default"] = absoluteUrl(localizedPath(bare, "en"));
    const priority =
      dest.wave === "A" ? 0.9 : dest.wave === "B" ? 0.85 : 0.8;
    entries.push({
      url: absoluteUrl(bare),
      changeFrequency: "monthly",
      priority,
      lastModified: now,
      alternates: { languages },
    });
  }

  // eSIM provider comparison page + 5 head-to-head deep-dives (English).
  entries.push({
    url: absoluteUrl("/compare"),
    changeFrequency: "monthly",
    priority: 0.8,
    lastModified: now,
  });
  for (const page of COMPARE_PAGES) {
    entries.push({
      url: absoluteUrl(`/compare/${page.slug}`),
      changeFrequency: "monthly",
      priority: 0.85,
      lastModified: now,
    });
  }

  return entries;
}
