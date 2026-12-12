/**
 * Seasonal campaign drafts for Meta (FB/IG) and LinkedIn.
 * Status "approved" = ready to copy into Social Hub → Meta / LinkedIn.
 */

export type CampaignPlatform = "meta" | "linkedin";

export type CampaignDraftStatus = "review" | "approved" | "posted";

export type CampaignDraft = {
  id: string;
  campaign: string;
  topic: string;
  platform: CampaignPlatform;
  status: CampaignDraftStatus;
  hook: string;
  body: string;
  cta: string;
  hashtags: string[];
  /** Suggested image path under /public */
  imageHint?: string;
  notes?: string;
};

export const CAMPAIGN_DRAFT_STATUS_LABELS: Record<
  CampaignDraftStatus,
  string
> = {
  review: "For review",
  approved: "Approved — ready to post",
  posted: "Posted",
};

export const CAMPAIGN_POST_WORKFLOW = [
  "Pick an approved Umrah or US holiday draft below.",
  "Copy the caption, then open Meta Business Suite composer (or Instagram).",
  "Attach a matching brand/destination image (hints listed on each card).",
  "Post the same image + caption on Instagram @noorlinkesim if Suite cross-post is not linked.",
  "Reply to comments within 24h — calm tone; point to the CTA link when helpful.",
] as const;

