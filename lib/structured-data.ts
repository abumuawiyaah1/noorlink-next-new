import { absoluteUrl } from "@/lib/seo";

/** Digital eSIM: email/QR delivery — $0 shipping, returns not permitted once QR works. */
function digitalOfferExtras() {
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: 0,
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
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "US",
      returnPolicyCategory:
        "https://schema.org/MerchantReturnNotPermitted",
      url: absoluteUrl("/refund"),
    },
  };
}

/**
 * Merchant-listing Product for `/plans/*` purchase pages.
 * Uses Offer (not AggregateOffer) — required for merchant listings.
 */
export function productJsonLd(input: {
  name: string;
  description: string;
  path: string;
  image?: string;
  /** Starting / active offer price in USD. Merchant listings need price > 0. */
  priceUsd?: number | null;
}): Record<string, unknown> {
  const price =
    input.priceUsd != null && input.priceUsd > 0
      ? Number(input.priceUsd.toFixed(2))
      : 9.99;
  const pageUrl = absoluteUrl(input.path);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    ...(input.image
      ? { image: [absoluteUrl(input.image)] }
      : {}),
    brand: {
      "@type": "Brand",
      name: "NoorLink",
    },
    url: pageUrl,
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "USD",
      price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "NoorLink",
        url: absoluteUrl("/"),
      },
      ...digitalOfferExtras(),
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path?: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path ? absoluteUrl(item.path) : undefined,
    })),
  };
}
