# Bash launch film 2.0

The launch film for the Site's film band, made with [Remotion](https://www.remotion.dev) (free for individuals).
It is its own project with its own package: the Site's build and tests never see it. The brief, the track's grid,
the storyboard and the craft rules are in `../docs/film-2.md`.

## Commands (run in `film/`)

- `npm install`: once. Then `npm run assets`: fetches the realistic worlds' CC0 textures and light map from Poly Haven
  into `public/polyhaven/` (22 MB, git-ignored; the list is `src/festa/assets.json`).
- `npm run studio`: open Remotion Studio, to scrub the film in the browser.
- `npm run render:film`: render the whole film to `out/film.mp4` (git-ignored; the approved master render is kept there).
- `npm run render:opening`: render the opening (0 to 15 s) to `out/opening.mp4` (git-ignored).
- `npm run render:look`: render ticket 78's look test (the realistic festa, 7.5 s) to `out/look-test.mp4`.
- `npm run still -- out/frame.png --frame=180`: one frame, to check a shot's middle (`npx remotion still LookTest out/f.png --frame=120` for the look test).
- `npm test`: the beat grid, the crowd, the figures' rig, the camera moves and the reveal. `npm run typecheck`: TypeScript.
- `npm run sfx`: rebuild the coded sound kit in `public/sfx/`.

## What is where

- `src/beats.ts`: the track's grid. `bar(16, 1)` is B16.1 in seconds; `beatFrame(16)` is its frame.
- `src/theme.ts`: imports the Site's tokens, fonts and Hero world palette from `../src/styles/` (not copied).
- `src/motion.ts`: springs, entrances and camera keys, all pure functions of time.
- `src/sound.tsx` and `src/voice.ts`: the music (ducked under the voice), the voice-over and the sound effects,
  each placed by its peak.
- `src/opening/`: shots 1 to 3. `src/ui/`: the Platform pieces the film draws (cursor, bubble, brief card).
- `src/festa/`: the realistic festa (ticket 78), the look every realistic world follows. `World.tsx` is the render
  core: everything that moves registers an `update(t)`, and each frame is rendered at five moments across the shutter and
  averaged (motion blur), then depth of field, bloom, AgX tone mapping, vignette and grain (`LOOK` holds every setting).
  `layout.ts` reads the Hero world's festa (`../src/site/heroWorld/scene.ts`), so the hall stands where the Site's does.
  `crowd.ts` (where the 250 guests are and how they move) and `rig.ts` (their bodies) are pure and tested; `Hall.tsx`,
  `Lights.tsx`, `Guests.tsx`, `Sparklers.tsx` and `Wireframe.tsx` draw it; `cameras.ts` holds shots 4, 5 and 20;
  `reveal.ts` times the red line and the wipe; `LookTest.tsx` puts the test together.
- `public/music/`: Antonio's track, `bash-launch-edit.mp3`, Antonio's V2 cut, 94.9 s (Antonio OK'd it for the public repo, 2026-12-09). `public/sfx/`: the sound kit (made by `scripts/make-sfx.mjs`, our own code).
- `public/voice/`: the voice-over takes (see below).

## The voice-over takes

ElevenLabs, voice "Kittie KaBoom", model Eleven v4, made by Antonio in the web app (the free plan's API cannot use
library voices). The whole script was generated in one go with delivery tags, three times:
`public/voice/takes/take-1.mp3` to `take-3.mp3`, each cut at its pauses into `public/voice/take-<n>/line-<1 to 8>.mp3`.
`TAKE` in `src/voice.ts` picks the take; a render can override it: `npx remotion render Opening out/o.mp4 --props='{"take":2}'`.
Credit: "Voice: ElevenLabs" (required by the free plan).

## Agent skills

Installed for this folder, but not committed (`.agents/` and `.claude/` are git-ignored; `skills-lock.json`
records what was installed). To reinstall, in `film/`:

    npx remotion skills add
    npx skills add charlie947/motion-graphics-skills
    npx skills add AbubakrChan/product-launch-motion
