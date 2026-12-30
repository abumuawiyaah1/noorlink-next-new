export type OutreachPlatform =
  | "instagram"
  | "x"
  | "tiktok"
  | "youtube"
  | "email"
  | "other";

export type OutreachWave = "1" | "2" | "3" | "search";

export type OutreachStatus =
  | "to_contact"
  | "messaged"
  | "replied"
  | "gifted"
  | "posted"
  | "closed";

/** Rival travel-eSIM promo risk before gifted eSIM / affiliate offer */
export type CompetitorVetRisk = "clear" | "unknown" | "caution" | "blocked";

export type OutreachContact = {
  id: string;
  name: string;
  handle: string;
  email: string;
  platform: OutreachPlatform;
  profileUrl: string;
  contentUrl: string;
  wave: OutreachWave;
  status: OutreachStatus;
  messageSent: string;
  promoCode: string;
  notes: string;
  contactedAt: string;
  repliedAt: string;
  lastEmailAt: string;
  lastEmailSubject: string;
  competitorVet: CompetitorVetRisk;
  competitorVetAt: string;
  competitorVetEvidence: string;
  competitorBrandsFound: string[];
  createdAt: string;
  updatedAt: string;
};

/** Stored in outreach databank (R2) — enforced on gifted email send */
export type OutreachCompetitorVettingPolicy = {
  updatedAt: string;
  summary: string;
  brands: string[];
  igHandles: string[];
  captionMarkers: string[];
  igSearchLineShort: string;
  blogSearchTerms: string;
  steps: string[];
  /** Only these risks may receive gifted_collab via API send */
  giftAllowedRisks: CompetitorVetRisk[];
};

export type OutreachManifest = {
  version: 2;
  competitorVetting: OutreachCompetitorVettingPolicy;
  contacts: OutreachContact[];
};

export type OutreachManifestV1 = {
  version: 1;
  contacts: Omit<
    OutreachContact,
    | "competitorVet"
    | "competitorVetAt"
    | "competitorVetEvidence"
    | "competitorBrandsFound"
  >[];
};

export const COMPETITOR_VET_LABELS: Record<CompetitorVetRisk, string> = {
  clear: "Clear — gift OK",
  unknown: "Unknown — vet first",
  caution: "Caution — review posts",
  blocked: "Blocked — no gift",
};

export const OUTREACH_STATUS_LABELS: Record<OutreachStatus, string> = {
  to_contact: "To contact",
  messaged: "Messaged",
  replied: "Replied",
  gifted: "Gifted",
  posted: "Posted",
  closed: "Closed",
};

export const OUTREACH_PLATFORM_LABELS: Record<OutreachPlatform, string> = {
  instagram: "Instagram",
  x: "X",
  tiktok: "TikTok",
  youtube: "YouTube",
  email: "Email",
  other: "Other",
};

export const OUTREACH_WAVE_LABELS: Record<OutreachWave, string> = {
  "1": "Wave 1",
  "2": "Wave 2",
  "3": "Wave 3",
  search: "Search find",
};
