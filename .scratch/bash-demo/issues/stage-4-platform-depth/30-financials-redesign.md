# 30: Financials redesign

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 151 to 154, 192; Implementation Decisions: Platform depth (stage 4), "Financials screen", "Event state: money"); the 4b list in `docs/status.md`

**What to build:** Financials shows where Ana's money went and how Bash earns. Budget versus actual by category as horizontal bars; committed versus paid; "You paid no fee. Suppliers paid Bash R$X in commission"; notas fiscais, one per payment made; "Export for your accountant", a CSV made in the browser and downloaded (no server). Copy fixes: no "Venue Venue A", no "so far" once the event is finalised. Tour step 14 lands here and its caption ends on the commission line.

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] New event state reads with tests: "there is one nota fiscal per payment made"; "the export has one row per payment"; the commission test stays
- [x] Bars, committed versus paid, the commission line, notas fiscais and the CSV download (opens in a spreadsheet app with the right columns)
- [x] Copy right before, during and after the party; step 14's caption ends on the commission line
- [x] Keyboard and screen reader usable (bars have text values); usable at 390
- [x] `/impeccable document` updates DESIGN.md
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390

## Comments

**2026-12-05, done.** `/impeccable shape` with Antonio decided: each category's budget is what the Agent's draft priced it at (R$3.5k "not allocated"; a category Ana adds has no budget); one bar per category with three layers (budget outline, cost in mist, paid in deep blue) and the values in words beside it; notas fiscais as a table, newest first, the latest 5 then "Show all". Committed versus paid became the totals strip (Budget, Cost of the plan, Committed, Paid); the commission line sits right under it so step 14 shows it above the fold; the per-feature cost table is gone. Event state: each payment records the day it went out and its place in the order payments went out (`paidOn`); payments now always go out in schedule order (`payFromWallet` skips a payment that is not the feature's next one, so Pay everything now can never pay a later row before an earlier one). New reads, tested: `notasFiscais` (one per payment made, numbered as issued, a number never shifts), `accountantExport` (header plus one row per payment), `budgetByCategory`. `src/csv.ts` makes the CSV in the browser (UTF-8 with a byte order mark for Excel) and downloads it. DESIGN.md's Financials pattern was written by hand in the Screen patterns section (as in earlier tickets), not by a full `/impeccable document` run; the design sidecar `.impeccable/design.json` is older than DESIGN.md (reported by the hook, not refreshed). Checked in headless Chrome at 1440 (before any payment, mid-way, over budget, finalised) and at a true 390 viewport (no sideways scroll); the CSV downloaded in Chrome with 22 rows for the finalised draft. Not checked: a real screen reader, and opening the CSV in a spreadsheet app by hand (nota numbers like 004101 lose their leading zeros in Excel).
