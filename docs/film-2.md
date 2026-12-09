# Bash launch film 2.0 (stage 10)

A new launch film for the Site's film band, replacing the Higgsfield film (`docs/film.md`, kept as the record of film 1). Grill: 2026-12-08 and 09, with Antonio.

## Brief for the build session

Read this part before building anything.

- **What:** a high-energy product launch film for Bash in 2035. It presents the product, not an explainer. 75 s, 1280x720, 30 fps, MP4 under 25 MiB (Cloudflare's per-file limit), English captions `bash-film.en.vtt`.
- **Made with:** Remotion (React, free for individuals: remotion.dev/license), in its own `film/` folder with its own package, kept out of the Site's build and tests.
- **Look:** the Site's own visual language, from `DESIGN.md`:
  - night blue surfaces, Clash Grotesk in sentence case, Switzer for numbers, and the neon wordmark (M PLUS Rounded 1c, the one glow);
  - the blueprint that turns into a **realistic 3D world** (see "Realistic worlds" below: this replaces the Hero 2.0 diorama look for every world in the film);
  - cursors: the Agents in teal and yellow, the Bash swarm in Bash red, the Guardian's white cursor, tick and ring;
  - coded Platform UI (cards, status badges, the Wallet, contracts, the 3D Studio).
  - Reuse the tokens and fonts in `src/styles/` and `src/assets/fonts/`, and the Hero world's colours (`--hw-*`), rather than re-deriving them.
- **People:** inside the realistic worlds, people are stylised figures (matte, faceless, like an architect's model) that move as real crowds do; dots remain only in the graphic passages on night blue (the drops' figures, the packs). The optional real clips show only crowds, wide or from behind, with no recurring faces or characters.
- **Everything moves.** No stills with pans. Each shot animates (lines draw in, cursors move, dots walk, numbers tick), and every shot hands over to the next without a hard break (match on shape, position or colour, a camera push, a blueprint wipe, the Guardian's ring).
- **Facts on screen** follow `docs/site-copy.md`'s 2035 figures and the glossary's terms; anything new is approved by Antonio.
- **Costs nothing.** No paid service or credit, ever.

## Decisions

- **Story (spine b, "every size, one place").** It opens on Ana's party problem (Sofia's festa de 15) and closes on Ana's party complete (the cake moment). The middle shows Bash's capabilities at speed across the four Hero scales: festa, wedding, tennis open and convention. Capabilities to cover: Agents bringing the brief, and agents at scale; the swarm planning and building; the 3D Studio; verified supply (Marketplace); standard contracts and money that waits (the Wallet); the Guardian. The film is fast-paced, with many screens, transitions and visuals.
- **Music: Antonio's own track**, `.scratch/film-v2/Bash launch edit.mp3`: jazz-house with prominent bass riffs, in a Keinemusik vein. The cuts lock to its grid (analysis below).
- **Voice-over: yes.** It is made with ElevenLabs on Antonio's free account (about 10,000 credits). Three voices are auditioned and Antonio picks one. Antonio generates the takes himself in the ElevenLabs web app, so no API key comes near the repo; if a key is ever used, it lives only in `.env.local`. The free plan requires crediting ElevenLabs, so the film band's caption, or the film's end, says "Voice: ElevenLabs". The script is about 110 to 130 words, with lines in the quieter parts (the intro, 38 to 46 s, 46 to 61 s); the drops are left to the music and the type. Captions are made from the final voice timings.
- **Sound effects** are made in code (UI ticks, clicks, whooshes, the Guardian's ring, sparklers), placed by their peak on the beat.
- **Real clips (optional).** About five short payoffs (2 to 3 s each), where a coded scene "becomes real": first ideas are the festa's dance floor, a garden wedding aisle, a tennis rally with the stand, a convention crowd, and the cake with sparklers. What they show is reimagined in the research and storyboard; they are made only after the storyboard. Higgsfield's free generation only: the clips ticket checks first and stops before anything would cost a credit. If no free generation is available, the film is all motion graphics (the payoffs become the realistic worlds at their richest; see "Realistic worlds"). Transition: a match cut through the diorama's high three-quarter angle, with the clip's start frame (and end frame, where the model allows it) taken from the coded scene, so the cut lands both ways.
- **Research first.** A creative research ticket comes before the storyboard, done as a marketing director and an award-winning launch-film producer would. It watches films (not just pages) on whatships.com, showreel.design/launch, Godly, Motionographer, the Vimeo Staff Picks, the launch films of Apple, Linear, Vercel, Arc, Stripe, Framer, Raycast and Rive, Awwwards and the Webby Awards' film winners, and Behance's motion galleries, using browser tools and grabbing frames. Output: a board of 10 to 15 references (link plus one line each) and three treatments for Bash. Each treatment has a name, a one-line idea, references, pace, a type system, how coded scenes and real clips meet, how the music drives the cuts, and a 10 s sample beat sheet. Antonio picks one or a mix. Grabbed frames go into `.scratch/film-v2/references/` (git-ignored, other companies' work) and are **deleted once Antonio has chosen**; only links and notes are kept, here.
- **Realistic worlds (Antonio, 2026-12-09, after the storyboard draft).** Every coded world in the film (Ana's festa and the 3D Studio's view of it, the tennis open, the garden wedding, the convention, the city at night and the four worlds together) is **real 3D, modelled for the film, and as realistic as it can be made in code**: physically based materials with real texture detail (wood, fabric, grass, clay, concrete, carpet, metal), real light (an environment light, soft shadows, stage lights that light the scene through haze), a film camera (depth of field, motion blur, a little grain) and things that move as in life (string lights, trees in the wind, the ball's physics, beams, sparklers' sparks, crowds walking, queuing, dancing, turning). The bar is above Hero 2.0 (a drawn 2D canvas), which the film no longer uses for its worlds. **People are option A:** stylised figures, matte and faceless, moving like real crowds (Antonio chose it over dots, and over leaving the crowds to clips). **The drops stay graphic:** the huge Switzer figures, the dot fields and the one-word cards stay on night blue. **The Higgsfield clips stay** where the storyboard places them (C1 to C4, C5 spare), if free. The blueprint line and wireframe still build each world; the turn from wireframe to the realistic world is the film's recurring reveal. The UI (cards, the phone's chat, the Studio's panel, the Wallet) stays the Platform's own UI, laid over the worlds. The work is split into a look test on the festa (Antonio approves the look before anything else is built) and then one ticket per world.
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

### Section by section (ticket 76)

Measured bar by bar (librosa, 2026-12-09: the energy of each bar in five bands, and beat by beat around each change). The numbers say where things change, not what the instruments are; Antonio approved this description as it stands (2026-12-09), so the "Sounds like" column stays empty.

The bar grid: bar 1 starts at **1.13 s** (the first beat; 0 to 1.13 s is a pickup), and a bar is 1.951 s, so bar *n* starts at 1.132 + (*n* − 1) × 1.951 s. Beats are "B16.1" (bar 16, beat 1). The track has 39 bars and a tail.

| Bars | Time (s) | Measured | Sounds like (Antonio) |
|---|---|---|---|
| pickup | 0 to 1.13 | A low hit at 0: the bass is already sounding. The film never opens on silence. | |
| 1 to 7 | 1.13 to 14.79 | Intro: bass and a soft low end, no hats; the middle swells every other bar (a two-bar figure, like a chord answered). | |
| 8 to 15 | 14.79 to 30.40 | Hats and the top end come in (+15 dB above 2 kHz) and hold; the two-bar figure goes on. No gap before the drop: beat 4 of bar 15 (29.91 s) is a pickup (mids and highs jump), then the drop. | |
| **16 to 19** | **30.40 to 38.21** | **Riff drop:** the sub bass (under 90 Hz) jumps by 8 dB and stays for 4 bars; the strongest bar of the track at the bottom. | |
| 20 to 23 | 38.21 to 46.01 | The sub bass leaves; bass, mids and hats stay. | |
| 24 to 30 | 46.01 to 59.67 | The hats leave (−8 dB above 2 kHz); the rhythm in the bass and mids gets busier (the most onsets per bar in the track): a quieter build. | |
| 31 | 59.67 to 61.62 | The hats come back for one bar: the lift. Beat 4 (61.13 s) is a pickup into the drop. | |
| **32 to 38** | **61.62 to 75.28** | **Final drop:** the fullest bass (90 to 250 Hz, +5 dB) and middle (+5 dB) of the track, steady for 7 bars; less sub than the first drop. | |
| tail | 75.28 to 76.70 | The highs drop away; the low end rings out. | |

The film runs the whole track, **76.7 s** (the brief's "75 s" was the track's length rounded); the picture ends with the track.

## Tools (research, 2026-12-08)

Free for an individual; to install in the build session:
- **Remotion's official agent skills:** `npx remotion skills add` (docs: remotion.dev/docs/ai/skills).
- **Motion-design skills** (MIT; use their craft rules): `npx skills add charlie947/motion-graphics-skills` (has `launch-video`, `apple-launch-film`, `motion-brief-writer`); `npx skills add AbubakrChan/product-launch-motion` (beat grid, springs, sounds placed by peak; it renders with Playwright and FFmpeg, so take its rules, not its pipeline).
- **Realistic 3D (added 2026-12-09, to verify in the look test):** `@remotion/three` (React Three Fiber inside Remotion, rendered frame by frame; the Site already uses three, `@react-three/fiber` and `drei`); `@react-three/postprocessing` (depth of field, bloom on real light sources only, grain; MIT); Poly Haven (CC0: PBR textures, HDRI environments and some models; no credit needed, free); CC0 figures and animations (for example Quaternius's animated characters), recoloured matte and faceless; instancing for crowds in the thousands. Rendering with shadows and post effects is slow but local and free (check Remotion's `--gl` option for WebGL in headless Chrome).
- **Remotion packages:** `@remotion/transitions`, `@remotion/paths` (`evolvePath` draws SVG lines on, for the blueprint), `@remotion/noise`, `@remotion/motion-blur`, `@remotion/sfx` (check each sound's licence).
- **Coded sound:** jsfxr (`npm i jsfxr`, writes WAV) for UI ticks and clicks; Tone.js `Tone.Offline()` for risers, the ring and sparkles.
- **AI clips:** Kling start and end frames on Higgsfield (General preset only, per Higgsfield's guide); in Remotion, `<OffthreadVideo>` under an SVG mask with an `evolvePath` wipe or an iris.
- Not verified: the full list of transition presets, the install command for `@remotion/motion-blur`, ZzFX export from Node.

## Craft rules (to start from; the chosen treatment may refine them)

1. Hook in the first 3 s; never open on an empty frame.
2. Cut on the music's grid: a new world, colour or scale on a bar or phrase line; small motions (a tick, a card, a cursor's click) on beats and half-beats; the biggest reveals on the drops (30.4 s, 61.6 s). (Research: the films watched lock their section changes to the music, not every cut.)
3. Two speeds (treatment A with B): in the flowing parts there are no hard cuts, only camera moves, each framing about 3 to 4 s; section cuts land only on drops and phrase lines (about 10 in the film); inside the two drop passages, for 2 to 4 bars, cuts also fall on beats (0.5 to 1 s; not half-beats). Every cut is a match cut (shape, position or colour carries across), never a hard break (brief, rule 4). Hero moments 4 to 6 s. Slow down before a payoff.
4. Prefer continuity to cuts: a shape morphs, or a camera move carries the eye.
5. Damped springs with at most a slight overshoot; no bounce or elastic. Ease out on entrances, ease in on exits, and exits are faster.
6. Kinetic type: one idea per card, few words, held long enough to read twice (a line holds 2 bars); the old text leaves before the new arrives. Lines are Clash, sentence case, small and low; at the drops, the hero type is a huge Switzer figure that dots fill, and single words on night blue land on downbeats. No typewriter effect for titles (typing inside a UI prompt is UI, not a title), no gradient text, no glow beyond the wordmark.
7. Every frame shows something meaningful; pull back to reveal scale.
8. Motion blur on fast moves; a little noise drift so held frames stay alive.
9. Sounds placed by their peak, at about -3 dB, with the music ducked under the voice and the hits.
10. Real assets only (the real wordmark, real UI built from the Site's components); every on-screen fact approved.
11. Check a middle frame of every shot for clipped text, overlaps and wrong facts before rendering.
12. The ending is held: the neon wordmark on night blue for the last 5 s or more (from about 70 s to the end), as every film watched holds its logo.
13. Realism in every world: no flat colours on surfaces that have a texture in life; light comes from somewhere (the sun, the string lights, the stage); nothing in a world stands still for a whole shot. Check each world's middle frame against a real photo of such a place.

## Creative research (ticket 75, 2026-12-09)

Done as a marketing director and a launch-film producer would: about 32 films watched, not read about. Each was fetched into a temporary folder outside the repo, cut into a contact sheet (kept in `.scratch/film-v2/references/`, git-ignored; both deleted after the choice) of 32 to 40 time-stamped frames, its hard cuts counted with ffmpeg's scene score, and, for the fast-cut films, its cuts checked against its own beat grid (librosa). Sources: showreel.design/launch (115 films, about 26 watched), whatships.com (motion and design categories; its videos live on X, so it served as a list), recent.design (Godly now points there), Motionographer (the 2025 Motion Awards), the Vimeo Staff Picks (short fiction, nothing in our genre), the brands' own channels (Linear, The Browser Company, Raycast, Vercel, Stripe, Framer; Apple through showreel.design's iPhone 18 Pro and HomeView films; for Rive no launch film was found, only tutorials and a game reel), Behance's curated motion gallery, Awwwards (sites, not films) and the Webby winners (2026's branded winners are celebrity spots, nothing for us).

### Reference board

| # | Film | Link | What to take |
|---|---|---|---|
| 1 | Linear, "Introducing Linear Agent" (55 s) | https://www.youtube.com/watch?v=mRql2VJ99gM | No hard cut in 55 s: one camera glides over the real UI, tilting from screen to screen; the words arrive only at the end ("Linear. At your command."). Continuity over cuts, at its purest. |
| 2 | Framer 3.0 (75 s) | https://showreel.design/launch/framer-30 | A glowing line draws the UI out of black; named cursors work side by side (our Agents and the swarm); one short line per card in the last third; logo held 8 s. |
| 3 | Remote rebrand (52 s) | https://showreel.design/launch/remote-rebrand | A wireframe cube turns into a solid one, then the brand is out in the world (posters, the metro, a convention booth). Blueprint to built to real, the move our film rests on. Median shot 0.9 s. |
| 4 | OpenAI, "Dots" (148 s) | https://showreel.design/launch/openai-dots | The last shot pulls back: every room of the film is a lit, cut-away set on a dark stage. Our ending: the four scales as dioramas, all at once. |
| 5 | The Browser Company, Dia, "Never Explain Yourself Again" (78 s) | https://www.youtube.com/watch?v=YVOw0TAO9ok | Our spine in another product: friends prepare a dinner party, the problem, the AI in the UI, the table served at dusk. Life and UI cut together, median shot 1.3 s; white-on-black lines between ("If it's in your tabs"). |
| 6 | BUCK for Eventbrite, rebrand film (53 s) | https://www.youtube.com/watch?v=k63UQeGAOec | The joy of going out in flashes (a hug, boots dancing, glitter), stacked type that wipes the frame, median shot 0.6 s. Its energy, not its loudness: too bright for night blue. |
| 7 | Index by Parallel (96 s) | https://www.behance.net/gallery/251986353 | People and agents as dots: one dot, then a crowd, then a field of millions, on paper and black with one orange accent and tiny type. Scale told by dot density, exactly our "people are dots". |
| 8 | Arc 1.0, "Everything or nothing" (34 s) | https://www.youtube.com/watch?v=n5Vwrj1gEWs | One-word cards ("everything", "nothing") cut against images on the beat; a cold open that makes you lean in; median shot 1.2 s. |
| 9 | Raycast, "A New Start" (53 s) | https://www.youtube.com/watch?v=QTcUR5BjN2M | An emotional build that reaches the product only in the last 10 s and ends quiet. Proof that the slow part earns the payoff. (Its typewriter title is what our rules forbid.) |
| 10 | Vercel Ship 2024 (36 s) | https://www.youtube.com/watch?v=PHvw0IP7dEU | An event invitation: monochrome letters as 3D objects, dust that dissolves them, then the date and city held 15 s. How an event film ends: the details, held. |
| 11 | Stripe Sessions 2024 (109 s) | https://www.youtube.com/watch?v=KH0_HM6e66w | The event itself: wide crowds, light, stage, booths, coffee, 81 cuts (median 1 s). The look our optional real clips should have: wide, backs, light, no faces to remember. |
| 12 | Spline V2 (58 s) | https://showreel.design/launch/spline-v2 | A prompt becomes an isometric diorama inside the app; black cards between. The 3D Studio's beat, and proof that isometric toy worlds read at launch speed. |
| 13 | Ramp, Glass (108 s) | https://showreel.design/launch/ramp-glass | UI cards float over real footage ("Budget blown!", a token counter): how coded UI can sit on a real clip, and how money can be made visible. |
| 14 | Belagrícola, "Construção do Perfil de Solo" (65 s, Brazil) | https://www.behance.net/gallery/213951499 | An isometric block as the film's recurring object; a magnifier iris passes from one world to the next. The iris is our Guardian's ring. |

Also watched, not kept: Lovable 2.0, Binance Agent OS, Perplexity Teammates, ChatGPT Space, Poke, Osmo Studio, Aave, Ramp launch, Shopify, Nothing Headphone (1) Pro, MetaMask Agent Wallet, Family Wallet SDK, Cursor iOS, Devin Desktop, Wabi 2.0, Framer MCP, Echo AI, Linearity AI, iPhone 18 Pro, Linear Releases, Framer ("That's Framer"), aflow, Vaylens by Buff.

### What the films say

- **Two speeds, rarely mixed badly.** Brand and event films cut fast (median shot 0.6 to 1.3 s: BUCK, Remote, Dia, Arc, Stripe, iPhone 18 Pro). Product films that live in the UI barely cut at all (Linear: 0 hard cuts in 55 s; Family Wallet: 0 in 89 s; Framer 3.0: 8 in 75 s) and move the camera instead. The best (Framer, Remote) glide in the product parts and cut fast in the brand parts.
- **The beat drives the phrases, not every cut.** Measured against each film's own beat grid, cuts fall on the downbeat no more than chance would (Buck 27%, Stripe 33%, Arc 25%), but more often on the beat or its half (Dia 90%, Stripe 69%, Arc 65%; rough numbers, the half-beat grid is also easier to hit). In watching, what locks to the music is the change of section: a new colour, a new world, the logo. For us: big changes on bars and phrases, small motions (a tick, a card, a cursor click) on beats and half-beats.
- **Type is small and alone.** Outside the loud brand films, every line is one short sentence, centred or low, white on dark, in sentence case, held long; often a single word. No one uses gradient text; light lives in the image (Framer's neon is the image, not the type).
- **Openings hook with motion, not a logo.** A line drawing itself (Framer), a strange archive clip (Arc), a typed line (Linear), a face (Dia, Osmo). Logos come last.
- **Endings are held.** Logo or URL on black for 5 to 15 s (Framer 8 s, Linear 9 s, Vercel 15 s). For us: the last 5 s, after the final drop's phrase, belong to the wordmark's glow.
- **Real footage and code meet over a shared shape.** Ramp floats UI over footage; Remote puts the wireframe object into real places; Dots reveals the sets as sets. None of them cuts cold from a flat UI to a live shot.

### The track's grid (for the beat sheets)

Bars counted from the first drop: one bar is 1.951 s, one beat 0.488 s. Bar lines: 14.8 (hats), 16.7, 18.7, 20.6, 22.6, 24.5, 26.5, 28.45, **30.4 (riff drop)**, 32.35, 34.3, 36.25, 38.2 (bass out), ... 46.0, ... **61.6 (final drop)**. The sample beat sheets all cover the same 10 s, 28.45 to 38.45 s (one bar before the riff drop to the bass going out), so the three can be compared.

### Treatment A: "One line"

- **Idea:** the whole film is one unbroken blueprint line that Bash keeps drawing, and the camera never stops following it, from Ana's phone through four events to her party.
- **References:** Linear Agent (1), Framer 3.0 (2), Remote (3), OpenAI Dots (4), Spline V2 (12).
- **Pace:** fluid. In the intro the camera drifts and the line draws slowly; from 14.8 s it travels faster; the riff drop (30.4) is the first hard cut and the first time the blueprint turns solid; the final drop (61.6) pulls back to all four dioramas at once. About 10 hard cuts in 75 s, all on drops or phrase lines; everything else is camera moves (median "shot", read as a framing, 3 to 4 s).
- **Type:** Clash Grotesk, sentence case, one line at a time, small (about 36 px at 720p), low third, white on night blue; held 2 bars; leaves on a beat before the next arrives. Numbers (150, 250, 1,200 a day, 10,000 a day, R$ amounts) in Switzer, ticking up on the beats. The neon wordmark only at the end.
- **Coded scenes and real clips:** the line is the transition: it draws the venue, the venue turns solid on a downbeat, and, where a clip exists, the camera pushes through the diorama's high three-quarter view into the clip's first frame (made from that view); it comes back the same way. Without clips, the solid diorama comes alive (dots walk, beams sweep) at the same moment.
- **Music drives:** the line's speed follows the hats (drawing on eighth notes); bar lines change what the line is drawing; the two drops are the only hard cuts with weight.
- **Sample beat sheet (28.45 to 38.45 s):**

| Time | Beat | Picture | Sound |
|---|---|---|---|
| 28.45 | bar | The red line runs from the tennis brief card onto the empty grass; the swarm's cursors spread out along it. | riser starts |
| 29.42 | beat 3 | Courts' outlines draw in, net lines last; camera rises with them. | |
| 29.91 | beat 4 | Everything is drawn; the line holds, still, for a beat. | riser peaks (a gap here only if the track has one; Antonio describes the sections in ticket 76) |
| **30.40** | **drop** | Hard cut, the first: the tennis open turns solid all at once, seen from the high three-quarter view; "Amateur tennis open · 1,200 a day" lands low. | riff, a hit |
| 31.38 | beat 3 | Dots pour through the gates; Switzer "1,200" ticks up from 0. | tick per hundred |
| 32.35 | bar | Camera glides left without a cut, following a supplier's van path to the food stalls; a contract card slides in: "Signed. Money waits in the Wallet." | |
| 34.30 | bar | The card folds into the Wallet; the camera keeps sliding: the stalls serve, queues step up on the beats. | soft clicks on beats |
| 36.25 | bar | Marina's white cursor arrives; tick; the ring spreads across the courts. | the ring |
| 38.20 | bass out | The camera starts to pull up and away; the line runs off to the next brief. | top end only |

### Treatment B: "Every size"

- **Idea:** one dot becomes a city: the film counts up, from Sofia's single dot to ten thousand at a convention, and Bash is the one place that holds every size.
- **References:** Index by Parallel (7), BUCK for Eventbrite (6), Arc 1.0 (8), Stripe Sessions (11), Vercel Ship (10).
- **Pace:** rhythmic and rising. Intro slow (one dot, one word at a time); after 14.8 s cuts land on bar lines; after the riff drop cuts land on beats (median shot about 1 s); 46 to 61.6 s slows to one shot per bar so the voice can speak; the final drop is the fastest passage (half-beat cuts for 2 bars), then the held party.
- **Type:** the numbers are the hero: huge Switzer figures (150, 250, 1,200 a day, 10,000 a day) that the dots fill; words are single Clash words on black between images, on the beat ("Plan.", "Build.", "Pay.", "Run."), the Arc move; sentence case, no glow.
- **Coded scenes and real clips:** every scale is first a field of dots on night blue that gathers into the venue's shape; the clips are 1 to 2 bar flashes of the real crowd at that scale (wide, from behind), cut on a downbeat out of the dot field and back into it, the dot field fading over the last frames. Without clips, the payoff is the Hero diorama at its moment, cut the same way.
- **Music drives:** the most literal: each scale is one 8-bar phrase; numbers tick on beats; one-word cards on downbeats; the two drops each jump a scale.
- **Sample beat sheet (28.45 to 38.45 s):**

| Time | Beat | Picture | Sound |
|---|---|---|---|
| 28.45 | bar | The wedding's 150 dots hold in their rows; the frame darkens around them. | riser |
| 29.42 | beat 3 | Every dot slides toward the centre, packing tight. | |
| 29.91 | beat 4 | Black card: "Bigger." | (a gap, if the track has one) |
| **30.40** | **drop** | The packed dots burst outward and multiply into a tennis open's crowd; "1,200" in Switzer fills the frame, dots running through its digits. | riff, hit |
| 30.89 | beat 2 | Cut: the courts drawn by the swarm, three cursors at once. | tick |
| 31.38 | beat 3 | Cut: food stalls with queues. | tick |
| 31.86 | beat 4 | Cut: a contract card signs. | click |
| 32.35 | bar | Real clip (or diorama): a stand full of people seen from behind, the ball crossing; 2 bars. | crowd air under the riff |
| 34.30 | bar | Cut back into dots: the crowd becomes dots again, the dots drift into a grid of ten thousand. Black card: "Every size." | |
| 36.25 | bar | "10,000 a day" draws itself; the convention's halls outline under it. | |
| 38.20 | bass out | The grid of dots dims to a single white dot: the Guardian. | top end only |

### Treatment C: "Ana's night"

- **Idea:** one evening in Ana's life: at dusk the festa is a mess on her phone; she hands it to her Agent and goes to bed; overnight Bash works at every size around the city; at the end it is the night of Sofia's party.
- **References:** Dia (5), Ramp Glass (13), Raycast "A New Start" (9), OpenAI Dots (4), Belagrícola (14).
- **Pace:** story first, medium. The intro breathes (Ana's dot on her sofa, the phone's group chat piling up, the voice speaking); 14.8 to 30.4 s cuts on bars between Ana's phone (coded UI, close) and the city (the Hero world, far); the riff drop is "meanwhile": the night montage of the four scales at about 1 s a shot; 46 to 61.6 s is morning, slow, voice-led; the final drop is the party.
- **Type:** almost none on the picture: the voice-over carries the words, the captions carry the voice. Cards appear only three times (the problem, "Meanwhile, every size.", the end line), Clash, white on black, the Dia move. UI text is real UI.
- **Coded scenes and real clips:** the phone screen is the bridge: the camera pushes into Ana's screen and out of it into the diorama (the same frame as a magnifier iris, the Belagrícola move, drawn as the Guardian's ring); the real clips are the payoffs the voice has promised (the dance floor, the cake with sparklers), entered through the ring.
- **Music drives:** the voice sits in the quiet parts (intro, 38 to 46, 46 to 61.6); the drops are "meanwhile" and "tonight"; inside the night montage, cuts on beats.
- **Sample beat sheet (28.45 to 38.45 s):**

| Time | Beat | Picture | Sound |
|---|---|---|---|
| 28.45 | bar | Ana's flat at night from outside, lights off; her phone on the table lights up: "Bash is on it." | voice: "Ana went to bed." |
| 29.91 | beat 4 | Black card: "Meanwhile, every size." | (a gap, if the track has one) |
| **30.40** | **drop** | Pull back from the flat: the whole city at night, four venues lit across it. | riff, hit |
| 30.89 | beat 2 | Cut: the swarm draws the festa's room in Rio. | tick |
| 31.38 | beat 3 | Cut: a garden wedding's chairs fill. | tick |
| 31.86 | beat 4 | Cut: tennis stalls serve. | tick |
| 32.35 | bar | Cut: the convention's halls, streams of dots. | |
| 32.84 to 34.30 | beats | Four UI cards in turn, one per beat: a contract signed, the Wallet holding, a verified supplier, a Guardian's tick. | clicks |
| 34.30 | bar | The ring spreads from Juliana's tick across the festa; push in through the ring. | the ring |
| 36.25 | bar | Dawn on the flat; Ana's phone: "Everything is booked for Sofia's party." | |
| 38.20 | bass out | Ana's dot sits up. | voice: "In the morning ..." |

### Producer's recommendation

A as the backbone, with B's counting in the middle: the one continuous line carries the film (it is the Site's own motion, the Hero world's build, and it hands every shot to the next, as the brief asks), while B's numbers and one-word cards give the riff drop and the final drop their punch. C's charm is real, but it leans on the voice and on clips we may not get for free, and it spends half the film on one night when the brief asks for many screens at speed.

### Choice

**Antonio chose the mix, A with B (2026-12-09).** Treatment A, "One line", is the backbone: one red blueprint line that Bash keeps drawing, a camera that never stops following it, cuts only on drops and phrase lines, each a match cut (shape, position or colour carries across, so there is never a hard break, as the brief asks), small Clash lines held 2 bars. Treatment B, "Every size", gives the two drops their punch: at 30.4 s and 61.6 s the scale jumps, a huge Switzer figure (1,200 a day, 10,000 a day) fills the frame with dots running through it, and single words on night blue land on downbeats for a bar or two, with match cuts on beats for that passage only. B's dot fields (one dot becoming a crowd) can carry the moves between scales. C is set aside. Where the treatments say "black", the film uses night blue (the brief); the words in the sample beat sheets are placeholders, not approved copy: ticket 76 proposes the film's words for Antonio's approval (and uses the product's own verbs: plan, see, contract, pay, run). The craft rules above were updated for this choice (rules 2, 3 and 6, and the new rule 12). The grabbed frames and downloads were deleted after the choice.

## Storyboard (ticket 76, 2026-12-09)

**Status: approved by Antonio (2026-12-09)**, with everything under "For Antonio" below. **Revised for "Realistic worlds" (2026-12-09):** wherever a shot below says a world turns "solid", it turns into the realistic 3D world; wherever guests, crowds or a couple are "dots" inside a world, they are stylised figures (they become dots only as the camera rises into a graphic pass, as in shots 6 and 15, and back). The key frames show composition and timing only; the look is set by the look test (ticket 78). The whole film on paper, on treatment A with B. One key frame per shot is drawn in the Site's look in **`docs/film-2-storyboard.html`** (open it in a browser from the repo; it loads the Site's fonts by relative path). The frames are drawings for reading the film, not the build: the build makes them in Remotion from the Site's own components and the Hero world.

**How it moves.** One red line (the Bash swarm's colour) runs through the whole film: it draws Ana's phone, carries her brief, draws each venue in mist wireframe, and runs off to the next. The camera never stops; the first time anything turns solid is the riff drop. The two drops (B16, B32) jump a scale with a huge Switzer figure that dots fill, then cut on the beats for 3 bars (shots 7 to 9, 16 to 18), each cut a match on shape, position or colour. Everything else is camera moves. Ana's festa is drawn at the start and is the last thing to turn solid (shot 19), so the film opens on her problem and ends on her party.

**Timing.** Times are seconds from the start; "B16.1" is bar 16, beat 1 (the grid is in "Section by section" above). Every shot starts on a bar line; small motions inside fall on beats. For the build: frame = round(seconds × 30).

### Shot list

| # | Shot | Start → end | Action | Out (transition) | On-screen type | Sounds |
|---|---|---|---|---|---|---|
| 1 | The line | 0.00 → 3.08 (pickup → B2.1) | Cold open: the red line is already moving; it sweeps in and bends into the outline of a phone; on B1.1 the screen lights and the first message pops ("Sofia's 15th!!"). | Push into the screen, no cut. | none (UI only) | whoosh with the line; a tap on B1.1 |
| 2 | The mess | 3.08 → 8.94 (B2.1 → B5.1) | Ana's chats: quotes, PDFs, Pix requests pile up, one bubble a beat, then two; old ones blur behind. Slow drift. | Ana's agent's teal cursor enters on B5.1. | none (UI only) | a message tick per beat, half-beats in B4 |
| 3 | One brief | 8.94 → 14.79 (B5.1 → B8.1) | The agent sweeps the chat: bubbles collapse into dots that stream into one brief card (Sofia's festa de 15 anos · 250 guests · Barra da Tijuca · Budget R$ 130.000); Send on B7.3; the phone unbends back into the line, which carries the card off. | Match on the red line, which speeds up on B8.1 (hats). | none (UI only) | collapse whoosh; send click on B7.3 |
| 4 | Bash plans it | 14.79 → 22.60 (B8.1 → B12.1) | The swarm's red cursors spread along the line and draw the festa in wireframe, a part a bar: hall (B8), dance floor and DJ stage (B9), tables and bar (B10), cake table and light rig (B11). A card ticks "Bash is booking 14 suppliers" up on the beats. Camera travels and rises. | Camera dives into the wireframe, which becomes the 3D Studio's view (no cut). | "Bash plans it." (B10.1 → B12.1) | hats drive the line; a tick per supplier |
| 5 | See it before you pay | 22.60 → 28.45 (B12.1 → B15.1) | The 3D Studio (Casa Amendoeira): soft volumes, 250 guest dots arriving and queuing at the bar. Checks tick green (Exits: 4 of 4 clear; Floor load OK); one amber (sound reaches the neighbours at 52 dB after 22:00), the speakers turn 15°, green. Guest eye height. | Camera rises out to the high three-quarter view (no cut). | "See it before you pay." (B12.1 → B14.1) | ticks on B12.3, B13.1; amber chime B13.3; green tick B14.1 |
| 6 | Pack | 28.45 → 30.40 (B15.1 → B16.1) | From above, the 250 dots leave the room and spiral to the centre; the wireframe fades; on the pickup (B15.4, 29.91) all pack into one bright point. | The point bursts on the drop (match on position). | "250", small Switzer | riser, peak on B15.4 |
| 7 | 1,200 a day | **30.40** → 32.35 (B16.1 → B17.1) | Riff drop: the point bursts into dots filling a huge "1,200". Beat cuts, each a match on the dots: B16.2 the swarm draws the courts; B16.3 the grandstand; B16.4 the food stalls. | The stalls' outline becomes a contract card's edge (shape). | "1,200" huge, "a day"; "An amateur tennis open" small | the hit; a tick per beat cut |
| 8 | Contract. | 32.35 → 34.30 (B17.1 → B18.1) | "Contract." alone on night blue for two beats; on B17.3 a standard contract card slides in (food stalls: signed by the club's agent, confirmed by the supplier); the stamp on B17.4. | The card folds into a coin dropping into the Wallet (position). | "Contract." (B17.1 → B17.3) | paper slide; stamp on B17.4 |
| 9 | Pay. | 34.30 → 36.25 (B18.1 → B19.1) | "Pay." for two beats; on B18.3 the Wallet: the gates' dots flow in as ticket sales and out to suppliers, rows turning Paid on the beats; "26 suppliers" ticks up. | The Wallet's rows become the grandstand's rows (lines). | "Pay." (B18.1 → B18.3); "Ticket money pays its 26 suppliers." (B18.3 → B20.1) | coin clicks on the beats |
| 10 | The open, live | 36.25 → 38.21 (B19.1 → B20.1) | Held: the tennis open solid, the film's first solid world: dots pour through the gates, a rally on centre court, queues step up at the stalls. Clip C1 here if it exists. | Bass out: camera pulls up and away; the line runs off to the next brief (no cut). | (the line from shot 9) | crowd air; racket pop B19.3 |
| 11 | Verified in person | 38.21 → 42.11 (B20.1 → B22.1) | The line draws a garden in wireframe (arch, aisle, chairs, marquee, long tables) for Clara and Rafael's brief (150 guests, Santa Teresa). Marketplace cards drop into place on the beats, each Verified; one with Bash's Choice. | The garden turns solid as the camera lowers behind the last row (no cut). | "Verified in person." (B20.1 → B22.1) | a soft card drop per beat |
| 12 | The aisle | 42.11 → 46.01 (B22.1 → B24.1) | Guests sit; the couple (two dots) walk the blush aisle to the arch, the rows turning to follow (the Hero world's moment). Clip C2 for B23 if it exists. | The camera rises into dusk; every dot dims but one white dot, the Guardian (B's move). | none | string-light shimmer B23.1 |
| 13 | A person answers for it | 46.01 → 53.82 (B24.1 → B28.1) | The white dot becomes Marina's cursor over the tennis open at dusk, its final day: "Rain from 16:40, 80%"; her reply ("Trophy ceremony moves under the clubhouse roof; tent crew on the way"); the crew's dots move; "Solved, organiser told"; her ring spreads on B27.1. | The ring keeps spreading as the camera pulls back over the city (no cut). | "A person answers for it." (B26.1 → B28.1) | alert chime B24.3; message tick; the ring B27.1 |
| 14 | Every one | 53.82 → 59.67 (B28.1 → B31.1) | The city at night as a field of venues; white ticks land on them on the beats, more each bar; "110,000 events a year" ticks up. In the middle, Ana's festa (still wireframe) gets Juliana's tick ("Checked by Juliana · Guardian"). | Hats back on B31.1: every venue's dots lift and stream to the centre. | "110,000", "events a year" (B28.1 → B30.1) | ticks on the beats, thickening |
| 15 | Pack again | 59.67 → 61.62 (B31.1 → B32.1) | The city's dots swirl to the centre, faster each beat; on the pickup (B31.4, 61.13) one point. | The point bursts on the drop (position). | none | riser, peak on B31.4 |
| 16 | 10,000 a day | **61.62** → 63.57 (B32.1 → B33.1) | Final drop: a huge "10,000" that dots fill. Beat cuts: B32.2 the swarm draws the convention's halls; B32.3 agents' cursors in teal and yellow stream in by the hundred, each with a brief; B32.4 "212 suppliers" stacks up as rows. | The rows become the expo floor's grid (lines). | "10,000" huge, "a day"; "A convention · 212 suppliers" small | the hit; a tick per beat cut |
| 17 | Plan. See. Contract. Pay. | 63.57 → 65.52 (B33.1 → B34.1) | One cut a beat, one word low on each picture: Plan. (the swarm draws the expo floor) · See. (the Studio's view of the main stage) · Contract. (contracts stacking, signed) · Pay. (the Wallet releasing a milestone). | The Wallet card drops away onto the live convention (floor grid). | "Plan." "See." "Contract." "Pay." one a beat | a tick per beat cut |
| 18 | Run. | 65.52 → 67.47 (B34.1 → B35.1) | The convention live from high above: stage lights sweep the audience, streams flow between halls, check-in counts up ("8,412 of 10,000"). Clip C3 if it exists. | Fast pull back (no cut). | "Run." (B34.1 → B35.1) | crowd air; light-sweep whoosh |
| 19 | All at once | 67.47 → 69.43 (B35.1 → B36.1) | The four events as lit dioramas on one night stage (the wedding, the tennis open, the convention, and Ana's festa in the middle, still wireframe). On B35.3 the camera pushes into the festa and it turns solid: the film's last build. | Camera move onto the dance floor. | none | rising shimmer; build click on B35.3 |
| 20 | Sofia's party | 69.43 → 71.38 (B36.1 → B37.1) | The dance floor full; the moving heads swing onto the cake and the sparklers light (the Hero world's cake moment). Clip C4 if it exists. | The sparklers' coral light becomes the wordmark's glow (colour and position). | none | sparkler crackle from B36.3, peak B37.1 |
| 21 | The wordmark | 71.38 → 76.70 (B37.1 → end) | The neon wordmark alone on night blue, breathing slowly, held 5.3 s (rule 12); the track's tail plays out. | The end. | the wordmark; "Every size, one place." (from B38.1); "Voice: ElevenLabs" small | the tail; a low neon hum |

Section cuts with weight: 4 (the two drops, B24.1's dim to the white dot, B37.1's light to the wordmark); beat cuts only inside the drop passages (B16.2 to B18.3, B32.2 to B33.4); everything else is a camera move. Capabilities, in order: Agents bring the brief (3), the swarm plans and books (4), the 3D Studio (5), standard contracts (8), the Wallet (9), verified supply (11), the Guardian (13, 14), agents at scale (16), and all five verbs (17, 18).

### Voice-over script

About 111 words, in the intro, under the hats (quietly, before the drop), and in the two quiet sections (38 to 61.6 s); the drops and the ending are left to the music and the type. The times are where each line should sit; the real takes will move them a little, and the captions follow the real takes.

| # | Section | Time (s) | Line | Words |
|---|---|---|---|---|
| 1 | intro | 1.3 → 3.2 | Sofia is turning fifteen. | 4 |
| 2 | intro | 3.6 → 10.6 | Her mother, Ana, has two hundred and fifty guests, a budget, a phone full of quotes, and nobody to call. | 20 |
| 3 | intro | 11.2 → 14.4 | So her agent hands it all to Bash. | 8 |
| 4 | hats | 15.2 → 22.3 | Bash plans it, finds a venue with the date free, and books every supplier it needs: fourteen of them. | 19 |
| 5 | hats | 23.0 → 27.6 | Ana walks through her party in 3D before she pays a thing. | 12 |
| 6 | bass out | 38.6 → 45.4 | On Bash, every venue and supplier is verified in person, and rated only after paid, completed events. | 17 |
| 7 | quiet build | 46.6 → 54.6 | And every event, at every size, has a Guardian: someone with a name, who picks up when it matters. | 19 |
| 8 | quiet build | 55.4 → 59.8 | A hundred and ten thousand events a year. Every one answered for. | 12 |

Read warm and unhurried, about 2.5 words a second, a smile in lines 1 and 5. Lines 2 and 3 set up what the film pays off: "nobody to call" is answered by line 7, and "a phone full of quotes" by the swarm's booking.

### The facts on screen and in the voice

All from `docs/site-copy.md`, the Demo's data or the Hero world: Ana and Sofia's festa de 15 anos, 250 guests, Barra da Tijuca, budget R$ 130.000, 14 suppliers ("Bash is booking 14 suppliers"), Casa Amendoeira, the Studio's checks (exits 4 of 4, floor load, 52 dB after 22:00, speakers 15°); the tennis open: 1,200 a day, 26 suppliers paid from ticket money, Marina, "Rain from 16:40, 80%" and her reply, "Solved, organiser told"; Clara and Rafael's wedding: 150 guests, Santa Teresa, verified in person, ratings only from paid, completed events, Bash's Choice; the Guardian line ("someone with a name, who picks up when it matters"); 110,000 events a year, every one with a person who answers for it; the convention: 10,000 a day, 212 suppliers, 8,412 of 10,000 checked in; Juliana as Ana's Guardian; "Every size, one place." **New, to approve:** the chat's messages in shot 2 (invented, generic); the supplier names on the cards in shot 11 ("Jardim Leme", "Tenda Sul", "96% match"), placeholders the build may replace with the Demo's real suppliers; the 3D Studio walked "in 3D" in line 5; the Wallet's rows in shot 9 (supplier types, no amounts).

### Real-clip payoffs (for tickets 77b and 79b to 82b)

**The pipeline (Antonio, 2026-12-09):** one clip at a time, two tickets each. The frames ticket renders the clip's start and end frames from the coded world at the shot's framing (1920x1080, in `film/public/clips/frames/`); Antonio makes both photoreal with Nano Banana (Google AI Pro), keeping the composition, and saves them beside them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code); the video ticket makes the clip on Higgsfield (Seedance 2.5, start and end frames, 720p, 4 s) from the real pair. Why: Seedance keeps whatever figures a frame shows (79b: every take from a mannequin still kept the mannequins; text-only clips had real people but did not match the worlds), and Nano Banana turned 79a's mannequin frame into a convincing photo with the same composition. Order: C1 (80b, 80c), C4 redone (79c, 79d; 79d's take replaced 79b's), C5 (79e, 79f), C2 (81b, 81c, from a blockout of the wedding), C3 (82b, 82c, from a blockout of the convention). Free only until the allowance ends (2026-12-09, 11:37 UTC); after that no job without Antonio's yes to the cost. Crowds only, wide or from behind, no recurring faces; the film uses about one bar of each.

| Clip | In shot | Time (s) | What it shows | Start frame | End frame | Prompt idea |
|---|---|---|---|---|---|---|
| C1 | 10 | 36.25 → 38.21 (B19) | A full grandstand at an amateur tennis open, seen from behind and above; the ball crosses the net, heads turn with it; afternoon sun, clay courts. | Shot 10's diorama still, the camera behind the grandstand's top row | The same framing, the crowd mid-applause (or shot 10's still again, for the way back) | "Wide shot from behind the top row of a small grandstand at a clay-court tennis tournament, afternoon sun, crowd seen from behind following a rally, the ball crossing the net, slow push forward, documentary, no faces visible" |
| C2 | 12 | 44.06 → 46.01 (B23) | A garden wedding from behind the last row of seated guests: the couple walks the flower-lined aisle away from the camera to the arch; golden hour, string lights. | Shot 12's diorama still from behind the last row | The couple at the arch, guests rising | "Wide shot from behind the last row of guests at a garden wedding in Rio at golden hour, a couple walking away down a blush aisle lined with flowers toward a flower arch, guests turning to watch, string lights, gentle push forward, no faces visible" |
| C3 | 18 | 65.52 → 67.47 (B34) | A convention hall's main stage crowd from high at the back: moving-head lights sweeping over thousands of people, the LED screen glowing. | Shot 18's diorama still, high behind the audience | Same framing, the lights swung the other way | "High wide shot from the back of a huge convention hall, thousands of people facing a stage with a large LED screen, coloured moving-head lights sweeping over the crowd, slow drift forward, no faces visible" |
| C4 | 20 | 69.43 → 71.38 (B36) | A festa de 15 at night from behind the guests: the cake on its table, sparklers lit on top, pink, yellow and blue beams converging on it. | Shot 20's diorama still, behind the dance floor toward the cake table | The sparklers at full burst | "Wide shot from behind guests at a Brazilian 15th birthday party at night, a tall white cake with lit sparklers on a table, pink yellow and blue stage lights converging on it, confetti in the air, slow push forward, no faces visible" |
| (C5) | 19 | spare | The festa's dance floor from a high corner, full and moving: a spare, in case C4 cannot be made without faces. | Shot 19's festa, once solid | | "High corner wide shot of a packed dance floor at a night party, coloured moving lights, people seen from above and behind, no faces visible" |

### For Antonio

1. **The track:** correct the "Section by section" draft by ear (what the riff is, the keys, any hook or vocal), above all where the two-bar figure is and what happens at 46 s. If a hook lands somewhere the storyboard should use, the shots move to it.
2. **Approve or change:** the shot list and frames, the voice-over (111 words), the on-screen words (above all "Contract." and "Pay." at the riff drop and "Plan. See. Contract. Pay. Run." at the final drop; "Every size, one place." under the wordmark), and the new items listed under the facts.
3. **Small calls:** the film runs the full 76.7 s; "Voice: ElevenLabs" sits small on the wordmark card (or only in the film band's caption).

## Clips made (ticket 77b, 2026-12-09)

The free-generation check, read-only calls first (balance, plan, models, price quotes), at 05:20 UTC on 2026-12-09.

- **Account:** Ultra plan, 0.4 credits (nothing can be paid with credits), 2 free "cameo" generations (not usable for these clips).
- **Kling (start and end frames) is not free:** Kling 3.0 Omni (Frames), 3 s, standard, no sound, costs 3 credits a clip; no Kling model is in the free allowance.
- **What is free:** the plan's unlimited allowance covers Seedance 2.5 and Seedance 2.0 only. Tested: Seedance 2.5, text to video, 4 s (its minimum), 720p, no audio, 16:9 is accepted free; the same at 1080p is refused (not covered). One job at a time. No count is given (unlimited until it ends). Seedance 2.5 takes start and end frames in its "omni_reference" mode; whether that mode is covered free was not tested.
- **It ends:** the allowance expires on **2026-12-09 at 11:37 UTC**, before the realistic worlds (79a to 82a) are built, so a clip started from a world's own frame cannot be free.
- **Antonio's call:** no clips are made in 77b; each clip ticket (79b to 82b) generates its own clip when it runs, if a free route still exists then. If none does, that ticket records "all motion graphics: the payoffs are the realistic worlds at their richest" and closes as won't fix.
- **One test job:** while finding the free setting, C1 (tennis, text prompt, Seedance 2.5, 720p) was submitted once before Antonio stopped generation (job be037034-a3b5-445b-9b5f-905870b2ce96, paid from the allowance, no credits). It is not saved or used here; 80b may look at it in the Higgsfield library.

| Clip | Ticket | Made | File |
|---|---|---|---|
| C1 tennis | 80b, 80c | **made 2026-12-09; C1 is take 2 (Antonio's final pick in the clip cleanup, 2026-12-09), take 1 is deleted (git keeps it)** (free: Ultra allowance, 0 credits quoted before each job). Seedance 2.5, `omni_reference`, start and end frames (`frames/real_start_C1.jpg`, `frames/real_end_C1.jpg`, Antonio's Nano Banana versions of 80b's renders), 4 s, 720p, 16:9, 24 fps, no audio; job 52683e89-1d46-4f89-9b47-a2ec0f0b19b1. What it is: photoreal throughout (no mannequins), the full stand seen from behind, a rally on centre court, ball kids and umpire, camera almost still. One flaw: the two real frames have different parks (umbrella pines in the start, leafy trees and other stalls in the end), so the background morphs from one to the other around 2 s; shot 10 is 1.95 s, so use about 0 to 1.9 s. Prompt: "Real documentary footage, high wide view from behind the top rows of a small grandstand at a clay-court tennis tournament in a park, warm afternoon sun. The two players rally from the baselines, the ball crossing the net back and forth, the crowd seen from behind with their heads turning left and right to follow it, then the point ends and the crowd breaks into applause, hands clapping, a few hats raised. Ball kids and the umpire in the chair, spectators strolling by the tents and umbrellas in the background. Camera almost locked off, a very subtle handheld drift. Photorealistic, natural light, film grain, no faces turned to camera." (The storyboard's "slow push forward" was dropped: both frames share one framing.) Take 1 above was approved first; **take 2 is the one kept**, `c1-stand-take2.mp4` (job 4fdf1649-e477-47f1-9c7f-c426698fec3d: the start frame only, the same prompt with "a park of tall umbrella pines", "white tents", "The background stays exactly the same" and "a very subtle slow push forward"; the pines stay, a slow push in, and from about 3 s a player dives flat on the clay and the stand throws its arms up and applauds; no background morph, so the whole 4 s is usable). | `film/public/clips/c1-stand-take2.mp4` (C1) |
| C2 wedding | 81b, 81c | **made 2026-12-09, Antonio approved take 1** (free: Ultra allowance, 0 credits quoted before the job). Seedance 2.5, `omni_reference`, start and end frames (`frames/real_start_C2.jpg`, `frames/real_end_C2.jpg`, Antonio's Nano Banana versions of 81b's renders), 4 s, 720p, 16:9, 24 fps, no audio; job 022afd47-92ab-49a0-b430-ccdf0abcd020. What it is: photoreal throughout (no mannequins), the wide view from behind the last rows: the bride and groom walk hand in hand down the blush aisle toward the flower arch while the guests sit; at about 1 to 1.5 s the guests rise row by row; from about 2.5 s the couple reaches the arch and turns to face each other, holding hands, and the clip lands on the real end frame (everyone standing). A gentle push in. Faces: only the officiant (small, far) and a few guests at the edges; no recurring faces. The film uses about one bar (B23). Prompt: "Real documentary wedding footage, wide shot from behind the last row of guests at a garden wedding in Rio at golden hour. The bride and groom walk hand in hand away from the camera down the blush pink aisle lined with roses, petals on the carpet, toward the flower arch where the officiant waits; they arrive and turn to face each other, holding hands. As they pass, the guests rise from their white chairs row by row and stand watching them, seen from behind. String lights glow overhead, warm low sun through the trees, a gentle breeze in the leaves. Gentle slow push forward. Photorealistic, natural light, film grain, smooth continuous motion, no faces turned to camera." No retry needed. | `film/public/clips/c2-aisle.mp4` (C2) |
| C3 convention | 82b, 82c | **made 2026-12-09, Antonio approved take 1** (free: Ultra allowance, 0 credits quoted before the job). Seedance 2.5, `omni_reference`, start and end frames (`frames/real_start_C3.jpg`, `frames/real_end_C3.jpg`, Antonio's Nano Banana versions of 82b's renders), 4 s, 720p, 16:9, 24 fps, no audio; job 471604ea-bb29-4eef-8b2d-af5544695ef3. What it is: photoreal throughout, a high wide view from the back of the main hall at a tech product launch: a packed audience of a few hundred, seen mostly from behind, faces a panel of five in armchairs in front of a large LED screen ("NEXUS AI PRODUCT LAUNCH / PANEL: THE FUTURE OF ENTERPRISE AI"); the camera pushes steadily forward and slightly down, and the moving-head beams swing from diagonals over the crowd into an X above the stage by about 2 s. The screen text stays readable throughout. Faces: the panel on stage (small, far; Antonio removed "no faces visible" because he wanted them) and some audience at the edges; no recurring faces. The film uses about one bar (B34). Prompt (the storyboard's, revised to fit the real frames: hundreds not thousands, the panel named, a push in rather than a drift, the beams ending crossed, the screen text held): "Real documentary event footage, high wide shot from the back of a large convention hall at a tech product launch. A packed audience of hundreds sits facing the stage, seen from behind, a few heads turning, some holding up phones. On stage, a panel of five speakers in armchairs talks in front of a huge glowing LED screen, the one in the middle gesturing as he speaks. Coloured moving-head lights swing their beams through the haze, sweeping from over the crowd to crisscross above the stage. The camera pushes steadily forward and slightly down toward the stage. The text on the LED screen stays steady and legible. Photorealistic, haze in the light beams, film grain, smooth continuous motion." No retry needed. | `film/public/clips/c3-stage.mp4` (C3) |
| C4 cake | 79c, 79d | **made 2026-12-09, Antonio approved take 1; this is C4 now** (free: Ultra allowance, 0 credits quoted before the job). Seedance 2.5, `omni_reference`, start and end frames (`frames/real_start_C4.jpg`, `frames/real_end_C4.jpg`, Antonio's Nano Banana versions of 79c's renders, `LookTest` frames 162 and 222), 4 s, 720p, 16:9, 24 fps, no audio; job 9b98a897-7d65-423f-841a-93590397a7cf. What it is: photoreal throughout (no mannequins), shot 20's crane move in one continuous push: from high over the dancing crowd (arms up), past the flower table, up to the tiered pastel cake; the fountain sparklers ignite at about 3 s and the clip lands on the real end frame (guests near the cake applauding, the beams swinging in). Some guests on the dance floor face the camera at the start (they are in Antonio's start frame); no recurring faces. Shot 20 is 1.95 s: about 2 to 4 s of the clip holds the push in and the sparklers. Prompt: "Real documentary event footage at night in a banquet hall. Slow, smooth crane move from high above the crowded dance floor, gliding forward and up over the guests toward the tall pastel tiered birthday cake on its round table by the pink drapes. Adult guests in evening gowns and suits dance with their arms raised, mostly seen from behind. As the camera arrives, fountain sparklers on top of the cake ignite into bright showers of sparks, pink and violet moving-head stage lights on the truss swing onto the cake through light haze, warm string lights glow, and the guests near the cake turn toward it and applaud. Photorealistic, natural event light, film grain, smooth continuous camera motion." No retry needed. | `film/public/clips/c4-cake.mp4` (C4) |
| C5 floor | 79e, 79f | **made 2026-12-09, Antonio approved take 2** (free: Ultra allowance, 0 credits quoted before each job). Seedance 2.5, `omni_reference`, start frame only (`frames/real_start_C5.jpg`, Antonio's Nano Banana version of 79e's render), 4 s, 720p, 16:9, 24 fps, no audio; job 61ad8301-7968-4391-852d-baa0b86575aa. Why start frame only: Antonio's two real frames are almost the same picture, and with both (take 1) the crowd moved too little and too stiffly (some arms frozen, unnatural dance moves). What it is: photoreal throughout, the high corner view of the whole hall, camera almost still; within about 1 s CO2 smoke cannons blast up from the stage, confetti falls, the room lights dim and flash, blue and pink beams sweep through the haze, and the whole crowd dances with arms up while the guests at the edges rush onto the floor (mostly seen from behind; few true lasers). It does not land on a render frame, so the film cuts out of it. Prompt: "Real documentary footage of a wild party at its peak, at night in a banquet hall, high corner wide shot looking down on the packed dance floor. The music drops and the whole crowd erupts: everyone on the floor is really dancing to a fast beat, every person moving their whole body all the time, jumping up and down together, hips and shoulders bouncing, arms swinging and waving freely in natural dance moves, nobody standing still, couples twirling, friends grabbing hands and jumping in a circle, heads bobbing, hair and dresses flying. Bursts of confetti cannons shower glittering confetti over the dancers, thick stage smoke rolls across the floor, green and blue laser beams fan out through the haze, the moving-head lights strobe and sweep fast in pink, violet and yellow, the room lights flash off and on to the beat, the LED wall flashes. Guests at the edge of the floor dance their way in, people at the tables jump up and cheer with raised glasses. Camera almost locked off with a very subtle drift. Photorealistic, fluid natural human motion, film grain, extremely energetic." Not chosen and deleted in the clip cleanup (git keeps it): take 1, `c5-floor-take1.mp4` (job d5ab80c1-2cb3-4e35-9d5d-ccea98dab3cf: both real frames as start and end, a calmer prompt asking for constant dancing and sweeping lights; photoreal and lands on the end frame, but the dancing is stiff). | `film/public/clips/c5-floor.mp4` (C5) |
| C4 cake, first version (and C5) | 79b | **superseded by 79d; was made 2026-12-09, Antonio approved take 2** (free: Ultra allowance, 0 credits). Seedance 2.5, `omni_reference`, start image only, 4 s, 720p, 16:9, 24 fps, no audio; job be96c09b-564c-41f9-8119-8fed6e28ad0d. Start frame: `LookTest` frame 162 (shot 20 at u = 0, from behind the dance floor toward the cake), rendered with `remotion still`, no project change; the clip begins on it exactly. End frame: the clip's own last frame (it does not land on a render frame, so the film cuts back out). What it is: the guests stay faceless mannequins (with a sequined sheen); the light turns photographic: fountain sparklers lit about 1 s in, smoke, confetti, a moving head's glowing lens, deeper contrast; slow push in. Shot 20 is 1.95 s: use about 1.5 to 3.5 s of the clip. Prompt: "The image turns into real live-action film footage: the stylised figures become a real crowd of adult guests in evening gowns and suits, the room becomes a real banquet hall. Cinematic camera behind the crowd, over their heads, guests seen only from behind. A tall white tiered birthday cake on a round table, sparklers on top bursting into bright showers of sparks, pink yellow and blue moving-head stage lights swinging onto the cake through haze, warm string lights, confetti falling. Slow push forward toward the cake. Photorealistic event photography look, real fabrics, real light, shallow depth of field, film grain." Earlier takes, not kept: take 1 (job 1c4e23eb-8261-4ba6-aff5-596ed15afec9, start frame 162 and end frame 222) joined at both ends but stayed in the coded look; a retry asking for "young people" and "real skin" at a 15th birthday was blocked by Higgsfield's content filter (job acce03ed-c54b-4f02-ad24-4b17dcb61714, no output, no charge). Two more tests after approval, kept as spares (not used): `c4-cake-ref.mp4` (job 4436ac7f-9fed-45cd-9d73-f04d4db4b0ce: the same still as a reference image instead of the start frame, asking for real guests; still mannequins, so any image of our figures gives mannequins back) and `c4-cake-text.mp4` (job 08d7c832-db3a-4516-a7fe-ccd9604af316: text only, no image; real guests mostly from behind, a few small faces at the edges, a different room; Antonio did not like it). Take 2 was C4 until 79d replaced it; it was kept as the spare `c4-cake-take2.mp4` (renamed from `c4-cake.mp4`) until Antonio deleted it in the clip cleanup (2026-12-09). The stills and the other spares were deleted in the 2026-12-09 cleanup (git keeps them). | deleted (git keeps it) |

## The realistic look (ticket 78, 2026-12-09)

The look test: Ana's festa (Casa Amendoeira's hall) as a realistic 3D world, in `film/src/festa/`, rendered by the `LookTest` composition (7.5 s: the red line draws the hall and the wipe turns it real, shot 4's move; the room alive at a guest's eye height by the bar, rising to the high three-quarter view, shot 5's move; the beams swing onto the cake and the sparklers light, shot 20's move). `npm run render:look` writes `film/out/look-test.mp4`. **Status: approved by Antonio (2026-12-09)**, the recipe below as it is.

### Assets and licences

All from Poly Haven (polyhaven.com), licence **CC0** (public domain: free, no credit needed). Fetched by `npm run assets` into `film/public/polyhaven/` (git-ignored, 22 MB); the list is `film/src/festa/assets.json`. Each texture is used with its colour, normal and roughness maps, tiled at its real size, and tinted to the Hero world's palette where needed (the tint keeps the texture's own light and dark).

| Use | Poly Haven asset | Resolution | Tint |
|---|---|---|---|
| The hall's carpet (and the stage's, near black) | `velour_velvet` (texture) | 1k | plum `--hw-carpet` |
| The dance floor | `herringbone_parquet` (texture) | 2k | none (lacquered) |
| The bar, the skirting | `dark_wood` (texture) | 1k | none (lacquered) |
| Walls, cornice, the cake's fondant, the bar's stone top | `white_stucco` (texture) | 1k | warm stone, fondant pink and white |
| Tablecloths, cushions | `rough_linen` (texture) | 1k | white, blush |
| Drapes | `crepe_satin` (texture) | 1k | blush `--hw-blush` |
| Chairs and vases (brass), truss and stools (steel), speakers and lights (black) | `metal_plate` (texture) | 1k | gold `--hw-gold`, steel, black |
| The room's light (reflections and soft fill) | `warm_restaurant_night` (HDRI) | 1k | |

The figures, the furniture, the lights, the sparklers, the LED wall and the wireframe are our own code (no third-party models).

### What changed from the plan (Tools)

- **Figures:** coded, not downloaded. A ten-part mannequin (capsules, matte, faceless) posed by code (`rig.ts`) and moved by `crowd.ts`: walking in through the gates, chatting in groups, a bar queue that steps up while the served guest walks back, dancing on the track's beat (three styles), everyone turning to the cake. 250 guests and two bartenders as instanced meshes (one per body part), so the crowd costs almost nothing to render. CC0 rigged characters were not needed, and nothing has to be credited.
- **Post effects:** the `postprocessing` library directly (MIT), not `@react-three/postprocessing`. **Motion blur** is our own: each frame is rendered at five moments across a 180° shutter and averaged (Remotion's `CameraMotionBlur` would copy the whole 3D canvas five times).
- **GPU:** Remotion's default leaves headless Chrome drawing in software on this laptop (about 29 s a frame); `--gl=angle` uses the GPU (Intel Arc). The render script sets it, with two tabs and a 3-minute timeout.
- **Real heights:** the Hero world's walls are 3.4 m (a diorama); the film's hall keeps its plan (`film/src/festa/layout.ts` reads every position from `FESTA` in `src/site/heroWorld/scene.ts`) and stands 6.2 m tall; the truss (4.8 m) and the string lights keep the Hero world's heights. The bar has room behind its counter for two bartenders.
- **Added detail:** the DJ's sign board is an LED wall with slow scrolling bands (pink, violet, Bash red), and the speakers' cones pump on the beat; chairs, plates, glasses, bottles and pearls on the cake are dressing the Hero world never had.
- **The test's timing is compressed:** the line draws a part every 0.28 s (the storyboard: a part a bar) and shot 5's rise takes 2.4 s (the storyboard: about 6 s), so the test fits 7.5 s; the wipe takes the real one bar. The film's build tickets use the shots' real lengths (`cameras.ts` takes 0 to 1 across a shot).
- **three.js in the film:** ADR 0003 keeps three.js on the Site to the 3D Studio; it says nothing about the film, which is its own package and never ships in the Site's bundle. **Figures, not dots:** the Glossary's Hero world shows people only as dots; the film's realistic worlds show faceless figures instead (the "Realistic worlds" decision, option A), and dots stay in the graphic passages.

### Render time

About **0.6 s a frame** on Antonio's laptop: 225 frames in 136 to 213 s (two tabs, GPU, after the first bundle). The whole 76.7 s film at that rate would take about 25 minutes.

### Look recipe (final: approved by Antonio, 2026-12-09)

Every realistic world starts from these settings (`LOOK` in `film/src/festa/World.tsx`, lights in `Lights.tsx`):

- **Camera:** motion blur 5 samples, 180° shutter; depth of field focused on the shot's target, sharp over 60% of the distance to it, blur shrinking with distance (shallow at a guest's eye height, deep in wide views); 33 to 40° lenses.
- **Tone:** exposure 1, AgX tone mapping, bloom 0.9 on what is brighter than 1.1 (light sources only: bulbs, lenses, LED, sparks), vignette 0.45, grain 0.022 (frame-seeded, stronger in the shadows).
- **Light at night:** the HDRI fill low (0.1); a dim warm key from high above (soft shadows); the practicals carry the picture: string-light bulbs (glowing, with a warm point light for every other string), coloured uplights washing the walls, moving heads (narrow beams, about 10°, through haze: fog density 0.005). Surfaces are mid-toned (walls a warm stone, not white), so the coloured light shows.
- **Materials:** real textures at real size on every surface that has one in life; the Hero world's palette as tints.
- **People:** matte clay figures, mostly stone white, some in muted crowd colours; nobody stands still for a whole shot.
- **The reveal:** the red line draws the world part by part in mist (its newest stretch Bash red, a pen point at its tip) on a faint grid; a wipe from the back corner to the front (a red floor line, a faint red veil) turns it real in one bar.

## The tennis open (ticket 79a, 2026-12-09)

The amateur tennis open as a realistic 3D world, in `film/src/tennis/`, on the Hero world's TENNIS plan at real sizes (`layout.ts` reads every position from `TENNIS` in `src/site/heroWorld/scene.ts`, as the festa reads `FESTA`). It reuses the festa's render core (`World.tsx`: motion blur, depth of field, AgX, grain), materials loader, figures' rig and crowd code, and its reveal (now `Reveal` in `festa/Wireframe.tsx`, which any world gives its own parts and area). The `TennisTest` composition (11.7 s) runs shots 7, 10 and 13 at their real lengths: `npm run render:tennis` writes `film/out/tennis-test.mp4`. `C1Start` and `C1End` are the real clip C1's two frames: `npm run stills:c1` writes them to `film/out/c1/` at 1920x1080.

- **Built at real size:** two clay courts (23.77 x 10.97 m, lines 5 cm, baselines 10 cm), nets sagging from 1.07 m at the posts to 0.914 m, green windscreens on posts, players' benches and the umpire's high chair; the two grandstands at twelve rows (0.75 m deep, 0.4 m rise) of red bucket seats (`--hw-seat`), stairs left clear, with handrails, and the scoreboard on masts behind the back stand; the two-storey clubhouse with a veranda toward the courts; four food stalls with striped awnings, counters and menu boards; tables, chairs and parasols; the two gates and their flags; floodlight masts (12 m) at every court corner; trees inside the club and parkland round it, swaying.
- **Life:** a rally on each court (the ball under gravity, over the net, one bounce inside the singles court, struck at 1 m: `rally.ts`, tested); the players move across to meet each ball and swing through it with rackets; the umpire, the ball kids and every one of about 800 seated spectators (nine seats in ten taken) turn their heads with the ball, each a moment late; some hold a drink or lean forward; the stands can applaud (`C1End`); people pour in through both gates (about 3.5 a second: the front gate's to the food court, the right gate's along the walk between the courts), groups chat, and a queue at every stall steps up as the front one is served, each stall on its own rhythm (the festa's crowd code).
- **Dusk (shot 13):** the overcast dusk sky (Poly Haven's `aarfontein_dusk`, darkened; whether it reads as rain coming is for Antonio's review), the sun gone behind it (a dim cool skylight), the floodlights on (each lamp glowing and a spot light from each mast), the clubhouse's windows lit warm, six crew in orange walking from the right gate to the clubhouse veranda; Marina's white cursor (the film's `Cursor`) and her ring laid over it in the test.
- **The reveal (shot 7):** the red line draws the courts and nets, then the grandstands (their real stepped profile), then the stalls, clubhouse and gates, on night blue; the wipe turns the club real and the afternoon sky and the parkland come in behind it. The test compresses it as the festa's did (a part every 0.45 s, the wipe in 0.55 s); the storyboard's beat cuts and where the wipe falls (at the cut into shot 10) are the film's edit.

### Assets and licences (added for the tennis open)

All from Poly Haven (polyhaven.com), licence **CC0**, fetched by `npm run assets` with the festa's (the list is `film/src/festa/assets.json`).

| Use | Poly Haven asset | Resolution | Tint |
|---|---|---|---|
| The courts' clay (with a coded brushed, uneven tone) | `red_sand` (texture) | 1k | clay `--hw-clay` |
| The lawn, the parkland; the trees' leaves | `leafy_grass` (texture) | 1k | `--hw-grass-mown`, `--hw-grass`; `--hw-tree`, `--hw-tree-light` |
| The walks, the grandstands' concrete | `concrete_floor_02` (texture) | 1k | stone `--hw-stone`, warm grey |
| Benches, the umpire's chair, counters, trunks | `weathered_planks` (texture) | 1k | `--hw-wood`, `--hw-trunk` |
| The roofs (clubhouse, veranda, stalls) | `corrugated_iron` (texture) | 1k | grey |
| The afternoon's light and sky (shots 7, 10) | `kloofendal_48d_partly_cloudy_puresky` (HDRI) | 2k | |
| The dusk's light and sky (shot 13) | `aarfontein_dusk` (HDRI) | 2k | |

The festa's `rough_linen` (awnings, windscreens, flags, the net's tape), `white_stucco` (clubhouse walls, lines) and `metal_plate` (posts, masts, rails) are reused. The figures, the net's mesh, the rackets, the trees and everything built are our own code.

### Look recipe in daylight

The recipe above, with two changes for the sun (`DAY_LOOK` in `film/src/tennis/Sky.tsx`): exposure 0.8, and bloom 0.35 only on what is brighter than 6 (in daylight every lit surface passes 1.1, so the night's threshold bloomed the whole picture). Sun 4.6, about 30° up, from beyond the right gate (long afternoon shadows across the courts), the sky's fill 0.32. Dusk (`DUSK_LOOK`): exposure 1.1, bloom 0.6 above 2.5 (the floodlights' lamps). **The lift (a new switch in the recipe, `lift` in `Look`):** the motion blur's sum started from the scene's background colour instead of black, so every frame was lifted by that colour. On the festa it is part of the look Antonio approved (a night-blue lift: without it the festa's frames lose about 19 levels of blue on average) and C4 was cut from it, so the festa keeps it (`lift: true`); in daylight it fogs the whole picture grey, so the tennis open turns it off. Whether the festa should keep it is Antonio's call.

### Checked against real photos (craft rule 13)

The middle frames of shots 7, 10 and 13 were compared with two photos on Wikimedia Commons: [Gallery Furniture Stadium, Westside Tennis Club, Houston](https://commons.wikimedia.org/wiki/File:Gallery_Furniture_Stadium.jpg) (a clay stadium court, its stands and windscreens) and [the clay courts of Kawaguchi Sports Park, Tsuchiura](https://commons.wikimedia.org/wiki/File:Clay_tennis_court_at_Kawaguchi_Sports_Park_(Tsuchiura_City,_Ibaraki_Prefecture).jpg) (a club's courts seen from its concrete stand). What matched: green windscreens and green-painted steel, stepped concrete stands with rails, the net, umpire's chair and benches. What was fixed: the lines were the diorama's 20 cm (real: 5 cm, baselines 10 cm); the clay was one flat tone (real clay is brushed, lighter and darker in broad sweeps). Still short of the photos: no sponsor boards (the scoreboard is a blank panel); seats red (the Hero palette) where most clubs' are green or white; the clay has no footprints or slide marks.

## The garden wedding (ticket 80a, 2026-12-09)

Clara and Rafael's garden wedding as a realistic 3D world, in `film/src/wedding/`, grown from 81b's blockout on the Hero world's WEDDING plan at real sizes (`layout.ts` reads every position from `WEDDING` in `src/site/heroWorld/scene.ts`; only the caterers' way and the bartenders' spots are set in `Wedding.tsx`). It reuses the festa's render core, materials loader, figures' rig and reveal, and the tennis open's trees and crowd code. `Wedding` (in `Wedding.tsx`) is the scene the build tickets place; `WeddingCanvas` puts it on a canvas with a camera. The `WeddingTest` composition runs shots 11 and 12 at their real lengths (3.9 s each) and cuts clip C2 in on B23.1, as the film will: `npm run render:wedding` writes `film/out/wedding-test.mp4`. `C2Start` and `C2End` keep clip C2's two camera framings and moments, but now render the grown world (officiant, dressed posts, the marquee): the frames the clip was actually made from are the PNGs already in `film/public/clips/frames/` (not re-rendered; running `stills:c2` again would overwrite them with the grown world).

- **Matched to clip C2** (Antonio's real frames, `film/public/clips/frames/real_start_C2.jpg` and `real_end_C2.jpg`): shot 12's camera lands exactly on C2's start framing at the cut, with the world's clock on the frame's moment (the couple partway down the aisle, everyone seated); both arch posts are now climbed by flowers from top to ground under the thick rose top; an officiant stands under the arch facing the guests, hands together in front as if holding the book (no book is modelled); at the arch the couple turn to face each other and take both hands (the clip's end); the string lights cross the aisle from wooden posts; white chairs; the hedge and the trees behind it.
- **Built at real size:** the lawn inside 2.4 m hedges, the parkland beyond; the flower arch (3.2 m between posts); the blush runner with flowers at every row's end; the ceremony's 108 white Chiavari-style chairs (9 rows a metre apart, 6 a side); the marquee (the plan's four corners, poles every 3.25 m down its sides, a pitched white roof with a 1.8 m ridge, gables and a valance, a parquet dance floor inside); the three long tables laid for dinner (white linen to the ground, gold runners, the plan's flowers, a plate and a glass at each of 90 places, candles) with chairs down both sides, under four strings of lights on wooden posts (the plan's); the bar.
- **Life:** trees swaying; every bulb flickering slightly; eleven late guests (twelve are planned; one's chair is empty) walking round the rows and along their row's legroom to the outermost chairs, turning and sitting down between about 5.5 and 7.7 s (the cut is at 8); the couple walking the aisle while each guest's head turns to follow, a moment late, never past side-on (no face turns to the camera); the room rising from 13.1 s (all standing by about 14.6 s), the couple arriving at 14.25 s and facing each other by about 15.4 s: clip C2 compresses world 8 to 14 into its 4 s and ends on that, so a shot coming back to the world after the clip resumes it at `TIMES.afterC2` (15.5 s); the officiant looking from one of the couple to the other; four caterers carrying trays from the marquee round to the tables and back; two bartenders at work. The pure parts (seats, the walk, the late guests' ways, the rise, the couple's turn) are tested in `plan.test.ts` and `people.test.ts`.
- **The reveal (shot 11):** the red line draws the garden, its hedges, the arch and the aisle; then the chairs; then the marquee, the long tables and the bar, a part every 0.62 s over the first bar, on night blue; the wipe crosses in the second bar while the camera comes down behind the last row, and the parkland (and the golden haze over it) rises behind the arch as the wipe passes it.
- **The Marketplace cards (shot 11):** four cards drop in a beat apart (B20.2, B20.3, B20.4, B21.1), each pinned by a thin line to what it supplies: Casa Botânica Décor (decoration, the arch, with Bash's Choice), Mobília Festa Locações (the chairs), Tenda Forte (the marquee), Sabor de Quintal (the long tables): the Demo's own suppliers and ratings in place of the storyboard's placeholders ("Jardim Leme", "Tenda Sul"), and no "96% match" (the Platform's Bash's Choice carries no score). Each says "Verified in person". They sit in a column on the left over the hedge's corner, clear of the arch, the aisle and most of the rows (the third card covers the garden's left edge and the bar's outline), and leave before the camera comes down. The card is `film/src/ui/MarketCard.tsx`.
- **Cameras** (`cameras.ts`): `shot11` holds high over the garden's front corner, then swings onto the aisle's line while still high and glides down along it to behind the last row (between the strings over the long tables, never through them); `shot12` settles onto C2's start framing at its middle (B23.1), then runs C2's push (under the clip in the film; not timed to the clip's own push). The rise into dusk at the end of shot 12 is for ticket 83.

### Assets and licences (the garden wedding)

No new downloads: every texture is one already fetched by `npm run assets` (Poly Haven, licence **CC0**; the list is `film/src/festa/assets.json`).

| Use | Poly Haven asset | Tint |
|---|---|---|
| The lawn, the parkland, the hedges, the trees' leaves | `leafy_grass` (texture) | `--hw-grass-mown`, `--hw-grass`, `--hw-hedge`, `--hw-tree`, `--hw-tree-light` |
| Trunks, the light posts | `weathered_planks` (texture) | `--hw-trunk`, `--hw-wood` |
| The chairs, the arch's frame, the marquee's poles | `white_stucco` (texture) | warm white |
| The runner, the linen, the marquee's canvas, the gold runners | `rough_linen` (texture) | `blush`, white, `gold` |
| The bride's dress | `crepe_satin` (texture) | ivory |
| The bar | `dark_wood` (texture) | |
| The dance floor | `herringbone_parquet` (texture) | |
| The golden-hour light and sky | `aarfontein_dusk` (HDRI) | |

The flowers, plates, glasses, candles, figures, chairs, marquee and trees are our own code.

### Checked against real photos (craft rule 13)

The middle frames of shots 11 and 12 were compared with two photos on Wikimedia Commons: [The Mansion at Maple Heights, an outdoor wedding](https://commons.wikimedia.org/wiki/File:The_Mansion_Outdoor_wedding.jpg) (BostonBaby19, CC BY-SA 3.0: a ceremony on a lawn in afternoon light, white chairs, a white peaked marquee behind) and [a wedding lawn at Camarillo Ranch](https://commons.wikimedia.org/wiki/File:Wedding_lawn_Camarillo.jpg) (Caterpillar84, CC BY-SA 4.0: the ceremony set up, rows of white folding chairs either side of an aisle under big trees). Neither is used in the film; they are only references. What matched: rows of bright white chairs packed close with about ten rows a side, the aisle a little wider than a runner, three metres or so clear in front of the first row, a white peaked marquee, low warm afternoon light with long shadows. Fixed from the comparison: the marquee was a flat box (the Mansion's is pitched, with poles down its sides). (The arch's posts dressed down to the ground come from C2's real frames, not these photos: the Mansion's arch is bare wrought iron.) Still short of the photos: the trees are smooth rounded crowns (real ones are broken, with sky through them; the same trees as the tennis open, which Antonio approved); the hedge is one flat texture; no aisle petals.
