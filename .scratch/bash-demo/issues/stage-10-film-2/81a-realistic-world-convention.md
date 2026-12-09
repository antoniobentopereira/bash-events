# 81a: Realistic world, the convention

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** The promoter's convention as a realistic 3D world: the expo floor, the main stage with its LED screen, speaker stacks and moving heads, the exhibitor hall's booths, artist alley, food courts and gates, for 10,000 a day (shots 16 to 18). Built to the look recipe approved in 82 and to the storyboard's shots, as a reusable scene the build tickets place and animate.

**Blocked by:** 78 (Realistic look test, Ana's festa), 80a (Realistic world, the garden wedding: one world at a time)

**Runs beside 81b** (Clip C2, the wedding aisle) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 81b's outcome from 81b's comment. **Do not edit:** ticket 81b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** done

- [x] Halls, stage, booths and courts modelled at real sizes; the wireframe reveal as in 82
- [x] Life: stage beams sweeping an audience through haze, streams of figures between the halls, a queue at an artist's table; thousands of figures by instancing, the render time per frame noted
- [x] The check-in card (8,412 of 10,000) and the one-word type of shots 17 and 18 read over it
- [x] Every material from a CC0 source, listed with its licence in `docs/film-2.md`
- [x] A middle frame of each of its shots checked against a real photo of such a place (craft rule 13); a short test render
- [x] Antonio reviews the world; his notes recorded here

## Comment (2026-12-09)

Built in a side session while the main session ran 83 (Antonio's call: this ticket's "main session" line above was written for a pairing with 81b, which was already done). So this session did not touch `docs/status.md`; the line for it is at the end of this comment.

Built in `film/src/convention/`, grown from 82b's blockout and matched to clip C3's real frames (the audience seated in rows and blocks, the panel of five in armchairs, the empty lectern, the screen's picture, the hung arrays and the rig). Everything is recorded in `docs/film-2.md`, "The convention (ticket 81a)": what was built, the life, the reveal, the cameras, the assets and licences, the look's changes in the hall, the render time and the check against two real photos.

- **Test:** `cd film`, `npm run render:convention` writes `film/out/convention-test.mp4` (5.9 s: shots 16, 17 and 18 at a bar each, C3 cut in for shot 18's first two beats).
- **Render time:** about 3.3 s a frame (a first run beside other work: 4.6 s), five times the festa's (over 4,000 figures, about 3,200 chairs, six shadow-casting lights, five samples a frame). If 84's full renders are too slow, drop the moving heads' shadows first.
- **New for the build tickets:** `Convention` (the scene), `ConventionCanvas`, `CONVENTION_LOOK`; `shot16`, `shot17plan`, `shot17see`, `shot18` and `SHOT18_CUT` in `cameras.ts`; `CheckInCard` in `film/src/ui/`; `TIMES.c3Start` (the world's 0 is B34.1).
- **For 84:** shot 18 is read as C3 for two beats, then the world's fast pull back from the clip's framing out through the roof (the storyboard's "Fast pull back (no cut)"), so the high live view arrives at the shot's end and runs on into shot 19; the roof drops away and the walls open from outside, so the hall can sit on 82a's night stage as a diorama. If Antonio wants the high view held longer, the clip can take one beat instead of two (`SHOT18_CUT`).
- **Do not run `stills:c3`:** `C3Start` and `C3End` now render the grown world and would overwrite the frames clip C3 was made from.
- **Review notes not acted on (recorded for Antonio):** the "Contract." and "Pay." beats and the drop's "10,000" are stand-ins in the test (their cards are 83's and 84's); the check-in pods, booth meeting tables and house lights are dressing beyond the ticket's list; the convention keeps 82b's haze (0.006) and fill (0.04) and drops the lift (see "Look recipe in the hall"); `ConventionCamera`, `ConventionCanvas` and `Figures` repeat the wedding's (a shared module would remove the copies, across worlds).

**For the main session to copy into `docs/status.md`:** "Ticket 81a built (2026-12-09, side session beside 83): the convention as a realistic world in `film/src/convention/`, matched to clip C3 (seated audience, the panel of five), at real size (hall 124 x 171 m, booths, artist alley, food courts, gates), with streams, the artist's queue and over 4,000 figures; test `npm run render:convention`; about 3.3 s a frame; recorded in `docs/film-2.md`, 'The convention'. Waiting for Antonio's review; then 82a."

## Closed (2026-12-09)

Antonio approved ticket 81a and its world as built, with no notes. Shot 18's reading (C3 for two beats, then the pull back) stands as built; `SHOT18_CUT` is the switch if 84 wants the high view held longer.

**For the main session to copy into `docs/status.md`:** "Ticket 81a done (2026-12-09): Antonio approved the convention as built (side session beside 83); `film/src/convention/`, test `npm run render:convention`, about 3.3 s a frame; recorded in `docs/film-2.md`, 'The convention'. Next: 82a (the city at night and the four worlds), now unblocked."
