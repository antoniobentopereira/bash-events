# 82b: Clip C3 frames, the convention stage

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** The start and end frames of clip C3 (shot 18, 65.52 to 67.47 s), rendered from a blockout of the convention at 1920x1080, for Antonio to make photoreal with Nano Banana. The convention world (81a) is not built, so this ticket builds a blockout in `film/src/convention/`: the Hero world's CONVENTION plan for the main hall at real size (stage deck, LED screen, truss and five moving heads, the audience floor), the festa's lights and haze, and a few thousand standing figures facing the stage. 81a later grows it into the full world.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Blocked by:** none. Frames tickets run independently of the clip queue (Antonio, 2026-12-09); only the video tickets go one at a time. If running beside another session, `film/src/Root.tsx` is shared: re-read it just before adding compositions, and commit only this ticket's files.

**Status:** done

- **Start frame:** high at the back of the main hall over thousands in the audience, the stage's LED screen glowing, the moving heads sweeping one way.
- **End frame:** the same framing a little further forward, the beams swung the other way.
- **Nano Banana prompt (for Antonio):** "Make this photorealistic, as a concert photo from the back of a convention hall: keep the exact composition, stage, screen and beams; turn the mannequins into a real crowd seen from behind, real haze and stage light."

- [x] Both frames rendered (`npx remotion still ... --gl=angle --scale=1.5`) to `film/public/clips/frames/input_start_C3.png` and `input_end_C3.png`; the same camera move links them (a slight push or drift), so the video model only has to fill 3 to 4 s between them
- [x] Checked: crowds only, no figure large and alone in frame, nothing the model would read as text or a logo
- [x] Handed to Antonio with the Nano Banana prompt; he saves the real versions as `real_start_C3.png` and `real_end_C3.png` in the same folder

## Comment (2026-12-09)

Rendered with `npm run stills:c3` (in `film/`): `input_start_C3.png` and `input_end_C3.png` in `film/public/clips/frames/`. Handed to Antonio with the Nano Banana prompt above.

The blockout is in `film/src/convention/` (compositions `C3Start` and `C3End` in `Root.tsx`): the main hall on the Hero world's CONVENTION plan at real size (stage deck and red lip, the wall and LED screen, speaker stacks, truss, five moving heads, the audience's floor), closed by four 27 m walls under a dark roof (the plan's walls are 10 m; its banners are hung higher to match). About 4,000 standing figures face the stage, packed on the audience floor and looser either side and behind it; a share have hands up or a phone up. Lights: the festa's beam-in-haze shader (now exported from `festa/Lights.tsx`) and haze, the screen's violet spill, a warm wash on the deck, a faint blue fill. The camera (`c3`) pushes 4 m forward and 0.8 m down over 3.5 s; the beams sweep left to right across the audience between the two frames. The screen shows an abstract colour wash and the banners are plain, so nothing reads as text or a logo.

Notes for 81a: the moving heads hang 1.1 m under the truss, not at the plan's head height; `Crowd.tsx` and the heads repeat the festa's instanced-figure and moving-head code (a shared module would remove the copies); a few faint light streaks remain between figures at the crowd's centre. The storyboard's shot 18 ends on a "fast pull back"; these frames follow the ticket (a small push), and the pull back is the film's edit.

For the main session's `docs/status.md`: 82b done (C3 frames rendered; waiting for Antonio's `real_start_C3` and `real_end_C3`).
