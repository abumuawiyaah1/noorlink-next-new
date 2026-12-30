/**
 * Creator vetting before gifted eSIM / paid collab — avoid active travel-eSIM competitor promos.
 */

import type {
  CompetitorVetRisk,
  OutreachCompetitorVettingPolicy,
  OutreachContact,
} from "@/lib/outreach-types";

export type CompetitorRisk = CompetitorVetRisk;

/** Brands on our /esim-comparison page plus common travel-eSIM affiliates */
export const COMPARE_PAGE_ESIM_BRANDS = [
  "airalo",
  "holafly",
  "nomad",
  "saily",
  "gigsky",
  "maya",
  "maya mobile",
] as const;

/** Additional travel eSIM / connectivity brands creators often promote */
export const OTHER_TRAVEL_ESIM_BRANDS = [
  "ubigi",
  "alosim",
  "yesim",
  "jetpac",
  "simlocal",
  "keepgo",
  "flexiroam",
  "roamless",
  "instabridge",
  "truely",
  "airhub",
  "bnesim",
  "redteago",
  "dent",
  "etravelsim",
  "worldsim",
  "knowroaming",
  "orange holiday",
  "vodafone travel",
] as const;

/** All brand strings to Ctrl+F on blog / captions (lowercase) */
export const COMPETITOR_ESIM_BRANDS: readonly string[] = [
  ...COMPARE_PAGE_ESIM_BRANDS,
  ...OTHER_TRAVEL_ESIM_BRANDS.filter(
    (b) => !COMPARE_PAGE_ESIM_BRANDS.includes(b as (typeof COMPARE_PAGE_ESIM_BRANDS)[number]),
  ),
];

/** Instagram accounts often tagged in #ad eSIM posts */
export const COMPETITOR_IG_HANDLES = [
  "@holafly_esim",
  "@holafly",
  "@airalo",
  "@getnomad",
  "@nomad",
  "@sailyesim",
  "@saily",
  "@ubigi",
  "@gigsky",
  "@mayamobile",
  "@yesim",
  "@jetpac",
  "@simlocal",
  "@alosim",
  "@roamless",
] as const;

export const COMPETITOR_HASHTAGS = [
  "#holafly",
  "#airalo",
  "#nomad",
  "#saily",
  "#ubigi",
  "#gigsky",
  "#yesim",
  "#esim",
  "#travel esim",
  "holaflycreator",
  "airalopartner",
  "nomadpartner",
] as const;

/** Strong signals of paid/other-brand promo (any travel eSIM) */
export const COMPETITOR_CAPTION_MARKERS = [
  "#ad",
  "#publicidad",
  "#sponsored",
  "paid partnership",
  "in collaboration with",
  "partnered with",
  "partner with",
  "use my code",
  "discount code",
  "affiliate link",
  "referral link",
  "gifted by",
  ...COMPETITOR_HASHTAGS,
] as const;

/**
 * Generic “travel eSIM” phrases — block only when paired with another brand or #ad.
 * (Mentioning “eSIM” alone is fine.)
 */
export const ESIM_TOPIC_PHRASES = [
  "travel esim",
  "esim for travel",
  "esim provider",
  "unlimited data esim",
  "best esim",
] as const;

export type CreatorVettingRecord = {
  handle: string;
  risk: CompetitorRisk;
  evidence?: string;
  checkedAt?: string; // ISO date
  source?: string;
};

export const KNOWN_CREATOR_VETTING: CreatorVettingRecord[] = [
  {
    handle: "@muslimtravelgirl",
    risk: "blocked",
    evidence:
      "DIY Umrah guide recommends Holafly eSIM + referral link (muslimtravelgirl.com, updated 2025).",
    source: "https://muslimtravelgirl.com/the-ultimate-guide-on-how-to-do-a-diy-umrah/",
  },
  {
    handle: "@saffiyah.travels",
    risk: "clear",
    evidence:
      "No travel-eSIM brand promo found in public search (Dec 2025); re-check IG for any competitor @tags.",
    checkedAt: "2025-12-30",
  },
  {
    handle: "@muslimsgotravel",
    risk: "clear",
    evidence:
      "Web index + IG wave (Dec 2025): no Holafly/Airalo/Nomad/Saily/Ubigi promo on profile; gifted IG DM OK after quick re-search.",
    checkedAt: "2025-12-30",
  },
  {
    handle: "@lifewithhadz",
    risk: "unknown",
    evidence: "Prior IG DM sent; full competitor search before any gift follow-up.",
  },
  {
    handle: "@herquesting",
    risk: "unknown",
    evidence: "Email outreach only; full competitor search on IG + blog before gifted eSIM.",
  },
  {
    handle: "@thewanderingquinn",
    risk: "unknown",
    evidence: "Email outreach only; full competitor search before gifted eSIM.",
  },
  {
    handle: "@the.wanderlust.women",
    risk: "unknown",
    evidence: "Email outreach only; full competitor search before gifted eSIM.",
  },
];

export function vettingForHandle(handle: string): CreatorVettingRecord | undefined {
  const norm = handle.startsWith("@") ? handle.toLowerCase() : `@${handle.toLowerCase()}`;
  return KNOWN_CREATOR_VETTING.find((r) => r.handle.toLowerCase() === norm);
}

/** Terms to paste into Instagram profile post search (one line). */
export function igVettingSearchLine(): string {
  const brands = [...new Set(COMPETITOR_ESIM_BRANDS.map((b) => b.split(" ")[0]))];
  return brands.slice(0, 12).join(" ");
}

