# 63: Hero 2.0, festa de 15 and wedding

**Stage:** 8 (Polish and publish), ships with release 7 (ticket 64)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; ADR 0003 for the technique

**What to build:** The festa de 15 and the wedding take the 2.0 look Antonio approved in ticket 62. Festa de 15: a wooden dance floor, tablecloths on the round tables, a DJ booth, the cake, string lights and a moving-head light rig whose beams sweep over the floor; its moment: dots dance under the sweeping lights, then the cake moment. Wedding: grass, a flower arch, an aisle runner, the tent, long tables and string lights; its moment: two dots walk down the aisle while the seated rows turn. People stay dots.

**Blocked by:** 62 (Hero 2.0, tennis tracer)

**Status:** done

- [x] Festa de 15 in the 2.0 look with its props; moving-head beams sweep the dance floor
- [x] Festa de 15 moment: dots dancing under the lights, the cake moment
- [x] Wedding in the 2.0 look with its props
- [x] Wedding moment: two dots walk the aisle, the seated rows turn
- [x] The loop runs through all scenes without a seam; the camera between scenes is unchanged
- [x] `npm run build` and existing tests pass; checked in headless Chrome at 1440 and 390

## Comment (2026-12-08, implementation)

Built on ticket 62's shape (`scene.ts` data, `materials.tsx`, `ScenePieces.tsx`, `moment.ts`, `draw.ts`).

- **Festa de 15:** plum carpet and parquet (new materials), white tablecloths with an overhanging top and flowers in gold vases, the DJ booth (red lit front, decks, speakers, a sign on the wall), a three-tier cake, the bar's lit shelves and stools, blush drapes, string lights (new `string` prop) along the walls and from the truss, three night blue moving heads. Flowers are a new `bloom` prop (pink, white, red).
- **Festa moment:** the beams (pink, yellow, world blue) sweep the dance floor as canvas cones with soft pools under the crowd (no Three.js, as planned); the dance floor's dots bob as before. Sofia (a paper dot) dances in the middle, walks to the cake, and 3.9 s into the moment every beam swings onto the cake table, a warm glow rises and the sparklers throw sparks. **Antonio to confirm** this reading of "the cake moment".
- **Wedding:** the tennis open's mown grass with deeper hedges and five trees, a flower arch, flowers along the blush runner, the marquee with string lights under its edges, long tables with gold runners and flowers, four strings of lights on posts over them, the bar with a wood top. The sage lawn tone is gone.
- **Wedding moment:** one guest on each ceremony chair (a crowd area can now give exact `spots`; phones take every other chair); 1.7 s in, the couple (a paper dot and a night blue dot) walk the aisle to the arch in 3.4 s; each row turns toward them as they come within 5 m and follows them on.
- **Tests:** 3 new pure-function tests in `moment.test.ts` (beams stay on the dance floor then land on the focus, the girl reaches the cake before the sparklers, the aisle walk). 301 tests and the build pass; HeroWorld chunk 44.9 kB gzipped (was 41.8).
- **Checked:** headless Chrome at 1440 and 390 (the solid turn, both moments, the clear and the camera to the next scene unchanged), reduced motion (the finished festa, still, with its beams), 61 fps through both moments, the dev hook (now also `moments`) absent from the build.
- **Code review** (standards and spec) fixes applied: stale comments (candles, carpet motif, tent parquet, turn timing), all five bar stools kept clear of the crowd, flower tones as their own type, cake top and head position as constants, DESIGN.md's old lawn colours, a tablecloth overhang (a white drum alone did not read as cloth), the guests turning row by row as the couple pass instead of all at once and early, the walk 0.2 s earlier so the couple stand at the arch longer. Left as judgement calls: `drawMoment` growing per scene (ticket 64 may split it), small repeated helpers (3D interpolation in two files, radial glows), a `spots` area still carrying an unused box and share, the dance itself unchanged from stage 7 (the beams are what's new).

