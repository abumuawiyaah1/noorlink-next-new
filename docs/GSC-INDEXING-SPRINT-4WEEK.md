# GSC indexing sprint — 4 weeks (operator)

**Property:** `sc-domain:noorlink.co`  
**Baseline (30 Dec 2026):** ~31 indexed · ~235 discovered-not-indexed · 260 sitemap URLs  
**Goal:** ~50 indexed with **priority** `/esim/*` corridors indexed first — not all 92 hubs.

**Rule:** ≤20 URL Inspection requests per week. No new `isIndexed` hub flips until priority share moves.

---

## Week 1 — Money corridors + index hub

| # | URL | Notes |
| --- | --- | --- |
| 1 | `https://noorlink.co/esim` | Index page |
| 2 | `https://noorlink.co/esim/turkey` | |
| 3 | `https://noorlink.co/esim/uae` | |
| 4 | `https://noorlink.co/esim/egypt` | |
| 5 | `https://noorlink.co/esim/saudi-arabia` | |
| 6 | `https://noorlink.co/esim/mexico` | |
| 7 | `https://noorlink.co/esim/thailand` | |
| 8 | `https://noorlink.co/esim/usa` | |
| 9 | `https://noorlink.co/esim/japan` | |
| 10 | `https://noorlink.co/esim/uk` | |
| 11 | `https://noorlink.co/hajj-umrah` | Links to Saudi guide (crawl boost) |
| 12 | `https://noorlink.co/compare` | |

**After deploy:** confirm sitemap last read in GSC; spot-check footer links render on homepage.

---

## Week 2 — Arrival clusters + compare depth

| # | URL |
| --- | --- |
| 1 | `https://noorlink.co/guides/nyc` |
| 2 | `https://noorlink.co/guides/istanbul` |
| 3 | `https://noorlink.co/learn/nyc-first-two-hours` |
| 4 | `https://noorlink.co/learn/istanbul-first-two-hours` |
| 5 | `https://noorlink.co/esim/spain` |
| 6 | `https://noorlink.co/esim/france` |
| 7 | `https://noorlink.co/esim/colombia` |
| 8 | `https://noorlink.co/esim/indonesia` |
| 9 | `https://noorlink.co/esim/morocco` |
| 10 | `https://noorlink.co/help/umrah-esim-before-you-fly` |

---

## Week 3 — Wave G.1 + G.2 (only if Week 1–2 URLs show “Indexed”)

G.1: guatemala, cayman-islands, honduras, belize, uruguay, bolivia  
G.2: cambodia, bulgaria, algeria, bangladesh, ethiopia, zambia  

Skip any URL still **Discovered** from Week 1 — re-inspect after title/intro change only.

---

## Week 4 — Re-request + CTR tune

1. GSC → **Performance** → filter `/esim/` → sort by impressions.  
2. For **impressions > 0, clicks = 0** → refresh title/intro in `lib/pseo/seed.ts`, deploy, **one** Inspection per tuned URL.  
3. Re-request indexing for Week 1 URLs still not indexed (max 5).  
4. Log indexed count + clicks in `docs/ORGANIC-ENGINE-PLAYBOOK.md` weekly table (add row).

---

## Do not

- Request all 92 `/esim/*` URLs in one session  
- Flip more `isIndexed` countries while discovered queue > 200  
- Add Product/Offer schema on hub pages  

## Related

- Full paste list: `docs/GSC-INSPECTION-CHECKLIST.md`  
- Playbook: `docs/ORGANIC-ENGINE-PLAYBOOK.md`  
- Code: `ORGANIC_PRIORITY_SLUGS`, `lib/pseo/organic-crawl.ts` (footer + compare strip)