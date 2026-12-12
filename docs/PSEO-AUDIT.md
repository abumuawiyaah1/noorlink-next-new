# pSEO engine audit — indexing & scaled-content risk

**Date:** 2026-12-12 (America/Los_Angeles)  
**Scope:** 80 `/esim/[slug]` hubs (Waves A–F), quality gate, FAQ JSON-LD, metadata, internal links  
**Overall risk after remediation:** **Medium → Medium-Low** (was Medium–High on template fingerprint)

## Goal

Ensure hubs can earn organic indexing without being treated as thin/scaled doorway pages.

## What was wrong

| Risk | Evidence |
| --- | --- |
| Formulaic hub notes | ~77/80 coverage lines opened with “Plans for … use partner networks such as…” |
| Identical install clauses | Dozens of arrivals shared “Install the eSIM before boarding…” |
| Clone FAQPage JSON-LD | EN FAQ answers were region slot-fills; same skeletons across hubs |
| Doorway H1 | “Best travel eSIM for {Country}” |
| Weak gate | 150 words / 25-word notes / 20% note-only shingles — length without uniqueness |
| Near-twin intros | e.g. Ireland ↔ Poland roaming frame |

## Protections already in place

- Dual gate: `isIndexed` ∧ `isPseoIndexable`
- EN-only indexation + hreflang (`getPseoIndexableLocales`)
- Commerce on `/plans` (not thin affiliate interstitial alone)
- Related hubs, help clusters, Learn → hub links
- CI: `npm run pseo:quality` on Cloudflare deploy

## Remediations shipped (this workstream)

1. **Broke note scaffolds** — coverage openings diversified; banned patterns in `PSEO_BANNED_NOTE_PATTERNS`
2. **Diversified arrival install clauses** — stock phrases rotated; shared identical clauses reduced
3. **FAQ answer variants** — 3 variants × region for works/install/roaming/vs-SIM/data (slug-hash pick)
4. **Softer H1** — “Travel eSIM guide for {Country}” (EN/ES/AR)
5. **Harder CI** — scaffolding bans, self-duplication detection, intro+notes shingles at **15%** max
6. **Twin intro fix** — Ireland / Poland differentiated
7. **Padding cleanup** — Ghana / Nigeria planning no longer repeats itself

## Gate (current)

| Check | Threshold |
| --- | --- |
| Unique EN words (intro + tips + notes) | ≥ 150 |
| Each note field | ≥ 25 words |
| Banned scaffolds | Fail CI |
| Self-duplication inside a note field | Fail if repeated 5-grams &gt; 15% |
| Intro+notes 5-gram overlap between hubs | ≤ 15% |

## Remaining risk (honest)

- Page **chrome** is still shared (trust strip, calculator, FAQ *questions*). Unique body must keep growing.
- FAQ answers are **variant templates**, not fully hand-written — continue seeding `faqs` / `faqDataHint` on top converters.
- Word floor is still modest; target **~200+** truly unique words as notes thicken.
- GSC “Discovered – not indexed” needs **yield time** after deploy + selective URL Inspection — not Wave G.

## Do / Don’t

| Do | Don’t |
| --- | --- |
| Refresh weak A–C titles/intros; inspect in GSC | Flip Wave G `isIndexed` while A–C are still mostly unindexed |
| Keep Wave G **staged** until CFO flip criteria in `PSEO-ENGINE.md` | Advertise ES/AR hub hreflang without translated notes |
| Add hub-specific FAQ hints on converters | Reintroduce “Plans for X use partner networks…” |
| Run `npm run pseo:quality` before every wave flip | Seed hubs without live `/api/v1/plans` inventory |

## Pass criteria for “engine not flagged”

- [x] No banned scaffolds in indexed notes  
- [x] No intro+note pair above 15% shingle overlap  
- [x] No self-padded planning fields on Ghana/Nigeria-class hubs  
- [x] FAQ answers vary by slug (not one global skeleton)  
- [x] H1 not “Best … for” doorway phrasing  
- [ ] GSC: rising Indexed share on Wave A–C within post-deploy windows (manual)  
- [ ] Optional: hand-written FAQs on top 10 converters  

## Related

- Playbook: `docs/PSEO-ENGINE.md`
- Gate: `lib/pseo/quality.ts` · `scripts/pseo-quality-check.mjs`
- Yield PR: titles/hreflang/Learn links (branch `cursor/pseo-index-yield-f74b`)
