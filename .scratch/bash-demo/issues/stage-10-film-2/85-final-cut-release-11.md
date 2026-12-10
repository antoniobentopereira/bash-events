# 85: Final cut and release 11

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules); release method: `docs/release-to-mysite.md`

**What to build:** Antonio's notes from 80 fixed, the final render, and the new film live on the Site: it replaces the old film and captions in the film band, with a poster from the new film, a title that states its length and the ElevenLabs credit. Then release 11.

**Blocked by:** 84 (Build 46 to 76.7 s)

**Status:** ready-for-agent

- [ ] Antonio's notes fixed; final render 1280x720, 30 fps, 94.9 s (the longer track, V2; ticket 84 round 1), MP4 under 25 MiB
- [ ] English captions (WebVTT) made from the final voice timings
- [ ] The film band plays the new film (loaded only on play, captions on), with a poster frame from it, its title stating the new length, and "Voice: ElevenLabs" credited
- [ ] DESIGN.md's film band entry and `docs/site-copy.md` updated
- [ ] The Site's tests and build pass; checked from a `/bash/` subpath at 1440 and 390
- [ ] Release 11 synced into `mysite/public/bash/` (mysite commits from its own project)
- [ ] The "Parallel sessions" section deleted from `CLAUDE.md` (it was only for the film's side sessions)
- [ ] Stage 10 ticked in `docs/status.md`
