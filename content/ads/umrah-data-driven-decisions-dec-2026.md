# Umrah Ads — data + competitor decisions (Dec 2026)

**Account:** `700-882-9846` · **Campaign:** `NL Umrah Wave1`  
**Data window:** 12–21 Dec 2026 (all history) · **Sources:** Google Ads UI, auction insights, third-party Umrah eSIM roundups, Holafly paid-media case study

## Our statistics (facts only)

| Metric | Value |
| --- | --- |
| Impressions | 190 |
| Clicks | 20 |
| Spend | $37.21 |
| Conversions | 0 |
| CTR | 10.53% |
| Avg CPC | $1.86 |
| Impression share | **12.55%** (vs Holafly **68.86%**) |

### Where money goes

| Bucket | Impr | Clicks | Cost | Share of spend |
| --- | --- | --- | --- | --- |
| `"saudi arabia esim"` + `[saudi arabia esim]` | 168 | 16 | $30.19 | **81%** |
| Umrah/Hajj keywords (`esim umrah`, `umrah esim`, `esim for umrah`) | 22 | 4 | $7.02 | 19% |

**Read:** Ads win **generic Saudi eSIM** auctions, not **Umrah-branded** queries yet. Umrah keywords have **higher CTR** (16–50% on tiny N) — better intent, under-funded.

### Clicks that are unlikely to buy NoorLink

| Search term | Clicks | Cost | Issue |
| --- | --- | --- | --- |
| `wadi esim for saudi arabia` (+ wadi variants) | 1+ | ~$1.48+ | Competitor brand — **phrase `wadi` added** |
| `cheap esim for saudi arabia` | 1 | $1.48 | Price shopping — Nomad/Airalo undercut on 10GB |
| `lebara` / `maya` / `bnesim` terms | 0–1 impr | — | Other brands — **negate** |

### Clicks worth keeping

| Search term | Signal |
| --- | --- |
| `best esim for saudi arabia` | Comparison — win on **pilgrimage + hotspot** in copy/LP |
| `best saudi esim for umrah` | High intent |
| `umrah esim`, `umrah sim package` | High intent |
| `esim for saudi arabia from uk` | Matches geo (UK) |

**Do not** judge conversion until **≥50 clicks** on one landing URL; we are at 20.

---

## Competition (research, not our spend)

| Player | Auction share | Product / message | Paid search |
| --- | --- | --- | --- |
| **Holafly** | ~69% impr share | **Unlimited day-passes**, Mobily, “Makkah” URLs, install before land | **Heavy** (~36% of traffic paid per industry scans); destination keywords in **origin** geos |
| **Airalo** | ~32% | Flexible GB + unlimited tiers, Zain; affiliate-heavy | Light paid |
| **Maya / Lebara / etc.** | 33–61% | Local/brand SIM alternatives | Retail brand awareness |
| **Nomad** | (content) | **Cheapest 10GB** in roundups | Price leader for comparison queries |

### What wins in Umrah roundups (2026 content)

1. **Install before you fly** — Holafly/Google case studies stress this; matches our brand.
2. **Unlimited** — Holafly/Airalo dominate headlines; pilgrims fear running out near Haramain.
3. **Hotspot for family** — Holafly caps **1 GB/day** tethering; Airalo often unlimited hotspot on Saudi unlimited.
4. **Network name** — Mobily (Holafly), Zain (Airalo); we use **STC & Mobily** on pilgrimage plans.
5. **Nusuk / local SIM** — Content warns travel eSIM may **not** get zero-rated Nusuk; honest positioning = “data for maps + WhatsApp,” not “replace ministry app magic.”

### NoorLink **defensible angles** (use in RSA + LP)

| Angle | vs competition |
| --- | --- |
| **Dedicated Hajj & Umrah SKUs** | Not a generic “Saudi 10GB” SKU only |
| **Hotspot included** (no 1GB/day cap story) | vs Holafly Makkah pages |
| **Fixed GB + honest unlimited** (3GB/day then 1 Mbps) | vs opaque “unlimited” only |
| **10% INSIDER-UMRAH27** | vs Holafly (roundups note no affiliate discount) |
| **24/7 WhatsApp** for pilgrims | vs app-only support |
| **Pre-Ramadan / season** | Timing match without fake urgency |

Avoid bidding on **cheapest** / **cheap** — we will not win Nomad on price at $5/day.

---

## Decisions (CFO-approved logic)

### A. Google Ads structure

1. **Keep one campaign** ($5/day) — do not split budget yet.
2. **Add ad group `Umrah intent`** (20–30% of impressions target over time):
   - Keywords: `[umrah esim]`, `[esim umrah]`, `[hajj esim]`, `"esim for umrah"`, `[best esim for umrah]` (if available), `"umrah sim"`.
   - RSA: pilgrimage headlines only; same promo final URL.
   - **Higher manual CPC** (+30% vs generic ad group) once volume allows.
3. **Generic ad group** keeps `"saudi arabia esim"` but RSA adds **comparison** lines (hotspot, Umrah plans, code) so `best esim` queries see differentiation.

### B. Negatives (shared list)

| Phrase | Reason |
| --- | --- |
| `wadi` | Competitor — done |
| `lebara` | Brand shopping |
| `maya` | Brand (maya.net in auction) |
| `bnesim` | Brand |
| `cheapest` | Price floor we do not win |
| `cheap` | Optional after 2nd cheap click with no checkout |

### C. Creative (RSA) — replace generic-only headlines with:

- `Hotspot Included — No 1GB Cap`
- `Umrah Plans STC & Mobily`
- `Fixed GB or Honest Unlimited`
- `Not Just Saudi Tourist eSIM`
- `10% Off Pilgrimage Plans`

Pin **Umrah** headline in Umrah ad group; pin **Hotspot** or **Makkah** in generic.

### D. Landing & offer

- **Merge PR #48** — paid layout removes route noise; required for ad traffic.
- LP must show **Connected Pilgrim 10GB** + **unlimited day-pass** above fold (competitors sell unlimited).
- Test checkout weekly; track **`begin_checkout`** with `gclid`.

### E. Scale rules

| Gate | Action |
| --- | --- |
| <50 clicks | Optimize structure + negatives only; no budget up |
| 50+ clicks, 0 `begin_checkout` | LP/checkout bug hunt |
| `begin_checkout` but 0 purchase | Promo, price, payment, fulfillment |
| 5+ purchases / 30d | Maximize conversions; consider $7–10/day Umrah only |

---

## Implementation checklist

- [ ] Add negatives: `lebara`, `maya`, `bnesim`, `cheapest` (phrase)
- [ ] Create **Umrah intent** ad group + RSA
- [ ] Refresh generic RSA with competitor-diff headlines
- [ ] Merge site PR #48
- [ ] Re-pull search terms in 7 days

Related: `umrah-ramadan-season-2027.md`, `umrah-conversion-playbook.md`, `lib/compare` Holafly rows.