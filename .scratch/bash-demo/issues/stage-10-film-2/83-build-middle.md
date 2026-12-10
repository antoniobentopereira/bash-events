# 83: Build 14.8 to 46 s

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The film's middle to the storyboard: the lift at 14.8 s, the first drop at 30.4 s and Bash's capabilities at speed across the scales (Agents bring the brief and arrive at scale, the swarm builds, the 3D Studio, verified supply in the Marketplace, standard contracts and money waiting in the Wallet), with every transition, sound and voice line, and the real clips where 77b to 82b made them. The film from 0 to 46 s plays continuously.

**Blocked by:** 77a (Film tracer, the opening), 78 (Realistic look test, Ana's festa), 79a (Realistic world, the tennis open), 80a (Realistic world, the garden wedding), 80c and 81c (clips C1 and C2)

**Status:** done (2026-12-09: Antonio approved, one note on the sounds, carried to 84)

- [x] Every shot from 14.8 to 46 s animated to the storyboard, cuts on the grid, the biggest reveal on the 30.4 s drop
- [x] Every hand-over seamless (no hard break between the opening and this part either)
- [x] The worlds from 78, 79a and 80a placed and animated (realistic, people as stylised figures); the drops graphic on night blue; on-screen facts as approved in 76
- [x] Real clips placed with their matched transitions, or their coded replacements
- [x] The tennis open turns solid without rushing (Antonio, 79a review: the test's reveal was too fast): shot 7 stays wireframe, the club is first solid in shot 10, and C1 (`c1-stand-take2.mp4`, matched to shot 10's framing) cuts in there
- [x] A middle frame of every shot checked for clipped text, overlaps and wrong facts; 0 to 46 s rendered
- [x] Antonio reviews; his notes recorded in this ticket (2026-12-09: approved, "it's turning out great"; note: some sound effects, the beeps, are too high pitched and annoying. The high ones in the kit are `tick` (2.3 kHz), `tick-high` (2.75 kHz) and `coin` (about 4 to 5 kHz). Carried to 84.)

## Comment (2026-12-09)

Built as the whole film's composition, `BashFilm` (`film/src/film/`), 0 to 46 s, playing continuously from the opening. Everything is recorded in `docs/film-2.md`, "The middle, 14.8 to 46 s (ticket 83)": each shot, the hand-overs, the sounds and the new words to approve.

- **Render:** `cd film`, `npm run render:film` writes `film/out/film.mp4` (46 s, about 10 minutes on the laptop's GPU; 117 MB at Remotion's default quality, so 85 must compress it under 25 MiB).
- **Checked:** a middle frame of every shot (and the hand-overs: the opening into the festa, the line's sweep from C1 into the wedding, the dim to the white dot) for clipped text, overlaps and facts. Fixed from the frames: "Ticket money pays its 26 suppliers." was missing; "250" sat over the dots before they packed; a gap in "booking 9 suppliers".
- **The tennis open (Antonio's 79a note):** shot 7 is wireframe only; the wipe starts on B19.1 (shot 10) and takes 1.3 s while the camera swoops down onto C1's framing; C1 cuts in on B19.3 and the red line sweeps it away on B20.1.
- **Tests:** `src/film/timeline.test.ts` (shots on the bar grid, the booking count, the pack, the festa camera's dive), and the reveal's new run-back and fade in `festa/shots.test.ts`; 44 pass; typecheck clean.
- **For 84:** shot 12 ends on night blue with one white dot at `GUARDIAN_DOT` (x 520, y 438), where shot 13 picks it up; voice lines 7 and 8 are listed at the script's times; `FILM_END` in `BashFilm.tsx` moves to the track's end, and the music's fade-out goes with it.

**Code review (two axes) ran.** Fixed: the DJ's speakers turned outward (the sign); the club's wipe began in shot 9 (now on B19.1); "1,200" was huge for only one beat (now two, the club drawn behind it); no music dip under the hits (now about 3 dB under the drop's hit and the stamp); three copies of the camera driver (now `ShotCamera` in `festa/World.tsx`) and two of the drawn count (now `drawnCount` in `festa/reveal.ts`) and of the key interpolation (`throughKeys`); stale comments; unused exports. Left, for Antonio or later: "Contract." shares its two beats with the stalls' outline growing into the card (the storyboard asks for both); rows paid on beats and half-beats; the rise into dusk is a 2D move over clip C2 (the clip is video) and the white dot is drawn, not a guest; the club's visible turn to solid is now about half a second of the 1.3 s wipe (it is fastest in the middle); the line's soft shadow behind white type (not a glow, but rule 6 is strict); the 10 to 11 hand-over is the red line's sweep rather than a camera move; the film imports the wedding's cards and camera from `WeddingTest.tsx`; small duplications (the white card shell, "26" and "250" typed in a few places).

**For Antonio:** watch `film/out/film.mp4` (0 to 46 s) and give notes. Above all: does the tennis open's turn to solid still feel rushed (36.6 to 37.2 s)? Does "1,200" hold long enough? Approve or change the new words on screen (listed in `docs/film-2.md`), the brief card at the wedding, and the dim to the white dot.
