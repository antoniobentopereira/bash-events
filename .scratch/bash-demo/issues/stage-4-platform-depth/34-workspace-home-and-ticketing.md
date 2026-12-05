# 34: Workspace home and Ticketing

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 161 to 163; Implementation Decisions: Platform depth (stage 4), "Workspace home", "Ticketing")

**What to build:** Ana's home tells her where things stand, and Ticketing is a finished state, not a dead end. Workspace home: the active event card with the chosen venue's photo, the countdown and the current Event phase; past events with cover photo, date, guests and total; "Plan it again" opens a "coming soon" note. Ticketing: a polished "not used for this private event" state, two lines and a small preview image. The Tour's step 2 (the Agent's draft banner) still works.

**Blocked by:** 26 (Visuals)

**Status:** ready-for-agent

- [ ] The active event card follows the chosen venue and the current Event phase
- [ ] Past events with cover photos; "Plan it again" coming-soon note
- [ ] Ticketing state with its preview image
- [ ] Tour step 2 runs; keyboard and screen reader usable; usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
