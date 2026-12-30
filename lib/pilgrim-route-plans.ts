import type { EsimPlan, FormattedPriceParts } from "@/lib/plans-api";
import { REGIONAL_PRODUCTS } from "@/lib/regional-products";

/** Traveler-facing multi-stop brands; same ME regional wholesale SKUs under the hood. */
export type PilgrimRouteKey = "saudi-morocco" | "saudi-turkey" | "saudi-egypt";

export type PilgrimRoutePackKey = "plus" | "premium";

export type PilgrimRouteMeta = {
  key: PilgrimRouteKey;
  title: string;
  subtitle: string;
  flag: string;
  description: string;
  highlights: string[];
  /** Checkout / receipt country label (branded). */
  checkoutCountry: string;
};

export const ME_REGIONAL_API_ID = REGIONAL_PRODUCTS["middle-east"].apiCountryId;

/**
 * Path-package retail (high → low): Morocco, Turkey, Egypt.
 * Maps onto ME regional 5GB (standard) + 10GB (plus) wholesale SKUs.
 * Keep in sync with backend PATH_BRAND_RETAIL in noorlink-automation.
 */
export const PILGRIM_ROUTE_RETAIL: Record<
  PilgrimRouteKey,
  Record<PilgrimRoutePackKey, number>
> = {
  "saudi-morocco": { plus: 24.99, premium: 34.99 },
  "saudi-turkey": { plus: 23.99, premium: 33.99 },
  "saudi-egypt": { plus: 22.99, premium: 32.99 },
};

export const PILGRIM_ROUTE_META: PilgrimRouteMeta[] = [
  {
    key: "saudi-morocco",
    title: "Saudi + Morocco",
    subtitle: "Multi-stop",
    flag: "🇸🇦🇲🇦",
    description:
      "One eSIM for your travel in Morocco and your Hajj or Umrah — plus GCC coverage included at no extra charge.",
    highlights: [
      "Saudi Arabia + Morocco on one install",
      "GCC bonus coverage included",
      "Choose 5GB / 30 days or 10GB / 30 days",
    ],
    checkoutCountry: "Saudi + Morocco",
  },
  {
    key: "saudi-turkey",
    title: "Saudi + Turkey",
    subtitle: "Multi-stop",
    flag: "🇸🇦🇹🇷",
    description:
      "One eSIM for your travel in Turkey and your Hajj or Umrah — plus GCC coverage included at no extra charge.",
    highlights: [
      "Saudi Arabia + Turkey on one install",
      "GCC bonus coverage included",
      "Choose 5GB / 30 days or 10GB / 30 days",
    ],
    checkoutCountry: "Saudi + Turkey",
  },
  {
    key: "saudi-egypt",
    title: "Saudi + Egypt",
    subtitle: "Multi-stop",
    flag: "🇸🇦🇪🇬",
    description:
      "One eSIM for your travel in Egypt and your Hajj or Umrah — plus GCC coverage included at no extra charge.",
    highlights: [
      "Saudi Arabia + Egypt on one install",
      "GCC bonus coverage included",
      "Choose 5GB / 30 days or 10GB / 30 days",
    ],
    checkoutCountry: "Saudi + Egypt",
  },
];

/** GCC destinations included as bonus on multi-stop pilgrimage routes (Saudi is the pilgrimage stop). */
export const PILGRIM_ROUTE_GCC_BONUS: { name: string; flag: string }[] = [
  { name: "United Arab Emirates", flag: "🇦🇪" },
  { name: "Qatar", flag: "🇶🇦" },
  { name: "Kuwait", flag: "🇰🇼" },
  { name: "Bahrain", flag: "🇧🇭" },
  { name: "Oman", flag: "🇴🇲" },
];

function fallbackParts(price: number): FormattedPriceParts {
  const dollars = Math.floor(price);
  const cents = Math.round((price - dollars) * 100);
  return { dollars: String(dollars), cents: String(cents) };
}

