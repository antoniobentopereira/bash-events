# 80c: Clip C1 video, the tennis stand

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C1 (shot 10) made on Higgsfield from Antonio's photoreal start and end frames (from 80b): Seedance 2.5, start and end frames, 720p, 4 s, no audio. The film uses about one bar (1.95 s) of it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 80b (its frames, made real by Antonio)

**Status:** done

- **Video prompt (from the storyboard, adjusted to the frames):** "Wide shot from behind the top row of a small grandstand at a clay-court tennis tournament, afternoon sun, crowd seen from behind following a rally, the ball crossing the net, heads turning with it, then applause, slow push forward, documentary, no faces visible"

- [x] `film/public/clips/frames/real_start_C1.jpg` and `real_end_C1.jpg` there; uploaded as the start and end frames
- [x] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [x] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [x] Saved as `film/public/clips/c1-stand.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`

## Comment (2026-12-09)

Made on the free allowance (each job quoted at 0 credits first). Take 1 (job 52683e89-1d46-4f89-9b47-a2ec0f0b19b1): Seedance 2.5, `omni_reference`, `real_start_C1.jpg` as the start frame and `real_end_C1.jpg` as the end frame, 4 s, 720p, 16:9, no audio. Photoreal, crowd from behind, a rally; the background morphs from pines to leafy trees around 2 s because the two real frames have different parks. The one retry, take 2 (job 4fdf1649-e477-47f1-9c7f-c426698fec3d), used the start frame only: the pines stay, a slow push in, and it ends on a player diving and the stand applauding. **Antonio approved take 1:** `film/public/clips/c1-stand.mp4` (use about 0 to 1.9 s, before the morph); take 2 kept as `c1-stand-take2.mp4`. Prompts and details in "Clips made" in `docs/film-2.md`.

**For the main session to copy into `docs/status.md`:** 80c done: C1 made free (Seedance 2.5 from Antonio's real start and end frames), Antonio approved take 1, `film/public/clips/c1-stand.mp4`; shot 10 uses about 0 to 1.9 s (the park morphs after 2 s); spare take 2 (start frame only, ends on a dive and applause) as `c1-stand-take2.mp4`. Next clip: 79d once C4's real frames are in (they now are: `real_start_C4.jpg`, `real_end_C4.jpg`), before 11:37 UTC.
