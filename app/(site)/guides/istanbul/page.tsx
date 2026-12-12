import type { Metadata } from "next";
import "@/styles/content-pages.css";
import { ArrivalGuidePage } from "@/components/guides/ArrivalGuidePage";
import { ISTANBUL_GUIDE } from "@/lib/destination-hubs/istanbul";
import { buildPseoBreadcrumbJsonLd, buildPseoFaqJsonLd } from "@/lib/pseo";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 2592000;

export const metadata: Metadata = buildPageMetadata({
  title: ISTANBUL_GUIDE.metaTitle,
  description: ISTANBUL_GUIDE.metaDescription,
  path: ISTANBUL_GUIDE.path,
  availableLocales: ["en"],
});

const faqs = [
  {
    question: "Do I need an e-Visa for Istanbul?",
    answer:
      "Many passports enter Türkiye visa-free or with an e-Visa for short tourism stays, but eligibility depends on your passport. Confirm on official Turkish e-Visa / MFA pages before you fly.",
  },
  {
    question: "How do I get from IST to Sultanahmet or Taksim?",
    answer:
      "Common options are Havaist airport buses plus metro/tram, official taxis, rideshare with working data, or a pre-booked hotel transfer. Confirm whether you land at IST or SAW — they sit on different sides of the city.",
  },
  {
    question: "Should I buy a SIM at Istanbul Airport?",
    answer:
      "Airport SIM counters are convenient but often marked up. Install a Turkey travel eSIM on home Wi‑Fi before you fly so maps and BiTaksi work in the first hour after landing.",
  },
];

export default function Page() {
  const breadcrumbLd = buildPseoBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: ISTANBUL_GUIDE.title, path: ISTANBUL_GUIDE.path },
  ]);
  const faqLd = buildPseoFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <ArrivalGuidePage guide={ISTANBUL_GUIDE} />
    </>
  );
}
