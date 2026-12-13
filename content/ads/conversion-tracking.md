# Google Ads conversion tracking (NoorLink)

**Status:** GA4 + Ads Goals created. Site env wired. **Tag Assistant Purchase verified** (12 Dec 2026 evening, America/Los_Angeles). Search $10/day may be enabled in Ads.  
**Spend:** Enable the three Search campaigns below. Do not raise daily budget past $10 until the first week is stable.

## Google Ads account

| Field | Value |
| --- | --- |
| Account | `700-882-9846` |
| Conversion ID | `AW-18632060503` |
| Campaign status | Ready to enable (Search $10/day, three campaigns) |
| Spend at setup | $0.00 until you click Enable |

## Search $10/day split

Three campaigns, not one. **NYC holiday inbound** is the near-term US door (JFK / EWR / LGA, now through ~5 Jan). **Umrah** stays the year-round core after the holiday window.

| Window | Umrah `/hajj-umrah?promo=INSIDER-UMRAH27` | USA / NYC `/plans/usa?promo=INSIDER-DEC26` | Turkey `/plans/turkey` |
| --- | --- | --- | --- |
| **Now → 5 Jan 2027** (holiday inbound) | $5 | **$3.50** (NYC keywords + `/guides/nyc` sitelink) | $1.50 |
| **From 6 Jan 2027** | $6 | $1.50 (USA travel, NYC still the sitelink) | $2.50 |

USA ad group should lead with New York holiday arrival language (maps/rideshare after immigration), not generic “USA eSIM”. Final URL stays `/plans/usa?promo=INSIDER-DEC26` so checkout gets the holiday code.

**Enable in Google Ads (account `700-882-9846`):** three Search campaigns, not one. Umrah $5 / USA–NYC $3.50 / Turkey $1.50 through 5 Jan 2027. Confirm Access wholesale wallet can cover a few Saudi 10–50GB orders before traffic starts (auto-refill on Access, not Zesimo).

## Where the ads are seen

These are **Google Search** ads only (google.com and local Google domains). They show above/below search results when someone types a matching query. They do **not** show on Instagram, Facebook, YouTube, or Display unless you add those later.

Location targeting is **where the searcher is sitting**, not the trip destination. Use “Presence: people in or regularly in your targeted locations.” Turn **Search partners off** at $10/day.

| Campaign | Show ads to people in | Do not target | Example queries |
| --- | --- | --- | --- |
| Umrah | Western buyers only: United States, United Kingdom, Canada, Australia, France. Optional city focus: NY/NJ, Detroit/Dearborn, Chicago, LA, Houston; London, Birmingham, Manchester, Bradford, Leicester; Toronto, Montreal; Sydney, Melbourne; Paris | Germany, Netherlands, UAE. Do not add Indonesia, Malaysia, Pakistan, Bangladesh, Egypt, Morocco, Nigeria, Turkey, Qatar, Kuwait, or Saudi Arabia | umrah esim, hajj esim, saudi arabia esim |
| USA / NYC holiday | United Kingdom, Germany, France, Italy, Spain, Netherlands, UAE, Saudi Arabia, Qatar, Kuwait | United States (New Yorkers are not inbound visitors) | nyc esim, usa esim, esim jfk, new york travel esim |
| Turkey | United States, United Kingdom, Germany, UAE, Saudi Arabia | Turkey (same reason) | turkey esim, istanbul esim |

Language: English on all three. Optional Arabic ad group later for Umrah in Western metros if you add budget.

Umrah geos are **Western regions** (Muslim diaspora who pay by card and buy travel eSIMs), not Muslim-majority countries. Presence: US, UK, CA, AU, France — optionally the metros above. Drop Germany, the Netherlands, and the UAE. Do not target Indonesia, Pakistan, Bangladesh, Egypt, and similar home markets.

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
