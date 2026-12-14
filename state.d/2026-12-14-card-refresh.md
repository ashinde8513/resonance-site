### 2026-12-14 — Baseline card refreshed, one Tickmark card line corrected
- **Changed:** the Baseline card in `index.html` `#work` and its row in `founder/index.html` now say three pages and name the risk simulation and the readers for Project XML, P6 XER and wide cost exports. The card says "214 automated tests" where it said the expected values were worked out by hand. Its "What's next" no longer lists the wide export, which is built; it now names trying the readers on exports from working schedules. One line of the Tickmark card changes too: the nightly job "screens about 6,000 companies from SEC's bulk data", where it said it scores every SEC filer with a ticker.
- **Why:** the card on the live site describes Baseline as it was on 2026-12-04. The by-hand wording would also sit against the AI-assistant line on the case study the card links to. Tickmark's README says about 6,000 companies, and the build skips filers with under two annual reports, so "every" claimed too much.
- **Status:** local on branch `claude/tool-case-studies`, as its own commit so it can be published with the case studies or left out. Not pushed. Publishing needs the owner's approval.
- **Tested:** `npm test -- --workers=1` 22/22 (desktop + mobile Safari). A narrow check found that a clause on the four public sample files ran ahead of Baseline's README; the clause was dropped.
- **Next steps (ranked):**
  1. Ask the owner whether to publish it with the case studies.
  2. If approved: add the dated line to `PARKED.md` and re-park.
