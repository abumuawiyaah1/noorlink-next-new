export type CompareRow = {
  label: string;
  left: string;
  right: string;
  noorlink?: string;
};

export type CompareFaq = {
  question: string;
  answer: string;
};

export type ComparePage = {
  slug: string;
  kicker: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  lastReviewed: string;
  leftName: string;
  rightName: string;
  verdict: string;
  rows: CompareRow[];
  chooseLeftTitle: string;
  chooseLeft: string[];
  chooseRightTitle: string;
  chooseRight: string[];
  noorlinkCallout?: {
    title: string;
    body: string;
    points: string[];
  };
  faqs: CompareFaq[];
  featuredHubs: { slug: string; label: string }[];
};

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: "noorlink-vs-airalo",
    kicker: "eSIM comparison",
    title: "NoorLink vs Airalo",
    metaTitle: "NoorLink vs Airalo: Travel eSIM Comparison | NoorLink",
    metaDescription:
      "A fair, practical comparison of NoorLink and Airalo: prepaid data structure, setup before you fly, hotspot support, and which fits your trip.",
    intro:
      "Airalo is one of the largest travel eSIM marketplaces. NoorLink focuses on a calmer, guided travel-advisor experience with clear setup steps before you fly. Here is how they compare on the details that actually matter on a trip.",
    lastReviewed: "November 2026",
    leftName: "NoorLink",
    rightName: "Airalo",
    verdict:
      "Choose Airalo if you want a huge catalog of regional and niche country packs inside a dedicated mobile app. Choose NoorLink if you prefer straightforward web checkout, clear install-before-you-fly guidance, and dedicated prep for high-demand corridors like Turkey, Gulf, and Umrah.",
    rows: [
      {
        label: "Plan structure",
        left: "Prepaid fixed-GB plans with clear validity windows.",
        right: "Prepaid fixed-GB plans across local, regional, and global packs.",
      },
      {
        label: "How you buy & install",
        left: "Direct web checkout with QR and manual install steps; no mandatory app account.",
        right: "App-first purchase and installation, plus web checkout.",
      },
      {
        label: "Hotspot / tethering",
        left: "Supported on standard travel data plans (device-dependent).",
        right: "Generally supported on standard fixed-GB plans.",
      },
      {
        label: "Setup guidance",
        left: "Step-by-step before-you-fly checklists, device checker, and country arrival guides.",
        right: "In-app install prompts and standard help-center articles.",
      },
      {
        label: "Best-fit trips",
        left: "Travelers who want calm setup, clear APN/arrival notes, and direct support.",
        right: "Frequent flyers who already manage multiple regional eSIMs in one app.",
      },
    ],
    chooseLeftTitle: "When NoorLink is the better fit",
    chooseLeft: [
      "You want to buy on the web, scan a QR code on Wi‑Fi before you fly, and skip creating another app account.",
      "You are traveling to Turkey, Saudi Arabia (including Umrah), UAE, Egypt, Mexico, or Europe and want airport-specific setup notes.",
      "You prefer clear, human-readable troubleshooting for Data Roaming and APN settings.",
    ],
    chooseRightTitle: "When Airalo is the better fit",
    chooseRight: [
      "You want a single global eSIM covering dozens of countries on one multi-month trip.",
      "You already have Airalo installed and like tracking top-ups inside their mobile app.",
      "You need a very small destination that is not yet in NoorLink’s catalog.",
    ],
    faqs: [
      {
        question: "Do NoorLink and Airalo use the same types of local networks?",
        answer:
          "Both connect through major local partner carriers in each destination rather than running their own cell towers. Actual speeds depend on the local partner network, your phone’s supported bands, and whether you are in a city or rural area.",
      },
      {
        question: "Can I keep my WhatsApp number with either provider?",
        answer:
          "Yes. Both are data-only travel eSIMs in most destinations, so you keep your home SIM active for WhatsApp and SMS codes while routing cellular data through the travel eSIM.",
      },
      {
        question: "Which is easier for a first-time eSIM traveler?",
        answer:
          "If you prefer buying from a browser with a visual before-you-fly checklist, NoorLink keeps the flow simple. If you prefer an in-app install button on iOS or Android, Airalo’s app is well established.",
      },
    ],
    featuredHubs: [
      { slug: "turkey", label: "Turkey eSIM guide" },
      { slug: "saudi-arabia", label: "Saudi Arabia eSIM guide" },
      { slug: "japan", label: "Japan eSIM guide" },
      { slug: "spain", label: "Spain eSIM guide" },
    ],
  },
  {
    slug: "noorlink-vs-holafly",
    kicker: "eSIM comparison",
    title: "NoorLink vs Holafly",
    metaTitle: "NoorLink vs Holafly: Fixed-GB vs Unlimited eSIMs | NoorLink",
    metaDescription:
      "Compare NoorLink’s transparent fixed-GB travel eSIMs against Holafly’s unlimited-day passes, including fair-use throttling and hotspot limits.",
    intro:
      "The biggest difference between NoorLink and Holafly is how data is packaged: transparent fixed-GB plans versus day-based unlimited passes. Knowing how you actually use data on a trip makes the choice straightforward.",
    lastReviewed: "November 2026",
    leftName: "NoorLink",
    rightName: "Holafly",
    verdict:
      "Choose Holafly if you want a day-based unlimited pass and do not mind fair-use speed caps or hotspot restrictions. Choose NoorLink if you want predictable fixed-GB prepaid plans with full-speed data and flexible hotspot use.",
    rows: [
      {
        label: "Data model",
        left: "Fixed-GB prepaid bundles (e.g., 1–20 GB) with transparent allowance.",
        right: "Day-based unlimited passes subject to carrier fair-use policies.",
      },
      {
        label: "Speed & throttling",
        left: "Full partner-network speed until your GB allowance is used.",
        right: "Heavy daily usage may trigger fair-use speed reductions.",
      },
      {
        label: "Hotspot / tethering",
        left: "Supported on standard plans for laptops or travel companions.",
        right: "Often capped per day or restricted depending on the destination.",
      },
      {
        label: "Best value for light–medium trips",
        left: "Strong for 3–10 GB trips (maps, messaging, ride apps, email).",
        right: "Can cost more if you only use a few gigabytes over a week.",
      },
      {
        label: "Setup flow",
        left: "Install on Wi‑Fi before you fly with country-specific arrival guides.",
        right: "QR code or app install with day-pass activation on arrival.",
      },
    ],
    chooseLeftTitle: "When NoorLink is the better fit",
    chooseLeft: [
      "You mostly use maps, WhatsApp, ride-hailing, and browsing, and do not want to overpay for an unlimited pass you will not max out.",
      "You need reliable hotspot tethering for a laptop or a second phone.",
      "You prefer knowing your exact gigabyte allowance without guessing where a fair-use throttle kicks in.",
    ],
    chooseRightTitle: "When Holafly is the better fit",
    chooseRight: [
      "You stream heavy video or upload large files every day and do not want to watch a gigabyte meter.",
      "You are okay with daily hotspot limits or slower speeds after heavy bursts.",
      "You prefer buying by exact trip days rather than estimating gigabytes.",
    ],
    faqs: [
      {
        question: "Is Holafly truly unlimited at full speed?",
        answer:
          "Like most unlimited travel eSIMs, Holafly plans are subject to fair-use policies from local partner carriers. If you use a large amount of data in a short window, speeds may be reduced temporarily.",
      },
      {
        question: "How much data does a typical one-week trip actually use?",
        answer:
          "Most travelers using Google Maps, WhatsApp, ride apps, and light browsing use 3–5 GB in a week. Fixed-GB plans often cost less than unlimited passes for that usage.",
      },
      {
        question: "Can I tether my laptop on NoorLink?",
        answer:
          "Yes, standard NoorLink travel data plans support personal hotspot on compatible unlocked phones, using your prepaid data allowance.",
      },
    ],
    featuredHubs: [
      { slug: "mexico", label: "Mexico eSIM guide" },
      { slug: "italy", label: "Italy eSIM guide" },
      { slug: "thailand", label: "Thailand eSIM guide" },
      { slug: "usa", label: "United States eSIM guide" },
    ],
  },
  {
    slug: "noorlink-vs-nomad",
    kicker: "eSIM comparison",
    title: "NoorLink vs Nomad",
    metaTitle: "NoorLink vs Nomad: Travel eSIM Comparison | NoorLink",
    metaDescription:
      "Compare NoorLink and Nomad travel eSIMs on plan clarity, checkout flow, device compatibility checks, and destination guidance.",
    intro:
      "Nomad is a popular travel eSIM marketplace known for app-based fixed-GB plans and frequent promotions. NoorLink takes a simpler, browser-first approach with clear before-you-fly prep. Here is how they stack up.",
    lastReviewed: "November 2026",
    leftName: "NoorLink",
    rightName: "Nomad",
    verdict:
      "Choose Nomad if you like comparing multiple carrier tiers inside a mobile app and chasing app promos. Choose NoorLink if you want a clean web checkout, straightforward plan choices, and practical arrival and APN guides.",
    rows: [
      {
        label: "Plan catalog",
        left: "Curated fixed-GB plans per destination without confusing duplicate tiers.",
        right: "Fixed-GB and day-pass options, sometimes with multiple provider tiers per country.",
      },
      {
        label: "Checkout experience",
        left: "Fast web checkout with instant QR delivery; no app download required.",
        right: "App-centric account with web option; best managed through the Nomad app.",
      },
      {
        label: "Pre-flight preparation",
        left: "Dedicated device checker, before-you-fly checklist, and airport arrival notes.",
        right: "Standard in-app installation guide and usage meter.",
      },
      {
        label: "Hotspot support",
        left: "Supported on standard travel data plans.",
        right: "Supported on most fixed-GB plans.",
      },
      {
        label: "Best-fit traveler",
        left: "Travelers who want a calm, guided setup with zero guesswork.",
        right: "Frequent travelers who enjoy managing multiple eSIMs and add-ons in an app.",
      },
    ],
    chooseLeftTitle: "When NoorLink is the better fit",
    chooseLeft: [
      "You want to pick a country, check your phone, and install in a few minutes from your browser.",
      "You appreciate clear destination notes covering arrival airports, local carriers, and manual APN fallbacks.",
      "You prefer one clear set of plans rather than sorting through overlapping marketplace listings.",
    ],
    chooseRightTitle: "When Nomad is the better fit",
    chooseRight: [
      "You want an app dashboard that tracks remaining megabytes across several countries.",
      "You are looking for specific regional Asia-Pacific or North America multi-country bundles.",
      "You already have a Nomad account with saved payment details.",
    ],
    faqs: [
      {
        question: "Do I need an app to use NoorLink?",
        answer:
          "No. You can buy on the web, check device compatibility before paying, and install using the QR code or manual details sent to you.",
      },
      {
        question: "Are both NoorLink and Nomad prepaid?",
        answer:
          "Yes. Neither requires a monthly contract or surprise roaming bill—you pay once for the data bundle you choose.",
      },
      {
        question: "What if data does not connect right after landing?",
        answer:
          "On both providers, the usual fix is confirming the travel eSIM is selected for Cellular Data, turning Data Roaming ON for that line only, and toggling Airplane Mode once. NoorLink also lists the exact fallback APN on every country guide.",
      },
    ],
    featuredHubs: [
      { slug: "south-korea", label: "South Korea eSIM guide" },
      { slug: "uk", label: "UK eSIM guide" },
      { slug: "canada", label: "Canada eSIM guide" },
      { slug: "indonesia", label: "Indonesia eSIM guide" },
    ],
  },
  {
    slug: "noorlink-vs-saily",
    kicker: "eSIM comparison",
    title: "NoorLink vs Saily",
    metaTitle: "NoorLink vs Saily: Travel eSIM Comparison | NoorLink",
    metaDescription:
      "Compare NoorLink and Saily (by Nord Security) on app requirements, privacy add-ons, destination guides, and travel setup.",
    intro:
      "Saily is a travel eSIM service from the makers of NordVPN, built around a single-eSIM app with optional security features. NoorLink focuses on simple browser checkout and practical travel-advisor guidance. Here is how to decide.",
    lastReviewed: "November 2026",
    leftName: "NoorLink",
    rightName: "Saily",
    verdict:
      "Choose Saily if you want an app-managed single eSIM bundled with Nord-style web protection tools. Choose NoorLink if you want no-app web checkout, destination-specific arrival and APN guides, and direct travel prep.",
    rows: [
      {
        label: "Installation model",
        left: "Standard QR or manual eSIM install per trip from the web.",
        right: "App-driven single eSIM profile reused across destinations.",
      },
      {
        label: "App requirement",
        left: "No app required to purchase or install.",
        right: "Saily mobile app is central to installing and managing plans.",
      },
      {
        label: "Extra features",
        left: "Focused on connectivity, device check, and airport/carrier travel guides.",
        right: "Includes optional ad-blocker and virtual location / web-protection toggles.",
      },
      {
        label: "Plan style",
        left: "Prepaid fixed-GB bundles with clear validity.",
        right: "Prepaid fixed-GB bundles across local and regional plans.",
      },
      {
        label: "Best-fit traveler",
        left: "Travelers who want fast browser checkout and clear local setup details.",
        right: "NordVPN users who want eSIM + security toggles inside one app.",
      },
    ],
    chooseLeftTitle: "When NoorLink is the better fit",
    chooseLeft: [
      "You do not want to install a dedicated app just to buy a one-week travel data plan.",
      "You want country-specific guidance on arrival airports, local partner networks, and APN fallback settings.",
      "You are preparing for specialized trips such as Umrah in Saudi Arabia or multi-city Gulf and Mediterranean travel.",
    ],
    chooseRightTitle: "When Saily is the better fit",
    chooseRight: [
      "You take many international trips a year and want one reusable eSIM profile managed in an app.",
      "You want built-in ad blocking or web-protection features alongside your travel data.",
      "You already use Nord Security products and prefer keeping travel tools in that ecosystem.",
    ],
    faqs: [
      {
        question: "Does NoorLink require a VPN or extra software?",
        answer:
          "No. NoorLink works directly through your phone’s built-in eSIM settings with no background app required.",
      },
      {
        question: "Can I check if my phone works before buying?",
        answer:
          "Yes. NoorLink includes a free device compatibility checker on the homepage so you can verify your phone is unlocked and eSIM-ready before checkout.",
      },
      {
        question: "Which is better for a single holiday?",
        answer:
          "For a single trip, NoorLink’s direct web checkout avoids downloading and setting up an extra app. For frequent flyers who switch countries every month, Saily’s reusable app profile can be convenient.",
      },
    ],
    featuredHubs: [
      { slug: "uae", label: "UAE eSIM guide" },
      { slug: "france", label: "France eSIM guide" },
      { slug: "germany", label: "Germany eSIM guide" },
      { slug: "morocco", label: "Morocco eSIM guide" },
    ],
  },
  {
    slug: "airalo-vs-holafly",
    kicker: "eSIM comparison",
    title: "Airalo vs Holafly (and when to consider NoorLink)",
    metaTitle: "Airalo vs Holafly: Honest Comparison + NoorLink Alternative | NoorLink",
    metaDescription:
      "Comparing Airalo’s fixed-GB plans against Holafly’s unlimited day passes—plus when a simpler web-first option like NoorLink makes more sense.",
    intro:
      "Airalo and Holafly are the two names most travelers compare first. They solve different problems: Airalo sells fixed-GB bundles, while Holafly sells day-based unlimited passes. Here is an honest breakdown—and where NoorLink fits if you want a calmer middle ground.",
    lastReviewed: "November 2026",
    leftName: "Airalo",
    rightName: "Holafly",
    verdict:
      "Pick Airalo for fixed-GB value and hotspot freedom inside a large app marketplace. Pick Holafly if you want day-based unlimited data and can live with fair-use speed caps and hotspot limits. Consider NoorLink if you want fixed-GB simplicity without installing an app, backed by clear before-you-fly guides.",
    rows: [
      {
        label: "Data model",
        left: "Fixed-GB prepaid bundles (local, regional, global).",
        right: "Unlimited day passes (subject to fair-use policies).",
        noorlink: "Fixed-GB prepaid bundles with transparent allowance.",
      },
      {
        label: "Hotspot / tethering",
        left: "Generally supported on fixed-GB plans.",
        right: "Often capped per day or restricted by country.",
        noorlink: "Supported on standard travel data plans.",
      },
      {
        label: "Speed predictability",
        left: "Full partner speed until your GB runs out.",
        right: "Heavy usage can trigger fair-use throttling.",
        noorlink: "Full partner speed for your entire prepaid allowance.",
      },
      {
        label: "App requirement",
        left: "App-first experience.",
        right: "QR or app install.",
        noorlink: "No app required—direct web checkout and QR install.",
      },
      {
        label: "Pre-flight guidance",
        left: "Standard help-center docs.",
        right: "Standard setup instructions.",
        noorlink: "Country-specific airport, carrier, and APN arrival guides.",
      },
    ],
    chooseLeftTitle: "When Airalo is the better fit",
    chooseLeft: [
      "You want fixed-GB pricing across a huge catalog of regional and global packs.",
      "You need unrestricted hotspot use and like topping up inside a mobile app.",
    ],
    chooseRightTitle: "When Holafly is the better fit",
    chooseRight: [
      "You use heavy daily data and prefer paying per day instead of estimating gigabytes.",
      "You do not need heavy laptop tethering and are fine with fair-use policies.",
    ],
    noorlinkCallout: {
      title: "When NoorLink is the better fit than both",
      body: "If you like fixed-GB transparency (like Airalo) but do not want to juggle an app marketplace or guess your APN settings at the airport, NoorLink is built for calm, guided travel setup.",
      points: [
        "Direct web checkout—install on Wi‑Fi before you fly with no mandatory app.",
        "Every destination guide lists arrival airports, local partner networks, and fallback APN notes.",
        "Dedicated preparation for high-demand routes including Turkey, Saudi Arabia / Umrah, UAE, Europe, and the Americas.",
      ],
    },
    faqs: [
      {
        question: "Which is cheaper: Airalo or Holafly?",
        answer:
          "For light to moderate trips (3–10 GB over a week), fixed-GB providers like Airalo or NoorLink usually cost less than unlimited day passes. Holafly can make sense if you use very heavy data every single day.",
      },
      {
        question: "Why do some travelers look for an Airalo or Holafly alternative?",
        answer:
          "Common reasons include wanting a simpler browser checkout without an app account, needing reliable hotspot tethering without daily caps, or wanting clearer country-specific arrival and APN instructions.",
      },
      {
        question: "Can I install a travel eSIM before I leave home?",
        answer:
          "Yes—and you should. Installing on stable home Wi‑Fi before boarding lets you simply switch the travel eSIM on for cellular data once your plane lands.",
      },
    ],
    featuredHubs: [
      { slug: "turkey", label: "Turkey eSIM guide" },
      { slug: "saudi-arabia", label: "Saudi Arabia eSIM guide" },
      { slug: "egypt", label: "Egypt eSIM guide" },
      { slug: "colombia", label: "Colombia eSIM guide" },
    ],
  },
];

export function getComparePage(slug: string): ComparePage | null {
  const normalized = slug.trim().toLowerCase();
  return COMPARE_PAGES.find((p) => p.slug === normalized) ?? null;
}

export function getOtherComparePages(slug: string): ComparePage[] {
  const normalized = slug.trim().toLowerCase();
  return COMPARE_PAGES.filter((p) => p.slug !== normalized);
}
