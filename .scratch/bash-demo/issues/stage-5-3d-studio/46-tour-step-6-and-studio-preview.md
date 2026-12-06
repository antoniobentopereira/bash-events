# 46: Tour step 6 and the Studio preview card

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 240, 241; Implementation Decisions: "3D Studio (stage 5)", "Tour step 6", "Studio preview card", the Tour route); `docs/status.md` "Stage 5 decisions" (closes critique F10)

**What to build:** Tour step 6 shows the visitor's event in 3D: the Studio on the venue they chose with the sound system from step 5, the spotlight on the canvas, one slow camera orbit (none under reduced motion; the camera never orbits by itself outside this step), and a caption naming the venue ("This is Casa Amendoeira with your 14 features, the night of the party."), read from the state. It stays a narration step: no new Choice or Action point, the Tour keeps 14 steps; the "coming soon" wording leaves the caption. The Studio preview card on the Event overview names the venue and the feature count ("Casa Amendoeira in 3D, with your 14 features") and loads no 3D.

**Blocked by:** 43 (Venue twins), 44 (Views, night and people)

**Status:** done

- [x] Step 6 targets the canvas; the caption names the chosen venue and feature count; no "coming soon"
- [x] One slow orbit at step 6 only; none under reduced motion
- [x] Studio preview card names the venue and feature count; the Event overview downloads no 3D code
- [x] Whole Tour clicked through in headless Chrome at 1440 with each of the 5 venues chosen at step 4 (Large and Small sound), and once at 390; caption never covers the canvas's focus or the toolbar
- [x] Tour script tests still pass; `npm test` and `npm run build` pass

## Comments

Done 2026-12-06. Step 6's caption comes from the state through `studioSummary` (shared with the preview card) and shows on the Studio only; the step carries `orbit`, which `useTourOrbit` turns into one 24 s turn in `CameraRig` per arrival (stopped by a drag or a view; none under reduced motion). The guide keeps the callout clear of `.studio-toolbar` (`KEEP_CLEAR`), so at 1440 it sits in the bottom right corner. Walked in headless Chrome: the whole Tour to the closing card at 1440 with each of the 5 venues, Small and Large sound at step 6 each time, and once at 390; the caption never overlapped the toolbar or the canvas's central half; under reduced motion two frames 8 s apart were identical; the Event overview downloaded no 3D chunk. 283 tests and the build pass.
