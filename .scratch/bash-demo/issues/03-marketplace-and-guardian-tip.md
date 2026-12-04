# 03: Marketplace and the Guardian's tip

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 20, 26, 29 to 32, 63, 64, 85; Implementation Decisions: Event state actions, Guardian's tip)

**What to build:** On the Event overview, Ana clicks the venue and opens a bare venue marketplace listing Venue A, B and C with capacity, price and what each includes; picking one replaces the venue everywhere in the Platform. Every other Event feature opens the same marketplace pattern for its category. The Guardian card shows the tip "the sound system is too big; reducing it won't hurt the experience and frees budget for decoration" with an Apply button; Apply leads to picking the smaller sound system, which lowers the plan total and shows the savings against the R$130k budget. No other feature changes.

**Blocked by:** 02 (Event state and booking by hand)

**Status:** ready-for-agent

- [ ] Choose supplier action; the chosen supplier shows on the Event overview and every other screen that names it
- [ ] Bare marketplace page per feature category, venue first
- [ ] Guardian card tip with Apply → smaller sound system
- [ ] Derived values: plan total and savings against the budget
- [ ] Tests: "choosing Venue B makes Venue B the venue"; "applying the Guardian's tip and picking the smaller sound system lowers the plan total by the price difference and changes no other feature"
