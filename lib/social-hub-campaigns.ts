/**
 * Seasonal campaign drafts for Meta (FB/IG) and LinkedIn.
 * Status "approved" = ready to copy into Social Hub → Meta / LinkedIn.
 */

import {
  INSTAGRAM_LINK_IN_BIO,
  INSTAGRAM_NYE_UMRAH_BOOST_LINK,
  INSTAGRAM_NYE_UMRAH_POST_LINK,
  INSTAGRAM_NYE_UMRAH_REEL_LINK,
  INSTAGRAM_UMRAH_POST_LINK,
  instagramTrackedUrl,
} from "@/lib/instagram-links";
import { X_LINK_IN_BIO, X_NYE_UMRAH_POST_LINK, X_UMRAH_POST_LINK } from "@/lib/x-links";

export type CampaignPlatform = "meta" | "linkedin" | "x";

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
  "Fix @noorlinkesim bio link to the tracked Umrah URL in Social Hub → Instagram priority.",
  "Pick an approved draft — start with Instagram Double Down, then Umrah or US holiday.",
  "Copy the caption, then open Meta Business Suite composer (or Instagram).",
  "Attach a matching brand/destination image (hints listed on each card).",
  "Post the same image + caption on Instagram @noorlinkesim if Suite cross-post is not linked.",
  "Reply to comments within 24h — calm tone; point to the CTA link when helpful.",
] as const;

