# 79c: Clip C4 frames, the cake

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C4 (shot 20, 69.43 to 71.38 s), rendered from the festa (78, the `LookTest` composition) at 1920x1080, for Antonio to make photoreal with Nano Banana. A redo of C4 through the new pipeline (Antonio, 2026-12-09); 79b's take 2 (`c4-cake.mp4`) stays as the fallback.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** 80c (one clip at a time)

**Status:** ready-for-agent

- **Start frame:** `LookTest` frame 162 (shot 20 at its start: behind the dance floor toward the cake table, the beams swinging in).
- **End frame:** `LookTest` frame 222 (the sparklers at full burst, every beam on the cake).
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a party photographer's photo: keep the exact composition, room, cake, lights and beams; turn the mannequins into real guests seen from behind (adults, no faces to the camera), real fabrics, real light and haze."

- [ ] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C4.png` and `input_end_C4.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [ ] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [ ] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C4.png` and `real_end_C4.png` in the same folder