const ROUTE_FALLBACK_PLANS: Record<PilgrimRoutePackKey, EsimPlan> = {
  plus: {
    id: "regional-middle-east-standard",
    countryId: ME_REGIONAL_API_ID,
    name: "Middle East Regional 5GB · 30 Days",
    dataGb: 5,
    durationDays: 30,
    price: 22.99,
    formattedPriceParts: fallbackParts(22.99),
    currency: "USD",
    isRechargeable: false,
    isPayAsYouGo: false,
    pricingStrategy: "MANUAL",
    marginStatus: "manual",
    planCategory: "fixed",
    displayBadge: null,
  },
  premium: {
    id: "regional-middle-east-plus",
    countryId: ME_REGIONAL_API_ID,
    name: "Middle East Regional 10GB · 30 Days",
    dataGb: 10,
    durationDays: 30,
    price: 32.99,
    formattedPriceParts: fallbackParts(32.99),
    currency: "USD",
    isRechargeable: false,
    isPayAsYouGo: false,
    pricingStrategy: "MANUAL",
    marginStatus: "manual",
    planCategory: "fixed",
    displayBadge: "best_choice",
  },
};

export type PilgrimRoutePackVariants = {
  plus: EsimPlan;
  premium: EsimPlan;
};

/**
 * Traveler packs: plus = 5GB / 30d, premium = 10GB / 30d.
 * Match by data size first — ME template ids "plus"/"premium" mean 10GB/20GB.
 */
function pickMePack(plans: EsimPlan[], pack: PilgrimRoutePackKey): EsimPlan | null {
  const wantGb = pack === "plus" ? 5 : 10;
  const preferredIds =
    pack === "plus"
      ? ["regional-middle-east-standard", "regional-middle-east-5gb-30"]
      : ["regional-middle-east-plus", "regional-middle-east-10gb-30"];

  for (const id of preferredIds) {
    const hit = plans.find((p) => !p.comingSoon && p.id === id);
    if (hit) return hit;
  }

  return (
    plans.find(
      (p) => !p.comingSoon && p.dataGb === wantGb && p.durationDays === 30,
    ) ??
    plans.find((p) => !p.comingSoon && p.dataGb === wantGb) ??
    null
  );
}

export function resolvePilgrimRoutePacks(plans: EsimPlan[]): PilgrimRoutePackVariants {
  return {
    plus: pickMePack(plans, "plus") ?? ROUTE_FALLBACK_PLANS.plus,
    premium: pickMePack(plans, "premium") ?? ROUTE_FALLBACK_PLANS.premium,
  };
}

export function resolvePilgrimRoutePlan(
  packs: PilgrimRoutePackVariants,
  pack: PilgrimRoutePackKey,
): EsimPlan {
  return pack === "plus" ? packs.plus : packs.premium;
}

/** Apply path-package retail so Morocco / Turkey / Egypt show distinct prices. */
export function withPilgrimRouteRetail(
  plan: EsimPlan,
  route: PilgrimRouteKey,
  pack: PilgrimRoutePackKey,
): EsimPlan {
  const price = PILGRIM_ROUTE_RETAIL[route][pack];
  if (plan.price === price) return plan;
  return {
    ...plan,
    price,
    formattedPriceParts: fallbackParts(price),
  };
}

export function resolvePilgrimRoutePlanForKey(
  packs: PilgrimRoutePackVariants,
  pack: PilgrimRoutePackKey,
  route: PilgrimRouteKey,
): EsimPlan {
  return withPilgrimRouteRetail(resolvePilgrimRoutePlan(packs, pack), route, pack);
}

/**
 * Prefer `localizedRoutePlanName` from `@/lib/i18n/pilgrimage` at UI call sites
 * when a locale is available. This helper remains for English-default naming.
 */
export function brandedRoutePlanName(
  route: PilgrimRouteMeta,
  plan: EsimPlan,
  locale?: string | null,
): string {
  const gb = plan.dataGb ?? (plan.id.includes("premium") || plan.id.endsWith("-plus") ? 10 : 5);
  const days = plan.durationDays ?? 30;
  const loc = locale === "es" || locale === "ar" ? locale : "en";
  let dayWord: string;
  if (loc === "es") {
    dayWord = days === 1 ? "Día" : "Días";
  } else if (loc === "ar") {
    if (days === 1) dayWord = "يوم";
    else if (days === 2) dayWord = "يومان";
    else if (days >= 3 && days <= 10) dayWord = "أيام";
    else dayWord = "يومًا";
  } else {
    dayWord = days === 1 ? "Day" : "Days";
  }
  return `${route.title} ${gb}GB · ${days} ${dayWord}`;
}

export function getPilgrimRouteMeta(key: PilgrimRouteKey): PilgrimRouteMeta {
  return (
    PILGRIM_ROUTE_META.find((route) => route.key === key) ?? PILGRIM_ROUTE_META[0]!
  );
}
