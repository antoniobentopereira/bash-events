# 20: Demo control

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 98, 164; Implementation Decisions: Platform depth (stage 4), "Demo control"); critique F14 in `docs/status.md`

**What to build:** Demo helpers are easy to find and never mistaken for the product. One small "Demo" control in the top bar holds "Jump to date" (the dates the Wallet's "move today to" buttons offer today) and "Supplier confirms". On phones it sits inside the menu. The "move today to" buttons leave the bottom of the Wallet and "Supplier confirms" leaves the Event overview. It keeps the demo stand-in look (dashed outline, "demo" tag) and is never the filled action.

Design with Impeccable: `/impeccable shape` (quick) for the control.

**Blocked by:** 17 (Event phases and the sidebar)

**Status:** ready-for-agent

- [ ] The Demo control in the top bar offers Jump to date and Supplier confirms, with the same effects as before
- [ ] The old demo buttons are gone from the Wallet and the Event overview
- [ ] On phones it is reachable from the menu
- [ ] Keyboard and screen reader usable; DESIGN.md's demo stand-in section updated
- [ ] The Tour still runs; `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
