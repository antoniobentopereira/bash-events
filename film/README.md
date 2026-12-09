# Bash launch film 2.0

The launch film for the Site's film band, made with [Remotion](https://www.remotion.dev) (free for individuals).
It is its own project with its own package: the Site's build and tests never see it. The brief, the track's grid,
the storyboard and the craft rules are in `../docs/film-2.md`.

## Commands (run in `film/`)

- `npm install`: once.
- `npm run studio`: open Remotion Studio, to scrub the film in the browser.
- `npm run render:opening`: render the opening (0 to 15 s) to `out/opening.mp4` (git-ignored).
- `npm run still -- out/frame.png --frame=180`: one frame, to check a shot's middle.
- `npm test`: the beat-grid test. `npm run typecheck`: TypeScript.
- `npm run sfx`: rebuild the coded sound kit in `public/sfx/`.

## What is where

- `src/beats.ts`: the track's grid. `bar(16, 1)` is B16.1 in seconds; `beatFrame(16)` is its frame.
- `src/theme.ts`: imports the Site's tokens, fonts and Hero world palette from `../src/styles/` (not copied).
- `src/motion.ts`: springs, entrances and camera keys, all pure functions of time.
- `src/sound.tsx` and `src/voice.ts`: the music (ducked under the voice), the voice-over and the sound effects,
  each placed by its peak.
- `src/opening/`: shots 1 to 3. `src/ui/`: the Platform pieces the film draws (cursor, bubble, brief card).
- `public/music/`: Antonio's track, `bash-launch-edit.mp3`, copied from `.scratch/film-v2/` (Antonio OK'd it for the public repo, 2026-12-09). `public/sfx/`: the sound kit (made by `scripts/make-sfx.mjs`, our own code).
- `public/voice/`: the voice-over takes (see below).

## The voice-over takes

ElevenLabs, voice "Kittie KaBoom", model Eleven v4, made by Antonio in the web app (the free plan's API cannot use
library voices). The whole script was generated in one go with delivery tags, three times:
`public/voice/takes/take-1.mp3` to `take-3.mp3`, each cut at its pauses into `public/voice/take-<n>/line-<1 to 8>.mp3`.
`TAKE` in `src/voice.ts` picks the take; a render can override it: `npx remotion render Opening out/o.mp4 --props='{"take":2}'`.
Credit: "Voice: ElevenLabs" (required by the free plan). The Windows stand-in (`public/voice/scratch/`) is no longer used.

## Agent skills

Installed for this folder, but not committed (`.agents/` and `.claude/` are git-ignored; `skills-lock.json`
records what was installed). To reinstall, in `film/`:

    npx remotion skills add
    npx skills add charlie947/motion-graphics-skills
    npx skills add AbubakrChan/product-launch-motion
