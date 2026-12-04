# 11: Tour restyle

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 99 to 101; Implementation Decisions: Design system (stage 3), Tour); `DESIGN.md`

**What to build:** The Tour looks like a narrator, distinct from the Platform, and at each Choice point the visitor instantly sees what to click.

**Blocked by:** 09 (Platform shell and core components)

**Status:** ready-for-agent

- [ ] Caption box on night blue with white text, fixed at the bottom; Next is the red filled pill; Back, Play / Pause and Exit are ghost buttons; the step progress and the "waiting for your choice" hint are readable
- [ ] Intro clip pop-up on the same night blue surface, with Replay
- [ ] The "6 weeks later" message restyled to match
- [ ] At each Choice point, the element to click gets a red pill ring with a gentle pulse: the venue (opening the venue marketplace) and its options, the Guardian card's Apply and the Sound options, the Wallet's Payment mode picker; the ring goes away once the choice is made
- [ ] The pulse stops with `prefers-reduced-motion` (the ring stays)
- [ ] The Take the tour / Continue tour button in the top bar matches the shell
- [ ] `npm test` passes (77 tests); no behaviour changes to the Tour
