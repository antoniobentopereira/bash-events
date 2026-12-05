# 18: Next step and the Event overview layout

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 122 to 127; Implementation Decisions: Platform depth (stage 4), "Event state: Next step", "Event overview", "Info popovers"); `GLOSSARY.md` (Next step); critique F12 and F17 in `docs/status.md`

**What to build:** Ana always knows her next move. The Event overview opens with:

- a **vitals strip**: countdown, readiness (features Ready), plan versus budget, Payment mode;
- a **Next step card** with one action, read from the event state, in order: Review your Agent's draft → Review and sign all → Waiting for suppliers (with the expected date) → Fund the Wallet → Pay sinais → Choose a Payment mode → Approve payments (Ask me first only) → The party is on (run sheet) → Finalise → Withdraw what's left (only while money is left; it opens the Wallet's withdraw panel) → All done (ratings);
- the **Features** list above the fold on a desktop screen.

A new event state action, **Looks good**, ends "Review your Agent's draft"; it is a button on the draft banner, and choosing the venue in the Tour ends the review too (ticket 21 wires the Tour). Where a step's action does not exist yet (Review and sign all, Pay sinais come in ticket 19), the card links to the screen where it happens.

Small **info popovers** explain sinal, Payment rule, Payment mode and the named Guardian wherever those terms appear on the Event overview; build them as one reusable piece so later screens use the same.

Design with Impeccable: `/impeccable shape` for the new Event overview before building, `layout` while building; record the vitals strip, Next step card and popover in DESIGN.md.

**Blocked by:** 17 (Event phases and the sidebar)

**Status:** ready-for-agent

- [ ] Next step read and "Looks good" action, with tests (e.g. "the Next step after Looks good is Review and sign all", "Approve payments is a Next step only under Ask me first", "the last Next step is All done")
- [ ] The Next step card shows the current step with one action (or a link / a waiting note) and is the screen's one filled action
- [ ] Vitals strip and Features above the fold at 1440 wide; usable at 390
- [ ] Info popovers work by mouse, keyboard and touch, and are announced to screen readers
- [ ] Impeccable `shape` ran first; DESIGN.md updated
- [ ] The Tour still runs; `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
