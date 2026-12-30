import {
  INSTAGRAM_LINK_IN_BIO,
  INSTAGRAM_DESTINATIONS_LINK,
  INSTAGRAM_UMRAH_POST_LINK,
  INSTAGRAM_USA_LINK,
  instagramTrackedUrl,
} from "@/lib/instagram-links";
import {
  NOORLINK_X_PROFILE_URL,
  X_DESTINATIONS_LINK,
  X_LINK_IN_BIO,
  X_UMRAH_POST_LINK,
  xTrackedUrl,
} from "@/lib/x-links";

export {
  INSTAGRAM_LINK_IN_BIO,
  INSTAGRAM_DESTINATIONS_LINK,
  INSTAGRAM_UMRAH_POST_LINK,
  INSTAGRAM_USA_LINK,
  instagramTrackedUrl,
} from "@/lib/instagram-links";

export {
  NOORLINK_X_PROFILE_URL,
  X_LINK_IN_BIO,
  X_DESTINATIONS_LINK,
  X_UMRAH_POST_LINK,
  xTrackedUrl,
} from "@/lib/x-links";

export const NOORLINK_SOCIAL = {
  instagram: "https://www.instagram.com/noorlinkesim/",
  x: NOORLINK_X_PROFILE_URL,
  facebookPage: "https://www.facebook.com/profile.php?id=61593708492331",
  website: "https://noorlink.co",
  destinations: "https://noorlink.co/destinations",
  supportEmail: "support@noorlink.co",
} as const;

export const X_POST_WORKFLOW = [
  "Set profile website to X_LINK_IN_BIO (tracked Umrah URL — not bare noorlink.co).",
  "Pin a post or keep bio line: By Muslims, for Muslims · install before you fly.",
  "Repurpose Instagram Double Down copy — shorten for X (link in reply or bio if over 280 chars).",
  "Use X_UMRAH_POST_LINK in the post URL card when sharing Umrah content.",
  "Replies within 24h; INSIDER-UMRAH27 when they ask for a code.",
] as const;

export const SOCIAL_QUICK_LINKS = [
  {
    href: "https://business.facebook.com/latest/composer/",
    title: "Create post (Business Suite)",
    body: "Best place to post to the NoorLink Facebook Page. Add Instagram here once Business linking works.",
    cta: "Open composer",
  },
  {
    href: "https://business.facebook.com/",
    title: "Meta Business Suite",
    body: "Page insights, scheduled posts, and inbox for your Facebook Page.",
    cta: "Open Suite",
  },
  {
    href: NOORLINK_SOCIAL.instagram,
    title: "Instagram — @noorlinkesim",
    body: "Post photos and reels from the app or instagram.com while IG is not linked in Suite.",
    cta: "Open Instagram",
  },
  {
    href: NOORLINK_SOCIAL.x,
    title: "X — @noorlinkesim",
    body: "Short posts, replies, and Umrah tips. Use tracked links from Social Hub → X.",
    cta: "Open X profile",
  },
  {
    href: "https://x.com/compose/post",
    title: "X — compose post",
    body: "Draft a post; paste caption from campaign drafts and add the tracked Umrah link.",
    cta: "New post",
  },
  {
    href: NOORLINK_SOCIAL.facebookPage,
    title: "Facebook Page — NoorLink",
    body: "View the live Page, comments, and public profile.",
    cta: "Open Page",
  },
  {
    href: "https://accountscenter.facebook.com/profiles",
    title: "Accounts Center",
    body: "Confirm Facebook, Instagram, and Page are connected under one Meta login.",
    cta: "Open Accounts Center",
  },
] as const;

export const INSTAGRAM_DOUBLE_DOWN_WORKFLOW = [
  "Update @noorlinkesim bio link to the tracked Umrah URL below (not the bare homepage).",
  "Paste the refreshed Instagram bio copy (Muslim-founded + install before you fly).",
  "Post #1 from Instagram Double Down drafts (proof + Umrah) — same caption on Facebook.",
  "Story: “Link in bio” sticker → same tracked URL; optional poll “Installing before you fly?”",
  "Reply to DMs/comments within 24h; use INSIDER-UMRAH27 when they ask for a code.",
] as const;

