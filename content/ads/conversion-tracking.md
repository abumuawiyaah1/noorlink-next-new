# Google Ads conversion tracking (NoorLink)

**Status:** GA4 live ID set (`G-420F82BF4J`). Native Ads `AW-…` Goals still blocked until Ads account Submit.  
**Campaigns:** Do not enable spend until Purchase fires on a real paid order.

## GA4 (created)

| Field | Value |
| --- | --- |
| Account | NoorLink |
| Property | NoorLink Web |
| Stream | noorlink.co |
| Measurement ID | `G-420F82BF4J` |
| Time zone | New York |
| Key event | `purchase` (default) |
| Pending key event | `begin_checkout` — star it in Admin → Events after first real fire |

## Conversion actions (create in Google Ads → Goals after Submit)

| Action | Role | Count | Site event |
| --- | --- | --- | --- |
| Purchase | Primary | One | `purchase` on `/success` |
| Begin checkout | Secondary | One | `begin_checkout` on `/checkout` (+ gift checkout) |

## Env vars

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-420F82BF4J
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX          # after Ads Goals exist
NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL=xxxxxxxxxxx
NEXT_PUBLIC_GOOGLE_ADS_BEGIN_CHECKOUT_LABEL=xxxxxxxxxxx
```

Set GA4 in `.env.production` + `wrangler.jsonc` vars (shipped). Ads labels later the same way.

## Consent

CookieYes drives Consent Mode v2. Ads/analytics storage stay **denied** until the visitor grants Advertisement / Analytics categories.

## Verify before launch

1. Deploy with `NEXT_PUBLIC_GA_MEASUREMENT_ID` → confirm GA4 Realtime / Tag Assistant sees hits (after cookie consent).  
2. Complete a real small test purchase → confirm `purchase` in GA4; star `begin_checkout` once it appears.  
3. Submit Ads account (card OK) → pause campaign → create Purchase + Begin checkout Goals (or import from GA4).  
4. Keep Search campaign **Paused** until Purchase is verified.
