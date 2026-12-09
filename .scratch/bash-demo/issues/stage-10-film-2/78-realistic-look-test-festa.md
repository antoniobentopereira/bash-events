# 78: Realistic look test, Ana's festa

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** The realistic 3D look, proven on one world before any other is built: Ana's festa venue (Casa Amendoeira's hall: dance floor, DJ stage, round tables, bar, cake table, light rig) modelled in three.js inside the film's Remotion project, with physically based materials, real light, a film camera, stylised faceless figures moving like a real party, and the film's recurring reveal (the red line and mist wireframe turning into the realistic room). A short test render that Antonio judges against real photos of a festa de 15; the look he approves is the bar for every other world.

**Blocked by:** 77a (Film tracer, the opening)

**Status:** ready-for-agent

- [ ] `@remotion/three` and post effects set up in the film project; a frame renders in headless Chrome (WebGL option checked)
- [ ] The hall modelled to the Hero world's festa layout, at real sizes; materials from CC0 sources (Poly Haven or equal), each source and licence listed in `docs/film-2.md`
- [ ] Light: an environment light, soft shadows, warm practical lights, moving heads with beams in haze
- [ ] Camera: depth of field, motion blur, light grain; the camera moves of shots 4, 5 and 20
- [ ] Figures (option A): matte, faceless, CC0, animated (walking in, queuing at the bar, dancing, turning to the cake), enough to fill 250 guests without stalling the render
- [ ] The reveal: wireframe drawn by the red line, turning into the realistic room in about one bar
- [ ] A 6 to 8 s test render (the wireframe reveal, the room alive, the cake moment with sparklers); render time per frame noted
- [ ] Antonio approves the look (or notes recorded here and fixed); the approved settings written down as the film's look recipe in `docs/film-2.md`
