# 77a: Film tracer, the opening

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The first 14.8 s of the film, finished end to end, so the whole pipeline is proven and Antonio can judge the feel before the rest is built: the Remotion project with the Bash look, the beat grid, the coded sound kit, the voice, and Ana's party problem animated to the storyboard, rendered as a 720p MP4.

**Blocked by:** 76 (Storyboard and voice-over script)

**Runs beside 77b** (Clips: free-generation check) in a second session (see "Parallel sessions" in `CLAUDE.md`). This is the **main session**: it owns `docs/status.md` and adds 77b's outcome from 77b's comment. **Do not edit:** ticket 77b's file; the real-clips parts of `docs/film-2.md` ("Real clips" in Decisions, "Real-clip payoffs" in the storyboard, "Clips made"); `film/public/clips/`. Commit only your own files, by explicit path.

**Status:** done (2026-12-09; Antonio chose take 2)

- [x] The film's Remotion project in its own folder with its own package; the Site's build and tests are untouched
- [x] Remotion's agent skills and the motion-design skills from `docs/film-2.md` installed for the film project
- [x] The Site's tokens, fonts and Hero world colours reused (not copied by hand where they can be imported)
- [x] A beat-grid helper (bar and beat to frame); a small test is optional
- [x] Coded sound kit: UI tick, click, whoosh, the Guardian's ring, sparkle (WAV, made by script, free licences)
- [x] Antonio's track in the project; the music ducks under the voice
- [x] Voice audition: three ElevenLabs voices reading one line; Antonio picks, then generates the full script's takes himself (no API key in the repo); the credit "Voice: ElevenLabs" is noted for ticket 85
- [x] 0 to 14.8 s animated to the storyboard, sounds placed by their peak; a middle frame of each shot checked; rendered at 1280x720, 30 fps
- [x] Antonio reviews the opening; his notes recorded in this ticket

## For Antonio

**Watch the opening:** `film/out/opening.mp4` (15 s; open it from the folder, it is not in git). To re-render: in `film/`, `npm install` once, then `npm run render:opening`; or `npm run studio` to scrub it in the browser.

