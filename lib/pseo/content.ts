import type { TemplateRegionKey } from "@/lib/country-templates";
import { findCountryTemplateHint } from "@/lib/country-templates";
import { formatPseoAirportList, getPseoAirports } from "@/lib/pseo/airports";
import type { PseoDestination, PseoFaqItem } from "@/lib/pseo/types";
import type { Locale } from "@/lib/i18n/config";

export type PseoFaqCopy = {
  worksQ: string;
  worksA: string;
  installQ: string;
  installA: string;
  roamingQ: string;
  roamingA: string;
  vsSimQ: string;
  vsSimA: string;
  dataQ: string;
  dataA: string;
  localQ: string;
};

function fill(template: string, vars: Record<string, string>): string {
  return Object.entries(vars).reduce(
    (out, [key, value]) => out.replaceAll(`{${key}}`, value),
    template,
  );
}

/** Region for internal linking clusters. */
export function getPseoRegion(dest: PseoDestination): TemplateRegionKey {
  const hint = findCountryTemplateHint(dest.slug);
  return hint?.templateKey ?? "europe";
}

/**
 * Build FAQ set for a hub.
 * For English hubs, answers are grounded in each hub's own carriers, cities,
 * airports, APN notes, and region so FAQPage JSON-LD and visible answers are
 * not identical templates across 57 pages.
 * Seed `faqs` / `faqDataHint` override or extend defaults.
 */
