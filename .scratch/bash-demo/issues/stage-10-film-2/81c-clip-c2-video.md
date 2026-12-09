# 81c: Clip C2 video, the wedding aisle

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C2 (shot 12) made on Higgsfield from Antonio's photoreal start and end frames (from 81b): Seedance 2.5, start and end frames, 720p, 4 s, no audio. The film uses about one bar (B23) of it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 81b (its frames, made real by Antonio)

**Status:** ready-for-agent

- **Video prompt (from the storyboard, adjusted to the frames):** "Wide shot from behind the last row of guests at a garden wedding in Rio at golden hour, a couple walking away down a blush aisle lined with flowers toward a flower arch, guests rising and turning to watch, string lights, gentle push forward, no faces visible"

- [ ] `film/public/clips/frames/real_start_C2.png` and `real_end_C2.png` there; uploaded as the start and end frames
- [ ] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [ ] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [ ] Saved as `film/public/clips/c2-aisle.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`
