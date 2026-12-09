# 82c: Clip C3 video, the convention stage

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Clip C3 (shot 18) made on Higgsfield from Antonio's photoreal start and end frames (from 82b): Seedance 2.5, start and end frames, 720p, 4 s, no audio. The film uses about one bar (B34) of it.

**The clip pipeline (Antonio, 2026-12-09), one clip at a time:** (1) a frames ticket renders the clip's start and end frames from the coded world; (2) Antonio makes both photoreal with Nano Banana (Google AI Pro) and saves them as `real_start_XX.png` and `real_end_XX.png` (XX: the clip code) in `film/public/clips/frames/`; (3) the video ticket makes the clip on Higgsfield from those two frames. Seedance kept our mannequins whenever it was given a mannequin frame (79b), so the realism comes from the Nano Banana step, not the video model.

**Credits:** Higgsfield's free allowance (Seedance 2.5, 720p) ends **2026-12-09 at 11:37 UTC**. Before then: free only, checked before every job. After it: no job without Antonio's explicit yes to the cost.

**Blocked by:** 82b (its frames, made real by Antonio)

**Status:** done

- **Video prompt (from the storyboard, adjusted to the frames):** "High wide shot from the back of a huge convention hall, thousands of people facing a stage with a large LED screen, coloured moving-head lights sweeping over the crowd, slow drift forward" (Antonio removed "no faces visible": the panel on stage is wanted)
- **Revised to fit the real frames (Antonio chose it, 2026-12-09):** the frames show a few hundred people, not thousands; a panel of five in armchairs; a strong push in toward the stage that also drops; the beams swinging from diagonals over the crowd into an X above the stage. So: "Real documentary event footage, high wide shot from the back of a large convention hall at a tech product launch. A packed audience of hundreds sits facing the stage, seen from behind, a few heads turning, some holding up phones. On stage, a panel of five speakers in armchairs talks in front of a huge glowing LED screen, the one in the middle gesturing as he speaks. Coloured moving-head lights swing their beams through the haze, sweeping from over the crowd to crisscross above the stage. The camera pushes steadily forward and slightly down toward the stage. The text on the LED screen stays steady and legible. Photorealistic, haze in the light beams, film grain, smooth continuous motion."

- [x] `film/public/clips/frames/real_start_C3.jpg` and `real_end_C3.jpg` there (JPG, as for C1 and C2); uploaded as the start and end frames
- [x] Free checked before the job (quote 0 credits); nothing spent without Antonio's yes
- [x] The clip made: crowds only, wide or from behind, no recurring faces (the panel on stage is small and far, wanted by Antonio); Antonio approves (one retry at most)
- [x] Saved as `film/public/clips/c3-stage.mp4` (earlier takes kept beside it), with its job id, prompt and frames recorded in "Clips made" in `docs/film-2.md`

## Comment (2026-12-09, done)

Made free on Seedance 2.5 (`omni_reference`, start and end frames, 4 s, 720p, 16:9, 24 fps, no audio), 0 credits quoted with the Ultra allowance before the job (the plain quote is 28 credits; the free route is `use_unlim`). Job 471604ea-bb29-4eef-8b2d-af5544695ef3. Antonio approved take 1; no retry. Saved as `film/public/clips/c3-stage.mp4`, recorded in "Clips made" in `docs/film-2.md`.

Before the job Claude read both real frames and revised the prompt with Antonio's OK (above): the frames show a few hundred people and a panel of five, not "thousands"; the end frame is a clear push in that drops slightly, not a slow drift; the beams end crossed over the stage; and the LED text needed holding. The take: a steady push in and down, the beams swing into the X by about 2 s, the screen text ("NEXUS AI PRODUCT LAUNCH / PANEL: THE FUTURE OF ENTERPRISE AI - SCALING INTELLIGENCE") stays readable throughout, the panel stays seated with the middle speaker gesturing.

For `docs/status.md` (the main session copies it): "82c done: clip C3 (the convention stage) made free on Seedance 2.5 from Antonio's real frames, Antonio approved take 1 (`film/public/clips/c3-stage.mp4`). All five real clips are made; 83 and 84 no longer wait on any clip."
