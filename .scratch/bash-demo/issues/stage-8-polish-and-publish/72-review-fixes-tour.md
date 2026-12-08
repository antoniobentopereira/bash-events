# 72: Review fixes 3, the Tour

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** The Tour's two ends and its caption: the closing card shows the party, the intro strip stays in colour, and the caption never hides what it narrates.

**Blocked by:** 71 (Review fixes 2)

**Status:** done

- [x] F3 (P1): the closing card "Sofia's party happened." shows the party, not the empty dining room (e.g. the Hero world's festa at its cake moment, beams on the cake), with one line from Juliana; the empty room stays for the pre-party workspace only
- [x] F12: the caption never covers its spotlit target or what it names, and never sits night on night: a preferred placement per step in `tourScript.ts` (step 3 clear of the Guardian card, step 7 clear of the columns it explains, step 14 clear of the chart labels, step 1 after the strip off the workspace hero card)
- [x] F13: the intro strip's earlier frames stay in full colour (a slight opacity drop at most, no tint; the current frame marked by its border); the strip's panel matches the content width, or the page behind dims
- [x] F21: the Platform welcome card does not cover a deep-linked screen (e.g. the 3D Studio): it shrinks to a small pill after a first click elsewhere or about 8 s; its close is grey, not red
- [x] Tests and build pass; all 14 steps, the strip and the closing card checked in headless Chrome at 1440

## Done (2026-12-08)

- F3: the closing card shows the Hero world's festa at its cake moment (`src/assets/tour/festa-cake.webp`, made by `scripts/closing-still.mjs` from the dev server) and Juliana's line "Cake and parabéns right at midnight, every light on Sofia. The dance floor stayed full until three."
- F12: steps can name `clear` (what the caption must not cover) and `place` (preferred spots) in `tourScript.ts`; `placeCallout` (guide.ts, 6 tests) tries the step's places, then beside the target, then the corners. At 1440: step 1 bottom right, off the night card; 3 below the Next step card; 7 top right, above the table; 14 bottom right, clear of the stat cards, commission and the chart's heading and first rows. **Open for Antonio:** at 1440 no spot on Financials is clear of everything: bottom right still covers the value labels on the right of the chart rows from Buffet down. The other spot (above the commission) would cover the Budget and Cost stat cards.
- F13: read frames stay in full colour (the border steps back); the strip spans the main column.
- F21: the welcome card shrinks to a pill after 8 s or a first click elsewhere; grey close.
