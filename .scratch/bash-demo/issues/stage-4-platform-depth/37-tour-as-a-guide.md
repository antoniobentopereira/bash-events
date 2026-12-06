# 37: Tour as a guide

**Stage:** 4 (Platform depth), release 4c

**Spec:** `docs/spec.md` (stories 165 to 167 and 197 to 199; Implementation Decisions: Platform depth (stage 4), "Tour as a guide (release 4c)"); "Release 4c (grill, 2026-12-06)" in `docs/status.md`

**What to build:** The Tour points at one thing at a time. On each step the page scrolls smoothly to the step's target, a spotlight dims everything else, the target keeps the highlight ring, and the caption is a callout beside the target that glides to the next step's target. Each Tour step names its target or none; a step with no single target (step 2's narration, the closing card) shows the caption centred with no spotlight. Choice points say "Choice point", Action points "Your turn", as now. On phones (under 900px) the caption stays at the bottom. The caption never covers its target or the focused element, at 1440 or 390 (critique 4a F18, audit B7): it moves to the other side, or the page scrolls. Screen changes the code makes (the Tour's Next and Back, `navigate()`) use the same native View Transition as clicks, so the glide and the new screen read as one motion. Reduced motion: no smooth scroll, glide or transition, instant steps, the ring stays.

Design with Impeccable: `/impeccable shape` for the spotlight and callout first, `animate` for the glide.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Every one of the 14 steps either spotlights a named target with the callout beside it, or shows a centred caption with no spotlight
- [ ] The callout glides between targets on the same screen and across screen changes (View Transition for code-driven moves)
- [ ] The caption never covers its target or the focused element at 1440 and 390; phones keep it at the bottom
- [ ] Reduced motion: instant, the ring stays
- [ ] The Action point and Choice point behaviour (wait, confirmation, auto-advance, arrow keys) is unchanged; existing tests pass
- [ ] DESIGN.md updated (caption, spotlight, motion)
- [ ] `npm test` and `npm run build` pass; whole Tour clicked through in a browser at 1440 and 390
