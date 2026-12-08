# 71: Review fixes 2, the 3D Studio look

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** The 3D Studio looks a generation older than Hero 2.0, and it is the Tour's "see the party before you pay" step (6). Give the twin Hero 2.0's festa look, within ADR 0003 (no new 3D weight beyond what the Studio already loads).

**Blocked by:** 66 (Review fixes 1)

**Status:** done

- [x] F2 (P1): the Hero 2.0 festa palette on the twin (plum carpet, parquet dance floor, white table cloths, the Hero's greens; no teal trees, trees lower and under the roof line)
- [x] F2: a real Night: ambient and sky light well below Day; the lighting rigs, the dance-floor glow and string lights stay bright
- [x] F2: guests read as a crowd, not a fence: shorter, smaller tokens, or dots as in the Hero world
- [x] F2: roof frames faint, or hidden in the Dance floor and Entrance views
- [x] F2: the Site stops promising "photoreal" for what Ana sees (How it works, Our story 2029, Home Studio band): e.g. "3D Studio, with photoreal renders on request"
- [x] F20: the Studio preview stills (`scripts/studio-stills.mjs`) re-made after the new look, at Night from the Dance floor with the rigs lit; the thumbnail on the Event overview given more width
- [x] DESIGN.md updated; tests and build pass; checked in headless Chrome at 1440 (every view, Day and Night) and on Tour step 6

## Comment (2026-12-08, done)

- **Palette** (`modelParts.tsx` `COLOURS`, from the `--hw-*` colours): the plum carpet over every floor and the parquet dance floor are patterns drawn in code on a canvas (`pattern()`, no image downloaded); white cloths falling to the floor, gold chairs; stone terraces, mown grass, Hero 2.0's deep green round trees (at most about 3.9 m, under every eave from their own ground), no teal on any twin. The props follow the Hero's festa too (a defensible stretch of "the festa palette"): a night blue DJ booth with a red front, bars with a wood top and lit shelves, a blush, white and blush cake, flower clusters on the arches, a slate truss, Terraço's wooden deck.
- **Night:** hemisphere 0.32 (Day 1.1), moon 0.18 (Day 1.6). The parquet glows warm from within, the rigs keep their party colours, and new strings of lights (`stringLights` in `twinLayout.ts`, tested) hang over the tables with warm lights that are always mounted and dark by day (no shader recompiles on the switch).
- **Guests:** seated guests are 0.2 m dots, dancers about 0.56 m tokens, in the Hero crowd's colours (pink, peach, world blue, lilac, mist).
- **Roof:** frames at 18% (panes 10%), posts included; left out of the From the entrance and Dance floor views (`showsRoof`, tested). It follows the last view asked for, not the camera's pose: a visitor who orbits up from Dance floor sees no roof. Acceptable, the frame is faint.
- **Copy:** "a measured 3D copy of the real room, with photoreal renders on request" (Home), "3D Studio, with photoreal renders on request." (How it works), the Jul 2029 milestone (Our story); `docs/site-copy.md` follows.
- **F20:** `scripts/studio-stills.mjs` now shoots the Dance floor view at Night (closing the welcome note first, retrying while the page loads, `APP` overridable); all five stills re-made; the thumbnail is 16rem wide. `docs/spec.md` notes the change.

Checked in headless Chrome at 1440: Casa Amendoeira in every view, Day and Night; Overview of the other four twins; Tour step 6 (Night, the turn, the Small speakers); the Event overview (Features still above the fold). 314 tests and the build pass; the Studio chunk stays about 254 kB gzipped.

`code-review` ran (standards and spec). Applied: the string lights moved into `twinLayout.ts` with tests (and none in a room with no space for them); the lights always mounted; the wire's raycast set once; every colour named in `COLOURS`; dead `COLOURS.floor`, Plinth's colour and TwinModel's roof default removed; stale comments; DESIGN.md's tree line and `docs/spec.md`. Left: the roof following the asked view (above); `pattern()` textures never freed (a handful, for the page's life).
