### 2026-12-14 — Headroom card prepared for the portfolio
- **Changed:** `index.html` `#work` gains a Headroom card (contract funding and burn, with the 75 percent notice test), open-source and Live, linking to its GitHub Pages site and its public repo under `ashinde8513`; `founder/index.html` `.built-list` gains one row; `llms.txt` lists the tool; the smoke tests check the new id on both pages.
- **Why:** Headroom went public on 2026-12-11, and Baseline and Bridge got cards the same way. The card says the sample is invented and that the tool does arithmetic and is not contract or legal advice. It makes no claim about use on any employer's data.
- **Status:** prepared locally on branch `claude/headroom-card`, not published. Publishing needs the owner's approval.
- **Tested:** `npx playwright test` 16/16 (desktop + mobile Safari) in a worktree from `origin/main`. With seven cards the last two share a row, so the grid has no hole (1440, 1024 and 390 pixels, Chromium and WebKit). Not checked: the two outbound links, because no network was used.
- **Next steps (ranked):**
  1. Ask the owner whether to publish the card.
  2. If approved: add the dated line to `PARKED.md` and re-park.
