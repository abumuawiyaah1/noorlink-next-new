"use client";

import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/path";
import { useLocaleState } from "@/lib/i18n/use-locale";

/** December year-end Insider code — matches 2026-12 Japan/holiday issue. */
const HOLIDAY_PROMO = "INSIDER-DEC26";

export function HolidayUsaPromo() {
  const [locale] = useLocaleState();
  const dict = getDictionary(locale);
  const p = dict.holidayUsaPromo;
  const plansHref = `${localizedPath("/plans/usa", locale)}?promo=${encodeURIComponent(HOLIDAY_PROMO)}`;

  return (
    <section
      className="holiday-usa-promo-section"
      aria-label={p.sectionAria}
    >
      <div className="container">
        <div className="ramadan-promo holiday-usa-promo">
          <div className="promo-content">
            <div className="promo-text">
              <div className="promo-kicker">{p.seasonKicker}</div>
              <h2 className="promo-title">{p.title}</h2>
              <p className="promo-copy">{p.body}</p>
              <div className="promo-code-row" aria-label={p.promoCodeLabel}>
                <span className="promo-code-label">{p.promoCodeLabel}</span>
                <code className="promo-code-value">{p.promoCode}</code>
                <span className="promo-code-detail">{p.promoDetail}</span>
              </div>
              <div className="promo-cta-row">
                <Link href={plansHref} className="btn-nav promo-cta">
                  {p.ctaPlans}
                </Link>
                <Link
                  href={localizedPath("/guides/nyc", locale)}
                  className="promo-cta-secondary"
                >
                  {p.nycGuide}
                </Link>
                <Link
                  href={localizedPath("/esim/usa", locale)}
                  className="promo-cta-secondary"
                >
                  {p.usaGuide}
                </Link>
                <Link
                  href={localizedPath("/help/before-you-fly", locale)}
                  className="promo-cta-secondary"
                >
                  {dict.common.installBeforeFly}
                </Link>
                <Link
                  href={localizedPath("/#device-checker", locale)}
                  className="promo-cta-secondary"
                >
                  {dict.home.ctaPhoneCheck}
                </Link>
              </div>
              <p className="promo-insider-note">{p.specialsNote}</p>
            </div>
            <div
              className="promo-feature-img promo-feature-img--usa"
              role="img"
              aria-label={p.imageAria}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
