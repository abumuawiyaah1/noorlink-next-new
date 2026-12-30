# Creator vetting — all travel eSIM competitors

Before a **gifted eSIM**, **affiliate code**, or **paid post**, confirm the creator is not actively promoting **any** rival travel eSIM / travel-data brand (not only Holafly or Airalo).

Code defaults: `lib/outreach-vetting.ts`. **Production databank** (R2 ` _meta/outreach-contacts.json`, manifest **v2**) stores:

- `competitorVetting` — brand/handle lists, search lines, steps, `giftAllowedRisks`
- Per contact: `competitorVet`, `competitorVetAt`, `competitorVetEvidence`, `competitorBrandsFound`

Re-import seed (`/api/team/outreach?seed=1`) refreshes policy from code. POST `/api/team/outreach/vetting` syncs policy only.

## Brands to check

### On our comparison page

Airalo, Holafly, Nomad, Saily, GigSky, Maya / Maya Mobile.

### Also search (common creator affiliates)

Ubigi, AloSIM, Yesim, Jetpac, SimLocal, Keepgo, Flexiroam, Roamless, Instabridge, Truely, Airhub, BNESIM, RedteaGO, Dent, eTravelSIM, WorldSIM, KnowRoaming, Orange Holiday, Vodafone Travel.

**Not competitors for gifting vetting:** local carrier tourist SIMs only (STC, Mobily, Zain) unless they are clearly pushing another **eSIM app** in the same post.

## How to search

### Instagram (posts on their profile)

1. Open profile → search posts.
2. Paste the **IG search line** from team Outreach CRM (“Copy IG search terms”) or use handles:

   `@holafly_esim`, `@airalo`, `@getnomad`, `@sailyesim`, `@ubigi`, `@gigsky`, `@mayamobile`, `@yesim`, `@jetpac`, `@alosim`, `@roamless`, …

3. Look for **#ad**, **paid partnership**, **use my code**, **referral**, plus any brand above.

### Blog / link in bio

Ctrl+F (Find) for the full comma list from `blogVettingSearchTerms()` in code — same brands as above.

## Risk levels

| Level | Meaning | Gifted eSIM? |
| --- | --- | --- |
| **clear** | No recent competitor travel-eSIM promo | Yes |
| **unknown** | Not checked yet | No — vet first |
| **caution** | Old mention or neutral “best eSIM” roundup | Case-by-case |
| **blocked** | Active affiliate, #ad, or recommendation of any rival eSIM brand | No — comments only |

## Known list (`KNOWN_CREATOR_VETTING`)

| Handle | Risk | Notes |
| --- | --- | --- |
| @muslimtravelgirl | **blocked** | [DIY Umrah guide](https://muslimtravelgirl.com/the-ultimate-guide-on-how-to-do-a-diy-umrah/) — **Holafly** affiliate. |
| @saffiyah.travels | **clear** | No travel-eSIM brand found publicly (Dec 2025); re-check all brands on IG. |
| @muslimsgotravel | **clear** | No rival travel-eSIM promo found (Dec 2025); IG gift DM sent — fulfill on reply. |
| Others in seed | **unknown** | Full search before gift. |

## Workflow

1. Pick creator in **Team → Creator outreach**.
2. Read **Competitor vet** panel → copy IG search terms → vet profile.
3. `canOfferGiftedEsim("@handle")` must be `ok` (or approved **caution**).
4. Notes: `competitor_vet: clear|blocked|unknown YYYY-MM-DD` (+ brand name if blocked).

## If already DM’d before vetting

- **No reply:** no QR / gift until full search passes.
- **blocked:** do not offer gift; stay polite if they reply.
- **clear:** send gifted plan + code.

## Later automation

- Modash (or similar) per creator × {Holafly, Airalo, Nomad, …}.
- Paste caption into `scanTextForCompetitorBrands()` in admin notes.