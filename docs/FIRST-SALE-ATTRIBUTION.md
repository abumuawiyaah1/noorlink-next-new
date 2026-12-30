# First sale — find the source & what to improve

Use this after any real **`purchase`** (GA4, Google Ads, or Stripe). Takes ~20 minutes.

## 1. Identify the order (ground truth)

| Source | What to look for |
| --- | --- |
| **Stripe** | Latest succeeded payment → amount, time, customer email |
| **Access / fulfillment** | Matching order ID / package activated |
| **Site email** | Order confirmation to customer |

Note: **order ID / transaction_id**, **time (your timezone)**, **product** (Saudi / Umrah tier), **promo code** if any.

## 2. GA4 (property **G-420F82BF4J**)

**Explore → Free form** or **Reports → Monetization → Ecommerce purchases**

1. Filter **Event name** = `purchase` for the sale date.
2. Open the event → note **transaction_id** (must match order).
3. Same session (User explorer or session path):
   - **Session source / medium** (`google / cpc` = Ads, `google / organic` = SEO, `(direct) / (none)` = typed/bookmark)
   - **Session campaign** (Google Ads campaign name if auto-tagged)
   - **Landing page** (e.g. `/hajj-umrah`, `/esim/turkey`, `/plans/usa`)
   - **First user source** (rough channel)

**Organic pSEO:** look for `utm_source=pseo`, `utm_medium=organic`, `utm_content={country-slug}` on landing or checkout path.

**Paid Umrah:** landing often `/hajj-umrah?promo=INSIDER-UMRAH27` with **google / cpc** and campaign **NL Umrah Wave1**.

## 3. Google Ads (account **700-882-9846**)

**Goals → Conversions → Purchase**

- Did **Purchase** record for that day/window?
- If **yes** with value → sale is very likely **paid search** (same `gclid` path).
- If **no** but GA4 shows `google / cpc` → check **consent**, tag delay, or conversion window (usually 30 days click).

**Campaigns → NL Umrah Wave1** → **Search terms** + **Devices** for the sale day:

- Which query drove the click? (e.g. `umrah esim`, `saudi arabia esim`)
- **Ad group** (Umrah intent vs generic Saudi)
- **Impression share** vs Holafly — still room to grow

## 4. Promo code + checkout attribution (backend admin)

**Admin (FastAPI):** https://api.noorlink.co/admin (Cloudflare Access)

| Where | What to do |
| --- | --- |
| **Orders** → newest row → **View** | Open **metadata_** JSON on the order detail page |
| **Order lookup** (`/admin/order-insight`) | Enter order number `NL-…` (marketing block ships in automation PR) |
| **Insights hub** | Promo redemption chart — e.g. `INSIDER-UMRAH27` order count |

In **metadata_**, read:

- `promo.code` — which offer they used  
- `attribution.landing_path` — first URL (often includes `gclid=` if from Google Ads)  
- `attribution.utm_source` / `utm_medium` — e.g. `pseo` / `organic` for hub traffic  
- `affiliate` — partner referral if any  

Checkout sends **`attribution`** on `/api/checkout/session` when the shopper had UTMs or `gclid` in session:

- `utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm`
- `gclid`
- `landingPath`, `referrer`

If your order record in the backend stores this JSON, open **that order** — it is the most accurate “first landing” for the sale.

| Signal | Likely channel |
| --- | --- |
| `gclid` present | Google Ads |
| `utm_source=pseo` | Organic hub → plans |
| `promo=INSIDER-UMRAH27` on `landingPath` | Umrah ads or Insider/social using that link |
| No UTMs, direct landing | Brand search, word of mouth, or lost attribution (new device / cleared session) |

## 5. Quick decision tree

```
Purchase in GA4?
├─ Session medium = cpc → Umrah/NYC/Turkey campaign (check search term + ad group)
├─ Session medium = organic → GSC landing page; utm_content = hub slug?
├─ Referral / social → which referrer URL?
└─ Direct → promo code + email ask; check Ads “view-through” only if Display added later
```

## 6. What to improve (after you know the channel)

| If sale came from… | Double down | Fix |
| --- | --- | --- |
| **Umrah Ads** | Add winning query as exact/phrase; pin Umrah headlines; keep one final URL with promo | Raise budget only after 3–5 purchases; watch CPA vs Holafly IS |
| **Organic hub** | Internal links to same hub; GSC inspect that URL; tune title/intro if CTR weak | More hubs indexed without clicks — pause new waves |
| **Compare / help** | Link from social/Insider to same path | — |
| **Direct / unknown** | Ask customer “how did you hear about us?” on support thank-you | Ensure MarketingAttributionCapture runs (UTMs on all campaign links) |
| **Instagram** (`ig` / `social` / `link_in_bio`) | Fix bio to tracked `/hajj-umrah?promo=INSIDER-UMRAH27` + UTMs; post **Instagram double down** drafts in Social Hub | See `docs/INSTAGRAM-PLAYBOOK.md` — first sale was Saudi via bio, not Umrah URL |

**Always:** Star **`begin_checkout`** as GA4 key event if not already; compare **begin_checkout → purchase** rate on `/hajj-umrah`.

## 7. North-star after first sale

| Metric | Target |
| --- | --- |
| Umrah campaign | Log CPA, search term, ad group; don't judge on <50 clicks total |
| Organic | First `purchase` with `organic` medium — note landing page in playbook |
| Site | One mobile test: ad URL → checkout → success (tags fire) |

Update `docs/ORGANIC-ENGINE-PLAYBOOK.md` weekly row when the first organic purchase is confirmed.