export const SOCIAL_POST_WORKFLOW = [
  "Fix Instagram bio link first (tracked Umrah URL in Social Hub → Instagram priority).",
  "Upload partner photos or videos in the Media library (or pick a brand asset below).",
  "Copy an approved campaign draft (start with Instagram Double Down, then Umrah or US holiday).",
  "Post to Facebook via Business Suite composer (or the Page timeline).",
  "Post the same image + caption on Instagram (@noorlinkesim) until cross-posting is linked.",
  "Reply to comments within 24h — calm, practical tone; point to the campaign CTA when helpful.",
] as const;

export const SOCIAL_CAPTION_TEMPLATES = [
  {
    id: "intro",
    label: "Brand intro",
    text: `Stay connected abroad — without swapping SIMs.

NoorLink eSIM covers 190+ destinations.
Install before you fly, land ready to go.

→ noorlink.co/destinations

#eSIM #TravelTech #StayConnected #NoorLink`,
  },
  {
    id: "destination",
    label: "Destination spotlight",
    text: `Heading to [destination]? Install your eSIM before you fly.

• 190+ destinations on NoorLink
• QR by email — install at home
• Hotspot included on every plan

Browse plans → noorlink.co/destinations

#eSIM #Travel #NoorLink`,
  },
  {
    id: "umrah",
    label: "Umrah season (promo)",
    text: `Umrah days move fast. Connectivity should not be the hard part.

Before you fly:
• Phone unlocked + eSIM-ready
• Makkah & Madinah plan with hotspot
• Install on home Wi‑Fi

Code INSIDER-UMRAH27 · 10% off through 31 Mar 2027

→ ${INSTAGRAM_UMRAH_POST_LINK}

#Umrah #eSIM #NoorLink #MuslimTravel`,
  },
  {
    id: "ig-first-sale",
    label: "IG proof — first sale",
    text: `Real travelers are finding NoorLink on Instagram.

If Umrah or Saudi is on your horizon, install your eSIM before you fly — maps and family chat should work when you land.

By Muslims, for Muslims · code INSIDER-UMRAH27

→ ${INSTAGRAM_UMRAH_POST_LINK}

#Umrah #eSIM #NoorLink #MuslimTravel`,
  },
  {
    id: "ig-muslim-founded",
    label: "Muslim-founded Umrah",
    text: `NoorLink is travel eSIM built by Muslims, for Muslims.

Hajj & Umrah plans for Makkah and Madinah — hotspot included, install at home on Wi‑Fi.

10% off · INSIDER-UMRAH27 through 31 Mar 2027

→ ${INSTAGRAM_UMRAH_POST_LINK}

#Umrah #Hajj #eSIM #NoorLink`,
  },
  {
    id: "us-holiday",
    label: "US holiday inbound (promo)",
    text: `Visiting the US for the holidays?

Decide entry, airport exit, and phone data before you fly.
USA eSIM keeps maps and rideshare working when airport Wi‑Fi ends.

Code INSIDER-DEC26 · 10% off through 31 Dec 2026

→ noorlink.co/plans/usa?promo=INSIDER-DEC26
NYC arrival guide → noorlink.co/guides/nyc

#USTravel #HolidayTravel #eSIM #NoorLink`,
  },
] as const;

