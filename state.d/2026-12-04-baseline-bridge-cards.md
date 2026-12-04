### 2026-12-04 — Baseline and Bridge added to the portfolio
- **Changed:** `index.html` `#work` gains a Baseline card (earned value and schedule health pages) and a Bridge card (variance bridges), both open-source and Live, each linking to its GitHub Pages site and its public repo under `ashinde8513`; the Tickmark card now covers foreign filers under IFRS and says about 6,000 companies; `founder/index.html` `.built-list` gains two rows and the Tickmark row says "SEC annual filings"; `llms.txt` lists both tools; the smoke tests check the two new ids.
- **Why:** Arya approved publishing both tools (A558) and these cards (A559) on 2026-12-04. Both tools ship with invented sample data only, and the cards say so.
- **Tested:** `npx playwright test` 16/16 (desktop + mobile Safari) in a worktree from `origin/main`; all six outbound links on the three tool cards return 200; with six cards the last one spans the row, so the grid has no hole.
- **Next steps (ranked):**
  1. Re-park (PARKED.md). The next project card follows the same two commented slots.
  2. Arya: resubmit `https://resonance-ventures.com/sitemap.xml` in Google Search Console.
