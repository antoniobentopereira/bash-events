# 79a: Realistic world, the tennis open

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** The amateur tennis open as a realistic 3D world: two clay courts with lines and nets, a grandstand, the clubhouse, food stalls, gates and grass, in daylight (shots 7 and 10) and at dusk under rain clouds for the Guardian's shot (13). Built to the look recipe approved in 82 and to the storyboard's shots, as a reusable scene the build tickets place and animate.

**Blocked by:** 78 (Realistic look test, Ana's festa)

**Runs beside 79b** (Clip C4, the cake) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 79b's outcome from 79b's comment. **Do not edit:** ticket 79b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** done

- [x] Courts, grandstand, clubhouse, stalls and gates modelled at real sizes; the swarm's wireframe reveal as in 82
- [x] Life: a rally with a believable ball path, a full stand following it, queues stepping up at the stalls, figures pouring through the gates
- [x] A dusk variant with rain clouds and the tent crew moving to the clubhouse; Marina's white cursor and ring read on it
- [x] Every material from a CC0 source, listed with its licence in `docs/film-2.md`
- [x] A middle frame of each of its shots checked against a real photo of such a place (craft rule 13); a short test render
- [x] Antonio reviews the world; his notes recorded here

## Comment (2026-12-09, build session)

**Built.** The tennis open in `film/src/tennis/` (full record: "The tennis open" in `docs/film-2.md`). `cd film`, then `npm run render:tennis` (writes `out/tennis-test.mp4`, 11.7 s: shot 7's reveal, shot 10 held behind the top row then pulling away, shot 13 at dusk with Marina's cursor and ring) and `npm run stills:c1` (writes `public/clips/frames/input_start_C1.png` and `input_end_C1.png`, 1920x1080).

- **C1 first, as asked:** the start frame (shot 10's framing behind the back stand's top row, the rally on) and an end frame (the same framing pushed in a little, the stands mid-applause) were first rendered at 08:13 UTC and re-rendered at 08:41 UTC after the photo check and the review fixes, ahead of the free allowance's end (11:37 UTC): use the 08:41 files. Making the clip is 80b's.
- **Reuse:** the festa's World, materials loader, rig and crowd code are imported, not copied. Small additions there: the rig takes an optional seated pose, head turn and arms-forward reach (the festa leaves them out, so it is unchanged); the asset loader keeps every HDRI by name; the reveal became `Reveal` (parts, area and wipe range as props), the festa's `Wireframe` a wrapper with its old values.
- **A quirk found in the shared core:** the motion blur's sum was cleared to the scene's background colour, not black, lifting every frame by it. On the festa that is a night-blue lift inside the approved look (without it the festa loses about 19 levels of blue), so it became a switch, `lift` in `Look`: on for the festa, which renders exactly as approved (frame 162 matches C4's start still pixel for pixel), off for the tennis open, where it fogged the daylight grey. Whether the festa keeps it is Antonio's call.
- **Departures:** the daylight look changes two numbers of the recipe (exposure 0.8; bloom only above 6, since every sunlit surface passes the night's 1.1); dusk has its own (exposure 1.1, bloom above 2.5). The test compresses shot 7's reveal (a part every 0.45 s, the wipe in 0.55 s) as 78's test did. The parkland outside the club is not cut by the wipe: hidden while the line draws, shown when the wipe ends. The seats are the Hero world's red, not the green most real clubs have.
- **Craft rule 13:** checked against two Commons photos (listed in `docs/film-2.md`); the lines were made real width and the clay given a brushed, uneven tone; what still falls short is listed there.
- **Code review (two axes) ran.** Fixed: the net posts stopped 10 cm short and the tape was flat while the net sags (now posts to 1.07 m, tape following the sag); seats filled the stairs (one list of seats now, `SEATS` in `layout.ts`, aisles clear); the Hero world's scoreboard was dropped (now on masts behind the back stand); the stalls' queues stepped up in pairs (now each on its own rhythm); arrivals were a trickle and some crossed the boundary beside the front gate (now about 3.5 a second, each gate to the area in front of it); leftovers removed. Left: `walkers` still feeds the festa's crowd spec dummy festa fields (dance floor, cake), and every world loads every HDRI (the festa pays for two it does not use); the dusk sky's "rain" rests on the HDRI, for Antonio's review.
- **Tests:** `src/tennis/rally.test.ts` (every shot clears the net, bounces inside the singles court, is struck at 1 m, no jump between shots; applause; walking a path).

### For Antonio

1. Watch `film/out/tennis-test.mp4` next to photos of a club clay-court tournament (the two in `docs/film-2.md` are a start).
2. Say what reads as real and what doesn't: the clay and lines, the stands and crowd, the rally, the light by day and at dusk, the trees, the reveal.
3. Seats: keep the Hero world's red, or green as at most clubs?

His notes go here; then the last box is ticked.

## Antonio's review (2026-12-09): approved

Antonio approved the world's appearance as built. His one note was on the test's reveal: the club turned solid too fast. That is the test's compression (shot 7 squeezed into 1.95 s), not the film: in the film shot 7 stays wireframe and the club is first solid in shot 10, after "Contract." and "Pay."; ticket 83 carries the note that the turn to solid must not feel rushed. Seats: no change asked, so they stay the Hero world's red.
