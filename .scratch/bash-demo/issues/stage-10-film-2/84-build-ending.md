# 84: Build 46 to 76.7 s

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The film's ending to the storyboard: the quieter build from 46 s, a Guardian catching a problem and holding the event, the final drop at 61.6 s on Ana's party complete (the cake moment), and the neon wordmark with the end line approved in 76 ("Every size, one place." in the draft) The whole film renders end to end.

**Blocked by:** 83 (Build 14.8 to 46 s), 81a (Realistic world, the convention), 82a (Realistic city at night and the four worlds together), 79d, 79f and 82c (clips C4, C5 and C3)

**Status:** built, waiting for Antonio's review (2026-12-09)

- [x] Every shot from 46 to 75 s animated to the storyboard, the final drop on 61.6 s
- [x] The worlds from 78, 79a, 81a and 82a placed and animated (realistic, people as stylised figures); the final drop graphic on night blue
- [x] The Guardian's cursor, tick and ring as on the Site
- [x] The wordmark is the real one (its font and neon colours), not redrawn
- [x] Real clips or their coded replacements placed
- [x] The full 76.7 s rendered at 1280x720, 30 fps; a middle frame of every shot checked
- [x] **New sound kit (Antonio's note from 83: the beeps are too high pitched and annoying).** Replace the coded `tick`, `tick-high` and `coin` (2.3 to 5 kHz), and any other coded UI sound that sounds cheap beside them, with real sounds from the three packs Antonio downloaded (in `C:\Users\anton\Downloads\`), across the whole film (0 to 46 s included), placed by their measured peaks as the kit is now. Each sound's source file and licence listed in `docs/film-2.md`. Licences, read 2026-12-09:
  - `kenney_interface-sounds` (Kenney, 100 OGG): **CC0**. May be committed.
  - `Modern UI Vol.1` (Romain Raynal, Open Sounds, 272 WAV): free for films, no credit needed, but **the files must not be redistributed**, so never commit them to this public repo (keep them in a git-ignored folder; renders then work only on Antonio's machine, as the music did before).
  - `Free UI Click Sound Effects Pack` (Swish Swoosh, 200 WAV in Button, Crispy, Liquid, Metallic, Plastic, Pop, Sci-Fi, Wooden): no licence file in the download; **Antonio confirmed (2026-12-09) he has agreement to use it, so no licence check is needed**. Still never committed, like Modern UI, since sharing the files is not covered.
- [x] **Shot 4's supplier counter fills up (Antonio's tweak).** While Sofia's party blueprint is in the background and the Booking card counts the 14 suppliers (`booked()` and `BOOKINGS` in `film/src/film/timeline.ts`, one a beat from B8.3 to B11.4), the count accelerates instead of a steady one a beat: the first few take longer, the rest come faster and faster (exponential), still all 14 by B11.4. Each booking's UI sound rises in pitch as the count climbs, like a water bottle filling up (a real sound from the packs, pitched up step by step, or a rising series; the Liquid and Pop folders and Kenney's `drop_` sounds are candidates). The ticks on the blueprint follow the new times. Update `timeline.test.ts` first.
- [ ] Antonio reviews the whole film; his notes recorded in this ticket

## Comment (build, 2026-12-09)

Built as recorded in `docs/film-2.md`, "The sound kit" and "The ending, 46 to 76.7 s (ticket 84)". The film is one composition from 0 to 76.7 s. Code: `film/src/film/GuardianShots.tsx` (shots 13 to 15), `FinalDrop.tsx` (16 to 18), `Finale.tsx` (19 to 21), `ui/AlertCard.tsx`, the timing in `timeline.ts` (tests first for the accelerating counter; 61 tests and the typecheck pass). Sound kit: `scripts/make-kit.mjs` (`npm run kit`); Kenney's sounds committed, Modern UI and Swish Swoosh in the git-ignored `film/public/sfx/local/`.

Middle frames checked from rendered stills (shots 13 to 21, plus the cut on B36.1). Fixed from them: the ring spread too fast to read (now 3.4 s, steady); the city's pack was sparse (more dots a venue); the stacked contracts showed through each other; the sparklers had too little time before the dim (C4 at 1.45 times its speed, the dim from B37.1).

Code review (two axes):
- **Fixed:** the wordmark's core colour jumped once a breath (now fades, as the Site's keyframe); the swarm's cursors added on the convention's line (B32.2 to "See."), and the 3D Studio label on "See."; the final drop's sound times now come from the picture's (`FINAL_TIMES`); one `FILM_END`; a stale export and header; a bounds check in the kit script's WAV reader; a test that the kit has a fill sound for every supplier.
- **Left as they are:** cards and type keep their soft shadows (the film's convention since 83, though DESIGN.md's flat rule is for the Site); timing literals for the shots' own spans stay in each shot file (as in 83's); C3 covers two beats of shot 18 and the world pulls back for the rest (81a's design); "Run." sits low right (as 81a's test); the ticket's summary line puts the cake on the final drop, but the storyboard (followed) puts "10,000" there and the cake on B36.

**The render:** `npm run render:film` wrote `film/out/film.mp4` (76.7 s, 2,301 frames, 1280x720, 30 fps, AAC; 210 MB, so 85 compresses it) in about 25 minutes. Remotion's ffmpeg reported an exit error (code 3221225794) as encoding finished, but the file is whole: every frame decodes, a remux runs clean, and frames from shots 13, 16, 20 and 21 were pulled from it and checked. If 85's render shows the error again, rerun it.

**For Antonio:** watch `film/out/film.mp4` (run `npm run kit` first on any other machine). Notes go here. Above all: the new sounds (are they warm enough; the bottle filling in shot 4; the ring an octave lower); the new words and the two new facts listed at the end of the record ("212 of 212 suppliers paid", "Milestone released: day one"); C4 played a little fast; the ending's hold.
