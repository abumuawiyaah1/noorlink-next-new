import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/path";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import {
  getOrganicPriorityPseoDestinations,
  getPseoLocaleCopy,
  pseoHubPath,
} from "@/lib/pseo";

/**
 * Crawl path from the homepage into GSC priority `/esim/*` corridors, then /esim index.
 */
export async function HomeEsimGuides() {
  const locale = await getRequestLocale();
  const dict = getDictionary(locale);
  const hubs = getOrganicPriorityPseoDestinations();

  return (
    <section
      className="home-esim-guides"
      aria-labelledby="home-esim-guides-heading"
    >
      <div className="container">
        <span className="why-kicker">{dict.pseo.kicker}</span>
        <h2 id="home-esim-guides-heading">{dict.pseo.homeGuidesTitle}</h2>
        <p className="home-esim-guides__blurb">{dict.pseo.homeGuidesBlurb}</p>
        <ul className="home-esim-guides__list">
          {hubs.map((dest) => {
            const copy = getPseoLocaleCopy(dest, locale);
            return (
              <li key={dest.slug}>
                <Link
                  href={localizedPath(pseoHubPath(dest.slug), locale)}
                  className="home-esim-guides__link"
                >
                  {copy.countryName}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={localizedPath("/esim", locale)}
          className="home-esim-guides__all"
        >
          {dict.footer.esimGuides}
        </Link>
      </div>
    </section>
  );
}
