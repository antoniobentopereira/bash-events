# 79d: Clip C4 video, the cake

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C4 (shot 20) made on Higgsfield from Antonio's photoreal start and end frames (from 79c): Seedance 2.5, start and end frames, 720p, 4 s, no audio. If Antonio prefers it, it replaces 79b's take 2 as C4.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 79c (its frames, made real by Antonio)

**Status:** done

- **Video prompt (from the storyboard, adjusted to the frames):** "Wide shot from behind guests at a Brazilian 15th birthday party at night, a tall white cake with sparklers lighting on top, pink yellow and blue stage lights converging on it, confetti in the air, slow push forward, no faces visible"

- [x] `film/public/clips/frames/real_start_C4.jpg` and `real_end_C4.jpg` there; uploaded as the start and end frames
- [x] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [x] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [x] Saved as `film/public/clips/c4-cake.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`

## Comment (2026-12-09)

Made on the free allowance (quoted at 0 credits first, 10:00 UTC). Take 1 (job 9b98a897-7d65-423f-841a-93590397a7cf): Seedance 2.5, `omni_reference`, `real_start_C4.jpg` as the start frame and `real_end_C4.jpg` as the end frame, 4 s, 720p, 16:9, no audio. Photoreal throughout, shot 20's crane move in one continuous push from over the dancing crowd up to the cake; the sparklers ignite at about 3 s and it lands on the real end frame. **Antonio approved take 1; it replaces 79b's take 2 as C4:** `film/public/clips/c4-cake.mp4`; 79b's take 2 kept as `c4-cake-take2.mp4`. No retry used. Prompt and details in "Clips made" in `docs/film-2.md`. The frames are `.jpg`, not `.png` as this ticket first said.

**For the main session to copy into `docs/status.md`:** 79d done: C4 remade free (Seedance 2.5 from Antonio's real start and end frames), Antonio approved take 1, `film/public/clips/c4-cake.mp4` (photoreal, the crane push to the cake, sparklers at about 3 s; shot 20 uses about 2 to 4 s); 79b's take 2 kept as the spare `c4-cake-take2.mp4`. Next clip: 79f once C5's real frames are in (`real_start_C5.jpg` and `real_end_C5.jpg` are now there), before 11:37 UTC.
