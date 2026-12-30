/**
 * NYC Master Destination Hub — structured for the live /guides/nyc page.
 * Source of truth for editorial review: content/destinations/nyc/hub.md
 */

export const NYC_GUIDE = {
  slug: "nyc",
  path: "/guides/nyc",
  published: "2026-12-12",
  lastReviewed: "December 2026",
  metaTitle: "NYC arrival guide for inbound travelers | NoorLink",
  metaDescription:
    "First two hours in New York: ESTA and entry, money and tipping, JFK transit, and travel eSIM setup for visitors from Europe, the Middle East, and the UK.",
  kicker: "United States · New York City",
  title: "NYC arrival guide",
  intro:
    "Most arrival friction in New York is front-loaded: immigration, how you pay, how you leave the airport, and whether your phone has working data. Clear those before you fly and the city becomes manageable quickly.",
  disclaimer:
    "Official rules change. Confirm visas, entry, and airport transit on government and airport sites before you fly.",
  inbound: "For visitors from Europe, the Middle East, and the UK",
  sections: {
    entry: {
      title: "Entry & visa logistics",
      rows: [
        {
          situation: "UK, most EU Schengen nationals, other VWP passports",
          path: "ESTA",
          notes:
            "Short tourism/business stays (generally up to 90 days). Authorization to board — not a visa.",
        },
        {
          situation: "Passport not on VWP, or trip outside VWP rules",
          path: "B-1/B-2 (or other visa)",
          notes: "Consular application; longer lead time.",
        },
        {
          situation: "Airside transit only",
          path: "Usually still needs ESTA or a visa",
          notes: "“Just connecting” often still requires authorization.",
        },
      ],
      middleEast:
        "Eligibility follows your passport country, not where you live. Some travelers use a VWP second nationality; others need a visa. Check the official Visa Waiver list for your passport.",
      timelines: [
        "ESTA: at least 72 hours before departure; 1–2 weeks ahead is calmer if something needs fixing.",
        "Embassy visa: start weeks to months ahead, based on local appointment wait times.",
        "Passport: must be valid for your stay; VWP has extra e-passport rules — confirm on official ESTA / CBP pages.",
      ],
      present: [
        "Passport used for ESTA or visa",
        "ESTA approval or visa evidence",
        "Return or onward ticket",
        "Address for first nights (hotel, rental, or host)",
        "Clear purpose of trip in one sentence",
      ],
    },
    money: {
      title: "Money, payments & local norms",
      bullets: [
        "Cards dominate restaurants, transit, hotels, and most shops. Contactless Visa/Mastercard is widely accepted.",
        "Practical visitor split: most everyday spend can be card; keep some USD cash for tips, small vendors, and terminal failures.",
        "Tell your bank you’re traveling. Prefer a card with no foreign-transaction fee if you have one.",
        "Sales tax is usually added at the register — shelf price is not always final.",
      ],
      tipping: [
        "Sit-down restaurants: often 15–20% pre-tax if service isn’t included",
        "Counters / cafés: optional small tip",
        "Taxi / rideshare: optional; many tip 10–15% for solid trips",
        "Housekeeping / porters: small cash if you tip",
      ],
      apps: [
        "Apple Pay / Google Pay — useful if your foreign card is loaded",
        "911 — police / fire / medical",
        "311 — NYC non-emergency info",
        "Save your embassy/consulate and travel-insurer 24/7 number as screenshots offline",
      ],
    },
    highlights: {
      title: "City highlights (practical first day)",
      items: [
        {
          name: "Dollar-slice pizza",
          body: "Fast Midtown and downtown counters — a low-cost day-one meal when you don’t want a restaurant wait.",
        },
        {
          name: "Staten Island Ferry",
          body: "Passenger fare is free. Harbor and Statue views without a ticketed cruise. Stand on the right side leaving Manhattan for classic views.",
        },
        {
          name: "The High Line",
          body: "Elevated park walk, free to enter. Easy first-afternoon activity when jet-lagged — walk one direction only.",
        },
      ],
    },
    transit: {
      title: "Arrival transit & first 2 hours",
      airports: [
        "JFK — common for long-haul from Europe / Middle East / UK",
        "EWR (Newark) — also major international",
        "LGA — more short-haul; less common for this inbound profile",
      ],
      options: [
        {
          option: "AirTrain + subway / NJ Transit",
          best: "Light bags, daytime, budget",
          watch: "Stairs/transfers; learn the map before landing",
        },
        {
          option: "Official yellow taxi",
          best: "Tired, luggage, clear process",
          watch: "Use official taxi lines only",
        },
        {
          option: "Rideshare (Uber/Lyft)",
          best: "Door-to-door with app ready",
          watch: "Needs working data + correct pickup zone",
        },
        {
          option: "Hotel / private transfer",
          best: "Groups, late night, low stress",
          watch: "Book ahead; confirm terminal",
        },
      ],
      jfkSteps: [
        "Immigration → bags → customs.",
        "Follow Ground Transportation signs. Ignore informal “taxi” solicitors inside the terminal.",
        "Choose AirTrain + subway, official taxi, or rideshare pickup per airport signs.",
        "Have your exact hotel address ready for Maps.",
      ],
      omny:
        "Many buses and subways take a contactless bank card or phone wallet tap (OMNY). Budget separately for JFK AirTrain fare where it applies.",
      checklist: [
        "Immigration → baggage → customs",
        "Small card/cash test (water or transit)",
        "Exit mode to hotel",
        "Drop bags → water + simple food → then sightseeing",
      ],
    },
    connectivity: {
      title: "Mobile connectivity & eSIM",
      body: "Airport SIM counters are convenient and often expensive per GB. Installing connectivity before you fly skips the queue and the “no signal while hunting Wi‑Fi” loop.",
      diagnostic: [
        "Open the Phone dialer and dial *#06#.",
        "Confirm an EID appears (with IMEI) — that means the phone can hold an eSIM profile.",
        "In Settings, confirm Add eSIM / Add cellular plan.",
        "Confirm the phone is carrier-unlocked.",
      ],
      dualLine: [
        {
          line: "Primary (home)",
          role: "WhatsApp identity, banking SMS 2FA, voice if needed",
        },
        {
          line: "Secondary (travel eSIM)",
          role: "Mobile data for maps, rideshare, messaging data",
        },
      ],
      landing:
        "On landing: set mobile data to the travel line; enable data roaming on that line as your plan requires; keep primary active for SMS. Test Maps and rideshare before you leave airport Wi‑Fi if you can.",
    },
    save: {
      title: "Save this hub",
      items: [
        "Entry authorization approved and passport ready",
        "First-night address saved offline",
        "Payment plan (card + small USD)",
        "Airport → hotel method chosen",
        "Phone dual-line setup tested",
      ],
      close:
        "Preparation won’t make New York quiet — it makes the first two hours boring in the best way.",
    },
  },
  links: [
    { href: "/esim/usa", label: "USA travel eSIM guide" },
    { href: "/plans/usa", label: "See USA eSIM plans" },
    { href: "/help/before-you-fly", label: "Before-you-fly checklist" },
    { href: "/#device-checker", label: "Phone compatibility check" },
  ],
} as const;

export type NycGuide = typeof NYC_GUIDE;
