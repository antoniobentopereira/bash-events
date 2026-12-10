# 82a: Realistic city at night and the four worlds together

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** The two pulled-back shots: the city at night as a realistic aerial with lit venues among its streets, where the Guardians' white ticks land (shot 14), and the four worlds together as lit miniatures on one dark stage, Ana's festa still in wireframe in the middle before it turns real (shot 19). Built to the look recipe approved in 82 and to the storyboard's shots, as a reusable scene the build tickets place and animate.

**Blocked by:** 79a, 80a, 81a (the three other worlds)

**Runs beside 82b** (Clip C3, the convention crowd) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 82b's outcome from 82b's comment. **Do not edit:** ticket 82b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** done (2026-12-09: Antonio approved as built, no notes)

- [x] The city: streets, buildings and venues at night, lit windows and traffic light trails, the camera pulling back from the tennis open; Ana's festa findable in the middle
- [x] The four worlds reused from 82 to 85 at miniature scale, lit on one stage (a tilt-shift look), and the push into the festa as it turns real
- [x] Every material from a CC0 source, listed with its licence in `docs/film-2.md`
- [x] A middle frame of each of its shots checked against a real photo of such a place (craft rule 13); a short test render
- [x] Antonio reviews the world; his notes recorded here (2026-12-09: approved as built, no notes)

## Comment (2026-12-09)

Built in `film/src/city/` (shot 14) and `film/src/stage/` (shot 19); everything is recorded in `docs/film-2.md`, "The city at night and the four worlds together": what was built, the light, the cameras, the ticks, the stage, the assets and licences, the render time and the check against two real photos.

- **Test:** about 1.6 s a frame (234 frames in 376 s). `cd film`, `npm run render:city` writes `film/out/city-test.mp4` (7.8 s: shot 14 at its three bars, then a test cut to shot 19 at its bar, both on the film's clock).
- **New for the build tickets:** `CityCanvas`, `City`, `CITY_LOOK`, `shot14` and `FROM_DUSK` (`city/cameras.ts`), `placeTicks`, `landings`, `JULIANA_AT` (`city/ticks.ts`), `GuardianTick` (`film/src/ui/`); `StageCanvas`, `Stage`, `STAGE_LOOK`, `SPOTS` (`stage/layout.ts`), `shot19`, `tiltAt`, `PUSH_FROM` (`stage/cameras.ts`); `Placed` (any world set down beside others: moved, cut to its plot, on its own clock); `WorldClock` and the tilt-shift lens (`tiltShift` in `Look`, `tilt` on `World`) in the render core; the wedding's `night` option.
- **For 84:** shot 13's ring across the cut into shot 14, and the "110,000 events a year" figure, are 84's (laid over the canvases). Shot 19 lands on `shot20(0)`: the festa's own look has the lift and the stage's has not, so either run shot 20 on from the stage's canvas or cut on a beat and accept the difference. The festa's wipe on the stage takes two beats (the shot ends on B36.1), not the recipe's bar.
- **Changes outside the new folders:** `toScreen` (`festa/cameras.ts`) now projects with a far plane of 100 km instead of 900 m (the city is seen from over a kilometre; `front` only means "not behind the camera", so no existing overlay changes); `asphalt_02` added to `assets.json` (run `npm run assets` once).
- **Code review (two axes) ran.** Fixed: the street-line maths written out with literals in several places (now `lineIndex`, `isAvenue`, `STREET_LINES` in `plan.ts`); the convention's stage position copied into the camera (both now read `stage/layout.ts`); the river drawn from inside the lamps (now its own part); the city's look differed from shot 13's dusk look, so exposure and bloom would jump at the cut (the city now uses `DUSK_LOOK`); Juliana's tick landed together with another on B30.1 (that beat is now hers alone: 27 ticks and hers); the record's claims about the gallery lights and the wipe corrected. Left as they are: the city's and stage's contexts live in their scene files rather than a `kit.ts` (the city's `kit.ts` holds its shaders); the `path` camera helper repeats across worlds' `cameras.ts` (as in every world before); `Rect` (plan) and `Lot` (Placed) are the same shape kept apart (the plan stays free of the scene); seven motion-blur samples on the stage instead of the recipe's five (the push is the film's fastest move; recorded).

**For Antonio:** watch `film/out/city-test.mp4` against real photos of a city at night from the air and of a tilt-shift miniature (the two used are in `docs/film-2.md`, "Checked against real photos"). Things to judge: does the city read as real (not a game), and is the festa findable in the middle; the number of ticks and their size; the stage's four worlds as miniatures (the tilt-shift's strength, the floor); the push into the festa (fast, strong motion blur). Notes go here.
