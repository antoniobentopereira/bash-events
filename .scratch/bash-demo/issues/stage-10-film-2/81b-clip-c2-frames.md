# 81b: Clip C2 frames, the wedding aisle

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C2 (shot 12, 44.06 to 46.01 s), rendered from a blockout of the garden wedding at 1920x1080, for Antonio to make photoreal with Nano Banana. The wedding world (80a) is not built, so this ticket builds a blockout in `film/src/wedding/`: the Hero world's WEDDING plan at real size (garden, arch, aisle, rows of chairs, marquee, long tables, string lights), the festa's materials, sky and figures (seated guests, the couple walking), just enough for these two frames. 80a later grows it into the full world and frames shot 12 on the clip.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** none. Frames tickets run independently of the clip queue (Antonio, 2026-12-09); only the video tickets go one at a time. If running beside another session, `film/src/Root.tsx` is shared: re-read it just before adding compositions, and commit only this ticket's files.

**Status:** ready-for-agent

- **Start frame:** behind the last row of seated guests, looking down the blush aisle to the flower arch, the couple partway down it, golden hour, string lights.
- **End frame:** the couple at the arch, the guests rising and turning.
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a wedding photographer's photo at golden hour: keep the exact composition, garden, arch, aisle and lights; turn the mannequins into real guests seen from behind and a real couple walking away (no faces to the camera), real flowers, fabrics and grass."

- [ ] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C2.png` and `input_end_C2.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [ ] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [ ] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C2.png` and `real_end_C2.png` in the same folder
