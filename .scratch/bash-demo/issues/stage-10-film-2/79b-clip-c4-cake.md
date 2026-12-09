# 79b: Clip C4, the cake

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C4 from the storyboard's "Real-clip payoffs" (shot 20), made on Higgsfield's free generation only, starting from a still rendered from the realistic festa (from 78), so the push from the coded world into the real clip (and back) lands both ways. If C4 cannot be made without faces, make the spare C5 (the dance floor) instead. Skip this ticket (close it as won't fix, or "already made") if 77b found no free generation or made the clips early.

**Blocked by:** 77b (Clips, the free-generation check), 78 (Realistic look test, Ana's festa)

**Runs beside 79a** (Realistic world, the tennis open) as the **side session** (see "Parallel sessions" in `CLAUDE.md`). **Edit only:** this ticket; C4's row in "Clips made" in `docs/film-2.md`; `film/public/clips/` (the clip, its start and end stills). **Do not edit:** `docs/status.md`, `docs/spec.md`, `CLAUDE.md`, any other ticket, anything under `film/` except `film/public/clips/`, or any other part of `docs/film-2.md`. What `docs/status.md` should say goes in this ticket's comment and in your final message to Antonio. Commit only your own files, by explicit path.

**Status:** done

- [x] Free generation checked again before the job; no credit spent, ever (stop and record it if anything would cost)
- [x] The start still (and end still, where the model allows it) rendered from the film project's festa (from 78) at the storyboard's framing, without editing the project (a still render only)
- [x] The clip made: 2 to 4 s, crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [x] Saved to `film/public/clips/`, with its job id, prompt and frames recorded in "Clips made"

## Comment (2026-12-09)

**Outcome.** C4 made for free and approved by Antonio (take 2): `film/public/clips/c4-cake.mp4`, 4 s, 1280x720, 24 fps, no audio. Seedance 2.5 (`omni_reference`, start image only, 720p) on the Ultra plan's unlimited allowance; every job quoted at 0 credits, and credits stayed at 0.4 throughout. Full record (job ids, prompt, frames) in C4's row of "Clips made" in `docs/film-2.md`.

- **Start still:** `c4-start.png`, `LookTest` frame 162 (shot 20 at u = 0), rendered with `npx remotion still LookTest public/clips/c4-start.png --frame=162 --gl=angle`; no project file changed. The clip begins on it exactly, so the push from the coded world into the clip is seamless.
- **End:** `c4-end.png` is the clip's own last frame. Take 2 used no end image, so the way back into the coded world is a cut, not a match.
- **What the clip is:** the guests stay faceless mannequins (Seedance kept the figures from the start still even when asked for real people), but the light turns photographic: fountain sparklers lit about 1 s in, smoke, confetti, a moving head's glowing lens, deeper contrast, a slow push in. No faces. Shot 20 lasts 1.95 s, so about 1.5 to 3.5 s of the clip is the part to use.
- **Takes:** 1) start frame 162 and end frame 222: joined at both ends but stayed in the coded look, not kept. 2) a start-only retry asking for "young people" and "real skin" at a 15th birthday: blocked by Higgsfield's content filter (no output, no charge). 3) reworded with adult guests and no age or body words: approved. Antonio chose each retry; because the blocked job gave no clip, the third counts as the one retry.
- **Departure:** ticket 78's look was not yet approved when the still was rendered; the clip was made now because the free allowance ends at 11:37 UTC today. If 78's notes change the room a lot, the start still and the clip's first second may no longer match the final render.
- C5 was not needed.
- **After approval, two more tests (Antonio asked whether the mannequins come from the frames), both free:** the still as a reference image instead of the start frame (`c4-cake-ref.mp4`, job 4436ac7f-9fed-45cd-9d73-f04d4db4b0ce) still gave mannequins: Seedance takes whatever the image shows as what the scene contains, in any slot. Text only, no image (`c4-cake-text.mp4`, job 08d7c832-db3a-4516-a7fe-ccd9604af316) gave real guests mostly from behind, a few small faces at the edges, in a different room; Antonio did not like it. Take 2 stays C4; both tests are kept in `film/public/clips/` as spares. **Lesson for 80b to 82b:** a clip started from or referenced on a coded world keeps that world's figures; real people need text only, and then the clip does not match the world.

**For `docs/status.md` (main session to copy):** "79b done: C4 (the cake) made free on Seedance 2.5 from the festa look test's shot-20 still (frame 162), Antonio approved take 2: `film/public/clips/c4-cake.mp4` (4 s; mannequins kept, photographic light, sparklers, smoke, confetti); it starts exactly on the render and cuts back out; use about 1.5 to 3.5 s for shot 20. Made before 78's look approval because the free allowance ends 2026-12-09 11:37 UTC; 80b to 82b will have no free route after that unless it is renewed."

## Handoff to the main session (2026-12-09, from 79b)

Written by the side session for the main session (78 / 79a and whoever runs 80a to 85). The side session could only edit this ticket, C4's row in "Clips made" and `film/public/clips/`; everything below that touches other files is for the main session to apply.

### What was decided (Antonio, 2026-12-09)

