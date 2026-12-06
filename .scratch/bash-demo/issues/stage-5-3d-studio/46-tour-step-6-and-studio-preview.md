# 46: Tour step 6 and the Studio preview card

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 240, 241; Implementation Decisions: "3D Studio (stage 5)", "Tour step 6", "Studio preview card", the Tour route); `docs/status.md` "Stage 5 decisions" (closes critique F10)

**What to build:** Tour step 6 shows the visitor's event in 3D: the Studio on the venue they chose with the sound system from step 5, the spotlight on the canvas, one slow camera orbit (none under reduced motion; the camera never orbits by itself outside this step), and a caption naming the venue ("This is Casa Amendoeira with your 14 features, the night of the party."), read from the state. It stays a narration step: no new Choice or Action point, the Tour keeps 14 steps; the "coming soon" wording leaves the caption. The Studio preview card on the Event overview names the venue and the feature count ("Casa Amendoeira in 3D, with your 14 features") and loads no 3D.

**Blocked by:** 43 (Venue twins), 44 (Views, night and people)

**Status:** ready-for-agent

- [ ] Step 6 targets the canvas; the caption names the chosen venue and feature count; no "coming soon"
- [ ] One slow orbit at step 6 only; none under reduced motion
- [ ] Studio preview card names the venue and feature count; the Event overview downloads no 3D code
- [ ] Whole Tour clicked through in headless Chrome at 1440 with each of the 5 venues chosen at step 4 (Large and Small sound), and once at 390; caption never covers the canvas's focus or the toolbar
- [ ] Tour script tests still pass; `npm test` and `npm run build` pass

## Comments