export const CAMPAIGN_DRAFTS: CampaignDraft[] = [
  // ——— Instagram double down (first sale from IG) ———
  {
    id: "ig-proof-first-sale-meta",
    campaign: "Instagram double down",
    topic: "First sale proof (soft)",
    platform: "meta",
    status: "approved",
    hook: "Real travelers are finding us on Instagram.",
    body: `Real travelers are finding NoorLink on Instagram.

If Umrah or Saudi is on your horizon, install your eSIM before you fly — maps and family chat should work when you land.

By Muslims, for Muslims · code INSIDER-UMRAH27 through 31 Mar 2027`,
    cta: `Umrah plans → ${INSTAGRAM_UMRAH_POST_LINK}`,
    hashtags: ["#Umrah", "#MuslimTravel", "#eSIM", "#NoorLink"],
    imageHint: "/images/ramadan-feature.webp",
    notes: "Post soon after updating bio link. No customer PII.",
  },
  {
    id: "ig-muslim-founded-meta",
    campaign: "Instagram double down",
    topic: "Muslim-founded brand",
    platform: "meta",
    status: "approved",
    hook: "Travel eSIM built by Muslims, for Muslims.",
    body: `NoorLink is travel eSIM built by Muslims, for Muslims.

Hajj & Umrah plans for Makkah and Madinah — hotspot included, install at home on Wi‑Fi.

10% off pilgrimage plans · INSIDER-UMRAH27`,
    cta: `Link in bio → ${INSTAGRAM_LINK_IN_BIO}`,
    hashtags: ["#Umrah", "#Hajj", "#eSIM", "#NoorLink"],
    imageHint: "/images/hero.jpg",
  },
  {
    id: "ig-saudi-install-meta",
    campaign: "Instagram double down",
    topic: "Saudi data before you fly",
    platform: "meta",
    status: "approved",
    hook: "Saudi Arabia trip? Decide data before departure.",
    body: `Saudi Arabia trip? Decide data before departure.

Pick a plan that fits your days in the Kingdom, install on home Wi‑Fi, and land with maps ready.

Our most common pick: short-stay 3GB-style plans for Umrah — browse Hajj & Umrah for tiers.`,
    cta: `Plans → ${INSTAGRAM_UMRAH_POST_LINK}`,
    hashtags: ["#SaudiArabia", "#Umrah", "#TravelTips", "#NoorLink"],
    imageHint: "/images/sim-card.jpg",
    notes: "Mirrors first IG sale path (Saudi short plan) without naming the order.",
  },
  {
    id: "x-muslim-founded-umrah",
    campaign: "X — Umrah",
    topic: "Muslim-founded · short post",
    platform: "x",
    status: "approved",
    hook: "Umrah soon? Install eSIM before you fly.",
    body: `Umrah soon? Install your NoorLink eSIM on home Wi‑Fi before you fly — By Muslims, for Muslims. Hajj & Umrah plans · hotspot included. INSIDER-UMRAH27`,
    cta: X_UMRAH_POST_LINK,
    hashtags: ["#Umrah", "#eSIM", "#NoorLink"],
    imageHint: "/images/ramadan-feature.webp",
    notes: `Bio link: ${X_LINK_IN_BIO}`,
  },
  // ——— NYE 12h · Umrah (social only · max $10 boost) ———
  {
    id: "nye-umrah-spiritual-post-meta",
    campaign: "NYE 12h · Umrah",
    topic: "Spiritual — feed post",
    platform: "meta",
    status: "approved",
    hook: "As the year turns — ease on the path to Umrah.",
    body: `As the year turns, may those called to Umrah find ease on the path.

Between home and ihram is travel: flights, family, and the quiet logistics that are gentler when they are settled before you fly.

Install your NoorLink eSIM on home Wi‑Fi before departure — maps and messages ready when you land.

Hajj & Umrah plans · hotspot included
10% off · INSIDER-UMRAH27 (through 31 Mar 2027)
Made by Muslims, for Muslims`,
    cta: `Prepare before you fly → ${INSTAGRAM_NYE_UMRAH_POST_LINK}`,
    hashtags: ["#Umrah", "#NoorLink"],
    imageHint: "/images/pilgrimage/pilgrim-preparation.webp",
    notes:
      "Feed twin for Reel. Boost the REEL up to $10 (not this post unless Reel underperforms). Image fallback: /images/ramadan-feature.webp",
  },
  {
    id: "nye-umrah-spiritual-reel-meta",
    campaign: "NYE 12h · Umrah",
    topic: "Spiritual — Reel (boost this)",
    platform: "meta",
    status: "approved",
    hook: "Reel · journey before ihram",
    body: `ON-SCREEN (5 cards, ~6s each — use brand images, calm instrumental or no audio):

1. “Umrah on your heart this new year?” → /images/pilgrimage/pilgrim-preparation.webp
2. “Between home and ihram is travel.” → /images/traveler.jpg
3. “Settle small things before you fly.” → /images/sim-card.jpg
4. “Maps ready when you land.” → /images/pilgrimage/makkah-haram.webp
5. “Install at home on Wi‑Fi · INSIDER-UMRAH27” → /images/ramadan-feature.webp

CAPTION (paste below Reel):
As the year turns, may those called to Umrah find ease on the path.

Between home and ihram is travel — settle data at home on Wi‑Fi before departure.

Hajj & Umrah plans · hotspot · 10% INSIDER-UMRAH27
Made by Muslims, for Muslims`,
    cta: `Link in caption → ${INSTAGRAM_NYE_UMRAH_REEL_LINK}
Boost destination URL → ${INSTAGRAM_NYE_UMRAH_BOOST_LINK}`,
    hashtags: ["#Umrah", "#NoorLink"],
    imageHint: "/images/pilgrimage/pilgrim-preparation.webp",
    notes:
      "Build in Instagram Reels (photo sequence) or CapCut. Boost max $10 · end midnight PT. Full shot list: content/social/nye-umrah-12h-launch.md",
  },
  {
    id: "nye-umrah-spiritual-x",
    campaign: "NYE 12h · Umrah",
    topic: "Spiritual — X post",
    platform: "x",
    status: "approved",
    hook: "As the year turns — ease on the path to Umrah.",
    body: `As the year turns, may those called to Umrah find ease on the path.

Between home and ihram is travel — install your NoorLink eSIM on home Wi‑Fi before you fly.

Hajj & Umrah plans · hotspot · INSIDER-UMRAH27 (10% through 31 Mar 2027)
Made by Muslims, for Muslims`,
    cta: X_NYE_UMRAH_POST_LINK,
    hashtags: ["#Umrah", "#NoorLink"],
    imageHint: "/images/pilgrimage/pilgrim-preparation.webp",
    notes: "Attach pilgrim-preparation or ramadan-feature image. One post — same window as IG.",
  },
  {
    id: "nye-umrah-spiritual-linkedin",
    campaign: "NYE 12h · Umrah",
    topic: "Spiritual — LinkedIn",
    platform: "linkedin",
    status: "approved",
    hook: "A quieter kind of new-year travel prep.",
    body: `As the year turns, many families are thinking about Umrah — not only the spiritual journey, but the practical one between home and ihram.

Flights, coordination, and connectivity are gentler when they are settled before departure. Installing a travel eSIM on home Wi‑Fi means maps and messages are ready when you land.

NoorLink Hajj & Umrah plans include hotspot for family coordination. Insider code INSIDER-UMRAH27 — 10% off through 31 Mar 2027.`,
    cta: INSTAGRAM_NYE_UMRAH_POST_LINK,
    hashtags: ["#Umrah", "#Travel", "#NoorLink"],
    imageHint: "/images/pilgrimage/pilgrim-preparation.webp",
    notes: "Same image as Meta feed. LinkedIn accepts long URLs in post body.",
  },
  {
    id: "ig-story-bio-meta",
    campaign: "Instagram double down",
    topic: "Story — link in bio",
    platform: "meta",
    status: "approved",
    hook: "Tap link in bio for Umrah eSIM.",
    body: `Umrah season · install before you fly

Tap link in bio
Code INSIDER-UMRAH27 · 10% off`,
    cta: `Bio URL (paste in link sticker): ${INSTAGRAM_LINK_IN_BIO}`,
    hashtags: ["#Umrah", "#NoorLink"],
    imageHint: "/images/logo-profile.png",
    notes: "Story frame text — keep under 3 lines; sticker uses bio URL above.",
  },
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
    cta: `Hajj & Umrah plans → ${INSTAGRAM_UMRAH_POST_LINK}`,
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
    cta: INSTAGRAM_UMRAH_POST_LINK,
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
    cta: `Umrah help → ${instagramTrackedUrl("/help/umrah-esim-before-you-fly", "umrah_season", { utm_content: "help_umrah" })}`,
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
    cta: INSTAGRAM_UMRAH_POST_LINK,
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
