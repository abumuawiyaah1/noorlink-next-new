# Creator vetting — competitor eSIM check

Before a **gifted eSIM**, **affiliate code**, or **paid post**, confirm the creator is not actively promoting another travel eSIM brand.

## Competitors to check

Holafly, Airalo, Nomad, Saily, Ubigi, GigSky, Maya Mobile, Yesim, Jetpac, SimLocal (and `#ad` + “eSIM” together).

**Instagram:** search their posts for `@holafly_esim`, `@airalo`, `#holafly`, `#airalo`, `HolaflyCreator`, `airalopartner`.

**Blog / bio link:** browser Find (Ctrl+F) on `holafly`, `airalo`, `referral`.

## Risk levels

| Level | Meaning | Gifted eSIM? |
| --- | --- | --- |
| **clear** | No recent competitor promo found | Yes |
| **unknown** | Not checked yet | No — vet first |
| **caution** | Old mention or generic comparison post | Case-by-case |
| **blocked** | Active affiliate, #ad, or “I use Holafly/Airalo” in Umrah/travel content | No — comments only |

## Known list (code: `lib/outreach-vetting.ts`)

| Handle | Risk | Notes |
| --- | --- | --- |
| @muslimtravelgirl | **blocked** | [DIY Umrah guide](https://muslimtravelgirl.com/the-ultimate-guide-on-how-to-do-a-diy-umrah/) promotes **Holafly** + referral. Do not gift; optional polite comment only. |
| @saffiyah.travels | **clear** | Public search (Dec 2025): no Holafly/Airalo promo found. OK to gift after quick IG re-check. |
| @muslimsgotravel | **unknown** | No confirmed competitor post in search; **re-check IG** before gift (email outreach may already exist). |
| @lifewithhadz | **unknown** | Prior DM sent — vet before any second gift. |
| Others in seed | **unknown** | Vet before gift. |

## Workflow (with Creator outreach admin)

1. Pick creator → run **IG vetting steps** (`IG_VETTING_STEPS` in `outreach-vetting.ts`).
2. Call `canOfferGiftedEsim("@handle")` in code or read table above.
3. **Copy for DM** only if `ok: true` (clear or approved caution).
4. Note in CRM: `competitor_vet: clear|blocked|unknown YYYY-MM-DD`.

## If already DM’d before vetting

- **No reply yet:** do not follow up with gift until vet passes.
- **blocked:** do not offer gift; if they reply, honest line: “We focus on Muslim-founded Umrah eSIM — happy to stay in touch if you’re exploring alternatives.”
- **clear:** proceed with QR + `INSIDER-UMRAH27` or custom code.

## Automate later (optional)

- Modash/content-library search by creator handle + brand Holafly/Airalo.
- Admin button: “Open IG vetting” → profile URL from `instagramProfileSearchUrl()`.