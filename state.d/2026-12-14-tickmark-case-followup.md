### 2026-12-14 — Tickmark case study follows the company-pages release
- **Changed:** `work/tickmark/index.html`: 149 automated tests (was 62), a syntax check of the two page scripts, and one sentence on the company pages, rankings, method page, search and CSV files that went live on 2026-12-14 (A664).
- **Why:** the case study went live the same day with the count from before that release.
- **Status:** local on branch `claude/tickmark-case-followup`, not pushed. Publishing needs the owner's approval.
- **Tested:** `npm test -- --workers=1` 22/22 (desktop + mobile Safari). 149 is `python3 -m unittest` on tickmark main 29348d2; its `test.yml` runs `node --check` on `page.js` and `tickmark/site.js`.
- **Next steps (ranked):**
  1. Ask the owner whether to publish it.
