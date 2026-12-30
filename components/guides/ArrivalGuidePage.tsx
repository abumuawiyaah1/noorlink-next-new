import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/path";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import "@/styles/guides.css";

type GuideLink = { readonly href: string; readonly label: string };

type ArrivalGuide = {
  readonly title: string;
  readonly kicker: string;
  readonly intro: string;
  readonly inbound: string;
  readonly disclaimer: string;
  readonly sections: {
    readonly entry: {
      readonly title: string;
      readonly rows: readonly {
        readonly situation: string;
        readonly path: string;
        readonly notes: string;
      }[];
      readonly middleEast: string;
      readonly timelines: readonly string[];
      readonly present: readonly string[];
    };
    readonly money: {
      readonly title: string;
      readonly bullets: readonly string[];
      readonly tipping: readonly string[];
      readonly apps: readonly string[];
    };
    readonly highlights: {
      readonly title: string;
      readonly items: readonly {
        readonly name: string;
        readonly body: string;
      }[];
    };
    readonly transit: {
      readonly title: string;
      readonly airports: readonly string[];
      readonly options: readonly {
        readonly option: string;
        readonly best: string;
        readonly watch: string;
      }[];
      readonly stepsTitle: string;
      readonly steps: readonly string[];
      readonly transitNote: string;
      readonly checklist: readonly string[];
    };
    readonly connectivity: {
      readonly title: string;
      readonly body: string;
      readonly diagnostic: readonly string[];
      readonly dualLine: readonly {
        readonly line: string;
        readonly role: string;
      }[];
      readonly landing: string;
    };
    readonly save: {
      readonly title: string;
      readonly items: readonly string[];
      readonly close: string;
    };
  };
  readonly links: readonly GuideLink[];
};

export async function ArrivalGuidePage({ guide }: { guide: ArrivalGuide }) {
  const locale = await getRequestLocale();
  const dict = getDictionary(locale);
  const g = guide;
  const s = g.sections;

  return (
    <>
      <SiteHeader />
      <Breadcrumbs
        items={[
          { href: localizedPath("/", locale), label: dict.common.home },
          { href: localizedPath("/learn", locale), label: dict.learnPage.crumb },
          { label: g.title },
        ]}
      />
      <main className="content-page guide-page">
        <section className="content-hero content-hero--compact guide-hero">
          <div className="content-hero__inner">
            <span className="content-kicker">{g.kicker}</span>
            <h1>{g.title}</h1>
            <p>{g.intro}</p>
            <p className="guide-hero__meta">{g.inbound}</p>
          </div>
        </section>

        <div className="content-shell guide-shell">
          <p className="guide-disclaimer">{g.disclaimer}</p>

          <section className="guide-section" aria-labelledby="guide-entry">
            <h2 id="guide-entry">{s.entry.title}</h2>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th scope="col">Your situation</th>
                    <th scope="col">Typical path</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {s.entry.rows.map((row) => (
                    <tr key={row.path}>
                      <td>{row.situation}</td>
                      <td>{row.path}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{s.entry.middleEast}</p>
            <h3>Recommended timelines</h3>
            <ul>
              {s.entry.timelines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>What to present at immigration</h3>
            <ul>
              {s.entry.present.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="guide-section" aria-labelledby="guide-money">
            <h2 id="guide-money">{s.money.title}</h2>
            <ul>
              {s.money.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Tipping</h3>
            <ul>
              {s.money.tipping.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Apps and emergency contacts</h3>
            <ul>
              {s.money.apps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="guide-section" aria-labelledby="guide-highlights">
            <h2 id="guide-highlights">{s.highlights.title}</h2>
            <ul className="guide-highlights">
              {s.highlights.items.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.body}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="guide-section" aria-labelledby="guide-transit">
            <h2 id="guide-transit">{s.transit.title}</h2>
            <h3>Airports</h3>
            <ul>
              {s.transit.airports.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th scope="col">Option</th>
                    <th scope="col">Best when</th>
                    <th scope="col">Watch-outs</th>
                  </tr>
                </thead>
                <tbody>
                  {s.transit.options.map((row) => (
                    <tr key={row.option}>
                      <td>{row.option}</td>
                      <td>{row.best}</td>
                      <td>{row.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>{s.transit.stepsTitle}</h3>
            <ol>
              {s.transit.steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>{s.transit.transitNote}</p>
            <h3>First 2 hours checklist</h3>
            <ol>
              {s.transit.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>

          <section
            className="guide-section"
            aria-labelledby="guide-connectivity"
          >
            <h2 id="guide-connectivity">{s.connectivity.title}</h2>
            <p>{s.connectivity.body}</p>
            <h3>Compatibility check at home</h3>
            <ol>
              {s.connectivity.diagnostic.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <h3>Dual-line setup</h3>
            <ul>
              {s.connectivity.dualLine.map((row) => (
                <li key={row.line}>
                  <strong>{row.line}:</strong> {row.role}
                </li>
              ))}
            </ul>
            <p>{s.connectivity.landing}</p>
          </section>

          <aside className="guide-pivot" aria-labelledby="guide-save">
            <span className="content-kicker">Stay connected</span>
            <h2 id="guide-save">{s.save.title}</h2>
            <ol>
              {s.save.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>{s.save.close}</p>
            <ul className="guide-pivot__links">
              {g.links.map((link) => (
                <li key={link.href}>
                  <Link href={localizedPath(link.href, locale)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