export function getPseoFaqs(
  dest: PseoDestination,
  countryName: string,
  copy: PseoFaqCopy,
  localeCopyHint?: string,
  locale: Locale = "en",
): PseoFaqItem[] {
  if (dest.faqs?.length) return dest.faqs;

  const airports = formatPseoAirportList(dest.slug);
  const airportLabel = airports || countryName;
  const primaryAirport = getPseoAirports(dest.slug)[0];
  const airportText = primaryAirport
    ? `${primaryAirport.label} (${primaryAirport.code})`
    : countryName;
  const vars = {
    country: countryName,
    carrier: dest.primaryCarrier,
    airport: airportText,
    airports: airportLabel,
  };

  if (locale === "en") {
    const carrierPair = dest.secondaryCarrier
      ? `${dest.primaryCarrier} and ${dest.secondaryCarrier}`
      : dest.primaryCarrier;
    const cities = dest.popularCities;
    const cityList =
      cities.length > 2
        ? `${cities.slice(0, -1).join(", ")}, and ${cities[cities.length - 1]}`
        : cities.join(" and ") || countryName;
    const firstCity = cities[0] ?? countryName;
    const secondCity = cities[1] ?? firstCity;
    const region = getPseoRegion(dest);
    const variant = dest.slug.split("").reduce((n, c) => n + c.charCodeAt(0), 0) % 3;

    const worksVariants = [
      `Yes. ${countryName} travel eSIM plans on NoorLink attach through ${carrierPair} in places like ${cityList}. Network profile: ${dest.supportedFrequencies}.`,
      `Yes — coverage for ${countryName} is provisioned via ${carrierPair}, with the densest service around ${firstCity} and ${secondCity}. Supported radios: ${dest.supportedFrequencies}.`,
      `Yes. When you buy a ${countryName} eSIM here, the line uses ${carrierPair} across ${cityList}. Expect ${dest.supportedFrequencies} where those networks are active.`,
    ];
    const worksA = worksVariants[variant]!;

    const installVariants = [
      `Install the ${countryName} eSIM on Wi‑Fi before you fly toward ${airportLabel}. ${dest.apnNotes}`,
      `Do the ${countryName} eSIM install at home, not in the ${airportText} queue. ${dest.apnNotes}`,
      `Set up your ${countryName} eSIM before departure into ${airportLabel}; leave APN tweaks for after landing only if needed. ${dest.apnNotes}`,
    ];
    const installA = installVariants[variant]!;

    const roamingVariants = [
      `Turn Data Roaming on for the NoorLink ${countryName} line so it can register on ${dest.primaryCarrier} after ${airportText}. Leave mobile data off on the home SIM to avoid roaming bills.`,
      `After ${airportText}, keep the travel eSIM as your data line with roaming enabled for ${dest.primaryCarrier}. Your home SIM can stay on for SMS codes with its data switched off.`,
      `Select the ${countryName} eSIM for cellular data and enable roaming on that line only — that is how it attaches to ${dest.primaryCarrier} once you leave ${airportText}.`,
    ];
    const roamingA = roamingVariants[variant]!;

    const vsSimByRegion: Record<TemplateRegionKey, string[]> = {
      europe: [
        `Landing at ${airportText} with a pre-installed eSIM lets you buy rail or metro tickets into ${firstCity} right away without a terminal SIM kiosk, while keeping your primary number for bank OTPs.`,
        `A plastic SIM queue at ${airportText} delays the first train or metro into ${firstCity}. An eSIM already on the phone keeps tickets and maps working, and your home number stays available for verification texts.`,
        `For ${countryName} city-hopping through ${firstCity} and ${secondCity}, installing before you fly beats buying a tourist SIM after immigration — especially when you still need your home line for banking codes.`,
      ],
      "middle-east": [
        `A travel eSIM for ${countryName} gets you online at ${airportText} for transfers and hotel messages without a telecom counter, and your home SIM stays active for WhatsApp and banking codes.`,
        `Skip the arrivals kiosk at ${airportText}: the eSIM already carries data for Careem-style apps and hotel pins around ${firstCity}, while WhatsApp can stay on your usual number.`,
        `Pilgrim and visitor days around ${firstCity} move faster when maps work immediately after ${airportText}. Keep the home SIM for OTPs; let the eSIM own mobile data.`,
      ],
      "asia-pacific": [
        `Skipping the arrival SIM booth at ${airportText} means ride-hailing and transit apps for ${firstCity} work as soon as you clear immigration — usually for less than home-carrier daily roaming.`,
        `In ${countryName}, translation and transit apps matter between ${firstCity} and ${secondCity}. A pre-installed eSIM avoids the booth at ${airportText} and keeps your primary number for SMS.`,
        `Airport SIM desks at ${airportText} add delay when you need Grab-style rides into ${firstCity}. Install before you fly; keep the home line for codes.`,
      ],
      "north-america": [
        `Pre-installing before ${airportText} avoids high home-carrier roaming fees and airport kiosk markups in ${firstCity}, while keeping your usual number reachable for calls and verification texts.`,
        `US and Canada trips through ${firstCity} burn data on rideshares and terminals. An eSIM ready before ${airportText} is cheaper than day-one roaming and leaves your home number intact.`,
        `Kiosk SIMs at ${airportText} are convenient and often marked up. Land with a travel eSIM for ${firstCity} maps and rides; keep the home SIM for SMS.`,
      ],
      "south-america": [
        `Arriving at ${airportText} with a travel eSIM already installed gets ride apps and hotel directions working in ${firstCity} right away, without airport SIM lines or home-carrier roaming charges.`,
        `Between ${firstCity} and ${secondCity}, transfers depend on live maps. Install before ${airportText} so you are not stuck in a SIM queue after a long-haul flight.`,
        `A local plastic SIM after ${airportText} means another registration step when you are tired. The eSIM path keeps data on for ${firstCity} rides and your home number for banks.`,
      ],
      africa: [
        `Arriving at ${airportText} with data already configured lets you message your driver or hotel in ${firstCity} immediately instead of hunting for a local SIM desk and passport registration at the terminal.`,
        `Many ${countryName} arrivals still involve paper or desk SIM registration. An eSIM set up before ${airportText} gets ${firstCity} transfers moving while your home line handles OTPs.`,
        `Skip the terminal SIM hunt at ${airportText}: use the travel eSIM for maps and messaging into ${firstCity}, and keep the primary number for WhatsApp identity.`,
      ],
    };
    const vsSimA = (vsSimByRegion[region] ?? vsSimByRegion.europe)[variant]!;

    const dataByRegion: Record<TemplateRegionKey, string[]> = {
      europe: [
        `For city and rail trips linking ${cityList}, 3–5 GB usually covers a week of maps, train apps, and messaging; pick 10 GB or more if you tether a laptop or stay two weeks.`,
        `Around ${firstCity} and ${secondCity}, most week-long visits fit in 3–5 GB if you stick to maps and messaging. Choose 10 GB+ for hotspot use or a longer multi-city loop.`,
        `${cityList} itineraries are transit-heavy. Budget 3–5 GB for a short city break; step up when you stream or work from cafés for two weeks.`,
      ],
      "middle-east": [
        `For navigation, ride-hailing, and messaging around ${cityList}, 3–5 GB fits most short stays; step up to 10–20 GB for longer trips, family visits, or frequent video calls.`,
        `Short stays near ${firstCity} often need 3–5 GB. Family trips or multi-city routes across ${cityList} are safer at 10–20 GB.`,
        `If your days stay in ${firstCity} with light messaging, 3–5 GB is typical. Add headroom when hotspotting for a group around ${cityList}.`,
      ],
      "asia-pacific": [
        `For maps, translation, and ride apps across ${cityList}, 5–10 GB is a comfortable range for a one- to two-week trip; choose 20 GB if you upload photos or work on the move.`,
        `${firstCity} to ${secondCity} itineraries burn translation and transit data — 5–10 GB covers most two-week visits; 20 GB if you upload heavily.`,
        `Light messaging around ${cityList} can fit in 5 GB. Photo uploads and remote work push most travelers toward 10–20 GB.`,
      ],
      "north-america": [
        `For a week around ${cityList} using maps, rideshares, and WhatsApp, 3–5 GB is typically enough; choose 10 GB+ if you are road-tripping or streaming between stops.`,
        `City weeks in ${firstCity} are often fine on 3–5 GB. Cross-country days through ${cityList} need 10 GB+ when maps stay open for hours.`,
        `Rideshares and terminals around ${cityList} add up. Start at 3–5 GB for a short stay; pick 10 GB+ for road trips.`,
      ],
      "south-america": [
        `For city transfers, maps, and messaging across ${cityList}, 3–5 GB covers a typical week; pick 10 GB or more for longer multi-city routes or frequent video calls.`,
        `${firstCity} arrivals plus a second stop like ${secondCity} usually fit 3–5 GB for a week. Stretch to 10 GB+ for Andes or multi-country legs.`,
        `Keep 3–5 GB for a single-city week around ${cityList}. Add capacity when you video-call home or hop several cities.`,
      ],
      africa: [
        `For transfers, maps, and messaging around ${cityList}, 3–5 GB suits a short city stay; pick 10 GB or more if your itinerary includes remote drives or multi-city travel.`,
        `City days in ${firstCity} are often fine on 3–5 GB. Safari or intercity drives across ${cityList} need offline maps plus 10 GB+ when you are back online.`,
        `Short Accra-style or capital stays around ${cityList} fit 3–5 GB. Remote legs and hotspot sharing push most travelers higher.`,
      ],
    };
    const dataA = (dataByRegion[region] ?? dataByRegion.europe)[variant]!;

    const items: PseoFaqItem[] = [
      { question: fill(copy.worksQ, vars), answer: worksA },
      { question: fill(copy.installQ, vars), answer: installA },
      { question: fill(copy.roamingQ, vars), answer: roamingA },
      { question: fill(copy.vsSimQ, vars), answer: vsSimA },
      { question: fill(copy.dataQ, vars), answer: dataA },
    ];

    const hint = localeCopyHint?.trim();
    if (hint) {
      items.push({
        question: fill(copy.localQ, vars),
        answer: hint,
      });
    }
    return items;
  }

  const items: PseoFaqItem[] = [
    {
      question: fill(copy.worksQ, vars),
      answer: fill(copy.worksA, vars),
    },
    {
      question: fill(copy.installQ, vars),
      answer: fill(copy.installA, vars),
    },
    {
      question: fill(copy.roamingQ, vars),
      answer: fill(copy.roamingA, vars),
    },
    {
      question: fill(copy.vsSimQ, vars),
      answer: fill(copy.vsSimA, vars),
    },
    {
      question: fill(copy.dataQ, vars),
      answer: fill(copy.dataA, vars),
    },
  ];

  const hint = localeCopyHint?.trim();
  if (hint) {
    items.push({
      question: fill(copy.localQ, vars),
      answer: hint,
    });
  }

  return items;
}

