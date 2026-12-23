# Google Ads conversion tracking (NoorLink)

**Status:** GA4 + Ads Goals created. Site env wired. **Tag Assistant Purchase verified** (12 Dec 2026 evening, America/Los_Angeles).  
**Live in Ads (14 Dec 2026, America/Los_Angeles):** three Search campaigns exist with Wave 1 budgets. **All paused / not eligible — $0 spend.**  
**Go-live audit:** `content/ads/wave1-golive-audit.md` — Ads blockers cleared (France + RSA). Confirm Presence/English, then Access wallet, then Enable.

## Google Ads account

| Field | Value |
| --- | --- |
| Account | `700-882-9846` |
| Conversion ID | `AW-18632060503` |
| Campaigns | `NL Umrah Wave1` · `NL NYC Wave1` · `NL Turkey Wave1` |
| Budgets | $5 / $3.50 / $1.50 (sum $10/day) |
| Campaign status | Paused / not eligible (no spend until Enable) |
| Spend at setup | $0.00 |

## Search $10/day split

Three campaigns, not one. **NYC holiday inbound** is the near-term US door (JFK / EWR / LGA, now through ~5 Jan). **Umrah** stays the year-round core after the holiday window.

| Window | Umrah `/hajj-umrah?promo=INSIDER-UMRAH27` | USA / NYC `/plans/usa?promo=INSIDER-DEC26` | Turkey `/plans/turkey` |
| --- | --- | --- | --- |
| **Now → 5 Jan 2027** (holiday inbound) | $5 | **$3.50** (NYC keywords + `/guides/nyc` sitelink) | $1.50 |
| **From 6 Jan 2027** | $6 | $1.50 (USA travel, NYC still the sitelink) | $2.50 |

USA ad group should lead with New York holiday arrival language (maps/rideshare after immigration), not generic “USA eSIM”. Final URL stays `/plans/usa?promo=INSIDER-DEC26` so checkout gets the holiday code.

**Enable in Google Ads (account `700-882-9846`):** only after the finish checklist. Umrah $5 / USA–NYC $3.50 / Turkey $1.50 through 5 Jan 2027. Confirm Access wholesale wallet can cover a few Saudi 10–50GB orders before traffic starts (auto-refill on Access, not Zesimo).

## Wave 1 finish checklist (before Enable)

| Done | Item |
| --- | --- |
| Yes | Three campaigns named + budgets $5 / $3.50 / $1.50 — all paused, $0 |
| Yes | Ad groups enabled (incl. Turkey AG) under paused campaigns |
| Yes | Networks: Google search only (Search partners off) |
| Yes | Umrah locations: UK + US + Canada |
| Yes | Turkey locations: **UK + US only** |
| Yes | NYC locations: UK + Canada + **France** (US removed) |
| Confirm | Presence: “People in or regularly in your included locations” on each campaign |
| Confirm | Language = English (Settings column currently shows `—`) |
| Yes | Keywords: Umrah umrah/hajj/saudi · NYC nyc/usa/jfk · Turkey turkey/istanbul |
| Yes | Keyword final URLs: Umrah / NYC promo paths · Turkey `/plans/turkey` |
| Yes | **Google Ads URLs use `https://www.noorlink.co/...`** — sitelinks must same domain; no `wa.me` sitelinks |
| Yes | Shared list `Noorlink Core Negatives` — `content/ads/negative-keywords.md` |
| Yes | RSA copy: Umrah “plans for Umrah” · NYC “plans for New York” |
| Optional | NYC sitelink → `/guides/nyc` |
| **No** | Access wholesale wallet check, then Enable (do not raise past $10/day week one) |

## Where the ads are seen

These are **Google Search** ads only (google.com and local Google domains). They show above/below search results when someone types a matching query. They do **not** show on Instagram, Facebook, YouTube, or Display unless you add those later.

Location targeting is **where the searcher is sitting**, not the trip destination. Use “Presence: people in or regularly in your targeted locations.” Turn **Search partners off** at $10/day.

| Campaign | Show ads to people in | Do not target | Example queries |
| --- | --- | --- | --- |
| Umrah | **Wave 1:** United Kingdom, United States, Canada (Muslim-dense metros). Research: `content/ads/geo-targeting.md` | Germany, Netherlands, UAE, Saudi Arabia, and Muslim-majority origin countries | umrah esim, hajj esim, saudi arabia esim |
| USA / NYC holiday | **Wave 1:** United Kingdom, Canada, France | United States | nyc esim, usa esim, esim jfk, new york travel esim |
| Turkey | **Wave 1:** United Kingdom, United States | Turkey | turkey esim, istanbul esim |

Language: English on all three. Wave 1 geos (highest expected return on $10/day) are in `content/ads/geo-targeting.md`: UK + US + Canada for Umrah; UK + Canada + France for NYC; UK + US for Turkey.

Social Hub Meta/LinkedIn drafts are separate: those are seen in feeds only after you paste/schedule them — not when you Enable Search.

## Conversion actions (Goals)

| Action | Role | Count | Value | Label | `send_to` |
| --- | --- | --- | --- | --- | --- |
| Purchase | **Primary** | Every | Dynamic (site passes order value + currency) | `Up24CPrBrMsdENfcurRF` | `AW-18632060503/Up24CPrBrMsdENfcurRF` |
| Begin checkout | **Secondary** | — | — | `d8ILCP3BrMsdENfcurRF` | `AW-18632060503/d8ILCP3BrMsdENfcurRF` |

## GA4

| Field | Value |
| --- | --- |
| Property | NoorLink Web |
| Measurement ID | `G-420F82BF4J` |
| Key event | `purchase` (default) |
| Pending | Star `begin_checkout` after first fire |

## Env vars (`.env.production` + `wrangler.jsonc`)

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-420F82BF4J
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-18632060503
NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL=Up24CPrBrMsdENfcurRF
NEXT_PUBLIC_GOOGLE_ADS_BEGIN_CHECKOUT_LABEL=d8ILCP3BrMsdENfcurRF
```

## Site install (already in codebase)

- Base tag: `components/analytics/GoogleTag.tsx` in root layout (Consent Mode ↔ CookieYes)
- `begin_checkout`: `/checkout` + gift checkout beacons
- `purchase`: `/success` with `transaction_id`, `value`, `currency`

## Launch checklist

1. **Done:** Tag Assistant Purchase with value on `/success` (12 Dec 2026)  
2. Star `begin_checkout` as a GA4 key event if it has fired  
3. Check Billing → Promotions for the $500 offer  
4. Enable the three Search campaigns at the split above (do not combine into one $10 campaign)
