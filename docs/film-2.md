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
