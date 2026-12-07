"use client";

import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useLocaleState } from "@/lib/i18n/use-locale";

const UMRAH_SEASON_PROMO = "INSIDER-UMRAH27";

export function UmrahPromo() {
  const [locale] = useLocaleState();
  const dict = getDictionary(locale);
  const plansHref = `/hajj-umrah?promo=${encodeURIComponent(UMRAH_SEASON_PROMO)}`;

  return (
    <section className="umrah-promo-section" aria-label={dict.umrahPromo.sectionAria}>
      <div className="container">
        <div className="ramadan-promo">
          <div className="promo-content">
            <div className="promo-text">
              <div className="promo-kicker">{dict.umrahPromo.seasonKicker}</div>
              <h2 className="promo-title">{dict.umrahPromo.title}</h2>
              <p className="promo-copy">{dict.umrahPromo.body}</p>
              <div className="promo-code-row" aria-label={dict.umrahPromo.promoCodeLabel}>
                <span className="promo-code-label">{dict.umrahPromo.promoCodeLabel}</span>
                <code className="promo-code-value">{dict.umrahPromo.promoCode}</code>
                <span className="promo-code-detail">{dict.umrahPromo.promoDetail}</span>
              </div>
              <div className="promo-cta-row">
                <Link href={plansHref} className="btn-nav promo-cta">
                  {dict.umrahPromo.ctaPlans}
                </Link>
                <Link
                  href="/help/umrah-esim-before-you-fly"
                  className="promo-cta-secondary"
                >
                  {dict.common.installBeforeFly}
                </Link>
                <Link
                  href="/help/hajj-umrah-phone-check"
                  className="promo-cta-secondary"
                >
                  {dict.home.ctaPhoneCheck}
                </Link>
                <Link
                  href="/newsletter/2026-12-umrah-season"
                  className="promo-cta-secondary"
                >
                  {dict.umrahPromo.umrahPrep}
                </Link>
                <Link
                  href="/newsletter/2027-01-ramadan-special"
                  className="promo-cta-secondary"
                >
                  {dict.umrahPromo.ramadanSpecial}
                </Link>
                <Link
                  href="/newsletter/2027-04-hajj-special"
                  className="promo-cta-secondary"
                >
                  {dict.umrahPromo.hajjSpecial}
                </Link>
              </div>
              <p className="promo-insider-note">{dict.umrahPromo.specialsNote}</p>
            </div>
            <div className="promo-feature-img" role="img" aria-label={dict.umrahPromo.imageAria} />
          </div>
        </div>
      </div>
    </section>
  );
}
