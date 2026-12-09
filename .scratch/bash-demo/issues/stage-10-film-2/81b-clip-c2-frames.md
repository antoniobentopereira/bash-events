# 81b: Clip C2 frames, the wedding aisle

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C2 (shot 12, 44.06 to 46.01 s), rendered from a blockout of the garden wedding at 1920x1080, for Antonio to make photoreal with Nano Banana. The wedding world (80a) is not built, so this ticket builds a blockout in `film/src/wedding/`: the Hero world's WEDDING plan at real size (garden, arch, aisle, rows of chairs, marquee, long tables, string lights), the festa's materials, sky and figures (seated guests, the couple walking), just enough for these two frames. 80a later grows it into the full world and frames shot 12 on the clip.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** none. Frames tickets run independently of the clip queue (Antonio, 2026-12-09); only the video tickets go one at a time. If running beside another session, `film/src/Root.tsx` is shared: re-read it just before adding compositions, and commit only this ticket's files.

**Status:** done

- **Start frame:** behind the last row of seated guests, looking down the blush aisle to the flower arch, the couple partway down it, golden hour, string lights.
- **End frame:** the couple at the arch, the guests rising and turning.
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a wedding photographer's photo at golden hour: keep the exact composition, garden, arch, aisle and lights; turn the mannequins into real guests seen from behind and a real couple walking away (no faces to the camera), real flowers, fabrics and grass."

- [x] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C2.png` and `input_end_C2.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [x] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [x] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C2.png` and `real_end_C2.png` in the same folder

## Comment (2026-12-09)

Rendered with `npm run stills:c2` (in `film/`): `input_start_C2.png` and `input_end_C2.png` in `film/public/clips/frames/`, 1920x1080. Handed to Antonio with the Nano Banana prompt above.

**The blockout** (`film/src/wedding/`): `layout.ts` reads the Hero world's WEDDING plan (garden, hedges, trees, arch, runner, rows, marquee, long tables, bar, the couple's walk); `plan.ts` seats it at real size and times the walk and the rise (tested in `plan.test.ts`, in `npm test`); `Garden.tsx` builds it (golden-hour sky from the `dusk` HDRI and a low warm sun, flowers, string lights); `people.ts` and `Figures.tsx` pose the guests and the couple (the bride with a dress); `Wedding.tsx` has `C2Start` and `C2End`; `cameras.ts` the C2 camera. `treeGeometry` was pulled out of `tennis/Grounds.tsx` so both worlds share one tree.

**Frames:** start at world time 8 s (the couple partway down the aisle, the guests seated and turning their heads to them); end at 14 s (the couple at the arch, the room caught mid-rise). The camera stands behind the last row on the aisle's line and pushes 0.6 m forward and 0.25 m up between them. The walk is 6 s in world time; the clip plays it in 4 s.

**Deviations from the Hero plan, for 80a:** the ceremony is seated at real size (9 rows a metre apart, 6 chairs a side, 108 chairs, about 100 guests) instead of the diorama's 6 rows of 3; hedges 2.4 m (plan 1.3); trees at real size plus a wooded backdrop beyond the hedge; the film's own string lights over the ceremony (the plan has them over the long tables and the marquee, behind this camera); the arch's top is roses rather than the plan's pink beam. The sky reads more pale than golden; Nano Banana's prompt asks for golden hour, so it was left there.

**For 80a (review notes):** `Garden.tsx` copies `Builder`, the swaying `Tree` and the string lights' shape from the tennis open and the festa, and the camera's `mix` is now in three worlds: worth moving `slab`, `treeGeometry`, `Builder` and `mix` into `festa/geometry.ts` / `motion.ts` when the wedding is grown (not done here, as the festa files were being edited by a parallel session).

**For the main session's `docs/status.md`:** 81b: C2's input frames rendered from a wedding blockout (`film/src/wedding/`, `npm run stills:c2`); waiting for Antonio's `real_start_C2` and `real_end_C2`; then 81c.

## Closed (2026-12-09)

Antonio's real versions are in `film/public/clips/frames/` (`real_start_C2.jpg`, `real_end_C2.jpg`) and clip C2 was made from them in 81c.
