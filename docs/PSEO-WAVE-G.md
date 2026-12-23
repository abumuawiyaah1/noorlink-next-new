# Wave G — G.1 live orphans · G.2 staged hold

**Status:** G.1 + G.2 indexed (12 Wave G hubs live in sitemap)  
**Date:** G.2 flipped 2026-12-22 (America/Los_Angeles)

## Commercial rationale

| Decision | Why |
| --- | --- |
| Index 6 Destinations orphans now | Already in `/destinations` browse filters — hubs close SEO/UX gap without random URL spray |
| Keep 6 staged | Cambodia, Bulgaria, Algeria, Bangladesh, Ethiopia, Zambia wait for A–C GSC yield |
| Verify plans first | All return **5 live plans from $9.99** via `/api/v1/plans` |
| Skip RU/UA/VE/IL for G | Higher geo/compliance risk or lower near-term ROI |

## G.1 — indexed (in sitemap)

guatemala · honduras · belize · cayman-islands · uruguay · bolivia

## G.2 — indexed (in sitemap)

cambodia · bulgaria · algeria · bangladesh · ethiopia · zambia

## G.2 ship checklist

- [x] `npm run pseo:quality` green (Dec 2026)  
- [x] `isIndexed: true` on six G.2 slugs  
- [ ] Sparse URL Inspection in GSC for the six new hubs  

## Do not

- Spray all remaining catalog countries into the sitemap  
- Add Russia / Ukraine / Venezuela without a separate risk review  
- Index ES/AR for these hubs until translated notes exist  
