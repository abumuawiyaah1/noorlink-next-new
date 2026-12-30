import { localizedPilgrimTier } from "@/lib/i18n/pilgrimage";
import { describeEsimPlan } from "@/lib/plan-descriptions";
import type { EsimPlan, FormattedPriceParts } from "@/lib/plans-api";

export type PilgrimTierKey = "basic" | "connected" | "unlimited";

export type PilgrimTierMeta = {
  key: PilgrimTierKey;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  recommended?: boolean;
  comingSoon?: boolean;
};

export const PILGRIM_TIER_META: PilgrimTierMeta[] = [
  {
    key: "basic",
    title: "Basic",
    subtitle: "Lite Explorer",
    description: "Essential data for maps, messaging, and arrival coordination.",
    highlights: [
      "Install before departure",
      "Makkah & Madinah coverage",
      "Ideal for short stays",
    ],
  },
  {
    key: "connected",
    title: "Connected Pilgrim",
    subtitle: "Best Choice",
    description:
      "Choose 10GB, 20GB, or 50GB — balanced data for daily worship, family updates, and navigation.",
    highlights: [
      "Congestion-resilient access",
      "Hotspot included",
      "Recommended for first-time pilgrims",
    ],
    recommended: true,
  },
  {
    key: "unlimited",
    title: "Umrah Unlimited",
    subtitle: "3GB/Day · Day-Pass",
    description:
      "3GB/day at full speed, then up to 1 Mbps — for travelers who do not want to count gigabytes.",
    highlights: [
      "3GB/day full speed · then 1 Mbps",
      "Pick your trip length",
      "Hotspot included",
    ],
  },
];

export type PilgrimTierOffer = PilgrimTierMeta & {
  plan: EsimPlan | null;
  /** Connected Pilgrim: traveler picks 10GB, 20GB, or live 50GB. */
  connectedVariants?: {
    gb10: EsimPlan;
    gb20: EsimPlan;
    gb50?: EsimPlan;
  };
  /** Umrah Unlimited: traveler picks trip length from catalog day-pass options. */
  unlimitedVariants?: {
    d1?: EsimPlan;
    d3?: EsimPlan;
    d5?: EsimPlan;
    d7: EsimPlan;
    d10: EsimPlan;
    d14?: EsimPlan;
    d15?: EsimPlan;
    d30?: EsimPlan;
  };
};

export type ConnectedPilgrimDataGb = 10 | 20 | 50;
export type UmrahUnlimitedDays = 1 | 3 | 5 | 7 | 10 | 14 | 15 | 30;

const UNLIMITED_DAY_ORDER: UmrahUnlimitedDays[] = [1, 3, 5, 7, 10, 14, 15, 30];

function unlimitedVariantForDays(
  variants: NonNullable<PilgrimTierOffer["unlimitedVariants"]>,
  days: UmrahUnlimitedDays,
): EsimPlan | undefined {
  switch (days) {
    case 1:
      return variants.d1;
    case 3:
      return variants.d3;
    case 5:
      return variants.d5;
    case 7:
      return variants.d7;
    case 10:
      return variants.d10;
    case 14:
      return variants.d14;
    case 15:
      return variants.d15;
    case 30:
      return variants.d30;
    default:
      return undefined;
  }
}

export type PilgrimPlanCopy = {
  description: string;
  highlights: string[];
};

/** Pilgrim-specific copy; falls back to shared provider-style descriptions. */
export function resolvePilgrimPlanCopy(
  tier: PilgrimTierOffer,
  plan: EsimPlan | null,
  connectedDataGb: ConnectedPilgrimDataGb = 10,
  umrahUnlimitedDays: UmrahUnlimitedDays = 10,
  locale: string = "en",
): PilgrimPlanCopy {
  const days = plan?.durationDays ?? 30;
  const gb = plan?.dataGb;
  const saudiLabel =
    locale === "es"
      ? "Arabia Saudita"
      : locale === "ar"
        ? "السعودية"
        : "Saudi Arabia";

  if (tier.key === "basic" || tier.key === "connected") {
    // Reuse shared fixed-pack copy so ES/AR stay in sync with country plans.
    const synthetic: EsimPlan = {
      ...(plan ?? PILGRIM_FALLBACK_PLANS[tier.key]),
      dataGb:
        tier.key === "connected"
          ? connectedDataGb
          : (gb ?? plan?.dataGb ?? 5),
      durationDays: days,
      planCategory: "fixed",
    };
    return describeEsimPlan(synthetic, {
      countryLabel: saudiLabel,
      locale,
    });
  }

  if (tier.key === "unlimited" && plan) {
    const activePlan = resolveUmrahUnlimitedPlan(tier, umrahUnlimitedDays);
    return describeEsimPlan(activePlan, {
      countryLabel: saudiLabel,
      locale,
    });
  }

  if (plan) {
    return describeEsimPlan(plan, { countryLabel: saudiLabel, locale });
  }

  const localized = localizedPilgrimTier(tier.key, locale);
  return {
    description: localized.description,
    highlights: localized.highlights,
  };
}

