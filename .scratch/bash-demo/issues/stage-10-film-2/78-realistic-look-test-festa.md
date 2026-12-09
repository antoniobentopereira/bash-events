# 78: Realistic look test, Ana's festa

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** The realistic 3D look, proven on one world before any other is built: Ana's festa venue (Casa Amendoeira's hall: dance floor, DJ stage, round tables, bar, cake table, light rig) modelled in three.js inside the film's Remotion project, with physically based materials, real light, a film camera, stylised faceless figures moving like a real party, and the film's recurring reveal (the red line and mist wireframe turning into the realistic room). A short test render that Antonio judges against real photos of a festa de 15; the look he approves is the bar for every other world.

**Blocked by:** 77a (Film tracer, the opening)

**Status:** done

- [x] `@remotion/three` and post effects set up in the film project; a frame renders in headless Chrome (WebGL option checked)
- [x] The hall modelled to the Hero world's festa layout, at real sizes; materials from CC0 sources (Poly Haven or equal), each source and licence listed in `docs/film-2.md`
- [x] Light: an environment light, soft shadows, warm practical lights, moving heads with beams in haze
- [x] Camera: depth of field, motion blur, light grain; the camera moves of shots 4, 5 and 20
- [x] Figures (option A): matte, faceless, CC0, animated (walking in, queuing at the bar, dancing, turning to the cake), enough to fill 250 guests without stalling the render
- [x] The reveal: wireframe drawn by the red line, turning into the realistic room in about one bar
- [x] A 6 to 8 s test render (the wireframe reveal, the room alive, the cake moment with sparklers); render time per frame noted
- [x] Antonio approves the look (or notes recorded here and fixed); the approved settings written down as the film's look recipe in `docs/film-2.md`

## Comment (2026-12-09, build session)

Built in `film/src/festa/` (`LookTest` composition, 7.5 s). Render: `cd film`, `npm run assets` once (fetches the CC0 textures and light map, git-ignored), then `npm run render:look`, which writes `film/out/look-test.mp4`. Everything is recorded in `docs/film-2.md`, "The realistic look (ticket 78)": the assets and licences, what changed from the plan, the render time (about 0.6 s a frame on the GPU), and the look recipe (proposed).

Departures from this ticket's words, for Antonio to accept or refuse:

- **Figures are coded, not CC0 downloads.** They are a matte, faceless mannequin built in our own code and animated by code (`crowd.ts`, `rig.ts`, tested). Nothing needs a licence or a credit, and 250 guests cost almost nothing to render. If Antonio wants more lifelike bodies (rigged CC0 characters), say so and they can be swapped in.
- **The test compresses the storyboard's timing** (the line draws a part every 0.28 s, not a bar; shot 5's rise takes 2.4 s). The wipe takes the real bar. The cuts between the three passages belong to the test, not the film.
- **Haze** is a thin fog plus glowing beam cones, not true light scattering. Judge it in the render.
- **Render on the GPU:** Remotion's default draws in software here (about 29 s a frame). The script passes `--gl=angle` (the Intel Arc GPU).

Code review (standards and spec, 2026-12-09). Fixed: colours now read from the Site's CSS tokens instead of copied hex values; the uplights' targets and the drapes' geometry are no longer rebuilt every frame; a hook moved out of JSX; the layout reads every position from the Hero world's `FESTA`; deviations recorded in `docs/film-2.md`. Left as they are: geometry and materials are not disposed (one-shot renders; it only matters on Studio hot reloads); a few one-off colours for things the palette has no token for (bottles, bulbs' warmth, uplights).

### For Antonio

1. Watch `film/out/look-test.mp4` (7.5 s) next to real photos of a festa de 15.
2. Say what reads as real and what doesn't: the light (too dark or too bright?), the figures, the materials, the haze and beams, the reveal, the camera.
3. Say yes or no to coded figures instead of CC0 characters.

His notes go here and get fixed; then the look recipe in `docs/film-2.md` is marked final and the last box is ticked.

**Antonio's verdict (2026-12-09, given when 79a started):** the look recipe is approved as it is, coded figures included; no notes. The recipe in `docs/film-2.md` is marked final. 79a found that the motion blur's sum started from the scene's background colour, lifting every frame by it (on the festa a night-blue lift that is part of the approved look; in daylight a grey fog). It is now an explicit switch, `lift` in `Look`: on for the festa (it renders exactly as approved, and C4's start still still matches it), off for the tennis open.
