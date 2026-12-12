import type { PseoDestination, PseoFaqItem } from "@/lib/pseo/types";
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

/** Lightweight offer pointing shoppers to live plans (not a hard price promise). */
export function buildPseoOfferJsonLd(input: {
  destination: PseoDestination;
  countryName: string;
  description: string;
  plansPath: string;
  /** Absolute or site-relative product image — required by Google merchant listings. */
  imageUrl: string;
  fromPriceUsd?: number | null;
}) {
  const {
    destination,
    countryName,
    description,
    plansPath,
    imageUrl,
    fromPriceUsd,
  } = input;
  const image = imageUrl.startsWith("http")
    ? imageUrl
    : absoluteUrl(imageUrl);

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: absoluteUrl(plansPath),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: "NoorLink",
      url: absoluteUrl("/"),
    },
    // Digital eSIM: delivered by email/QR — no physical shipment.
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "0",
        currency: "USD",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "US",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 0,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 0,
          unitCode: "DAY",
        },
      },
    },
    // Matches /refund: digital goods are not “returned” once a working QR is delivered.
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "US",
      returnPolicyCategory:
        "https://schema.org/MerchantReturnNotPermitted",
      url: absoluteUrl("/refund"),
    },
  };
  if (fromPriceUsd != null && fromPriceUsd > 0) {
    offer.priceCurrency = "USD";
    offer.price = fromPriceUsd.toFixed(2);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${countryName} travel eSIM`,
    description,
    image: [image],
    brand: { "@type": "Brand", name: "NoorLink" },
    category: "Travel eSIM",
    url: absoluteUrl(`/esim/${destination.slug}`),
    offers: offer,
  };
}