export const CAMPAIGN_DRAFTS: CampaignDraft[] = [
  // ——— Umrah season ———
  {
    id: "umrah-install-meta",
    campaign: "Umrah season",
    topic: "Install before Umrah",
    platform: "meta",
    status: "approved",
    hook: "Umrah days move fast. Connectivity should not be the hard part.",
    body: `Umrah days move fast. Connectivity should not be the hard part.

Before you fly to Jeddah or Madinah:
• Confirm your phone is unlocked and eSIM-ready
• Choose a Makkah & Madinah plan with hotspot
• Install on home Wi‑Fi — not in the airport queue

Code INSIDER-UMRAH27 · 10% off pilgrimage plans through 31 Mar 2027`,
    cta: "Hajj & Umrah plans → noorlink.co/hajj-umrah?promo=INSIDER-UMRAH27",
    hashtags: ["#Umrah", "#TravelTips", "#eSIM", "#NoorLink"],
    imageHint: "/images/ramadan-feature.webp",
    notes: "Pair with pilgrimage feature image; keep tone respectful.",
  },
  {
    id: "umrah-install-linkedin",
    campaign: "Umrah season",
    topic: "Install before Umrah",
    platform: "linkedin",
    status: "approved",
    hook: "Pilgrimage travel rewards quiet preparation.",
    body: `Pilgrimage travel rewards quiet preparation.

For Umrah, the practical checklist is short: compatible phone, a plan with hotspot for family coordination, and install before you fly so maps work when hotel Wi‑Fi does not.

NoorLink’s Hajj & Umrah plans are built for Makkah and Madinah — Insider code INSIDER-UMRAH27 for 10% off through 31 Mar 2027.`,
    cta: "https://noorlink.co/hajj-umrah?promo=INSIDER-UMRAH27",
    hashtags: ["#Umrah", "#BusinessTravel", "#TravelTech", "#NoorLink"],
    imageHint: "/images/ramadan-feature.webp",
  },
  {
    id: "umrah-dual-line-meta",
    campaign: "Umrah season",
    topic: "Dual line for OTP + maps",
    platform: "meta",
    status: "approved",
    hook: "Keep your home number for bank codes.",
    body: `Keep your home number for bank codes.
Use the travel eSIM for maps and group chats around the Haramain.

That dual-line setup is what most families wish they had decided before departure.

Install at home. Test Maps once. Then fly.`,
    cta: "Umrah help → noorlink.co/help/umrah-esim-before-you-fly",
    hashtags: ["#Umrah", "#TravelTips", "#NoorLink"],
    imageHint: "/images/sim-card.jpg",
  },
  {
    id: "umrah-hotspot-meta",
    campaign: "Umrah season",
    topic: "Hotspot for the family",
    platform: "meta",
    status: "approved",
    hook: "Traveling with family for Umrah?",
    body: `Traveling with family for Umrah?

One plan with hotspot can keep more than one phone online for maps and meeting points — without everyone hunting airport SIMs.

Check Hajj & Umrah plans · code INSIDER-UMRAH27`,
    cta: "noorlink.co/hajj-umrah?promo=INSIDER-UMRAH27",
    hashtags: ["#Umrah", "#FamilyTravel", "#eSIM", "#NoorLink"],
    imageHint: "/images/traveler.jpg",
  },
  // ——— US holiday inbound ———
  {
    id: "us-holiday-opener-meta",
    campaign: "US holiday inbound",
    topic: "Holiday arrival opener",
    platform: "meta",
    status: "approved",
    hook: "Holiday trips into the US get easier when the first two hours are already decided.",
    body: `Holiday trips into the US get easier when the first two hours are already decided.

Before you fly:
• ESTA or visa sorted
• Card + a little USD
• Airport → hotel plan
• Phone data ready (travel eSIM)

USA plans · code INSIDER-DEC26 through 31 Dec 2026`,
    cta: "USA plans → noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#USTravel", "#HolidayTravel", "#eSIM", "#NoorLink"],
    imageHint: "/images/destinations/usa.webp",
    notes: "Audience: EU / Middle East / UK / Gulf inbound visitors.",
  },
  {
    id: "us-holiday-opener-linkedin",
    campaign: "US holiday inbound",
    topic: "Holiday arrival opener",
    platform: "linkedin",
    status: "approved",
    hook: "Inbound holiday travel to the US is logistics-heavy.",
    body: `Inbound holiday travel to the US is logistics-heavy: entry, payments, airport exit, and whether maps work when you leave free Wi‑Fi.

A short pre-departure checklist beats improvising at JFK or LAX — especially for visitors from Europe, the Middle East, and the UK.

NoorLink USA eSIM · Insider code INSIDER-DEC26 (10% off through 31 Dec 2026). Install before you fly.`,
    cta: "https://noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#BusinessTravel", "#USTravel", "#HolidayTravel", "#NoorLink"],
    imageHint: "/images/destinations/usa.webp",
  },
  {
    id: "us-holiday-nyc-meta",
    campaign: "US holiday inbound",
    topic: "NYC holiday week",
    platform: "meta",
    status: "approved",
    hook: "NYC in December: cold air, busy terminals, and rideshare that needs data.",
    body: `NYC in December: cold air, busy terminals, and rideshare that needs data.

Save the arrival guide for departure week — not for the boarding queue.
Then open USA plans so Uber and maps work when you land.`,
    cta: "NYC guide → noorlink.co/guides/nyc · USA plans → noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#NYC", "#HolidayTravel", "#TravelTips", "#NoorLink"],
    imageHint: "/images/destinations/usa.webp",
  },
  {
    id: "us-holiday-nyc-linkedin",
    campaign: "US holiday inbound",
    topic: "NYC holiday week",
    platform: "linkedin",
    status: "approved",
    hook: "New York holiday arrivals are front-loaded stress.",
    body: `New York holiday arrivals are front-loaded stress: immigration, Ground Transportation, and whether your phone has a working data line.

Use the NYC arrival guide for the first two hours, then a USA travel eSIM installed at home.

Practical inbound series from NoorLink.`,
    cta: "https://noorlink.co/guides/nyc · https://noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#NYC", "#HolidayTravel", "#TravelTips", "#NoorLink"],
    imageHint: "/images/destinations/usa.webp",
  },
  {
    id: "us-holiday-dual-meta",
    campaign: "US holiday inbound",
    topic: "Dual line for visitors",
    platform: "meta",
    status: "approved",
    hook: "Visiting the US for the holidays?",
    body: `Visiting the US for the holidays?

Keep your home number for bank texts.
Use a USA travel eSIM for maps, Uber, and messaging data.

Install on Wi‑Fi before you fly · INSIDER-DEC26`,
    cta: "noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#USTravel", "#eSIM", "#TravelTips", "#NoorLink"],
    imageHint: "/images/sim-card.jpg",
  },
  {
    id: "us-holiday-close-meta",
    campaign: "US holiday inbound",
    topic: "Year-end close",
    platform: "meta",
    status: "approved",
    hook: "A quiet gift to your future self: data ready before the holiday flight.",
    body: `A quiet gift to your future self: data ready before the holiday flight.

USA eSIM plans · install before you fly · code INSIDER-DEC26 through 31 Dec 2026`,
    cta: "noorlink.co/plans/usa?promo=INSIDER-DEC26",
    hashtags: ["#HolidayTravel", "#eSIM", "#NoorLink"],
    imageHint: "/images/og.jpg",
  },
];

export function formatCampaignPost(draft: CampaignDraft): string {
  const tags = draft.hashtags.join(" ");
  return `${draft.body}

${draft.cta}

${tags}`.trim();
}

export function campaignDraftsByCampaign(): {
  campaign: string;
  topics: { topic: string; drafts: CampaignDraft[] }[];
}[] {
  const campaignMap = new Map<string, Map<string, CampaignDraft[]>>();
  for (const draft of CAMPAIGN_DRAFTS) {
    const topics =
      campaignMap.get(draft.campaign) ?? new Map<string, CampaignDraft[]>();
    const list = topics.get(draft.topic) ?? [];
    list.push(draft);
    topics.set(draft.topic, list);
    campaignMap.set(draft.campaign, topics);
  }
  return Array.from(campaignMap.entries()).map(([campaign, topics]) => ({
    campaign,
    topics: Array.from(topics.entries()).map(([topic, drafts]) => ({
      topic,
      drafts,
    })),
  }));
}