export type PseoClusterLink = {
  href: string;
  /** Dictionary key under pseo.clusters.* */
  labelKey:
    | "beforeYouFly"
    | "umrahPrep"
    | "pilgrimagePlans"
    | "destinations"
    | "deviceCheck"
    | "nycArrival"
    | "istanbulArrival"
    | "esimCompare";
};

/** Intent / help clusters that strengthen hubs without new country URLs. */
export function getPseoClusterLinks(
  dest: PseoDestination,
): PseoClusterLink[] {
  const region = getPseoRegion(dest);
  const links: PseoClusterLink[] = [
    { href: "/help/before-you-fly", labelKey: "beforeYouFly" },
    { href: "/#device-checker", labelKey: "deviceCheck" },
    { href: "/esim", labelKey: "destinations" },
  ];
  if (dest.slug === "saudi-arabia") {
    links.splice(1, 0, {
      href: "/hajj-umrah",
      labelKey: "pilgrimagePlans",
    });
    links.splice(2, 0, {
      href: "/help/umrah-esim-before-you-fly",
      labelKey: "umrahPrep",
    });
    links.splice(3, 0, {
      href: "/compare/noorlink-vs-holafly",
      labelKey: "esimCompare",
    });
  } else if (
    region === "middle-east" ||
    dest.slug === "egypt" ||
    dest.slug === "turkey"
  ) {
    links.splice(1, 0, {
      href: "/help/umrah-esim-before-you-fly",
      labelKey: "umrahPrep",
    });
  }
  if (dest.slug === "turkey") {
    links.splice(1, 0, {
      href: "/guides/istanbul",
      labelKey: "istanbulArrival",
    });
    links.splice(2, 0, {
      href: "/compare/noorlink-vs-holafly",
      labelKey: "esimCompare",
    });
  }
  if (dest.slug === "usa") {
    links.splice(1, 0, {
      href: "/guides/nyc",
      labelKey: "nycArrival",
    });
    links.splice(2, 0, {
      href: "/compare",
      labelKey: "esimCompare",
    });
  }
  return links;
}

export function pseoFaqCopyFromDict(pseo: {
  faqWorksQ: string;
  faqWorksA: string;
  faqInstallQ: string;
  faqInstallA: string;
  faqRoamingQ: string;
  faqRoamingA: string;
  faqVsSimQ: string;
  faqVsSimA: string;
  faqDataQ: string;
  faqDataA: string;
  faqLocalQ: string;
}): PseoFaqCopy {
  return {
    worksQ: pseo.faqWorksQ,
    worksA: pseo.faqWorksA,
    installQ: pseo.faqInstallQ,
    installA: pseo.faqInstallA,
    roamingQ: pseo.faqRoamingQ,
    roamingA: pseo.faqRoamingA,
    vsSimQ: pseo.faqVsSimQ,
    vsSimA: pseo.faqVsSimA,
    dataQ: pseo.faqDataQ,
    dataA: pseo.faqDataA,
    localQ: pseo.faqLocalQ,
  };
}

export type { Locale };
