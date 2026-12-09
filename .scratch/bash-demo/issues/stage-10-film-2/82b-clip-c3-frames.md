# 82b: Clip C3 frames, the convention stage

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C3 (shot 18, 65.52 to 67.47 s), rendered from a blockout of the convention at 1920x1080, for Antonio to make photoreal with Nano Banana. The convention world (81a) is not built, so this ticket builds a blockout in `film/src/convention/`: the Hero world's CONVENTION plan for the main hall at real size (stage deck, LED screen, truss and five moving heads, the audience floor), the festa's lights and haze, and a few thousand standing figures facing the stage. 81a later grows it into the full world.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** none. Frames tickets run independently of the clip queue (Antonio, 2026-12-09); only the video tickets go one at a time. If running beside another session, `film/src/Root.tsx` is shared: re-read it just before adding compositions, and commit only this ticket's files.

**Status:** ready-for-agent

- **Start frame:** high at the back of the main hall over thousands in the audience, the stage's LED screen glowing, the moving heads sweeping one way.
- **End frame:** the same framing a little further forward, the beams swung the other way.
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a concert photo from the back of a convention hall: keep the exact composition, stage, screen and beams; turn the mannequins into a real crowd seen from behind, real haze and stage light."

- [ ] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C3.png` and `input_end_C3.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [ ] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [ ] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C3.png` and `real_end_C3.png` in the same folder
