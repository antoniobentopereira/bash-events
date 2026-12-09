# 80b: Clip C1 frames, the tennis stand

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C1 (shot 10, 36.25 to 38.21 s), rendered from the tennis open (79a) at 1920x1080, for Antonio to make photoreal with Nano Banana. Antonio already made a good real start frame from 79a's first C1 start frame; render the pair again so the end matches it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** 79a (Realistic world, the tennis open)

**Status:** done

- **Start frame:** the `C1Start` composition (shot 10's framing: behind the back grandstand's top row, the full stand from behind, the rally on, afternoon sun).
- **End frame:** the `C1End` composition (the same framing pushed in a little, the stands mid-applause).
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a documentary photo: keep the exact composition, camera, court, stands, fences, trees and light; turn the mannequins into real spectators seen from behind (no faces to the camera), real clay, real fabric and grass."

- [x] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C1.png` and `input_end_C1.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [x] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [x] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C1.jpg` and `real_end_C1.jpg` in the same folder

## Comment (2026-12-09)

Rendered with `npm run stills:c1` (in `film/`): `input_start_C1.png` and `input_end_C1.png` in `film/public/clips/frames/` (see its README). Handed to Antonio.

Antonio made both photoreal with Nano Banana: `real_start_C1.jpg` and `real_end_C1.jpg` (JPEG) are in the folder. Next: 80c.
