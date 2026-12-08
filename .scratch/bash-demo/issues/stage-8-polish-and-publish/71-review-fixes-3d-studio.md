# 71: Review fixes 2, the 3D Studio look

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** The 3D Studio looks a generation older than Hero 2.0, and it is the Tour's "see the party before you pay" step (6). Give the twin Hero 2.0's festa look, within ADR 0003 (no new 3D weight beyond what the Studio already loads).

**Blocked by:** 66 (Review fixes 1)

**Status:** ready-for-agent

- [ ] F2 (P1): the Hero 2.0 festa palette on the twin (plum carpet, parquet dance floor, white table cloths, the Hero's greens; no teal trees, trees lower and under the roof line)
- [ ] F2: a real Night: ambient and sky light well below Day; the lighting rigs, the dance-floor glow and string lights stay bright
- [ ] F2: guests read as a crowd, not a fence: shorter, smaller tokens, or dots as in the Hero world
- [ ] F2: roof frames faint, or hidden in the Dance floor and Entrance views
- [ ] F2: the Site stops promising "photoreal" for what Ana sees (How it works, Our story 2029, Home Studio band): e.g. "3D Studio, with photoreal renders on request"
- [ ] F20: the Studio preview stills (`scripts/studio-stills.mjs`) re-made after the new look, at Night from the Dance floor with the rigs lit; the thumbnail on the Event overview given more width
- [ ] DESIGN.md updated; tests and build pass; checked in headless Chrome at 1440 (every view, Day and Night) and on Tour step 6
