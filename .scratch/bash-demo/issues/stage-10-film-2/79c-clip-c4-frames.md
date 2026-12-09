# 79c: Clip C4 frames, the cake

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C4 (shot 20, 69.43 to 71.38 s), rendered from the festa (78, the `LookTest` composition) at 1920x1080, for Antonio to make photoreal with Nano Banana. A redo of C4 through the new pipeline (Antonio, 2026-12-09); 79b's take 2 (`c4-cake.mp4`) stays as the fallback.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** 80c (one clip at a time)

**Status:** done

- **Start frame:** `LookTest` frame 162 (shot 20 at its start: behind the dance floor toward the cake table, the beams swinging in).
- **End frame:** `LookTest` frame 222 (the sparklers at full burst, every beam on the cake).
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a party photographer's photo: keep the exact composition, room, cake, lights and beams; turn the mannequins into real guests seen from behind (adults, no faces to the camera), real fabrics, real light and haze."

- [x] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C4.png` and `input_end_C4.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [x] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [x] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C4.png` and `real_end_C4.png` in the same folder

## Comment (2026-12-09)

Rendered in `film/` with `npx remotion still LookTest public/clips/frames/input_start_C4.png --frame=162 --gl=angle --scale=1.5` (and `input_end_C4.png` at `--frame=222`); no code changed, and no npm script added because a parallel session (79e) was editing `film/package.json`.

Checked: the start frame is the whole dancing crowd from behind, toward the cake table and the DJ truss; the end frame is the cake with the sparklers at full burst, a few guests at the bottom-right edge as a group. No readable text or logo (the LED wall and the bar shelf are plain).

Caveat: the two frames are linked by shot 20's own camera move, which is a big crane (from behind the crowd up and in toward the cake), not a slight drift; the crowd almost leaves the frame by the end. If the video model struggles in 79d, render a closer end frame (e.g. `--frame=190`) instead.

Handed to Antonio with the Nano Banana prompt above; he saves `real_start_C4` and `real_end_C4` (`.png` or `.jpg`) in the same folder. Then 79d.

## Closed (2026-12-09)

Antonio's real versions are in `film/public/clips/frames/` (`real_start_C4.jpg`, `real_end_C4.jpg`) and clip C4 was made from them in 79d.
