# 85: Final cut and release 11

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules); release method: `docs/release-to-mysite.md`

**What to build:** Antonio's notes from 80 fixed, the final render, and the new film live on the Site: it replaces the old film and captions in the film band, with a poster from the new film, a title that states its length and the ElevenLabs credit. Then release 11.

**Blocked by:** 84 (Build 46 to 76.7 s)

**Status:** done (2026-12-10; the mysite commit and push are Antonio's, from the mysite project)

- [x] Antonio's notes fixed; final render 1280x720, 30 fps, 94.9 s (the longer track, V2; ticket 84 round 1), MP4 under 25 MiB
- [x] English captions (WebVTT) made from the final voice timings
- [x] The film band plays the new film (loaded only on play, captions on), with a poster frame from it, its title stating the new length, and "Voice: ElevenLabs" credited
- [x] DESIGN.md's film band entry and `docs/site-copy.md` updated
- [x] The Site's tests and build pass; checked from a `/bash/` subpath at 1440 and 390
- [x] Release 11 synced into `mysite/public/bash/` (mysite commits from its own project)
- [x] The "Parallel sessions" section deleted from `CLAUDE.md` (it was only for the film's side sessions)
- [x] Stage 10 ticked in `docs/status.md`

## Comment (2026-12-10)

- **Antonio's notes:** none open. Ticket 84 (the old "80", before the renumbering) was approved as built after round 1, so the approved render `film/out/film.mp4` (02:06, newer than every film code change) was used, not rendered again.
- **The file:** a two-pass x264 encode at 1,850 kbit/s, AAC 128 kbit/s, `+faststart`, with Remotion's ffmpeg: `src/assets/film/bash-film.mp4`, 22.8 MiB, 94.9 s, 1280x720, 30 fps, 2,847 frames; decodes clean; the dot figures and the city checked frame by frame.
- **Captions:** `bash-film.en.vtt`, 13 cues, each line's start from `film/src/voice.ts` (take 2) and its splits and ends from the pauses measured in the line's file. Numbers as numerals ("250 guests", "14 of them", "110,000 events a year"), as captions usually write them; the voice says them in words.
- **The band:** "Bash in 95 seconds", "Play the film (1:35)", poster from 90.8 s (the cake's sparklers at full burst; the scrim and framing moved so the cake stays clear), "Voice: ElevenLabs" small under the card. The browser's own player shows the length as 1:34 (it rounds down).
- **Checked:** 329 tests, the build; from a `/bash/` subpath in headless Chrome at 1440 and 390 (the mp4 fetched only on play, 94.912 s, captions showing, focus on the player, no errors), on `dist/` and again on the synced `mysite/public/bash/`.
- **Code review:** no hard violations, nothing missing. Fixed: one `TITLE` constant for the band title and the player's name; `text-align: right`; the copy rules now say a licence credit is not a source. Left: `docs/spec.md` line 614 still says "the 90 s brand film" (superseded by the stage 10 section).
- **Release 11:** `npm run release` synced into `mysite/public/bash/`. Not committed there.
