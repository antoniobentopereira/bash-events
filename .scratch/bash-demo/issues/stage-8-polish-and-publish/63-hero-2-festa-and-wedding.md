# 63: Hero 2.0, festa de 15 and wedding

**Stage:** 8 (Polish and publish), ships with release 7 (ticket 64)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; ADR 0003 for the technique

**What to build:** The festa de 15 and the wedding take the 2.0 look Antonio approved in ticket 62. Festa de 15: a wooden dance floor, tablecloths on the round tables, a DJ booth, the cake, string lights and a moving-head light rig whose beams sweep over the floor; its moment: dots dance under the sweeping lights, then the cake moment. Wedding: grass, a flower arch, an aisle runner, the tent, long tables and string lights; its moment: two dots walk down the aisle while the seated rows turn. People stay dots.

**Blocked by:** 62 (Hero 2.0, tennis tracer)

**Status:** ready-for-agent

- [ ] Festa de 15 in the 2.0 look with its props; moving-head beams sweep the dance floor
- [ ] Festa de 15 moment: dots dancing under the lights, the cake moment
- [ ] Wedding in the 2.0 look with its props
- [ ] Wedding moment: two dots walk the aisle, the seated rows turn
- [ ] The loop runs through all scenes without a seam; the camera between scenes is unchanged
- [ ] `npm run build` and existing tests pass; checked in headless Chrome at 1440 and 390
