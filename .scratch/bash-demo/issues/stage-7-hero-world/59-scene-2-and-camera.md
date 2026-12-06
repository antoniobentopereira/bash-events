# 59: Scene 2 (wedding) and the camera between scenes

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** The loop gains scene 2, the wedding ("Wedding · 150 guests · Santa Teresa"): Clara and Rafael's agent drops the brief, the swarm builds the garden, arch, rows of chairs, tent, long tables and bar, and Beatriz gives the tick. Between scenes the finished scene fades back to wireframe and clears while the camera pulls back to the next scene's floor size (floor grows, dots smaller and denser); after the last scene a soft fade brings scene 1 back at its own scale. Apply any changes from Antonio's review of 58 first.

**Blocked by:** 58 (Hero world, scene 1 tracer)

**Status:** done

- [x] Antonio's feedback on 58 applied
- [x] Wedding scene plays its full cycle with its own cast and caption beats
- [x] Clear plus camera pull-back between scenes; soft fade from the last scene back to scene 1
- [x] Reduced motion, off-screen pause and phones still behave as in 58
- [x] `npm run build` passes; checked in headless Chrome at 1440 and 390

## Comments

**2026-12-06, built (Claude).** Antonio's only feedback on 58 (hold about 2 s) was already in. The wedding is data in `scene.ts` (`WEDDING`, 40 m floor): a sage lawn with hedges, the arch with a blush aisle and 36 chairs in six rows on the left, the tent at the back, three long tables in front of it, the bar by the front gate; one Agent labelled "suppliers" (teal), Guardian Beatriz, "Bash is booking 11 suppliers", 150 dots (one per guest). Everything sits in the part of the floor the hero shows. `SCENES` is the loop's order; ticket 60 appends scenes 3 and 4. The cycle code now chains one segment per scene in one GSAP timeline. The camera is the floor size in metres: while a scene clears (now 1.3 s, so the festa runs about 13.2 s and the wedding about 12.6 s) it pulls back over 1.1 s to the next floor. `zoomAbout` shrinks the outgoing scene and the canvas about the floor's centre, and the new `FloorGrid` (fixed 4 m squares, clipped to the slab; `HeroStage grid={false}`) gains squares at the edges. After the last scene the grid fades out and back in at the first scene's scale. The caption fades both lines when a scene starts. Swarm: on a piece with more shapes than cursors, the cursors spread through the shapes. Dancing dots are now an area flag (`dance`). Checked in headless Chrome at 1440 and 390 px, under reduced motion (festa finished, still), and the off-screen pause (scrolled away 9 s mid-wedding, resumed on the same beat). 289 tests and the build pass (HeroWorld chunk about 35 kB gzipped). `code-review` (standards and spec) fixes applied: the lawn is sage, not teal (teal is the suppliers cursor); 150 wedding dots instead of 120; an explicit camera and grid reset at the loop's start; `FloorGrid.tsx` split out; clearer names. Left for Antonio's eye or ticket 61: the clear adds 0.3 s, so scene cycles are a little over the spec's "about 10 to 12 s"; the single Agent carries the card by one corner; the three "zoom about the centre" formulas (SVG scenes, grid, canvas) are kept separate; the grid's 4 m step will need a coarser level for ticket 60's big floors.
