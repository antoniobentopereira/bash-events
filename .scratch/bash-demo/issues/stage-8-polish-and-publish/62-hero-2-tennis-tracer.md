# 62: Hero 2.0, tennis tracer

**Stage:** 8 (Polish and publish), ships with release 7 (ticket 64)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; ADR 0003 for the technique

**What to build:** The Hero world's tennis open scene, once confirmed, becomes a detailed diorama instead of the stage 7 massing model: a court surface with its lines and net, grandstands with seat rows, striped food-stall awnings with menu boards, banners and gates, in a richer palette that is still Bash's own (materials as patterns drawn in code, no image textures). During the hold its signature moment plays: two player dots rally with micro rackets and a micro ball, the grandstand crowd's dots follow the ball, and dots queue at the food stalls. People stay dots. For the whole loop: about 4 to 5 s more of play after Confirmed (about 15 to 17 s per scene), a small pause / play button by the caption (critique F3: keyboard reachable, accessible name, pauses the whole world), and the Guardian beat line held at least about 2.2 s (critique F2). Scene data gains materials, props and a signature moment so the other scenes follow the same shape. Decide by eye whether any prop reads clearly better in Three.js (budget about 1 MB more on Home, loaded after the hero text shows; amend ADR 0003 if used). The festa de 15, wedding and convention keep their stage 7 look until tickets 63 and 64. **End by asking Antonio to review the 2.0 look before ticket 63 starts.**

**Blocked by:** None (can start immediately)

**Status:** ready-for-human (built; waiting for Antonio to review the 2.0 look)

- [x] Tennis scene's solid phase is a detailed diorama: court surface and lines, net, grandstand seat rows, striped food stalls with menu boards, banners, gates; richer palette
- [x] Rally moment: two player dots with micro rackets and a ball; grandstand dots follow the ball; queues at the stalls
- [x] Scene data carries materials, props and the signature moment (shape reusable by the other scenes)
- [x] Each scene plays out about 4 to 5 s longer after Confirmed
- [x] Pause / play button by the caption: keyboard reachable, accessible name, pauses everything (F3)
- [x] Guardian beat line holds at least about 2.2 s (F2)
- [x] Three.js decision made by eye and recorded (ADR 0003 amended if used, within the budget, loaded after the hero text)
- [x] Off-screen and hidden-tab pause still work; GSAP and any 3D load only with the Site Home
- [x] `npm run build` and existing tests pass; checked in headless Chrome at 1440 and 390
- [ ] Antonio reviewed the 2.0 look

## Comment (2026-12-08, implementation)

Built in `src/site/heroWorld/`: scene data gains `material` (a shape's top face), `props` (per piece, only the solid shows them) and `moment` (optional parts: `rally`, `queues`) in `scene.ts`; patterns in `materials.tsx` (grass, clay, paving, seats along x or y, laid at the face's height and corner); props in `ScenePieces.tsx` (awnings, boards, banners, windows, parasols, trees, flags, plain volumes); the moment as pure functions of time in `moment.ts` (5 tests: the ball meets each racket, every bounce lands in the receiver's singles court, the queue steps up) and drawn by `drawMoment` in `draw.ts`; colours as `--hw-*` in `hero-world.css`.

- **Timing:** hold 1.6 to 4.6 s for every scene; scenes about 16 to 17 s, loop about 67 s (a little over the spec's "about 65"). Play after "Confirmed" is about 5.25 s (was about 3.5 s). The other three scenes hold longer with no moment until tickets 63 and 64.
- **F2:** "Checked by ... · Guardian" now stays 2.6 s before "Confirmed"; the Guardian's cursor still leaves at 1.55 s.
- **F3:** pause / play button after the caption's words, 32px, named "Pause the hero animation" / "Play the hero animation", reached by Tab after the hero's buttons (8 tabs from the top), Enter toggles; pauses the timeline, the caption fades and the canvas; remembered while the page is open (also after visiting another page and coming back); no button under reduced motion. The `.hero-world` wrapper is no longer `aria-hidden`: its svg, canvas and caption words are, so the button is announced.
- **Three.js:** not used (decided by eye; every tennis prop reads in SVG). Recorded in DESIGN.md and the spec; ADR 0003 not amended.
- **Checked:** headless Chrome at 1440 and 390 (build, tick, solid, hold), reduced motion, the festa and convention unchanged, off-screen pause, 57 to 60 fps through the solid turn and the hold, the dev-only `window.__heroWorld` hook absent from the build (used to seek scenes for screenshots). 298 tests and the build pass; HeroWorld chunk 41.8 kB gzipped (was about 36).
- **Code review** (standards and spec) fixes applied: the left stand now follows the ball side to side (its view runs down the court), the back stand end to end; the served dot walks out toward the tables and steps aside; trunk colour as a variable; `Plane` type shared; `sceneIndex` naming; the board's line table; a dead `globalAlpha`; the awning takes one `z`. Left as judgement calls: the amount of red in the diorama (Antonio to judge by eye), the canvas draw functions' long parameter lists (pre-existing pattern), the pause state kept in a module variable, state and a ref (needed to survive remounts and be read inside the effect).
