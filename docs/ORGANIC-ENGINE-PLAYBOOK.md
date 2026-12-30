# Organic engine playbook — pSEO + CFO

**Owner:** Grok Build agent (pSEO engineer) · **Goal:** Indexed hubs → clicks → `/plans` → purchase (without more ad spend).

## North-star metrics (weekly)

| Metric | Where | Healthy signal |
| --- | --- | --- |
| **Indexed** `/esim/*` count | GSC → Pages | Rising week over week (not just “discovered”) |
| **Clicks** on Wave A–C hubs | GSC → Performance → filter `/esim/` | >0 on turkey, uae, usa, saudi-arabia |
| **Organic purchases** | GA4: `purchase` where `session medium = organic` | Any sale; segment `utm_content` from hub CTAs |
| **Hub → checkout** | `begin_checkout` with `utm_source=pseo` | Shows pSEO funnel working |

**CFO rule:** Do **not** add new indexed URLs until **priority corridors** gain clicks or indexed share. Traffic comes from **yield on 92 live hubs**, not URL count.

## Funnel (fixed architecture)

```
Google SERP → /esim/{country} (guide + FAQ schema)
            → /plans/{country} or /hajj-umrah (Product/Offer schema + live price)
            → checkout → /success (purchase conversion)
```

- **Merchant Product JSON-LD** lives on **`/plans/*` only** (not hubs).
- Hub CTAs append `utm_source=pseo&utm_medium=organic&utm_content={slug}` for attribution.
- Meta descriptions on hubs include **“from $X”** when live floor price is available.

## Priority corridors (inspection + internal links)

Canonical list: `ORGANIC_PRIORITY_SLUGS` in `lib/pseo/index.ts`.

1. Run **URL Inspection** in GSC on `/esim` + each priority slug (sparingly; ~15 min).
2. Homepage + `/esim` index surface these first (`getOrganicPriorityPseoDestinations`).
3. After deploy with title/meta changes, **re-request indexing** on hubs you changed.

Full inspection checklist: `docs/ORGANIC-TRAFFIC-SPRINT.md`.

## GSC coverage interpretation (Dec 2026 baseline)

| Signal | Meaning | Action |
| --- | --- | --- |
| **Discovered – not indexed** (~228) | Sitemap knows URLs; queue not cleared | Inspection on priorities + internal links (shipped) |
| **Crawled – not indexed** (0 in summary export) | Not a mass quality rejection | Keep uniqueness gate green |
| **Indexed** (~31, Dec 2026) | Small but growing | Footer + `/hajj-umrah` crawl links; 4-week Inspection sprint |

## Weekly operator checklist (~30 min)

1. **GSC** — Indexed count, top queries, CTR on `/esim/turkey`, `/esim/usa`, `/esim/saudi-arabia`.
2. **GA4** — Organic sessions, `purchase`, `begin_checkout` with `utm_source=pseo`.
3. **Deploy** — Only after `npm run pseo:quality` green.
4. **Content** — If impressions ↑ and CTR ↓, rewrite **title + intro** on that hub only (seed `locales.en.intro`).
5. **Social / Learn** — One post or learn note linking into a **priority** hub (NYC, Istanbul, Umrah clusters).

## Do this month

- [ ] Complete GSC inspection list in `docs/GSC-INSPECTION-CHECKLIST.md` (use **www** URLs; includes G.2 six hubs).
- [ ] Hand-tune intros on **top 5** hubs with impressions but 0 clicks (check GSC query report).
- [ ] Track first **organic** `purchase` in GA4; note landing page + `utm_content` (see `docs/FIRST-SALE-ATTRIBUTION.md`).

## Do not

- Index Russia, Ukraine, Venezuela without compliance review.
- Flip `isIndexed` on catalog-fill countries while priority indexed share is flat.
- Put Product/Offer schema back on `/esim/*` hubs.
- Request indexing for all ~92 hubs in one sitting.

## Code map

| Area | Path |
| --- | --- |
| Seed + waves | `lib/pseo/seed.ts` |
| Priority slugs + meta | `lib/pseo/index.ts` |
| Quality gate | `npm run pseo:quality` |
| Sprint checklist | `docs/ORGANIC-TRAFFIC-SPRINT.md` |
| Engine decisions | `docs/PSEO-ENGINE.md` |