function fallbackParts(price: number): FormattedPriceParts {
  const dollars = Math.floor(price);
  const cents = Math.round((price - dollars) * 100);
  return { dollars: String(dollars), cents: String(cents) };
}

export const PILGRIM_FALLBACK_PLANS: Record<PilgrimTierKey, EsimPlan> = {
  basic: {
    id: "pilgrim-basic",
    countryId: "saudi-arabia",
    name: "Lite Explorer",
    dataGb: 5,
    durationDays: 30,
    price: 15.77,
    formattedPriceParts: fallbackParts(15.77),
    currency: "USD",
    isRechargeable: false,
    isPayAsYouGo: false,
    pricingStrategy: "AUTOMATED",
    marginStatus: "automated",
    planCategory: "fixed",
    displayBadge: null,
  },
  connected: {
    id: "pilgrim-connected-10",
    countryId: "saudi-arabia",
    name: "Connected Pilgrim 10GB",
    dataGb: 10,
    durationDays: 30,
    price: 21.77,
    formattedPriceParts: fallbackParts(21.77),
    currency: "USD",
    isRechargeable: false,
    isPayAsYouGo: false,
    pricingStrategy: "AUTOMATED",
    marginStatus: "automated",
    planCategory: "fixed",
    displayBadge: "best_choice",
  },
  unlimited: {
    id: "pilgrim-umrah-unlimited-10",
    countryId: "saudi-arabia",
    name: "Umrah Unlimited 10 Days",
    dataGb: 3,
    durationDays: 10,
    price: 42.99,
    formattedPriceParts: fallbackParts(42.99),
    currency: "USD",
    isRechargeable: false,
    isPayAsYouGo: false,
    pricingStrategy: "MANUAL",
    marginStatus: "manual",
    planCategory: "unlimited",
    displayBadge: "flexible",
  },
};

const CONNECTED_FALLBACK_20: EsimPlan = {
  ...PILGRIM_FALLBACK_PLANS.connected,
  id: "pilgrim-connected-20",
  name: "Connected Pilgrim 20GB",
  dataGb: 20,
  durationDays: 30,
  price: 34.77,
  formattedPriceParts: fallbackParts(34.77),
};

const UNLIMITED_FALLBACK_7: EsimPlan = {
  ...PILGRIM_FALLBACK_PLANS.unlimited,
  id: "pilgrim-umrah-unlimited-7",
  name: "Umrah Unlimited 7 Days",
  durationDays: 7,
  price: 34.99,
  formattedPriceParts: fallbackParts(34.99),
};

const UNLIMITED_FALLBACK_14: EsimPlan = {
  ...PILGRIM_FALLBACK_PLANS.unlimited,
  id: "pilgrim-umrah-unlimited-14",
  name: "Umrah Unlimited 14 Days",
  durationDays: 14,
  price: 89.99,
  formattedPriceParts: fallbackParts(89.99),
};

function pickConnectedPlan(plans: EsimPlan[], dataGb: ConnectedPilgrimDataGb): EsimPlan | null {
  const named = plans.filter((p) => /connected pilgrim/i.test(p.name));
  const match =
    named.find((p) => p.dataGb === dataGb) ??
    plans.find((p) => p.planCategory === "fixed" && p.dataGb === dataGb) ??
    null;
  return match;
}

function pickUmrahUnlimitedPlan(
  plans: EsimPlan[],
  days: UmrahUnlimitedDays,
): EsimPlan | null {
  const candidates = plans.filter(
    (p) =>
      p.planCategory === "unlimited" ||
      /umrah unlimited/i.test(p.name),
  );
  return candidates.find((p) => p.durationDays === days) ?? null;
}

export function resolveConnectedPilgrimPlan(
  tier: PilgrimTierOffer,
  dataGb: ConnectedPilgrimDataGb,
): EsimPlan {
  if (tier.connectedVariants) {
    if (dataGb === 50) {
      return tier.connectedVariants.gb50 ?? tier.connectedVariants.gb20;
    }
    return dataGb === 20 ? tier.connectedVariants.gb20 : tier.connectedVariants.gb10;
  }
  if (tier.plan && tier.plan.dataGb === dataGb) return tier.plan;
  if (dataGb === 20) return CONNECTED_FALLBACK_20;
  return tier.plan ?? PILGRIM_FALLBACK_PLANS.connected;
}

export function resolveUmrahUnlimitedPlan(
  tier: PilgrimTierOffer,
  days: UmrahUnlimitedDays,
): EsimPlan {
  if (tier.unlimitedVariants) {
    const match = unlimitedVariantForDays(tier.unlimitedVariants, days);
    if (match) return match;
    if (days === 14) {
      return tier.unlimitedVariants.d14 ?? tier.unlimitedVariants.d10;
    }
    if (days === 1 || days === 3 || days === 5) {
      return (
        unlimitedVariantForDays(tier.unlimitedVariants, days) ??
        tier.unlimitedVariants.d7
      );
    }
    if (days === 7) return tier.unlimitedVariants.d7;
    return tier.unlimitedVariants.d10;
  }
  if (tier.plan && tier.plan.durationDays === days) return tier.plan;
  if (days === 7) return UNLIMITED_FALLBACK_7;
  if (days === 14) return UNLIMITED_FALLBACK_14;
  return tier.plan ?? PILGRIM_FALLBACK_PLANS.unlimited;
}

