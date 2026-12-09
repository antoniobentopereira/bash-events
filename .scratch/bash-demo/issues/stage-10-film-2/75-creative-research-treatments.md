# 75: Creative research and treatments

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The film's creative direction, worked out as a marketing director and an award-winning launch-film producer would. Watch today's best launch films (not just read about them) on whatships.com, showreel.design/launch, Godly, Motionographer, the Vimeo Staff Picks, the brands' own launch films (Apple, Linear, Vercel, Arc, Stripe, Framer, Raycast, Rive), Awwwards and Webby film winners and Behance motion galleries, using browser tools or headless Chrome, grabbing a few frames per film and noting pace, cuts, transitions, type and sound. Then write three treatments for Bash that fit the Site's look, the "every size, one place" spine (Ana's problem to Ana's party complete) and Antonio's track. Antonio picks one or a mix.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Grabbed frames live only in `.scratch/film-v2/references/` (git-ignored)
- [x] A reference board of 10 to 15 films in `docs/film-2.md`: link, and one line on what to take from each
- [x] Three treatments in `docs/film-2.md`, each with: a name, a one-line idea, its references, pace, a type system, how coded scenes and real clips meet, how the music drives the cuts (on the track's grid), and a 10 s sample beat sheet
- [x] Antonio picks a treatment (or a mix); the choice is recorded in `docs/film-2.md` and the craft rules updated if it changes them
- [x] After the choice, the grabbed frames are deleted

## Comment (2026-12-09, done)

About 32 films watched (contact sheets of 32 to 40 frames each, hard cuts counted with ffmpeg, cuts checked against each film's beat grid with librosa). The board of 14 references, what the films say, the track's bar grid and treatments A "One line", B "Every size" and C "Ana's night" are in `docs/film-2.md` under "Creative research". Antonio chose the mix A with B; craft rules 2, 3 and 6 were updated and rule 12 added. Grabbed frames, downloads and audio were deleted after the choice. Tools used (free, installed for the user with pip): `imageio-ffmpeg`, `yt-dlp`, `librosa`; Chrome headless through its DevTools port for pages and the Vimeo player. Vimeo needs a login for downloads, so its films were screenshot in the player. Webby, Awwwards and the Vimeo Staff Picks gave nothing in our genre (noted in the doc).
