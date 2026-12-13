# Google Ads conversion tracking (NoorLink)

**Status:** GA4 + Ads Goals created. Site env wired. **Campaigns must stay PAUSED** until Tag Assistant passes.  
**Spend:** Do not enable Search until Purchase fires on a real paid order.

## Google Ads account

| Field | Value |
| --- | --- |
| Account | `700-882-9846` |
| Conversion ID | `AW-18632060503` |
| Campaign status | **Paused** (Search $10/day — do not enable until Purchase verifies) |
| Spend at setup | $0.00 |

## Search $10/day split (keep paused)

Three campaigns, not one. **NYC holiday inbound** is the near-term US door (JFK / EWR / LGA, now through ~5 Jan). **Umrah** stays the year-round core after the holiday window.

| Window | Umrah `/hajj-umrah?promo=INSIDER-UMRAH27` | USA / NYC `/plans/usa?promo=INSIDER-DEC26` | Turkey `/plans/turkey` |
| --- | --- | --- | --- |
| **Now → 5 Jan 2027** (holiday inbound) | $5 | **$3.50** (NYC keywords + `/guides/nyc` sitelink) | $1.50 |
| **From 6 Jan 2027** | $6 | $1.50 (USA travel, NYC still the sitelink) | $2.50 |

USA ad group should lead with New York holiday arrival language (maps/rideshare after immigration), not generic “USA eSIM”. Final URL stays `/plans/usa?promo=INSIDER-DEC26` so checkout gets the holiday code. Do not unpause until Tag Assistant Purchase is verified.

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

## Verify before launch

1. Deploy this env → Tag Assistant on `/checkout` and `/success`  
2. Confirm `begin_checkout` + Ads conversion hits; confirm `purchase` with value on success  
3. Check Billing → Promotions for the $500 offer  
4. Keep Search **Paused** until Purchase is verified in Ads Goals
