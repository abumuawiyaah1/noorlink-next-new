# Wave 1 go-live audit

**Account:** `700-882-9846`  
**Audited:** 14 Dec 2026 (America/Los_Angeles)  
**Verdict:** **Not ready to Enable** — 3 blockers left (France, RSA copy, Access wallet). Everything else is green or acceptable at $10/day paused.

## Scorecard

| Area | Status | Notes |
| --- | --- | --- |
| Campaigns / budgets | Pass | Umrah $5 · NYC $3.50 · Turkey $1.50 — all **Paused**, **$0** spend |
| Ad groups | Pass | All three Ad group 1 enabled under paused campaigns (Turkey AG re-enabled 14 Dec) |
| Networks | Pass | **Google search** only (Search partners off) on Settings |
| Geos — Umrah | Pass | Canada; United Kingdom; United States |
| Geos — Turkey | Pass | United Kingdom; United States |
| Geos — NYC | **Fail** | Canada; United Kingdom only — **France missing** |
| Presence | Confirm | Not shown on Settings table; open each campaign → Locations → Location options → “People in or regularly in your included locations” |
| Language | Confirm | Settings Language column shows `—` (often = all languages). Set **English** on all three if not already |
| Keywords | Pass | Exact+phrase themed correctly per campaign |
| Keyword final URLs | Pass | Umrah `/hajj-umrah?promo=INSIDER-UMRAH27` · NYC `/plans/usa?promo=INSIDER-DEC26` · Turkey `/plans/turkey` |
| Negatives | Pass | Shared `Noorlink Core Negatives` on all three (see `negative-keywords.md`) |
| RSA copy | **Fail** | Umrah + NYC still say “plans for **Turkey**” in description |
| NYC sitelink `/guides/nyc` | Optional | Not required to Enable; add when convenient |
| Purchase conversion | Pass | Tag Assistant verified earlier; `AW-18632060503` |
| Access wallet | **Fail (human)** | Confirm wholesale balance can cover a few Saudi 10–50GB orders |
| Enable | **Do not** | Only after Fail rows above are cleared |

## Human fix list (before Enable)

1. **NYC → add France** (Locations). Wait for Save spinner to finish; do not navigate away mid-save.
2. **RSA copy** — edit Umrah + NYC responsive search ads: replace Turkey destination language with Umrah / New York (holiday arrival). Keep display path `www.noorlink.co`. Keyword final URLs already land correctly.
3. **Presence** — confirm on each campaign (not Interest / people searching for locations).
4. **Language** — set English if Settings still shows blank/`—`.
5. **Access wallet** — confirm balance / auto-refill on Access (not Zesimo).
6. **Enable** the three paused campaigns only. Do not raise past $10/day in week one.
7. Optional: NYC sitelink → `https://www.noorlink.co/guides/nyc`. Detach leftover `NL Turkey Wave1 #2` from the negative list if it still appears.

## Do not change at Enable

- Budgets ($5 / $3.50 / $1.50)
- Exact + phrase keyword set
- Shared negative list (except search-term adds after traffic)
- Keyword-level final URLs / promo query params
