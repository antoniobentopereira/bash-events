# 59: Scene 2 (wedding) and the camera between scenes

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** The loop gains scene 2, the wedding ("Wedding · 150 guests · Santa Teresa"): Clara and Rafael's agent drops the brief, the swarm builds the garden, arch, rows of chairs, tent, long tables and bar, and Beatriz gives the tick. Between scenes the finished scene fades back to wireframe and clears while the camera pulls back to the next scene's floor size (floor grows, dots smaller and denser); after the last scene a soft fade brings scene 1 back at its own scale. Apply any changes from Antonio's review of 58 first.

**Blocked by:** 58 (Hero world, scene 1 tracer)

**Status:** ready-for-agent

- [ ] Antonio's feedback on 58 applied
- [ ] Wedding scene plays its full cycle with its own cast and caption beats
- [ ] Clear plus camera pull-back between scenes; soft fade from the last scene back to scene 1
- [ ] Reduced motion, off-screen pause and phones still behave as in 58
- [ ] `npm run build` passes; checked in headless Chrome at 1440 and 390

## Comments