1. **C4 is take 2:** `film/public/clips/c4-cake.mp4`, made from the festa look test's shot-20 still (frame 162). Mannequins kept, photographic light (fountain sparklers, smoke, confetti); it starts exactly on the render and cuts back out; use about 1.5 to 3.5 s for shot 20.
2. **The clip premise changes.** Seedance (the only free model) keeps whatever figures and room an input image shows, in any slot (start frame, end frame or reference): every C4 take made from our still kept the mannequins. Real people come only from **text-only** clips, which do not match our worlds. So the storyboard's "each clip starts from the coded scene's own frame" cannot work.
3. **Reverse it (Antonio's idea): clip first, world second.** Each clip is made from text; its first and last frames are the targets the world's shot is framed on (camera height and angle, where the subject sits in the frame, light colour and direction). World → clip → world becomes a match cut on composition, hidden by a motivated flash or move (the ball over the net, a beam across the lens, the sparklers firing). The worlds keep their own layouts (from the Hero world's data); only camera and light follow the clip.
4. **Clips while free.** The Ultra allowance ends 2026-12-09 at 11:37 UTC; after that each clip costs credits (Kling 3 a clip, 0.4 in the account), which only Antonio can choose. Antonio first asked this session to make C2, C3, a new C4 and C5 from text, then stopped the queue after C2 (he has another idea and moved the work to the main session). Made: C1 (saved) and C2. Not made: the new C4 and C5. C3 was already running and could not be cancelled; it is not downloaded.
5. Text-only clips show a few small, one-off faces at the edges; the rule stays "no recurring faces", and the edit uses the part where the crowd is mostly backs.

### What was made (all free, 0 credits; Seedance 2.5, 720p, 4 s, 24 fps, no audio)

| Clip | File | Job | How | Status |
|---|---|---|---|---|
| C1 tennis (shot 10) | `c1-tennis.mp4` | be037034-a3b5-445b-9b5f-905870b2ce96 | text only (77b's test, the storyboard prompt) | saved; Antonio liked it ("the grandstand shot was great") |
| C2 wedding (shot 12) | `c2-wedding.mp4` | 44061181-f15b-483b-8fa7-88217fc86560 | text only | saved; not yet reviewed by Antonio. Golden hour, palms, string lights, blush aisle with roses, flower arch, the couple walking away; every guest from behind |
| C3 convention (shot 18) | not saved | 7c6c9a68-8393-4c6b-9b9f-54e5b1945a3c | text only | was rendering when Antonio stopped the queue; will be in the Higgsfield library, not downloaded |
| C4 cake (shot 20) | `c4-cake.mp4` | be96c09b-564c-41f9-8119-8fed6e28ad0d | start frame = festa still | **approved C4** |
| C4 spares | `c4-cake-ref.mp4`, `c4-cake-text.mp4` | 4436ac7f-9fed-45cd-9d73-f04d4db4b0ce, 08d7c832-db3a-4516-a7fe-ccd9604af316 | still as reference; text only | kept, not used (Antonio did not like the text one) |
| C4 text, new try | none | none | text only, prompt from the festa's own decor | not made (queue stopped) |
| C5 dance floor (spare, shot 19/20) | none | none | text only | not made (queue stopped) |

Prompts: the C4 takes are in C4's row of "Clips made". The others:

- C1: "Wide shot from behind the top row of a small grandstand at a clay-court tennis tournament, afternoon sun, crowd seen from behind following a rally, the ball crossing the net, slow push forward, documentary, no faces visible" (the storyboard's prompt, as 77b sent it).
- C2: "Wide shot from behind the last row of seated guests at an outdoor garden wedding in Rio de Janeiro at golden hour. A couple walks away from the camera down a blush-pink aisle lined with flowers toward a flower arch at the far end; the seated guests, seen only from behind, turn their heads to watch. Warm low sun through tropical trees, string lights overhead, petals drifting in the air. Gentle slow push forward along the aisle. Real live-action film footage, photorealistic, shallow depth of field, film grain. No faces visible."
- C3: "High wide shot from above and behind the audience at a huge pop culture convention in a vast exhibition hall: thousands of people seen from behind, packed in front of a main stage with a giant glowing LED screen, tall speaker stacks on either side, coloured moving-head stage lights sweeping beams across the crowd through haze; beyond the audience, rows of exhibitor booths and streams of people walking between halls. Slow drift forward over the crowd. Real live-action film footage, photorealistic event cinematography, film grain. No faces visible."

**Antonio has another idea for the clips and is moving this work to the main session; the changes below are this session's proposal, to be weighed against that idea, not a settled plan.**

### What the main session should change

- **`docs/film-2.md`, "Real-clip payoffs":** replace the premise paragraph with decisions 2 to 5 above; drop "Kling, start and end frames, General preset"; the table's "Start frame / End frame" columns become "Frame the world on" (the clip's first and last frames). Fill C1 to C3 and C5 rows in "Clips made" from the table above.
- **Ticket 79a (tennis, in progress):** frame shot 10's camera on `c1-tennis.mp4`'s first and last frames (behind the top row of the grandstand, looking down the court).
- **Tickets 80a (wedding) and 81a (convention):** the same, on `c2-wedding.mp4` (shot 12) and `c3-convention.mp4` (shot 18).
- **Shot 20 (festa, ticket 84 or wherever it is built):** C4 starts on frame 162 of the look test, so shot 20's camera must reach exactly that framing at the cut.
- **Tickets 80b, 81b, 82b:** C1 and C2 exist from text; once Antonio approves them, 80b and 81b can close as "already made in 79b". 82b (C3) depends on fetching job 7c6c9a68 or the new idea.
- **`docs/status.md`:** the summary below.

### For `docs/status.md`

"79b done: C4 (the cake) = take 2, `film/public/clips/c4-cake.mp4`, made free from the festa look test's shot-20 still; mannequins kept, photographic light. Lesson: Seedance keeps whatever an input image shows, so real people need text-only clips, which do not match our worlds. Decision (Antonio): clip first, world second; each world's shot is framed on its clip's first and last frames, joined by a match cut and a flash. Text-only clips saved: C1 tennis and C2 wedding (`film/public/clips/`); C3 convention rendered in Higgsfield but not downloaded; queue stopped by Antonio, who has another idea for the clips (main session). The free allowance ends 2026-12-09 11:37 UTC. Handoff at the end of ticket 79b."
