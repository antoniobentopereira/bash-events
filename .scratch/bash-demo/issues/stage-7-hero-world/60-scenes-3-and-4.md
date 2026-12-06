# 60: Scenes 3 and 4 (tennis open, convention)

**Stage:** 7 (Hero world), ships with release 6 (ticket 57)

**Spec:** `docs/spec.md` (stories 276 to 291; Implementation Decisions: "Hero world (stage 7)"; ADR 0003, amended); binding record: "Stage 7 decisions" in `docs/status.md`

**What to build:** The loop becomes the full four scenes, growing in scale. Scene 3, "Amateur tennis open · 1,200 a day · Rio": the club's agent, Guardian Marina; court lines, net, grandstands, clubhouse, food court, gates. Scene 4, "Convention · 10,000 a day · São Paulo": the promoter's agent, Guardian the Enterprise team; main stage, exhibitor hall, artist alley, food courts, gates. Crowds of dots stream through the gates at each scene's scale, staying smooth on a laptop and a phone.

**Blocked by:** 59 (Scene 2 and the camera between scenes)

**Status:** done

- [x] Tennis open and convention play their full cycles with their casts and caption beats
- [x] The camera pulls back scene by scene; the convention fades back to the festa de 15
- [x] Dense crowds stay smooth (fewer dots on phones)
- [x] `npm run build` passes; checked in headless Chrome at 1440 and 390

## Comments

**2026-12-06, built (Claude).** Both scenes are data in `scene.ts`. The tennis open (`TENNIS`, 90 m floor): club grounds, the clubhouse at the back left (moved off the back corner so it clears the phone caption), two clay courts with white lines (`court()`), nets, grandstands behind and at the left end of the centre court (both rise away from the view, so the seated dots read), the food court on the left, a gate at the front and one on the right; one "suppliers" Agent, Guardian Marina, "Bash is booking 26 suppliers", 420 dots. The convention (`CONVENTION`, 200 m floor): expo floor, main stage with a screen, 20 exhibitor booths, the artist alley's stalls, two food courts, three gates (`gate()`, shared with the tennis open); one "suppliers" Agent, Guardian "Enterprise team", "Bash is booking 212 suppliers", 900 dots. The supplier counts are invented: Antonio to confirm. `SCENES` is now four; the camera pulls back 32 → 40 → 90 → 200 m and the convention fades back to the festa. The grid has a 20 m level, and the 4 m lines fade out as the camera passes about 90 m. Crowd: areas can have a height (dots climb to their tier), gates and the walk-in widen with the floor (the wedding's crowd shifts slightly: 2 m gates, 5 m walk), a dot's radius is never under 1.1 CSS px, and settled dots are filled one path per colour. Checked in headless Chrome at 1440 and 390 (61 fps during the convention's crowd, a rough headless count) and under reduced motion (the festa, still). 289 tests and the build pass (HeroWorld chunk about 36 kB gzipped). `code-review` fixes are in: DESIGN.md updated, comments that no longer matched, the gate shape shared, named constants for the net and the grid fade. Left for Antonio's eye or ticket 61: cycles are still about 13.2 s and 12.6 s (the loop is about 51.6 s); canvas dots paint over volumes in front of them (exhibitor aisles, tiers), as in scenes 1 and 2; settled dots paint over arriving ones by colour, not front to back; the festa still writes its 0.25 m floor as a number rather than `FLOOR_TOP`.
