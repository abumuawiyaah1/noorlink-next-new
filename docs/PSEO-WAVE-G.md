# Wave G — staged inventory (CFO hold)

**Status:** Seeded · `isIndexed: false` · **not** in sitemap / SSG  
**Date staged:** 2026-12-12 (America/Los_Angeles)

## Commercial rationale

| Decision | Why |
| --- | --- |
| Stage 12, index 0 | Crawl budget is scarce while A–C still show GSC “Discovered – not indexed” |
| Destinations orphans first | Guatemala, Honduras, Belize, Cayman, Uruguay, Bolivia already appear in browse UI — hubs close the SEO/UX gap |
| Verify plans first | All 12 return **5 live plans from $9.99** via `/api/v1/plans?country_id=` |
| Skip RU/UA/VE/IL for G | Sellable, but higher geo/compliance or lower near-term ROI vs orphans + Cambodia/Bulgaria/Africa fill |

## The 12 (flip-ready copy)

1. guatemala · 2. honduras · 3. belize · 4. cayman-islands  
5. uruguay · 6. bolivia · 7. cambodia · 8. bulgaria  
9. algeria · 10. bangladesh · 11. ethiopia · 12. zambia  

Each has unique hub notes + airports and passes a simulated quality flip (`isIndexed: true` dry-run).

## Flip checklist (when GSC allows)

- [ ] Production has yield + audit harden (PR #19 lineage)  
- [ ] Wave A–C Indexed share improving in Search Console  
- [ ] `npm run pseo:quality` green  
- [ ] Set `isIndexed: true` on these 12 in one PR  
- [ ] Re-run quality · deploy · sparse URL Inspection on a few G URLs only  

## Do not

- Flip Wave G to “help indexing” of A–C (more URLs usually hurts)  
- Add Russia / Ukraine / Venezuela without a separate risk review  
- Index ES/AR for these hubs until translated notes exist  
