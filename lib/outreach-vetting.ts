/**
 * Creator vetting before gifted eSIM / paid collab — avoid active competitor eSIM promos.
 */

export type CompetitorRisk = "clear" | "unknown" | "caution" | "blocked";

export const COMPETITOR_ESIM_BRANDS = [
  "holafly",
  "airalo",
  "nomad",
  "saily",
  "ubigi",
  "gigsky",
  "maya mobile",
  "mint mobile",
  "flexiroam",
  "keepgo",
  "simlocal",
  "jetpac",
  "yesim",
] as const;

/** IG handles to search on their profile / posts */
export const COMPETITOR_IG_HANDLES = [
  "@holafly_esim",
  "@holafly",
  "@airalo",
  "@nomad",
  "@sailyesim",
] as const;

export const COMPETITOR_CAPTION_MARKERS = [
  "#ad",
  "#publicidad",
  "#holafly",
  "#airalo",
  "holaflycreator",
  "airalopartner",
  "in collaboration with @holafly",
  "partnered with @airalo",
  "use my code",
  "discount code",
] as const;

export type CreatorVettingRecord = {
  handle: string;
  risk: CompetitorRisk;
  evidence?: string;
  checkedAt?: string; // ISO date
  source?: string;
};

/**
 * Known vetting from public web/blog (refresh before large gifts).
 * blocked = active competitor affiliate/sponsored; caution = old mention only.
 */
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
    evidence: "No Holafly/Airalo promo found in public search (Dec 2025); nano Umrah/travel.",
    checkedAt: "2025-12-30",
  },
  {
    handle: "@muslimsgotravel",
    risk: "unknown",
    evidence: "No confirmed Holafly/Airalo post in Modash sample; verify IG search before gift.",
    checkedAt: "2025-12-30",
  },
  {
    handle: "@lifewithhadz",
    risk: "unknown",
    evidence: "Prior IG DM sent; run IG search for @holafly_esim / #ad before second gift.",
  },
  {
    handle: "@herquesting",
    risk: "unknown",
    evidence: "Email outreach only; vet IG before gifted eSIM.",
  },
  {
    handle: "@thewanderingquinn",
    risk: "unknown",
    evidence: "Email outreach only; vet IG before gifted eSIM.",
  },
  {
    handle: "@the.wanderlust.women",
    risk: "unknown",
    evidence: "Email outreach only; vet IG before gifted eSIM.",
  },
];

export function vettingForHandle(handle: string): CreatorVettingRecord | undefined {
  const norm = handle.startsWith("@") ? handle.toLowerCase() : `@${handle.toLowerCase()}`;
  return KNOWN_CREATOR_VETTING.find((r) => r.handle.toLowerCase() === norm);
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
        "No vetting on file — search their IG for @holafly_esim, @airalo, #ad + esim before gifting.",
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
      message: row.evidence ?? "Complete IG profile search before gifting.",
    };
  }
  return { ok: true, risk: "clear", message: row.evidence ?? "Listed clear." };
}

/** Staff checklist (Instagram app or web) */
export const IG_VETTING_STEPS = [
  "Open creator profile → search posts for @holafly_esim, @airalo, Holafly, Airalo.",
  "Check captions for #ad, #holafly, #airalo, “in collaboration with”, discount codes for eSIM brands.",
  "Open their blog / link in bio — search page for Holafly, Airalo, Nomad, Saily.",
  "If blocked: comments only (no gift DM) or skip; if clear: gifted eSIM DM OK.",
  "Log result in Creator outreach notes: competitor_vet: clear|caution|blocked + date.",
] as const;

export function instagramProfileSearchUrl(handle: string): string {
  const slug = handle.replace(/^@/, "");
  return `https://www.instagram.com/${slug}/`;
}