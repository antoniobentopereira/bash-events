# Bash launch film 2.0 (stage 10)

A new launch film for the Site's film band, replacing the Higgsfield film (`docs/film.md`, kept as the record of film 1). Grill: 2026-12-08 and 09, with Antonio.

## Brief for the build session

Read this part before building anything.

- **What:** a high-energy product launch film for Bash in 2035. It presents the product, not an explainer. 75 s, 1280x720, 30 fps, MP4 under 25 MiB (Cloudflare's per-file limit), English captions `bash-film.en.vtt`.
- **Made with:** Remotion (React, free for individuals: remotion.dev/license), in its own `film/` folder with its own package, kept out of the Site's build and tests.
- **Look:** the Site's own visual language, from `DESIGN.md`:
  - night blue surfaces, Clash Grotesk in sentence case, Switzer for numbers, and the neon wordmark (M PLUS Rounded 1c, the one glow);
  - the blueprint that turns into the Hero 2.0 diorama (2:1 isometric, materials drawn in code);
  - cursors: the Agents in teal and yellow, the Bash swarm in Bash red, the Guardian's white cursor, tick and ring;
  - coded Platform UI (cards, status badges, the Wallet, contracts, the 3D Studio).
  - Reuse the tokens and fonts in `src/styles/` and `src/assets/fonts/`, and the Hero world's colours (`--hw-*`), rather than re-deriving them.
- **People are dots** in every coded frame (the Hero world's rule). The optional real clips show only crowds, wide or from behind, with no recurring faces or characters.
- **Everything moves.** No stills with pans. Each shot animates (lines draw in, cursors move, dots walk, numbers tick), and every shot hands over to the next without a hard break (match on shape, position or colour, a camera push, a blueprint wipe, the Guardian's ring).
- **Facts on screen** follow `docs/site-copy.md`'s 2035 figures and the glossary's terms; anything new is approved by Antonio.
- **Costs nothing.** No paid service or credit, ever.

## Decisions

- **Story (spine b, "every size, one place").** It opens on Ana's party problem (Sofia's festa de 15) and closes on Ana's party complete (the cake moment). The middle shows Bash's capabilities at speed across the four Hero scales: festa, wedding, tennis open and convention. Capabilities to cover: Agents bringing the brief, and agents at scale; the swarm planning and building; the 3D Studio; verified supply (Marketplace); standard contracts and money that waits (the Wallet); the Guardian. The film is fast-paced, with many screens, transitions and visuals.
- **Music: Antonio's own track**, `.scratch/film-v2/Bash launch edit.mp3`: jazz-house with prominent bass riffs, in a Keinemusik vein. The cuts lock to its grid (analysis below).
- **Voice-over: yes.** It is made with ElevenLabs on Antonio's free account (about 10,000 credits). Three voices are auditioned and Antonio picks one. Antonio generates the takes himself in the ElevenLabs web app, so no API key comes near the repo; if a key is ever used, it lives only in `.env.local`. The free plan requires crediting ElevenLabs, so the film band's caption, or the film's end, says "Voice: ElevenLabs". The script is about 110 to 130 words, with lines in the quieter parts (the intro, 38 to 46 s, 46 to 61 s); the drops are left to the music and the type. Captions are made from the final voice timings.
- **Sound effects** are made in code (UI ticks, clicks, whooshes, the Guardian's ring, sparklers), placed by their peak on the beat.
- **Real clips (optional).** About five short payoffs (2 to 3 s each), where a coded scene "becomes real": first ideas are the festa's dance floor, a garden wedding aisle, a tennis rally with the stand, a convention crowd, and the cake with sparklers. What they show is reimagined in the research and storyboard; they are made only after the storyboard. Higgsfield's free generation only: the clips ticket checks first and stops before anything would cost a credit. If no free generation is available, the film is all motion graphics (the payoffs become Hero 2.0 at its richest). Transition: a match cut through the diorama's high three-quarter angle, with the clip's start frame (and end frame, where the model allows it) taken from the coded scene, so the cut lands both ways.
- **Research first.** A creative research ticket comes before the storyboard, done as a marketing director and an award-winning launch-film producer would. It watches films (not just pages) on whatships.com, showreel.design/launch, Godly, Motionographer, the Vimeo Staff Picks, the launch films of Apple, Linear, Vercel, Arc, Stripe, Framer, Raycast and Rive, Awwwards and the Webby Awards' film winners, and Behance's motion galleries, using browser tools and grabbing frames. Output: a board of 10 to 15 references (link plus one line each) and three treatments for Bash. Each treatment has a name, a one-line idea, references, pace, a type system, how coded scenes and real clips meet, how the music drives the cuts, and a 10 s sample beat sheet. Antonio picks one or a mix. Grabbed frames go into `.scratch/film-v2/references/` (git-ignored, other companies' work) and are **deleted once Antonio has chosen**; only links and notes are kept, here.
- **Order:** creative research and treatments (Antonio picks) → storyboard and voice-over script on the beat grid, one key frame per shot (Antonio approves) → Remotion setup, sound kit and the voice audition (Antonio picks a voice) → real clips (if free) → build the film → final cut, captions, poster, film band and release 11.
- **On the Site:** the new film replaces `src/assets/film/bash-film.mp4` and its `.vtt`, with a new poster frame from the film. The band's title follows the new length (it reads "Bash in under 90 seconds" today). The release is the usual bash-events release: sync into `mysite/public/bash/` only; mysite commits from its own project.

## The track

Measured with librosa (2026-12-09). Antonio is to describe what each section sounds like (the riff, the keys, any hook) when the storyboard is made; the numbers below can't tell.

- **Length** 76.7 s. **Tempo 123 BPM**, steady (beat 0.488 s; one bar 1.95 s; 8-bar phrases of 15.6 s). Key about B♭ major / E♭ (low confidence).
- **Shape:**

| Time | Music | Energy |
|---|---|---|
| 0 to 14.8 s | intro, sparse, no hi-hats | low |
| 14.8 s | hats come in | first lift |
| **30.4 s** | **bass riff drops** (the track's biggest bass rise) | high |
| 38.2 s | bass out, top end stays | mid |
| 46.0 s | pulls back: a quieter build, highs thin | low to mid |
| **61.6 s** | **final drop**, fullest middle range | highest |
| 75.3 s | tail | out |

The big transitions land on 14.8, 30.4, 46.0 and 61.6 s; every cut lands on a beat (0.488 s) or a bar (1.95 s).

## Tools (research, 2026-12-08)

Free for an individual; to install in the build session:
- **Remotion's official agent skills:** `npx remotion skills add` (docs: remotion.dev/docs/ai/skills).
- **Motion-design skills** (MIT; use their craft rules): `npx skills add charlie947/motion-graphics-skills` (has `launch-video`, `apple-launch-film`, `motion-brief-writer`); `npx skills add AbubakrChan/product-launch-motion` (beat grid, springs, sounds placed by peak; it renders with Playwright and FFmpeg, so take its rules, not its pipeline).
- **Remotion packages:** `@remotion/transitions`, `@remotion/paths` (`evolvePath` draws SVG lines on, for the blueprint), `@remotion/noise`, `@remotion/motion-blur`, `@remotion/sfx` (check each sound's licence).
- **Coded sound:** jsfxr (`npm i jsfxr`, writes WAV) for UI ticks and clicks; Tone.js `Tone.Offline()` for risers, the ring and sparkles.
- **AI clips:** Kling start and end frames on Higgsfield (General preset only, per Higgsfield's guide); in Remotion, `<OffthreadVideo>` under an SVG mask with an `evolvePath` wipe or an iris.
- Not verified: the full list of transition presets, the install command for `@remotion/motion-blur`, ZzFX export from Node.

## Craft rules (to start from; the chosen treatment may refine them)

1. Hook in the first 3 s; never open on an empty frame.
2. Cut on the music's grid: state changes on beats, the biggest reveals on the drops (30.4 s, 61.6 s).
3. Shots mostly 1.5 to 3 s; hero moments 4 to 6 s. Vary the rhythm; slow down before a payoff.
4. Prefer continuity to cuts: a shape morphs, or a camera move carries the eye.
5. Damped springs with at most a slight overshoot; no bounce or elastic. Ease out on entrances, ease in on exits, and exits are faster.
6. Kinetic type: one idea per card, few words, held long enough to read twice; the old text leaves before the new arrives. No typewriter effect, no gradient text, no glow beyond the wordmark.
7. Every frame shows something meaningful; pull back to reveal scale.
8. Motion blur on fast moves; a little noise drift so held frames stay alive.
9. Sounds placed by their peak, at about -3 dB, with the music ducked under the voice and the hits.
10. Real assets only (the real wordmark, real UI built from the Site's components); every on-screen fact approved.
11. Check a middle frame of every shot for clipped text, overlaps and wrong facts before rendering.
