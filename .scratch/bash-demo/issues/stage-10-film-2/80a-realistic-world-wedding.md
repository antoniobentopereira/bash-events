# 80a: Realistic world, the garden wedding

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 346 revised, 346a; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` ("Realistic worlds" decision, tools, craft rule 13, the storyboard)

**What to build:** Clara and Rafael's garden wedding in Santa Teresa as a realistic 3D world: mown grass, hedges and trees, the flower arch, the blush aisle runner, rows of chairs, the white marquee with string lights and the long dressed tables, at golden hour (shots 11 and 12). Built to the look recipe approved in 82 and to the storyboard's shots, as a reusable scene the build tickets place and animate.

**Blocked by:** 78 (Realistic look test, Ana's festa), 79a (Realistic world, the tennis open: one world at a time)

**Runs beside 80b** (Clip C1, the tennis stand) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 80b's outcome from 80b's comment. **Do not edit:** ticket 80b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** done

- [x] Garden, arch, aisle, chairs, marquee and tables modelled at real sizes; the wireframe reveal as in 82
- [x] Life: leaves in the wind, string lights, guests taking their seats, the couple walking the aisle while the rows turn to follow
- [x] The Marketplace cards (shot 11) sit on the world without hiding the action
- [x] Every material from a CC0 source, listed with its licence in `docs/film-2.md`
- [x] A middle frame of each of its shots checked against a real photo of such a place (craft rule 13); a short test render
- [x] Antonio reviews the world; his notes recorded here

## Comment (2026-12-09)

Built in `film/src/wedding/`, grown from 81b's blockout and matched to clip C2's real frames (Antonio asked: check the real clips so the world matches them in the right scenes). Everything is recorded in `docs/film-2.md`, "The garden wedding (ticket 80a)": what was built, the life, the reveal, the cards, the assets and licences, and the check against two real photos.

- **Test:** `cd film`, `npm run render:wedding` writes `film/out/wedding-test.mp4` (7.8 s: shot 11, then shot 12 with C2 cut in on B23.1, as the film will cut it).
- **Matched to C2:** shot 12's camera lands exactly on C2's start framing at the cut, the world's clock on the frame's moment; an officiant under the arch (the clip has one); both arch posts dressed with flowers to the ground; the couple turn to face each other at the arch and hold hands (the clip's end). `C2Start` and `C2End` were not re-rendered (the clip was made from them).
- **New for the build tickets:** `Wedding` (the scene), `WeddingCanvas` (scene, camera and look on a canvas), `shot11`, `shot12` and `SHOT12_CUT` in `cameras.ts`, `TIMES` in `layout.ts`, `MarketCard` in `film/src/ui/`; `toScreen` moved from the tennis test to `festa/cameras.ts` so any shot can pin UI to the world.
- **For 83:** after the clip, resume the world at `TIMES.afterC2` (15.5 s: everyone standing, the couple facing each other, as the clip ends); the clip compresses world 8 to 14 into its 4 s.
- **Departures for Antonio:** the cards use the Demo's own suppliers (Casa Botânica Décor with Bash's Choice, Mobília Festa Locações, Tenda Forte, Sabor de Quintal) instead of the storyboard's placeholders, and no "96% match" (the Platform's Bash's Choice has no score); the late guests take the outermost chairs only (so nobody squeezes past knees); the rise into dusk at the end of shot 12 is left to 83.

**For Antonio:** watch `film/out/wedding-test.mp4`: does the cut into C2 land (the world's framing against the clip's)? Do the cards read, and is the left column the right place for them? Any notes on the garden, the marquee or the tables.

**Code review (two axes) ran.** Fixed: the long tables' light posts stood 0.2 m too tall (the Hero world's heights count from under the lawn); a hidden 0.2 constant on the table flowers; stale file headers and a timing comment; the doc's counts (90 places, not 96; eleven late guests appear, not twelve, as one's chair is empty); the golden haze now comes in with the parkland, not a moment later (a pop); one shared `pathLength`; the trees' materials from a small map; the cards' timings computed once; `WORLD` renamed `WORLD_OFFSET`. Added `TIMES.afterC2` for a shot that comes back to the world after the clip (the world's rise and the couple's turn are timed later than the clip's, which compresses them). Left: the rise into dusk at the end of shot 12 (a transition into shot 13, the build's: 83); the third card covers the garden's left edge during the draw; no book in the officiant's hands; `toScreen` moved out of the tennis test into `festa/cameras.ts` (behaviour unchanged); long positional argument lists in `people.ts` and a `[number, number][]` floor path type (as in the tennis open's code); the caterers and bartenders (life no line asked for, kept as "life" in the world); `C2Start` and `C2End` now render the grown world (the clip's input PNGs are kept; do not re-run `stills:c2`).

## Closed (2026-12-09)

Antonio approved the garden wedding as built (`film/out/wedding-test.mp4`): the cut into C2, the cards (the Demo's own suppliers, in the left column) and the garden, with no notes.
