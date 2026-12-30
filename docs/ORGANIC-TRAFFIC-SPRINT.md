# Organic traffic sprint — start now

**CFO rule:** Traffic comes from **indexed pages that earn clicks**, not from minting more thin URLs.

**Playbook:** `docs/ORGANIC-ENGINE-PLAYBOOK.md` · Priority slugs in code: `ORGANIC_PRIORITY_SLUGS`

## GSC baseline (22 Dec 2026 export)

| Metric | Value |
| --- | --- |
| Indexed | ~31 (30 Dec 2026) |
| Discovered – not indexed | ~235 |
| Crawled – not indexed | 0 |

Most not-indexed URLs are **queue**, not errors. Focus on **priority corridors** + SERP CTR, not more sitemap rows.

## Ship order

1. Merge organic yield PR to production  
2. Wait for Cloudflare Workers deploy  
3. In **Google Search Console** (manual, ~15 min):

### URL Inspection — request indexing (priority order)

Do these first (refreshed titles/intros + homepage links):

| Priority | URL |
| --- | --- |
| 1 | https://noorlink.co/esim |
| 2 | https://noorlink.co/esim/turkey |
| 3 | https://noorlink.co/esim/uae |
| 4 | https://noorlink.co/esim/egypt |
| 5 | https://noorlink.co/esim/saudi-arabia |
| 6 | https://noorlink.co/esim/mexico |
| 7 | https://noorlink.co/esim/thailand |
| 8 | https://noorlink.co/esim/usa |
| 9 | https://noorlink.co/esim/japan |
| 10 | https://noorlink.co/esim/uk |
| 11 | https://noorlink.co/esim/spain |
| 12 | https://noorlink.co/esim/france |
| 13 | https://noorlink.co/compare |
| 14 | https://noorlink.co/esim/guatemala *(new G.1)* |
| 15 | https://noorlink.co/esim/cayman-islands *(new G.1)* |
| 16 | https://noorlink.co/guides/nyc *(arrival cluster)* |
| 17 | https://noorlink.co/learn/nyc-first-two-hours |

Also submit / update sitemap: `https://noorlink.co/sitemap.xml`

**Copy-paste list:** `docs/GSC-INSPECTION-CHECKLIST.md`

## What this PR already does for traffic

| Lever | Effect |
| --- | --- |
| Better titles + intros | Higher CTR when pages appear in SERP |
| EN-only hreflang | Stops confusing Google with noindex locale URLs |
| Harder uniqueness gate | Lowers scaled-content risk / deindex risk |
| Homepage links → A + money B | Crawl equity to converters |
| G.1: 6 Destinations orphans indexed | Closes browse→guide gap (Guatemala, Honduras, Belize, Cayman, Uruguay, Bolivia) |
| Remaining 6 Wave G staged | Ready later — no crawl spend yet |

## G.2 — request indexing (after deploy)

| URL |
| --- |
| https://noorlink.co/esim/cambodia |
| https://noorlink.co/esim/bulgaria |
| https://noorlink.co/esim/algeria |
| https://noorlink.co/esim/bangladesh |
| https://noorlink.co/esim/ethiopia |
| https://noorlink.co/esim/zambia |

## Do not do this week

- ~~Flip Cambodia / Bulgaria / Algeria / Bangladesh / Ethiopia / Zambia yet~~ *(G.2 shipped Dec 2026)*  
- Add Russia / Ukraine / Venezuela hubs  
- Blindly request indexing for all 86 hubs (quota + noise)

## Measure (2 weeks)

- GSC: Indexed count for `/esim/*`  
- Clicks on Wave A–C hubs  
- Impressions for `{country} esim` queries  
- If Indexed↑ and clicks flat → keep improving titles; if Indexed flat → more internal links + Inspection, not more URLs  
