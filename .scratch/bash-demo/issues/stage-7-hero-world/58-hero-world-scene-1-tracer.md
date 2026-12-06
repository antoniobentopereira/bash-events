# 58: Hero world, scene 1 tracer

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** Open with a quick Impeccable `shape` confirmation. Then the static blueprint stage in the Site Home hero becomes the Hero world, running scene 1's full cycle on a loop: the festa de 15 (caption "Festa de 15 · 250 guests · Rio"). Ana's two Agent cursors (suppliers in teal, finance in yellow, labelled by role in small pills of their colour) drop a brief; the red Bash swarm (labelled "Bash" once) builds the hall, dance floor, DJ stage, round tables, bar, cake table and light rig piece by piece in blueprint wireframe; Juliana's Guardian cursor (white) gives the tick and the scene turns solid in the 3D Studio's massing-model style; crowd dots stream through the gates and fill the floor; hold; the scene clears and the cycle starts again. About 10 to 12 s. The caption's second line follows the beats ("Brief from Ana's agents" → "Bash is booking 14 suppliers" → "Checked by Juliana · Guardian" → "Confirmed"). Isometric SVG for the scene, a canvas for cursors, swarm and dots, a GSAP timeline (ADR 0003); GSAP loads only with the Site Home. The scene is described as data (caption, cast, pieces, floor size, crowd) so later scenes are new data on the same cycle. **End by asking Antonio to review the feel before ticket 59 starts.**

**Blocked by:** None (can start immediately)

**Status:** ready-for-human (built; waiting for Antonio's review of the feel)

- [x] Impeccable `shape` confirmation done with Antonio
- [x] Scene 1 plays its full cycle on a loop: brief, wireframe build, Guardian tick, solid, crowd dots, hold, clear
- [x] Cursors in four distinct colours (suppliers teal, finance yellow, Bash red, Guardian white) with their labels; no neon coral
- [x] Caption top right in mist: event line plus a beat line that follows the timeline
- [x] Pauses when the hero is off screen or the tab is hidden, resumes where it stopped
- [x] Reduced motion: scene 1 solid with its crowd, still, caption "Confirmed"
- [x] Phones: runs above the headline with about half the swarm and fewer dots
- [x] Hero headline, lead and buttons stay readable and clickable; the world stays hidden from screen readers
- [x] GSAP is code-split to the Site Home (Platform and other pages do not load it); `npm run build` passes and existing tests pass
- [ ] Checked in headless Chrome at 1440 and 390; Antonio reviewed the feel

## Comments

**2026-12-06, built (Claude).** Shape confirmed with Antonio (all three recommended options): the brief is a small paper card the two Agents carry in and lay flat on the floor; a calm swarm (10 cursors on desktop, 5 below 60rem); the world keeps its current slot. Code in `src/site/heroWorld/` (`scene.ts` the scene as data with the projection and the swarm's spots, `ScenePieces.tsx` the SVG wire and solid layers, `draw.ts` the canvas, `HeroWorld.tsx` the GSAP cycle and the pause), styles in `src/styles/hero-world.css`, DESIGN.md "Hero world". `HeroStage` now takes the scene as children and has 40 units of headroom. GSAP is in the lazy `HeroWorld-*.js` chunk (about 33 kB gzipped), in no other chunk. Cycle about 11.8 s; the beats after the build are timed from the end of the build, so scenes with more pieces just run longer. Checked in headless Chrome at 1440, 820 and 390 px, under reduced motion, and the off-screen pause (scrolled away 9 s mid-build, came back on the same beat). 289 tests and the build pass. `code-review` ran (standards and spec); fixed: colours read from the tokens, one floor-scale helper, the Guardian's tick spot is scene data, swarm geometry in `scene.ts`, the caption fades pause and die with the world, the card keeps its shape. Left on purpose: phone settings and reduced motion are read once at load (no live switch); "phone" means below 60rem, as the hero's layout; `--hw-floor`, `--hw-blush`, `--hw-gold` repeat the massing-model colours also in home.css, how.css and agents.css (token candidates for ticket 61 or 57); cursor labels are 12px (below the Site's 18px floor, recorded in DESIGN.md as part of the drawing); the hold is about 1 s, to judge in the feel review.