/** True when the plan id is a live catalog SKU (not a pilgrim-* placeholder). */
export function isLiveCheckoutPlan(plan: EsimPlan | null | undefined): boolean {
  const id = plan?.id?.trim() ?? "";
  if (!id || id.startsWith("pilgrim-")) return false;
  return /^[0-9a-f-]{20,}$/i.test(id);
}

export function connectedDataGbOptions(
  tier: PilgrimTierOffer,
): ConnectedPilgrimDataGb[] {
  const options: ConnectedPilgrimDataGb[] = [10, 20];
  if (tier.connectedVariants?.gb50) options.push(50);
  return options;
}

/** Available unlimited trip lengths from the live catalog (7/10 always offered). */
export function availableUmrahUnlimitedDays(
  tier: PilgrimTierOffer,
): UmrahUnlimitedDays[] {
  const variants = tier.unlimitedVariants;
  if (!variants) return [7, 10];
  return UNLIMITED_DAY_ORDER.filter((days) => {
    if (days === 7 || days === 10) return true;
    return Boolean(unlimitedVariantForDays(variants, days));
  });
}

export function resolvePilgrimTiers(plans: EsimPlan[]): PilgrimTierOffer[] {
  const fixed = plans
    .filter((p) => p.planCategory === "fixed")
    .sort((a, b) => a.price - b.price);
  const connectedGb10 =
    pickConnectedPlan(plans, 10) ?? fixed.find((p) => p.dataGb === 10) ?? null;
  const connectedGb20 =
    pickConnectedPlan(plans, 20) ?? fixed.find((p) => p.dataGb === 20) ?? null;
  const connectedGb50 =
    pickConnectedPlan(plans, 50) ?? fixed.find((p) => p.dataGb === 50) ?? null;
  const connected =
    connectedGb10 ??
    plans.find((p) => p.displayBadge === "best_choice") ??
    fixed[1] ??
    null;
  const unlimitedGb1 = pickUmrahUnlimitedPlan(plans, 1);
  const unlimitedGb3 = pickUmrahUnlimitedPlan(plans, 3);
  const unlimitedGb5 = pickUmrahUnlimitedPlan(plans, 5);
  const unlimitedGb7 = pickUmrahUnlimitedPlan(plans, 7);
  const unlimitedGb10 = pickUmrahUnlimitedPlan(plans, 10);
  const unlimitedGb14 = pickUmrahUnlimitedPlan(plans, 14);
  const unlimitedGb15 = pickUmrahUnlimitedPlan(plans, 15);
  const unlimitedGb30 = pickUmrahUnlimitedPlan(plans, 30);
  const unlimited =
    unlimitedGb10 ??
    unlimitedGb7 ??
    unlimitedGb5 ??
    unlimitedGb3 ??
    unlimitedGb1 ??
    unlimitedGb14 ??
    null;
  const basic =
    fixed.find(
      (p) =>
        p.id !== connected?.id &&
        p.id !== unlimited?.id &&
        p.dataGb !== 10 &&
        p.dataGb !== 20 &&
        p.dataGb !== 50,
    ) ??
    fixed.find((p) => p.id !== connectedGb10?.id && p.id !== connectedGb20?.id) ??
    fixed[0] ??
    null;

  const byKey: Record<PilgrimTierKey, EsimPlan | null> = {
    basic,
    connected,
    unlimited,
  };

  return PILGRIM_TIER_META.filter((meta) => !meta.comingSoon).map((meta) => {
    const plan = byKey[meta.key] ?? PILGRIM_FALLBACK_PLANS[meta.key];
    const offer: PilgrimTierOffer = { ...meta, plan };
    if (meta.key === "connected") {
      offer.connectedVariants = {
        gb10: connectedGb10 ?? PILGRIM_FALLBACK_PLANS.connected,
        gb20: connectedGb20 ?? CONNECTED_FALLBACK_20,
        ...(connectedGb50 ? { gb50: connectedGb50 } : {}),
      };
      offer.plan = offer.connectedVariants.gb10;
    }
    if (meta.key === "unlimited") {
      offer.unlimitedVariants = {
        ...(unlimitedGb1 ? { d1: unlimitedGb1 } : {}),
        ...(unlimitedGb3 ? { d3: unlimitedGb3 } : {}),
        ...(unlimitedGb5 ? { d5: unlimitedGb5 } : {}),
        d7: unlimitedGb7 ?? UNLIMITED_FALLBACK_7,
        d10: unlimitedGb10 ?? PILGRIM_FALLBACK_PLANS.unlimited,
        ...(unlimitedGb14 ? { d14: unlimitedGb14 } : {}),
        ...(unlimitedGb15 ? { d15: unlimitedGb15 } : {}),
        ...(unlimitedGb30 ? { d30: unlimitedGb30 } : {}),
      };
      offer.plan = offer.unlimitedVariants.d10;
    }
    return offer;
  });
}
