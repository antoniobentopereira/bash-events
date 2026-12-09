# 77a: Film tracer, the opening

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The first 14.8 s of the film, finished end to end, so the whole pipeline is proven and Antonio can judge the feel before the rest is built: the Remotion project with the Bash look, the beat grid, the coded sound kit, the voice, and Ana's party problem animated to the storyboard, rendered as a 720p MP4.

**Blocked by:** 76 (Storyboard and voice-over script)

**Runs beside 77b** (Clips: free-generation check) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 77b's outcome from 77b's comment. **Do not edit:** ticket 77b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** ready-for-agent

- [ ] The film's Remotion project in its own folder with its own package; the Site's build and tests are untouched
- [ ] Remotion's agent skills and the motion-design skills from `docs/film-2.md` installed for the film project
- [ ] The Site's tokens, fonts and Hero world colours reused (not copied by hand where they can be imported)
- [ ] A beat-grid helper (bar and beat to frame); a small test is optional
- [ ] Coded sound kit: UI tick, click, whoosh, the Guardian's ring, sparkle (WAV, made by script, free licences)
- [ ] Antonio's track in the project; the music ducks under the voice
- [ ] Voice audition: three ElevenLabs voices reading one line; Antonio picks, then generates the full script's takes himself (no API key in the repo); the credit "Voice: ElevenLabs" is noted for ticket 85
- [ ] 0 to 14.8 s animated to the storyboard, sounds placed by their peak; a middle frame of each shot checked; rendered at 1280x720, 30 fps
- [ ] Antonio reviews the opening; his notes recorded in this ticket
