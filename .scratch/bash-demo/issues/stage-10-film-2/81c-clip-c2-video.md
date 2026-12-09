# 81c: Clip C2 video, the wedding aisle

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C2 (shot 12) made on Higgsfield from Antonio's photoreal start and end frames (from 81b): Seedance 2.5, start and end frames, 720p, 4 s, no audio. The film uses about one bar (B23) of it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 81b (its frames, made real by Antonio)

**Status:** done

- **Video prompt (from the storyboard, adjusted to the frames):** "Wide shot from behind the last row of guests at a garden wedding in Rio at golden hour, a couple walking away down a blush aisle lined with flowers toward a flower arch, guests rising and turning to watch, string lights, gentle push forward, no faces visible"

- [x] `film/public/clips/frames/real_start_C2.png` and `real_end_C2.png` there; uploaded as the start and end frames
- [x] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [x] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [x] Saved as `film/public/clips/c2-aisle.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`

## Comment (2026-12-09)

Made on the free allowance (the job quoted at 0 credits first, 10:37 UTC). Take 1 (job 022afd47-92ab-49a0-b430-ccdf0abcd020): Seedance 2.5, `omni_reference`, `real_start_C2.jpg` as the start frame and `real_end_C2.jpg` as the end frame, 4 s, 720p, 16:9, 24 fps, no audio. Photoreal throughout: the couple walks hand in hand down the blush aisle from behind, the guests rise row by row at about 1 to 1.5 s, and from about 2.5 s the couple stands at the arch facing each other; it lands on the real end frame. Only small faces (the officiant, a few guests at the edges). **Antonio approved take 1:** `film/public/clips/c2-aisle.mp4`; no retry. Prompt and details in "Clips made" in `docs/film-2.md`. The frames are `.jpg`, not `.png` as this ticket first said.

**For the main session to copy into `docs/status.md`:** 81c done: C2 made free (Seedance 2.5 from Antonio's real start and end frames); Antonio approved take 1, `film/public/clips/c2-aisle.mp4` (photoreal, from behind the last rows: the couple walks to the flower arch, the guests rise at about 1 s, the couple faces each other at the arch and it lands on the end frame). The film uses about one bar (B23).
