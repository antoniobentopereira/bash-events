# 60: Scenes 3 and 4 (tennis open, convention)

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** The loop becomes the full four scenes, growing in scale. Scene 3, "Amateur tennis open · 1,200 a day · Rio": the club's agent, Guardian Marina; court lines, net, grandstands, clubhouse, food court, gates. Scene 4, "Convention · 10,000 a day · São Paulo": the promoter's agent, Guardian the Enterprise team; main stage, exhibitor hall, artist alley, food courts, gates. Crowds of dots stream through the gates at each scene's scale, staying smooth on a laptop and a phone.

**Blocked by:** 59 (Scene 2 and the camera between scenes)

**Status:** ready-for-agent

- [ ] Tennis open and convention play their full cycles with their casts and caption beats
- [ ] The camera pulls back scene by scene; the convention fades back to the festa de 15
- [ ] Dense crowds stay smooth (fewer dots on phones)
- [ ] `npm run build` passes; checked in headless Chrome at 1440 and 390

## Comments
