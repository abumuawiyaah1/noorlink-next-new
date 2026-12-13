# Google Ads conversion tracking (NoorLink)

**Status:** Site wiring shipped (env-gated). Tag is **off** until Ads IDs are set in Cloudflare.  
**Campaigns:** Do not enable spend until Purchase fires on a real paid order.

## Conversion actions (create in Google Ads → Goals)

| Action | Role | Count | Site event |
| --- | --- | --- | --- |
| Purchase | Primary | One | `purchase` on `/success` |
| Begin checkout | Secondary | One | `begin_checkout` on `/checkout` (+ gift checkout) |

## Env vars (Cloudflare Worker + `.env.example`)

```
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL=xxxxxxxxxxx
NEXT_PUBLIC_GOOGLE_ADS_BEGIN_CHECKOUT_LABEL=xxxxxxxxxxx
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXX  # optional
```

## Consent

CookieYes drives Consent Mode v2. Ads/analytics storage stay **denied** until the visitor grants Advertisement / Analytics categories.

## Verify before launch

1. Create the two conversion actions in Ads (account billed/setup complete enough to open Goals).  
2. Paste `AW-…` + labels into Cloudflare secrets; redeploy.  
3. Complete a real small test purchase (or Google Tag Assistant).  
4. Confirm Purchase shows as recorded in Ads → Goals (may take a few hours).  
5. Keep Search campaign **Paused** until step 4 is green.
