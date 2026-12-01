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
    const region = getPseoRegion(dest);

    const worksA =
      `Yes. NoorLink ${countryName} eSIM plans connect through ${carrierPair} across ${cityList}. ` +
      `Expected network support: ${dest.supportedFrequencies}.`;

    const installA =
      `Install your ${countryName} eSIM on Wi‑Fi before flying into ${airportLabel}. ` +
      `${dest.apnNotes}`;

    const roamingA =
      `Enable Data Roaming on your NoorLink ${countryName} eSIM line so it can register on ${dest.primaryCarrier} after you land at ${airportText}. ` +
      `Keep mobile data off on your home SIM to avoid carrier roaming charges.`;

    const vsSimByRegion: Record<TemplateRegionKey, string> = {
      europe: `Landing at ${airportText} with a pre-installed eSIM lets you buy rail or metro tickets into ${firstCity} right away without queuing at a terminal SIM kiosk, while keeping your primary number for bank OTPs.`,
      "middle-east": `A travel eSIM for ${countryName} gets you online at ${airportText} for airport transfers and hotel messages without waiting at a telecom counter, and your home SIM stays active for WhatsApp and banking codes.`,
      "asia-pacific": `Skipping the arrival SIM booth at ${airportText} means ride-hailing and transit apps for ${firstCity} work as soon as you clear immigration, usually for less than home-carrier daily roaming.`,
      "north-america": `Pre-installing before ${airportText} avoids high home-carrier roaming fees and airport kiosk markups in ${firstCity}, while keeping your usual number reachable for calls and verification texts.`,
      "south-america": `Arriving at ${airportText} with a travel eSIM already installed gets ride apps and hotel directions working in ${firstCity} right away, without airport SIM lines or home-carrier roaming charges.`,
      africa: `Arriving at ${airportText} with data already configured lets you message your driver or hotel in ${firstCity} immediately instead of hunting for a local SIM desk and passport registration at the terminal.`,
    };
    const vsSimA = vsSimByRegion[region] ?? vsSimByRegion.europe;

    const dataByRegion: Record<TemplateRegionKey, string> = {
      europe: `For city and rail trips linking ${cityList}, 3–5 GB usually covers a week of maps, train apps, and messaging; pick 10 GB or more if you tether a laptop or stay two weeks.`,
      "middle-east": `For navigation, ride-hailing, and messaging around ${cityList}, 3–5 GB fits most short stays; step up to 10–20 GB for longer trips, family visits, or frequent video calls.`,
      "asia-pacific": `For maps, translation, and ride apps across ${cityList}, 5–10 GB is a comfortable range for a one- to two-week trip; choose 20 GB if you upload photos or work on the move.`,
      "north-america": `For a week around ${cityList} using maps, rideshares, and WhatsApp, 3–5 GB is typically enough; choose 10 GB+ if you are road-tripping or streaming between stops.`,
      "south-america": `For city transfers, maps, and messaging across ${cityList}, 3–5 GB covers a typical week; pick 10 GB or more for longer multi-city routes or frequent video calls.`,
      africa: `For transfers, maps, and messaging around ${cityList}, 3–5 GB suits a short city stay; pick 10 GB or more if your itinerary includes remote drives or multi-city travel.`,
    };
    const dataA = dataByRegion[region] ?? dataByRegion.europe;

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
  labelKey: "beforeYouFly" | "umrahPrep" | "destinations" | "deviceCheck";
};

/** Intent / help clusters that strengthen hubs without new country URLs. */
export function getPseoClusterLinks(
  dest: PseoDestination,
): PseoClusterLink[] {
  const region = getPseoRegion(dest);
  const links: PseoClusterLink[] = [
    { href: "/help/before-you-fly", labelKey: "beforeYouFly" },
    { href: "/#device-checker", labelKey: "deviceCheck" },
    { href: "/destinations", labelKey: "destinations" },
  ];
  if (
    region === "middle-east" ||
    dest.slug === "saudi-arabia" ||
    dest.slug === "egypt" ||
    dest.slug === "turkey"
  ) {
    links.splice(1, 0, {
      href: "/help/umrah-esim-before-you-fly",
      labelKey: "umrahPrep",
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
