# 45: Selection and Open contract

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 231, 232, 237; Implementation Decisions: "3D Studio (stage 5)", "Selection", "Accessibility and fallback"); `docs/status.md` "Stage 5 decisions"

**What to build:** Selection works both ways. Clicking an object in the scene, or its row in "In this scene", highlights the object (and the row) and shows a small card with the feature name, supplier and Package, its Feature status badge and "Open contract", which opens the existing contract drawer for that feature (focus returns to where it came from when the drawer closes). Clicking empty space or pressing Escape clears the selection. Rows for features not in 3D open the same card without a highlight. The list is the full keyboard and screen reader way in. No new event state actions.

**Blocked by:** 42 (3D Studio tracer bullet)

**Status:** done

- [x] Object click and list row select the same feature and highlight both
- [x] Card shows feature, supplier and Package, Feature status badge, "Open contract"
- [x] "Open contract" opens the contract drawer; focus returns on close
- [x] Escape or an empty click clears the selection; not-in-3D rows show the card without a highlight
- [x] Keyboard walk-through of the list, card and drawer; usable at 390
- [x] `npm test` and `npm run build` pass

## Comments

Done 2026-12-06. Rows in "In this scene" are buttons (a disclosure: pressing again clears); the card follows its row in the tab order, shown over the canvas's top left corner on desktop, as a sheet fixed at the bottom on phones, and inline under its row when there is no canvas (not scanned, no WebGL). Selected parts turn Bash's yellow through a `Highlighted` context read by `Matte` (and the dance floor); DJ 1 and DJ 2 share the booth and light it together. The room and the background clear the selection (drags excluded); Escape clears outside a dialog or popover. `ContractButton` gained `label` and `className` for the card's "Open contract". No new tests: selection is checked by looking (spec). Walked through in headless Chrome at 1440 and 390 (row, object click, empty click, Escape, Tab to Open contract, drawer, focus back) and without WebGL. Code review (standards and spec) fixes applied: the named yellow colour, the card no longer covers the no-3D message, a selection that leaves the plan is cleared, DESIGN.md "3D Studio" gained Selection.