export const SOCIAL_KEY_LINKS = [
  {
    label: "Instagram link in bio (tracked — use this)",
    url: INSTAGRAM_LINK_IN_BIO,
  },
  {
    label: "Instagram feed — Umrah post CTA",
    url: INSTAGRAM_UMRAH_POST_LINK,
  },
  {
    label: "Destinations (IG tracked)",
    url: INSTAGRAM_DESTINATIONS_LINK,
  },
  { label: "Homepage", url: NOORLINK_SOCIAL.website },
  { label: "Support", url: `${NOORLINK_SOCIAL.website}/support` },
  { label: "FAQ", url: `${NOORLINK_SOCIAL.website}/faq` },
  {
    label: "USA plans (IG tracked + holiday promo)",
    url: INSTAGRAM_USA_LINK,
  },
  {
    label: "NYC arrival guide",
    url: instagramTrackedUrl("/guides/nyc", "organic_post", {
      utm_content: "nyc_guide",
    }),
  },
  { label: "Insider newsletter", url: `${NOORLINK_SOCIAL.website}/newsletter` },
] as const;

export const SOCIAL_HASHTAGS = [
  "#eSIM",
  "#TravelTech",
  "#StayConnected",
  "#NoorLink",
  "#Travel",
  "#DigitalNomad",
] as const;

export const SOCIAL_BRAND_ASSETS = [
  {
    path: "/images/logo-profile.png",
    label: "Profile avatar (IG / FB)",
    note: "Square, circle-safe icon for profile photos.",
  },
  {
    path: "/images/logo.png",
    label: "Full logo",
    note: "Wordmark + icon for stories or graphics.",
  },
  {
    path: "/images/og.jpg",
    label: "Share image (1200×630)",
    note: "Link previews and Facebook share cards.",
  },
  {
    path: "/images/traveler.jpg",
    label: "Travel hero photo",
    note: "Lifestyle post background.",
  },
  {
    path: "/images/sim-card.jpg",
    label: "eSIM product photo",
    note: "Product-focused posts.",
  },
  {
    path: "/images/hero.jpg",
    label: "Brand hero",
    note: "Teal travel scene from the site.",
  },
] as const;

export const SOCIAL_PROFILE_COPY = {
  instagramBio: `Travel eSIM · Hajj & Umrah
By Muslims, for Muslims
190+ destinations · install before you fly`,
  instagramBioLinkNote:
    "Set the single bio link to INSTAGRAM_LINK_IN_BIO (Umrah + promo + ig/social UTMs). Do not use bare noorlink.co — we lose campaign credit in admin.",
  xBio: `Travel eSIM · Hajj & Umrah · By Muslims, for Muslims · 190+ destinations`,
  xBioLinkNote:
    "Profile website / pinned link → X_LINK_IN_BIO (utm_source=x). Confirm handle in lib/x-links.ts if not @noorlinkesim.",
  facebookBio: `Travel eSIM for 190+ countries. Install before you fly. Hajj & Umrah coverage for Makkah and Madinah.`,
  facebookAbout: `NoorLink is a travel eSIM for people who need data that works when they land.

Install before you fly. Get a QR by email. Stay connected in 190+ destinations — including Hajj and Umrah plans for Makkah and Madinah.

We sell under our own brand. Support is on WhatsApp and email when something goes wrong.

Shop plans: https://noorlink.co/destinations
Hajj & Umrah: https://noorlink.co/hajj-umrah
Support: support@noorlink.co · WhatsApp 718-472-9390`,
  linkedinAbout: `NoorLink is a travel eSIM for people who need data that works when they land. Install before you fly. 190+ destinations, including Hajj and Umrah coverage for Makkah and Madinah. Practical support when something goes wrong.`,
  websiteLine: "noorlink.co",
  category: "Telecommunication company",
} as const;

export const SOCIAL_FOOTER_PROFILES = [
  {
    href: NOORLINK_SOCIAL.instagram,
    label: "NoorLink on Instagram",
    shortLabel: "Instagram",
    network: "instagram" as const,
  },
  {
    href: NOORLINK_SOCIAL.facebookPage,
    label: "NoorLink on Facebook",
    shortLabel: "Facebook",
    network: "facebook" as const,
  },
  {
    href: NOORLINK_SOCIAL.x,
    label: "NoorLink on X",
    shortLabel: "X",
    network: "x" as const,
  },
] as const;
