export const NOORLINK_SOCIAL = {
  instagram: "https://www.instagram.com/noorlinkesim/",
  facebookPage: "https://www.facebook.com/profile.php?id=61593708492331",
  website: "https://noorlink.co",
  destinations: "https://noorlink.co/destinations",
  supportEmail: "support@noorlink.co",
} as const;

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

export const SOCIAL_POST_WORKFLOW = [
  "Upload partner photos or videos in the Media library (or pick a brand asset below).",
  "Copy an approved campaign draft (Umrah or US holiday) or a caption template.",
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

→ noorlink.co/hajj-umrah?promo=INSIDER-UMRAH27

#Umrah #eSIM #NoorLink`,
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
  {
    id: "fall_umrah_prep",
    label: "Fall Umrah prep (Sep)",
    text: `Planning Umrah this fall or winter?

One calm habit that saves a lot of stress: install your eSIM at home — not in the Jeddah queue.

• Saudi data ready when you land
• Maps, WhatsApp, and group chats without roaming surprises
• Hotspot included for travel companions

Start with a pilgrimage plan → noorlink.co/hajj-umrah

#Umrah #Hajj #eSIM #NoorLink #InstallBeforeYouFly`,
  },
] as const;

export const SOCIAL_KEY_LINKS = [
  { label: "Homepage", url: NOORLINK_SOCIAL.website },
  { label: "Destinations (main CTA)", url: NOORLINK_SOCIAL.destinations },
  { label: "Support", url: `${NOORLINK_SOCIAL.website}/support` },
  { label: "FAQ", url: `${NOORLINK_SOCIAL.website}/faq` },
  {
    label: "Umrah & Hajj (+ promo)",
    url: `${NOORLINK_SOCIAL.website}/hajj-umrah?promo=INSIDER-UMRAH27`,
  },
  {
    label: "USA plans (+ holiday promo)",
    url: `${NOORLINK_SOCIAL.website}/plans/usa?promo=INSIDER-DEC26`,
  },
  {
    label: "NYC arrival guide",
    url: `${NOORLINK_SOCIAL.website}/guides/nyc`,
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
  instagramBio: `Stay connected abroad — travel eSIM
Hajj & Umrah · 190+ destinations
Install before you fly`,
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
] as const;
