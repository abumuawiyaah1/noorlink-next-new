/**
 * Istanbul arrival hub — live at /guides/istanbul.
 * Converts inbound search → /esim/turkey → /plans/turkey.
 */

export const ISTANBUL_GUIDE = {
  slug: "istanbul",
  path: "/guides/istanbul",
  published: "2026-12-12",
  lastReviewed: "December 2026",
  metaTitle: "Istanbul arrival guide for inbound travelers | NoorLink",
  metaDescription:
    "First two hours in Istanbul: entry and e-Visa, money and tipping, IST/SAW transit, and Turkey travel eSIM setup before you fly.",
  kicker: "Turkey · Istanbul",
  title: "Istanbul arrival guide",
  intro:
    "Most arrival friction in Istanbul is front-loaded: immigration, how you pay, how you leave IST or SAW, and whether your phone has working data. Clear those before you fly and the city opens up quickly.",
  disclaimer:
    "Official entry rules change. Confirm visas, e-Visa eligibility, and airport transit on government and airport sites for your passport before you fly.",
  inbound: "For visitors from the Gulf, Europe, the UK, and the US",
  sections: {
    entry: {
      title: "Entry & visa logistics",
      rows: [
        {
          situation: "Many Gulf, EU, UK, and US passports (tourism)",
          path: "Visa-free or e-Visa",
          notes:
            "Eligibility and stay length depend on your passport. Check the official Turkish e-Visa / MFA pages — do not rely on forum posts.",
        },
        {
          situation: "Passport not on the visa-free / e-Visa list",
          path: "Embassy / consular visa",
          notes: "Start weeks ahead; appointment wait times vary by country.",
        },
        {
          situation: "Connecting only through Istanbul",
          path: "May still need entry authorization",
          notes:
            "Airside rules depend on your itinerary and passport. Confirm with the airline if you must clear immigration.",
        },
      ],
      middleEast:
        "Gulf travelers often use visa-free entry or e-Visa for short tourism stays, but the rule follows your passport country and trip purpose. Confirm before you buy non-refundable fares.",
      timelines: [
        "e-Visa: apply online before departure; keep the PDF offline and in email.",
        "Embassy visa: start weeks ahead based on local appointment wait times.",
        "Passport: valid for your stay; some entries expect months of remaining validity — confirm on official pages.",
      ],
      present: [
        "Passport used for e-Visa or visa",
        "e-Visa PDF or visa evidence",
        "Return or onward ticket",
        "Address for first nights (hotel, rental, or host)",
        "Clear purpose of trip in one sentence",
      ],
    },
    money: {
      title: "Money, payments & local norms",
      bullets: [
        "Cards are widely accepted in hotels, malls, and many restaurants in tourist areas. Contactless Visa/Mastercard works in most places visitors go.",
        "Keep some Turkish lira (TRY) cash for small cafés, ferries, tips, and stalls that prefer cash.",
        "Tell your bank you’re traveling. Prefer a card with no foreign-transaction fee if you have one.",
        "ATMs are common near IST arrivals and in Sultanahmet / Taksim — use bank ATMs when you can.",
      ],
      tipping: [
        "Sit-down restaurants: often ~10% if service isn’t included",
        "Cafés / counters: optional small tip or round up",
        "Taxi: optional; rounding up is common for short trips",
        "Hotel porters / housekeeping: small cash if you tip",
      ],
      apps: [
        "Apple Pay / Google Pay — useful if your foreign card is loaded",
        "BiTaksi / Uber — rides when you have data",
        "112 — emergency services in Türkiye",
        "Save your embassy/consulate and travel-insurer 24/7 number as screenshots offline",
      ],
    },
    highlights: {
      title: "City highlights (practical first day)",
      items: [
        {
          name: "Bosphorus ferry",
          body: "City-line ferries between European and Asian sides are cheap and scenic — an easy first afternoon when jet-lagged.",
        },
        {
          name: "Sultanahmet walk",
          body: "Hagia Sophia, Blue Mosque, and the old city are walkable if you keep the first day short. Drink water and skip a packed museum marathon on day one.",
        },
        {
          name: "Simit & çay",
          body: "A street simit and tea is a low-cost day-one meal while you wait for hotel check-in.",
        },
      ],
    },
    transit: {
      title: "Arrival transit & first 2 hours",
      airports: [
        "IST (Istanbul Airport) — main long-haul hub on the European side",
        "SAW (Sabiha Gökçen) — Asian side; common for some Gulf and domestic connections",
      ],
      options: [
        {
          option: "Havaist / airport bus + metro",
          best: "Light bags, daytime, budget",
          watch: "Learn the stop near your hotel before landing",
        },
        {
          option: "Official taxi",
          best: "Tired, luggage, clear process",
          watch: "Use official taxi lines; agree you’re going by meter",
        },
        {
          option: "Rideshare (BiTaksi / Uber)",
          best: "Door-to-door with app ready",
          watch: "Needs working data + correct pickup zone",
        },
        {
          option: "Hotel / private transfer",
          best: "Groups, late night, low stress",
          watch: "Book ahead; confirm terminal and IST vs SAW",
        },
      ],
      stepsTitle: "IST → European-side hotel",
      steps: [
        "Immigration → bags → customs.",
        "Follow Ground Transportation / Havaist signs. Ignore informal taxi solicitors.",
        "Choose Havaist/metro, official taxi, or rideshare pickup per airport signs.",
        "Have your exact hotel address ready for Maps (neighborhood + street).",
      ],
      transitNote:
        "Istanbulkart covers metro, tram, bus, and many ferries. Buy or top up when you can — contactless bank cards work on some gates, but a local card is still useful for full coverage.",
      checklist: [
        "Immigration → baggage → customs",
        "Small card/cash test (water or transit)",
        "Exit mode to hotel (confirm IST vs SAW)",
        "Drop bags → water + simple food → then sightseeing",
      ],
    },
    connectivity: {
      title: "Mobile connectivity & eSIM",
      body: "Airport SIM counters at IST and SAW are convenient and often marked up. Installing a Turkey travel eSIM before you fly skips the queue and keeps BiTaksi and Maps working when you leave free airport Wi‑Fi.",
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
        "Payment plan (card + small TRY)",
        "Airport → hotel method chosen (IST vs SAW)",
        "Phone dual-line setup tested",
      ],
      close:
        "Preparation won’t make Istanbul quiet — it makes the first two hours boring in the best way.",
    },
  },
  links: [
    { href: "/esim/turkey", label: "Turkey travel eSIM guide" },
    { href: "/plans/turkey", label: "See Turkey eSIM plans" },
    { href: "/help/before-you-fly", label: "Before-you-fly checklist" },
    { href: "/#device-checker", label: "Phone compatibility check" },
  ],
} as const;

export type IstanbulGuide = typeof ISTANBUL_GUIDE;