/** Shorter line for quick pass (top handles + brands). */
export function igVettingSearchLineShort(): string {
  return "holafly airalo nomad saily ubigi gigsky maya yesim jetpac alosim esim #ad";
}

/** Blog / site Find (comma-separated). */
export function blogVettingSearchTerms(): string {
  return COMPETITOR_ESIM_BRANDS.join(", ");
}

function normalizeForScan(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ");
}

/** Returns matched competitor brand slugs in free text (notes, pasted caption). */
export function scanTextForCompetitorBrands(text: string): string[] {
  const hay = normalizeForScan(text);
  const hits: string[] = [];
  for (const brand of COMPETITOR_ESIM_BRANDS) {
    if (hay.includes(brand)) hits.push(brand);
  }
  for (const handle of COMPETITOR_IG_HANDLES) {
    if (hay.includes(handle.replace("@", ""))) hits.push(handle);
  }
  return [...new Set(hits)];
}

export const GIFTED_OUTREACH_TEMPLATE_IDS = new Set([
  "gifted_collab",
  "follow_up",
  "group_trip_code",
]);

export function resolveContactCompetitorVet(
  contact: Pick<OutreachContact, "handle" | "competitorVet" | "competitorVetEvidence">,
): CompetitorRisk {
  if (contact.competitorVet && contact.competitorVet !== "unknown") {
    return contact.competitorVet;
  }
  const row = vettingForHandle(contact.handle);
  return row?.risk ?? "unknown";
}

export function canOfferGiftedEsimForContact(
  contact: Pick<
    OutreachContact,
    | "handle"
    | "competitorVet"
    | "competitorVetEvidence"
    | "competitorBrandsFound"
  >,
  policy?: Pick<OutreachCompetitorVettingPolicy, "giftAllowedRisks">,
): {
  ok: boolean;
  risk: CompetitorRisk;
  message: string;
} {
  const allowed = policy?.giftAllowedRisks ?? ["clear", "caution"];
  const risk = resolveContactCompetitorVet(contact);
  const row = vettingForHandle(contact.handle);
  const evidence =
    contact.competitorVetEvidence.trim() ||
    row?.evidence ||
    (contact.competitorBrandsFound?.length
      ? `Brands noted: ${contact.competitorBrandsFound.join(", ")}`
      : "");

  if (risk === "blocked") {
    return {
      ok: false,
      risk,
      message: `Do not gift — competitor tie: ${evidence || "see CRM"}`,
    };
  }
  if (risk === "unknown") {
    return {
      ok: false,
      risk,
      message:
        evidence ||
        "Complete full travel-eSIM competitor search on IG + blog before gifting.",
    };
  }
  if (!allowed.includes(risk)) {
    return {
      ok: false,
      risk,
      message: `Risk "${risk}" is not allowed for gifted send by policy.`,
    };
  }
  if (risk === "caution") {
    return {
      ok: true,
      risk,
      message: `Proceed only if recent posts are clean: ${evidence}`,
    };
  }
  return { ok: true, risk, message: evidence || "Listed clear." };
}

export function canOfferGiftedEsim(handle: string): {
  ok: boolean;
  risk: CompetitorRisk;
  message: string;
} {
  const row = vettingForHandle(handle);
  if (!row) {
    return {
      ok: false,
      risk: "unknown",
      message:
        "No vetting on file — search IG + blog for any travel eSIM brand (Holafly, Airalo, Nomad, Saily, Ubigi, GigSky, Maya, Yesim, Jetpac, AloSIM, …) and #ad before gifting.",
    };
  }
  if (row.risk === "blocked") {
    return {
      ok: false,
      risk: "blocked",
      message: `Do not gift — competitor tie: ${row.evidence ?? "see notes"}`,
    };
  }
  if (row.risk === "caution") {
    return {
      ok: true,
      risk: "caution",
      message: `Proceed only if recent posts are clean: ${row.evidence ?? ""}`,
    };
  }
  if (row.risk === "unknown") {
    return {
      ok: false,
      risk: "unknown",
      message: row.evidence ?? "Complete full competitor search before gifting.",
    };
  }
  return { ok: true, risk: "clear", message: row.evidence ?? "Listed clear." };
}

export const IG_VETTING_STEPS = [
  "Open creator profile → use IG search on posts: paste igVettingSearchLine() or search each COMPETITOR_IG_HANDLES tag.",
  "Scan captions for #ad / sponsored + any travel eSIM brand (not only Holafly/Airalo).",
  "Open link in bio / blog — Ctrl+F for blogVettingSearchTerms() list.",
  "Blocked = any recent paid post, affiliate code, or “I use [brand] eSIM” for a competitor.",
  "Log in CRM notes: competitor_vet: clear|caution|blocked YYYY-MM-DD + brand if blocked.",
] as const;

export function instagramProfileSearchUrl(handle: string): string {
  const slug = handle.replace(/^@/, "");
  return `https://www.instagram.com/${slug}/`;
}

export function defaultOutreachCompetitorVettingPolicy(): OutreachCompetitorVettingPolicy {
  return {
    updatedAt: new Date().toISOString(),
    summary:
      "Before gifted eSIM or affiliate outreach, vet IG + blog for any rival travel eSIM brand (#ad, codes, @tags).",
    brands: [...COMPETITOR_ESIM_BRANDS],
    igHandles: [...COMPETITOR_IG_HANDLES],
    captionMarkers: [...COMPETITOR_CAPTION_MARKERS],
    igSearchLineShort: igVettingSearchLineShort(),
    blogSearchTerms: blogVettingSearchTerms(),
    steps: [...IG_VETTING_STEPS],
    giftAllowedRisks: ["clear", "caution"],
  };
}