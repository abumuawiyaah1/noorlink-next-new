import type { PseoFaqItem } from "@/lib/pseo/types";
import type { PseoDestination } from "@/lib/pseo/types";
import { absoluteUrl } from "@/lib/seo";

type BreadcrumbInput = { name: string; path: string };

export function buildPseoFaqJsonLd(faqs: PseoFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildPseoBreadcrumbJsonLd(items: BreadcrumbInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** ItemList for /esim priority corridor (organic discovery). */
export function buildPseoIndexItemListJsonLd(
  hubs: PseoDestination[],
  listName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: hubs.map((dest, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: dest.locales.en.countryName,
      url: absoluteUrl(`/esim/${dest.slug}`),
    })),
  };
}
