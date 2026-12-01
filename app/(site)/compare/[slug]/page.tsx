import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  COMPARE_PAGES,
  getComparePage,
  getOtherComparePages,
} from "@/lib/compare/data";
import { getDictionary, t } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/path";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { buildPseoBreadcrumbJsonLd, buildPseoFaqJsonLd } from "@/lib/pseo";
import { buildPageMetadata } from "@/lib/seo";
import "@/styles/compare.css";

export const revalidate = 2592000;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return COMPARE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) {
    return buildPageMetadata({
      title: "Compare Travel eSIMs | NoorLink",
      description: "Compare travel eSIM providers before you fly.",
      path: `/compare/${slug}`,
      noIndex: true,
    });
  }

  const locale = await getRequestLocale();
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/compare/${page.slug}`,
    locale,
    availableLocales: ["en"],
    noIndex: locale !== "en",
  });
}

export default async function CompareDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) notFound();

  const locale = await getRequestLocale();
  const dict = getDictionary(locale);
  const others = getOtherComparePages(page.slug);
  const hasThirdCol = page.rows.some((r) => Boolean(r.noorlink));

  const breadcrumbLd = buildPseoBreadcrumbJsonLd([
    { name: t(dict, "common.home"), path: localizedPath("/", locale) },
    { name: "Compare", path: localizedPath("/compare", locale) },
    { name: page.title, path: localizedPath(`/compare/${page.slug}`, locale) },
  ]);
  const faqLd = buildPseoFaqJsonLd(page.faqs);

  return (
    <>
      <SiteHeader />
      <Breadcrumbs
        items={[
          { href: localizedPath("/", locale), label: t(dict, "common.home") },
          { href: localizedPath("/compare", locale), label: "Compare" },
          { label: page.title },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <main className="compare-page">
        <article>
          <header>
            <p className="compare-page__kicker">{page.kicker}</p>
            <h1 className="compare-page__title">{page.title}</h1>
            <p className="compare-page__intro">{page.intro}</p>
            <p className="compare-page__reviewed">
              Last reviewed: {page.lastReviewed}
            </p>
            <div className="compare-page__cta-row">
              <Link
                href={localizedPath("/destinations", locale)}
                className="compare-page__cta"
              >
                Explore NoorLink plans
              </Link>
              <Link
                href={localizedPath("/#device-checker", locale)}
                className="compare-page__cta compare-page__cta--ghost"
              >
                Check device compatibility
              </Link>
            </div>
          </header>

          <section className="compare-page__verdict">
            <h2>Quick verdict</h2>
            <p>{page.verdict}</p>
          </section>

          <section aria-labelledby="compare-table-title">
            <h2 id="compare-table-title" className="compare-page__section-title">
              Side-by-side comparison
            </h2>
            <div className="compare-page__table-wrap">
              <table className="compare-page__table">
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">{page.leftName}</th>
                    <th scope="col">{page.rightName}</th>
                    {hasThirdCol ? <th scope="col">NoorLink</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {page.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.left}</td>
                      <td>{row.right}</td>
                      {hasThirdCol ? <td>{row.noorlink ?? ""}</td> : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="compare-page__two-col">
            <div className="compare-page__card">
              <h2>{page.chooseLeftTitle}</h2>
              <ul className="compare-page__list">
                {page.chooseLeft.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="compare-page__card">
              <h2>{page.chooseRightTitle}</h2>
              <ul className="compare-page__list">
                {page.chooseRight.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {page.noorlinkCallout ? (
            <section className="compare-page__callout">
              <h2>{page.noorlinkCallout.title}</h2>
              <p>{page.noorlinkCallout.body}</p>
              <ul className="compare-page__list">
                {page.noorlinkCallout.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="compare-faq-title">
            <h2 id="compare-faq-title" className="compare-page__section-title">
              Frequently asked questions
            </h2>
            <div className="compare-page__faq-list">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="compare-page__faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="compare-hubs-title">
            <h2 id="compare-hubs-title" className="compare-page__section-title">
              Popular country eSIM guides
            </h2>
            <ul className="compare-page__links">
              {page.featuredHubs.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={localizedPath(`/esim/${hub.slug}`, locale)}
                    className="compare-page__pill"
                  >
                    {hub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="compare-more-title">
            <h2 id="compare-more-title" className="compare-page__section-title">
              More eSIM comparisons
            </h2>
            <ul className="compare-page__links">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={localizedPath(`/compare/${other.slug}`, locale)}
                    className="compare-page__pill"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <footer className="compare-page__cta-row">
            <Link
              href={localizedPath("/destinations", locale)}
              className="compare-page__cta"
            >
              Browse NoorLink destinations
            </Link>
            <Link
              href={localizedPath("/help/before-you-fly", locale)}
              className="compare-page__cta compare-page__cta--ghost"
            >
              Read before-you-fly guide
            </Link>
          </footer>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
