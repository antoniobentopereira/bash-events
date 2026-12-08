# 62: Hero 2.0, tennis tracer

**Stage:** 8 (Polish and publish), ships with release 7 (ticket 64)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; ADR 0003 for the technique

**What to build:** The Hero world's tennis open scene, once confirmed, becomes a detailed diorama instead of the stage 7 massing model: a court surface with its lines and net, grandstands with seat rows, striped food-stall awnings with menu boards, banners and gates, in a richer palette that is still Bash's own (materials as patterns drawn in code, no image textures). During the hold its signature moment plays: two player dots rally with micro rackets and a micro ball, the grandstand crowd's dots follow the ball, and dots queue at the food stalls. People stay dots. For the whole loop: about 4 to 5 s more of play after Confirmed (about 15 to 17 s per scene), a small pause / play button by the caption (critique F3: keyboard reachable, accessible name, pauses the whole world), and the Guardian beat line held at least about 2.2 s (critique F2). Scene data gains materials, props and a signature moment so the other scenes follow the same shape. Decide by eye whether any prop reads clearly better in Three.js (budget about 1 MB more on Home, loaded after the hero text shows; amend ADR 0003 if used). The festa de 15, wedding and convention keep their stage 7 look until tickets 63 and 64. **End by asking Antonio to review the 2.0 look before ticket 63 starts.**

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Tennis scene's solid phase is a detailed diorama: court surface and lines, net, grandstand seat rows, striped food stalls with menu boards, banners, gates; richer palette
- [ ] Rally moment: two player dots with micro rackets and a ball; grandstand dots follow the ball; queues at the stalls
- [ ] Scene data carries materials, props and the signature moment (shape reusable by the other scenes)
- [ ] Each scene plays out about 4 to 5 s longer after Confirmed
- [ ] Pause / play button by the caption: keyboard reachable, accessible name, pauses everything (F3)
- [ ] Guardian beat line holds at least about 2.2 s (F2)
- [ ] Three.js decision made by eye and recorded (ADR 0003 amended if used, within the budget, loaded after the hero text)
- [ ] Off-screen and hidden-tab pause still work; GSAP and any 3D load only with the Site Home
- [ ] `npm run build` and existing tests pass; checked in headless Chrome at 1440 and 390
- [ ] Antonio reviewed the 2.0 look
