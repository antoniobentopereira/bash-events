# 44: Views, night and people

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 224, 225, 227 to 230, 233; Implementation Decisions: "3D Studio (stage 5)", "People", "Controls", "Motion"); `docs/status.md` "Stage 5 decisions"

**What to build:** The Studio's toolbar comes alive. Three preset views (Overview, From the entrance at guest eye height, Dance floor) move the camera there (eased; instant under reduced motion), and orbiting still works after. Day / Night: the Studio always opens on Overview at Night; night is a dark scene where the light rigs cycle slowly through Bash's party colours and the dance floor glows gently (lights hold still under reduced motion); day is soft daylight with the rigs unlit. People: rounded capsule tokens in mist and world blue, no faces, no motion, one per confirmed guest in the guest list (238); by day all seated at the tables, by night about two thirds at the tables and a third on the dance floor, in fixed positions; a "People" toggle, on by default. An "Infrastructure" toggle is visible but disabled and marked coming soon. Nothing is remembered between visits. Toggles are plain buttons with pressed states.

**Blocked by:** 42 (3D Studio tracer bullet)

**Status:** done

- [x] Three preset views work and the camera can still orbit after
- [x] Opens on Overview, Night, People on, whatever the date
- [x] Night: rigs cycle colours, dance floor glows; reduced motion holds the lights still and makes view changes instant
- [x] People tokens: 238, read from the guest list's confirmed count; seated by day, a third dancing at night; People toggle hides them
- [x] Infrastructure toggle disabled with a coming soon note
- [x] Toolbar usable by keyboard with pressed states; usable at 390
- [ ] Frame rate acceptable on a laptop with people on (checked by looking); `npm test` and `npm run build` pass (tests and build pass; the frame rate was only seen in headless Chrome with software rendering, so Antonio should glance at it on his laptop)

## Comments

Done 2026-12-06. Tested seams agreed with Antonio: `studioPeople.ts` (238 tokens from the guest list's confirmed guests, each at their own table by day, every third on the dance floor at night, no two in one place, fixed) and `studioViews.ts` (the three views; entrance at eye height in the doorway; every view inside the orbit limits). The toolbar sits in its own row across the canvas and the list so it fits one line at 1440. Checked by screenshot at 1440 (each view, Day, Night, People off) and 390 with reduced motion. Code review (standards and spec) fixes applied; DESIGN.md now names the Studio's night glow as a sanctioned exception to "no glow".

