# NoorLink pSEO engine — CTO decisions

## Goal
Organic acquisition for travel eSIM without ad spend. Hubs rank for “eSIM + country” intent and convert into existing `/plans` → Stripe/PayPal checkout.

## Locked decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Hub URL | `/esim/[slug]` | Search-intent path; `/destinations` stays browse UI |
| Commerce | CTA → `/plans/{slug}` (Saudi → `/hajj-umrah`) | Keep price/fulfillment on proven PDPs |
| Content store (v1) | Versioned seed in `lib/pseo/` | Edge/ISR friendly; TTFB without Supabase RTT |
| Content store (v2) | Supabase `pseo_destinations` | Editorial `is_indexed` batches; same schema |
| Locales | EN all hubs; ES/AR only where demand | Not a blind ×3 URL multiply |
| Release | `is_indexed` gate in sitemap + `generateStaticParams` | Crawl-budget safe |
| ISR | Hubs `revalidate = 2592000` (30d); plans stay `300` | Fast hubs; fresh prices on PDP |
| Seed set | 80 countries (see `lib/pseo/seed.ts`) | Catalog-aligned |
| Growth cadence | ~12 hubs / week, quality-gated | Flip `isIndexed` only when copy is unique |

## Hub strength layers (shipped)

| Layer | What |
| --- | --- |
| FAQ + FAQPage JSON-LD | Template FAQs per country (`lib/pseo/content.ts`); optional seed overrides |
| Airports / install | IATA map (`lib/pseo/airports.ts`) + install-before-land copy |
| Live “From” price | `fetchDestinationStartingPrices` on hub CTA |
| Related hubs | Same region first (`getRelatedIndexedPseo`) |
| Intent clusters | Before-you-fly, device check, Umrah prep (ME), destinations |
| Trust strip | Device check + Trustpilot profile |
| Schema | BreadcrumbList + FAQPage + Product/Offer |
| Internal discovery | `/esim` index, Destinations guides block, Plans hub link |

## Performance targets
- Hub HTML from CDN/ISR (aim TTFB ≪ origin DB)
- No Supabase on the critical path for v1 page render
- Unique Layer-A fields required before `is_indexed = true`
- Waves A–F indexed (80 hubs); next wave = G (not seeded yet)

## Waves
- **A (indexed):** turkey, thailand, mexico, colombia, dominican-republic, egypt, uae, morocco, indonesia, costa-rica
- **B (indexed):** jamaica, bahamas, barbados, spain, italy, france, brazil, canada, saudi-arabia
- **C (indexed):** usa, japan, uk, germany, south-korea, australia, portugal, greece, netherlands, switzerland, ireland, singapore, vietnam, india, philippines, malaysia, ghana, kenya, nigeria, south-africa, argentina, peru, chile, panama, qatar, jordan
- **D (indexed):** kuwait, bahrain, oman, trinidad-and-tobago, aruba, puerto-rico, austria, belgium, poland, sweden, maldives, china
- **E (indexed):** norway, denmark, iceland, croatia, czechia, hungary, new-zealand, hong-kong, sri-lanka, pakistan, ecuador
- **F (indexed):** finland, malta, romania, cyprus, fiji, taiwan, lebanon, tanzania, uganda, rwanda, senegal, tunisia
- **G (staged, not in sitemap):** guatemala, honduras, belize, cayman-islands, uruguay, bolivia, cambodia, bulgaria, algeria, bangladesh, ethiopia, zambia

## Wave G — CFO flip criteria (do not index early)
Wave G is **inventory ready, crawl locked**. All 12 rows have live plans (verified via `/api/v1/plans`, 5 SKUs from $9.99) plus unique notes/airports. `isIndexed` stays **false** until:

1. PR yield/audit work is live on production  
2. GSC shows improving **Indexed** share on Wave A–C (not mostly Discovered–not indexed)  
3. `npm run pseo:quality` is green  
4. Flip in a dedicated PR (batch of ~12), never drip one thin URL at a time  

Skipped for G (sellable but lower priority / higher risk): israel, paraguay, venezuela, russia, ukraine.

## Growth playbook (do this, not 10×20 thin waves)
1. Finish catalog-aligned countries (~90–95 sellable) in waves of ~12.
2. After each wave: GSC — rewrite weak CTR titles/intros before minting more URLs.
3. Locale depth on converters only (ES LatAm/Spain; AR Gulf).
4. Prefer intent clusters (`/learn`, `/help`) linking into hubs over doorway pages.
5. Cap expansion when catalog is covered; invest in refresh + internal links.

## Indexing status (GSC)
- Mid‑Nov 2026 baseline: many hubs still **Discovered – currently not indexed**. Prefer GSC CTR/title refreshes on weak A–C URLs before minting Wave G.
- Waves E–F are already indexed in seed; next growth lever is **yield on the existing 80**, not more thin URLs.
- On-site crawl helps (shipped): homepage Wave A guide links, home footer → `/esim` + destinations, help → `/esim`, Learn → hub links, related hubs, sitemap priority by wave, index lists sort A→F.
- Hub document titles use `{Country} eSIM for travel | NoorLink` (`pseoHubDocumentTitle`) so “country + eSIM” appears early in SERP.
- Hreflang / sitemap use `getPseoIndexableLocales` (**EN only** until translated hub notes exist) — never advertise noindex `/es` or `/ar` hub URLs.
- Manual: GSC URL Inspection on priority EN Wave A–C hubs + `/esim` (sparingly). Re-request indexing after title/intro refreshes.

## Quality gate (anti thin / scaled content)
Google penalizes templated pages with little unique text (scaled content abuse, thin content). A hub is indexable only when **both** hold:
1. `isIndexed: true` in `lib/pseo/seed.ts`
2. It passes `isPseoIndexable` in `lib/pseo/quality.ts`

Current thresholds (`lib/pseo/quality.ts`):
- ≥ **150** English words across intro + roaming tip + APN notes + three hub notes
- Each hub-note field ≥ **25** words
- **Banned scaffolds** (e.g. “Plans for X use partner networks such as…”, “Install the eSIM before boarding…”)
- No heavy **self-duplication** / padding inside a single note field
- Intro+notes 5-gram overlap between hubs ≤ **15%** (`scripts/pseo-quality-check.mjs`)

Rules:
- Hub notes use only facts from `seed.ts` (carrier, cities, frequencies) and `airports.ts`. No prices, speeds, or guarantees.
- Do not reuse openings or install clauses across hubs.
- Non-English hub pages are `noindex` until they have their own translated notes. This avoids thin translated copies of the same template.
- Full audit: `docs/PSEO-AUDIT.md`

Before any Wave flip or deploy:
```
npm run pseo:quality
```
Wired into Cloudflare deploy CI (`.github/workflows/deploy-cloudflare.yml`). Exits 1 if an indexed hub fails the gate or two hubs are near-duplicates. Do not seed Wave G until ~12 catalog countries are ready with hub notes + airports — and GSC yield on A–C is improving.

## Safety layers
A Variable-rich fields · B `is_indexed` · C canonical + hreflang · D 30-day ISR · E FAQ/Offer JSON-LD
