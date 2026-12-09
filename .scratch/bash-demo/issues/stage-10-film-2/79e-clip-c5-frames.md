# 79e: Clip C5 frames, the dance floor

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C5 (spare for shots 19 and 20), rendered from the festa (78) at 1920x1080, for Antonio to make photoreal with Nano Banana. The look test has no framing for it (its high view shows the whole hall from outside its walls), so this ticket adds one camera key and two still compositions; nothing else in the festa changes.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** none. Frames tickets run independently of the clip queue (Antonio, 2026-12-09); only the video tickets go one at a time. If running beside another session, `film/src/Root.tsx` is shared: re-read it just before adding compositions, and commit only this ticket's files.

**Status:** ready-for-agent

- **Start frame:** a new still composition (a high corner of the hall over the dance floor, the floor full and dancing, beams sweeping), added to `film/src/festa/` as `C5Start`.
- **End frame:** `C5End`: the same view, the camera drifted a little along the wall, the beams swung.
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as an event photo from a balcony: keep the exact composition, room, lights and beams; turn the mannequins into real dancing guests seen from above and behind (adults, no faces to the camera), real fabrics, haze in the light."

- [ ] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C5.png` and `input_end_C5.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [ ] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [ ] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C5.png` and `real_end_C5.png` in the same folder
