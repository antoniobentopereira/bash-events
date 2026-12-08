# 64: Hero 2.0, convention, phones and release 7

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; release method: `docs/release-to-mysite.md`

**What to build:** The convention takes the 2.0 look: a main stage with moving heads, exhibitor hall booths, artist alley, food courts, banners and gates; its moment: stage lights sweep, crowds flow between the halls and a queue forms at artist alley. Below about 60rem the caption moves to its own row with a capped width, never over the scene (critique F7; the long convention beat line no longer crosses the slab). Reduced motion shows scene 1 finished in the 2.0 look, still. Then a short check of the whole Hero world and release 7 to mysite (commit and push in mysite with Antonio's OK).

**Blocked by:** 63 (Hero 2.0, festa de 15 and wedding)

**Status:** done

- [x] Convention in the 2.0 look with its props; stage lights sweep; crowds flow between halls; artist alley queue
- [x] Caption on its own row below about 60rem, capped width, not over the scene (F7)
- [x] Reduced motion: scene 1 finished in the 2.0 look, still
- [x] Home's first load: hero text and buttons show before any heavier Hero world part
- [x] Checked in headless Chrome at 1440, 820 and 390, under reduced motion, with the pause button and the off-screen pause
- [x] Release 7: tests and build pass, checked from a `/bash/` subpath, synced into mysite and deployed

## Comment (2026-12-08, implementation)

Built on tickets 62 and 63's shape (`scene.ts` data, `materials.tsx`, `ScenePieces.tsx`, `moment.ts`, `draw.ts`).

- **Convention 2.0:** a tiled expo floor (new `tiles` material) with a slate floor in front of the stage; the stage deck with a red lip, the wall with an LED screen (new `screen` prop: a world blue to pink gradient with white blocks), speaker stacks, a truss of five moving heads on two towers; twenty booths as coloured carpets with white back and side walls, a header sign, a screen and a counter; artist alley's tables with a standee behind each artist and a taller yellow one at the queue; kiosks with awnings and menu boards (the right food court's kiosks moved to its back, facing the tables); banners on the back walls and under each gate, yellow flags on the pylons.
- **Convention moment:** the five heads sweep the audience (beams as canvas cones, pools 7 m in radius; a scene's lights can now set `pool`); five streams of people walk between the halls along the aisles (new `flows` part, `flowAt` in `moment.ts`: 138 dots at 5 m/s, each in its own lane, fading at both ends, drawn one path per colour); a queue of twelve, 2.2 m apart (queues can now set `gap`), steps up at the yellow standee's table. Fewer static dots in the aisles and the way in, so the streams read.
- **F7:** below 60rem the caption is its own row above the scene (17rem or 70vw at most, three lines reserved, words at the foot, so the scene never moves). On desktop it now sits just above the world's box instead of over its top: at 1440 and 1024 the convention's Guardian line crossed the slab's back corner even within the cap. The SVG and canvas share a new `.hw-view` box. The beat's words are unchanged (stage 8 keeps the captions' words).
- **First load:** the hero text and buttons render outside the lazy Hero world; checked with the chunk held back 4 s (text, buttons and the still stage at 1.5 s). Found and fixed: with the chunk blocked the whole Home page went blank; the lazy import now falls back to the still stage.
- **Checked:** headless Chrome at 1440, 1024, 820, 390 and 360; reduced motion (the festa, still, in 2.0, no pause button); the pause button (named, focusable, pauses and resumes) and the off-screen pause; 56 to 58 fps through the convention's moment (as the other scenes); the build from a `/bash/` subpath (Home, the four Site pages, the Platform, Take the tour; no console errors). 305 tests (4 new) and the build pass; HeroWorld chunk 46.8 kB gzipped (was 44.9).
- **Code review** (standards and spec) fixes applied: the beam `pool` is a radius (comment and DESIGN.md corrected), the screen gradient's id is per scene like the materials', the side-gate stream kept off a kiosk's roof, the artist alley stream given an aisle without standing dots, `walkScale` named. Left as judgement calls: gate coordinates repeated in their banners and flags, a few kiosk and stage literals, the flows' batching repeating the crowd's, inline tone lists.
- **Release 7:** synced into mysite; Claude committed and pushed it there (`14460f0`) with Antonio's OK.
