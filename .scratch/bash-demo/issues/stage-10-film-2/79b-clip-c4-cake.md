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
