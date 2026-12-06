# 61: Hero world critique and polish

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** An Impeccable critique of the Hero world only (motion, timing, legibility of the cursors and caption, the solid look, phones, reduced motion); Antonio picks the findings to fix; fix them. Update DESIGN.md "Site hero" for the Hero world. Add 61 to ticket 57's "Blocked by" so the combined release waits for it, and mark stage 7 in `docs/status.md` as built, waiting for 57.

**Blocked by:** 60 (Scenes 3 and 4)

**Status:** done

- [x] Critique run; Antonio picked the findings; picked findings fixed
- [x] DESIGN.md updated for the Hero world
- [x] Ticket 57 lists 61 as a blocker; status.md updated
- [x] `npm run build` and existing tests pass; checked in headless Chrome at 1440, 820 and 390, plus reduced motion

## Comments

**2026-12-06, built (Claude).** Critique: two separate assessments (design review on real-time frames at 1440, 820 and 390 plus reduced motion; detector and browser measurements). Score 19/28; 18 findings; the detector found nothing in the Hero world (caption contrast 11.7:1, cursor labels 4.8:1 or better, canvas sharp on 2x screens, no overlap with the hero copy). Snapshot: `.impeccable/critique/2026-12-06T19-35-38Z__src-site-heroworld-heroworld-tsx.md`. Antonio picked F1, F4, F5, F6, F8, F9, F10, F11, F12 to F17 and F18; left out F2 (Guardian line reading time), F3 (pause control, WCAG 2.2.2) and F7 (caption over the scene on phones, tablets and 1024 px).

Fixes: `HeroWorld.tsx` hides each piece's wires until the swarm draws it (F1), clamps the brief's carry below the canvas top (F4), routes the swarm off the right edge at mid-height (F5), fades the beat line (the whole caption after the last scene) as a scene clears (F6), `crowdFor` 1.7 and `hold` 1.6 (F8; the finished scene still holds about 2 s, Antonio's ticket 58 review), the Guardian's ring and the solid turn outward from the tick by `pieceDistance` (F10, F12; `SOLID`), the reduced-motion still with Juliana's tick and the tick line (F11), Agents holding the card by its corners (`HOLDS`, F14). `draw.ts`: the ring (`drawRing`), `cardSize`, swarm `follow` 5 to 8.5 (F13), a night blue edge on the white pill (F15), crowd waypoints (`along`) and deep blue dots only on the floor (F17). `scene.ts`: `pieceDistance`, `CrowdArea.gate` and `via`, the tennis crowd routed off the courts (F16). `site.css` and `hero-world.css`: `--hw-bleed`; from 80rem the world is 70vw, 14vw past the right edge, 3vw below the hero (F9; between 60 and 80rem it stays as before, because the lead's fixed-size lines reach past 44vw and the raised world crossed them at 1024); below 60rem 120vw, 6vw off the left edge (F18). Checked in headless Chrome at 1440, 1280, 1024, 820 and 390 plus reduced motion; 289 tests and the build pass (HeroWorld chunk about 37 kB gzipped).

**2026-12-06, code review (Claude).** Fixed from the review: the caption's clear fade ran inside the main timeline, which GSAP rewinds when the loop repeats, so the convention's caption would flash back at the wrap; it now runs outside, like `setCaption` (`clearCaption`), and a caption faded out whole always fades back in. Also found while checking the wrap in Chrome: the camera jumped back 6 times closer while the convention's solids were still fading, so a zoomed-in slice showed for a moment; the last scene now fades out with the grid before the jump. Tidied: named constants for the ring and the solid turn (`SOLID`, `RING_START`, `RING_OPACITY`, `DEEP_BLUE_DOT`), `tickPoint`, one path walker for every dot, comments and DESIGN.md wording; `docs/spec.md`'s reduced-motion line now matches F11. Left as judgement calls: the card corners (`HOLDS`) stay in `HeroWorld.tsx`; `drawCursor` still tells the Guardian by colour. For Antonio: the hold after the crowd is now 1.6 s (was 2 s from his ticket 58 review); counting the crowd's last steps the finished scene still rests about 2 s.
