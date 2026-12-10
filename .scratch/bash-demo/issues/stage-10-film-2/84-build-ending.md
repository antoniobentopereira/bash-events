# 84: Build 46 to 76.7 s

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The film's ending to the storyboard: the quieter build from 46 s, a Guardian catching a problem and holding the event, the final drop at 61.6 s on Ana's party complete (the cake moment), and the neon wordmark with the end line approved in 76 ("Every size, one place." in the draft) The whole film renders end to end.

**Blocked by:** 83 (Build 14.8 to 46 s), 81a (Realistic world, the convention), 82a (Realistic city at night and the four worlds together), 79d, 79f and 82c (clips C4, C5 and C3)

**Status:** ready-for-agent

- [ ] Every shot from 46 to 75 s animated to the storyboard, the final drop on 61.6 s
- [ ] The worlds from 78, 79a, 81a and 82a placed and animated (realistic, people as stylised figures); the final drop graphic on night blue
- [ ] The Guardian's cursor, tick and ring as on the Site
- [ ] The wordmark is the real one (its font and neon colours), not redrawn
- [ ] Real clips or their coded replacements placed
- [ ] The full 76.7 s rendered at 1280x720, 30 fps; a middle frame of every shot checked
- [ ] **New sound kit (Antonio's note from 83: the beeps are too high pitched and annoying).** Replace the coded `tick`, `tick-high` and `coin` (2.3 to 5 kHz), and any other coded UI sound that sounds cheap beside them, with real sounds from the three packs Antonio downloaded (in `C:\Users\anton\Downloads\`), across the whole film (0 to 46 s included), placed by their measured peaks as the kit is now. Each sound's source file and licence listed in `docs/film-2.md`. Licences, read 2026-12-09:
  - `kenney_interface-sounds` (Kenney, 100 OGG): **CC0**. May be committed.
  - `Modern UI Vol.1` (Romain Raynal, Open Sounds, 272 WAV): free for films, no credit needed, but **the files must not be redistributed**, so never commit them to this public repo (keep them in a git-ignored folder; renders then work only on Antonio's machine, as the music did before).
  - `Free UI Click Sound Effects Pack` (Swish Swoosh, 200 WAV in Button, Crispy, Liquid, Metallic, Plastic, Pop, Sci-Fi, Wooden): no licence file in the download; **Antonio confirmed (2026-12-09) he has agreement to use it, so no licence check is needed**. Still never committed, like Modern UI, since sharing the files is not covered.
- [ ] **Shot 4's supplier counter fills up (Antonio's tweak).** While Sofia's party blueprint is in the background and the Booking card counts the 14 suppliers (`booked()` and `BOOKINGS` in `film/src/film/timeline.ts`, one a beat from B8.3 to B11.4), the count accelerates instead of a steady one a beat: the first few take longer, the rest come faster and faster (exponential), still all 14 by B11.4. Each booking's UI sound rises in pitch as the count climbs, like a water bottle filling up (a real sound from the packs, pitched up step by step, or a rising series; the Liquid and Pop folders and Kenney's `drop_` sounds are candidates). The ticks on the blueprint follow the new times. Update `timeline.test.ts` first.
- [ ] Antonio reviews the whole film; his notes recorded in this ticket
