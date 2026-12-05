# 30: Financials redesign

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 151 to 154, 192; Implementation Decisions: Platform depth (stage 4), "Financials screen", "Event state: money"); the 4b list in `docs/status.md`

**What to build:** Financials shows where Ana's money went and how Bash earns. Budget versus actual by category as horizontal bars; committed versus paid; "You paid no fee. Suppliers paid Bash R$X in commission"; notas fiscais, one per payment made; "Export for your accountant", a CSV made in the browser and downloaded (no server). Copy fixes: no "Venue Venue A", no "so far" once the event is finalised. Tour step 14 lands here and its caption ends on the commission line.

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] New event state reads with tests: "there is one nota fiscal per payment made"; "the export has one row per payment"; the commission test stays
- [ ] Bars, committed versus paid, the commission line, notas fiscais and the CSV download (opens in a spreadsheet app with the right columns)
- [ ] Copy right before, during and after the party; step 14's caption ends on the commission line
- [ ] Keyboard and screen reader usable (bars have text values); usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
