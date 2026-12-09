# 80c: Clip C1 video, the tennis stand

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C1 (shot 10) made on Higgsfield from Antonio's photoreal start and end frames (from 80b): Seedance 2.5, start and end frames, 720p, 4 s, no audio. The film uses about one bar (1.95 s) of it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 80b (its frames, made real by Antonio)

**Status:** ready-for-agent

- **Video prompt (from the storyboard, adjusted to the frames):** "Wide shot from behind the top row of a small grandstand at a clay-court tennis tournament, afternoon sun, crowd seen from behind following a rally, the ball crossing the net, heads turning with it, then applause, slow push forward, documentary, no faces visible"

- [ ] `film/public/clips/frames/real_start_C1.png` and `real_end_C1.png` there; uploaded as the start and end frames
- [ ] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [ ] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [ ] Saved as `film/public/clips/c1-stand.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`
