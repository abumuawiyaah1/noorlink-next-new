import type { Metadata } from "next";
import "@/styles/content-pages.css";
import { NycArrivalGuidePage } from "@/components/guides/NycArrivalGuidePage";
import { NYC_GUIDE } from "@/lib/destination-hubs/nyc";
import { buildPseoBreadcrumbJsonLd, buildPseoFaqJsonLd } from "@/lib/pseo";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 2592000;

export const metadata: Metadata = buildPageMetadata({
  title: NYC_GUIDE.metaTitle,
  description: NYC_GUIDE.metaDescription,
  path: NYC_GUIDE.path,
  availableLocales: ["en"],
});

const faqs = [
  {
    question: "Do I need ESTA to visit New York from the UK or EU?",
    answer:
      "Most UK and EU Schengen nationals use ESTA under the Visa Waiver Program for short tourism or business stays. Confirm your passport’s eligibility on official CBP pages before you book.",
  },
  {
    question: "How do I get from JFK to Manhattan?",
    answer:
      "Common options are AirTrain plus subway, official yellow taxis, rideshare with working data, or a pre-booked hotel transfer. Follow Ground Transportation signs and ignore informal taxi solicitors inside the terminal.",
  },
  {
    question: "Should I buy a SIM at the NYC airport?",
    answer:
      "Airport SIM counters are convenient but often expensive per GB. Install a travel eSIM on home Wi‑Fi before you fly so maps and rideshare work in the first hour after landing.",
  },
];

export default function Page() {
  const breadcrumbLd = buildPseoBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: NYC_GUIDE.title, path: NYC_GUIDE.path },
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
      <NycArrivalGuidePage />
    </>
  );
}