**The voice in it is a stand-in** (Windows' own speech engine, robotic on purpose), only so the timing and the ducking can be judged. It is never released.

**Voice audition (your step, in the ElevenLabs web app, free plan):**

1. In Text to Speech, use the model "Eleven Multilingual v2" with Stability about 50, Similarity about 75, Style 0 to 15.
2. Read this one line with three voices: *"And every event, at every size, has a Guardian: someone with a name, who picks up when it matters."* (line 7, the film's warmest line; about 100 characters, so about 300 credits for all three).
3. Suggested voices from the default library, to swap for any you like better: **Sarah** (warm, calm, female), **George** (warm British narrator, male), **River** (relaxed, neutral). The brief is "warm and unhurried, about 2.5 words a second, a smile in lines 1 and 5".
4. Pick one. Then generate all 8 lines of the script (`docs/film-2.md`, "Voice-over script"; also in `film/scripts/make-scratch-voice.ps1`) as separate MP3s and save them as `film/public/voice/line-1.mp3` to `line-8.mp3`. Tell the next session, which switches the film to them (`TAKES` in `film/src/voice.ts`) and fits the timings and the captions to the real takes.
5. Credit for ticket 85: **"Voice: ElevenLabs"** (the free plan requires it), small on the wordmark card, as already planned in the storyboard.

**What to look and listen for:** whether the line, the phone, the chats piling up and the brief feel like the start of a launch film; the pace of the chats (one a beat, then two in bar 4); the agent's sweep and the dots; the card riding the line off as the hats arrive; the sounds (ticks, the tap as the screen lights, the send click, the whooshes) and how loud the music is under the voice.

## Comments

**2026-12-09, build (Claude).** Built in `film/` (Remotion 4.0.549, its own package; see `film/README.md`).

- **Look reused:** `film/src/theme.ts` imports the Site's `tokens.css`, `fonts.css` and `hero-world.css` from `src/styles/`; colours are used as CSS variables, so the film follows the Site. The render waits for the fonts. The cursor is the Hero world's cursor shape.
- **Beat grid:** `film/src/beats.ts` (`bar(n, beat)` in seconds, `beatFrame`), with a small test (`npm test`, node's own test runner). The final drop computes to 61.613 s, frame 1848 (the storyboard's 61.62 is rounded).
- **Sound kit:** `film/scripts/make-sfx.mjs` synthesises tick, tick-high, tap, click, whoosh, ring and sparkle as WAVs, with no library (our own code, so no licence question), and writes each sound's peak to `peaks.json`; `<Sfx at=...>` places a sound so its peak lands on the given time.
- **Music:** Antonio's track is in `film/public/music/`; it ducks about 8 dB under each voice line, with 0.25 s ramps. Measured in the render (not heard): music alone about -13 dBFS, under the voice about -17 dBFS overall.
- **The opening (0 to 15 s):** shot 1, the line sweeps in on frame 0 and draws the phone, the screen lights on B1.1 with "Sofia's 15th!!", the camera pushes in; shot 2, 16 chats, one a beat through B2 and B3, then one a half-beat in B4, the stack rising as one, the older ones blurring, blurred chats spilling around the phone; shot 3, Ana's agent's teal cursor enters on B5.1 and sweeps the chat up, each bubble breaking into dots that stream into the brief card (rows on B6.1 to B6.4, the button on B7.1), Send clicked on B7.3, the phone unbends into the line, which carries the card at a walk and speeds off on B8.1. One camera, no cut. Frames checked: 0, 22, 46, 180, 255, 300, 330, 357, 417 and 444 (fixed on the way: bubbles overlapping on the half-beats, the card leaving before the hats, an empty mid-shot 3).
- **Skills:** Remotion's skills and both motion packs are installed in `film/` (`film/.agents/skills`, about 26 MB of other people's files), git-ignored; `film/skills-lock.json` records them and the README has the install commands.
- **Code review (standards and spec, two agents).** Fixed: words in Clash Grotesk, Switzer only for numbers (DESIGN.md; the first pass set the chats, the card's labels and the cursor pill in Switzer); a non-breaking space after R$; the first message now pops exactly on B1.1; the blurred chats around the phone arrive on half-beats and the bubbles collapse a sixteenth note apart (both were off the grid); the opening whoosh peaks on the pickup beat (0.644 s); the phone's glass is mixed from tokens (it had a hand-picked hex); a font that fails to load now stops the render with an error instead of hanging. Kept on purpose: the opening renders to 15.0 s (a little past 14.79, so the line is seen speeding off); the blurred chats outside the phone (the storyboard's key frame draws them); soft taps as the card's rows land, and the two extra kit sounds (tap, tick-high). Left for later: ducking the music under the hits (craft rule 9) goes in with the drops (tickets 83 and 84); the Hero world palette is imported for the worlds, though the opening itself uses none of it.
- **Kept out of git (public repo):** Antonio's track (`film/public/music/`, copied from `.scratch/film-v2/`) and the stand-in voice. **Question for Antonio:** may the raw track be committed to the public repo? It will be public inside the film anyway; until then, renders work only on this machine.
- **Question answered:** the track may be in the public repo (Antonio, 2026-12-09); it is now committed.
- **Not done here:** motion blur on the line's fast exit (craft rule 8) is left for the build tickets, which add `@remotion/motion-blur` where moves are fast.

**2026-12-09, Antonio's review.** He liked the opening; no changes asked.

**2026-12-09, the voice.** Antonio chose the ElevenLabs voice **Kittie Kaboom** himself, in place of the three-voice audition. He generates the takes in his own ElevenLabs account (about 10,000 free credits); Claude has no ElevenLabs access, and no API key comes near the repo. Still to do: the 8 lines as `film/public/voice/line-1.mp3` to `line-8.mp3`; then a session switches `TAKES` in `film/src/voice.ts`, fits each line's length, re-renders the opening, and closes this ticket. Credit for ticket 85: "Voice: ElevenLabs".

**2026-12-09, the takes.** The API route failed: ElevenLabs' free plan cannot use library voices through the API (HTTP 402, nothing spent). Claude researched ElevenLabs' own guidance on delivery (Eleven v4 recommended; bracketed delivery tags such as `[warm, smiling, conversational]` instead of SSML; `[long pause]` / `[short pause]` and ellipses for pacing; generate several takes and choose) and wrote the prompt; Antonio ran it in Claude in Chrome: the whole script in one generation with a tag per line and `[long pause]` between lines, three times (Eleven v4, Kittie KaBoom, stability 50%; about 1,850 credits; 8,146 left). The three takes are in `film/public/voice/takes/`, cut at the pauses into `film/public/voice/take-<n>/line-<1 to 8>.mp3` (in takes 2 and 3 line 8 came out in two parts around its short pause, joined). Every line fits its slot in the script; line 2 (7.4 to 7.8 s) now starts at 3.5 s and line 3 at 11.45 s. The music ducks by each take's real lengths. Take 1 is the default (`TAKE` in `film/src/voice.ts`); the opening is rendered with each take as `film/out/opening-take-1.mp4` to `-3.mp4` for Antonio to choose. The ElevenLabs API key in `film/.env.local` (git-ignored) is no longer needed: Antonio to delete it and revoke it.

**2026-12-09, the pick.** Antonio chose take 2; `TAKE` in `film/src/voice.ts` is now 2.
