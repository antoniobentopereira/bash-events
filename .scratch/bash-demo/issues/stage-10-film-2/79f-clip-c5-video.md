# 79f: Clip C5 video, the dance floor

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C5 (spare for shots 19 and 20) made on Higgsfield from Antonio's photoreal start and end frames (from 79e): Seedance 2.5, start and end frames, 720p, 4 s, no audio. A spare: the edit uses it only if C4 needs cover.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 79e (its frames, made real by Antonio)

**Status:** done

- **Video prompt (from the storyboard, adjusted to the frames):** "High corner wide shot of a packed dance floor at a night party, coloured moving lights sweeping over the crowd, people dancing seen from above and behind, slow drift, no faces visible"

- [x] `film/public/clips/frames/real_start_C5.png` and `real_end_C5.png` there; uploaded as the start and end frames
- [x] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [x] The clip made: crowds only, wide or from behind, no recurring faces; Antonio approves (one retry at most)
- [x] Saved as `film/public/clips/c5-floor.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`

## Comment (2026-12-09)

Made on the free allowance (each job quoted at 0 credits first, 10:15 and 10:26 UTC). Antonio's two real frames are almost the same picture, so the worry was a frozen middle. Take 1 (job d5ab80c1-2cb3-4e35-9d5d-ccea98dab3cf): `real_start_C5.jpg` as the start frame and `real_end_C5.jpg` as the end frame, a prompt asking for constant dancing; it moved the whole way through (measured frame to frame) but Antonio found it too stiff (some arms frozen, dance moves not natural). The one retry, take 2 (job 61ad8301-7968-4391-852d-baa0b86575aa): the start frame only, so Seedance could invent more action, and a much harder prompt (real dancing, confetti cannons, smoke, lasers, lights flashing off and on). Within about 1 s smoke cannons fire, confetti falls, the lights dim and flash and the whole crowd dances with arms up. **Antonio approved take 2:** `film/public/clips/c5-floor.mp4`; take 1 kept as `c5-floor-take1.mp4`. Take 2 does not land on the end frame (it had none). Prompt and details in "Clips made" in `docs/film-2.md`. The frames are `.jpg`, not `.png` as this ticket first said.

**For the main session to copy into `docs/status.md`:** 79f done: C5 made free (Seedance 2.5 from Antonio's real start frame only, after a take with both frames came out too stiff); Antonio approved take 2, `film/public/clips/c5-floor.mp4` (photoreal, the high corner view, smoke cannons, confetti, flashing lights and the whole crowd dancing from about 1 s); take 1 kept as the spare `c5-floor-take1.mp4`. C5 is a spare for shots 19 and 20.
