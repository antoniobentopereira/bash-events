# 45: Selection and Open contract

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 231, 232, 237; Implementation Decisions: "3D Studio (stage 5)", "Selection", "Accessibility and fallback"); `docs/status.md` "Stage 5 decisions"

**What to build:** Selection works both ways. Clicking an object in the scene, or its row in "In this scene", highlights the object (and the row) and shows a small card with the feature name, supplier and Package, its Feature status badge and "Open contract", which opens the existing contract drawer for that feature (focus returns to where it came from when the drawer closes). Clicking empty space or pressing Escape clears the selection. Rows for features not in 3D open the same card without a highlight. The list is the full keyboard and screen reader way in. No new event state actions.

**Blocked by:** 42 (3D Studio tracer bullet)

**Status:** ready-for-agent

- [ ] Object click and list row select the same feature and highlight both
- [ ] Card shows feature, supplier and Package, Feature status badge, "Open contract"
- [ ] "Open contract" opens the contract drawer; focus returns on close
- [ ] Escape or an empty click clears the selection; not-in-3D rows show the card without a highlight
- [ ] Keyboard walk-through of the list, card and drawer; usable at 390
- [ ] `npm test` and `npm run build` pass

## Comments
