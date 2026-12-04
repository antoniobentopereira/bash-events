# 17: Event phases and the sidebar

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 115 to 121; Implementation Decisions: Platform depth (stage 4), "Event state: Event phases" and "Navigation"); `GLOSSARY.md` (Event phase)

**What to build:** The Platform follows the life of Ana's event. A left sidebar, scoped to the active event, replaces the module bar:

- Top: "All events" (back to Workspace home), then the event name and the countdown.
- Middle: the modules grouped by Event phase, each phase marked done, now or later from the event state: **Plan** (Event overview, Marketplace, 3D Studio) → **Book** (Contracts) → **Pay** (Wallet) → **Run** (Guests and run sheet) → **Wrap up** (Financials). Until the Marketplace module exists (4b), its item opens the current marketplace for the venue.
- Bottom: Agents, Ticketing, and Juliana's avatar. Until the Guardian panel exists (4b), the avatar takes Ana to the Guardian card on the Event overview.
- Phones: a menu button in the top bar opens the same sidebar as a sheet.

Phase rules (event state reads): Plan is done when every feature is requested; Book when the event is ready; Pay when every feature with a price is Paid in full; Run is now on party day; Wrap up is now after the party and done when finalised and withdrawn. "Now" is the earliest phase not done; Pay can be done before Run.

Screen changes use the browser's native View Transitions (no library) and content eases in; everything is instant under reduced motion.

Design with Impeccable: `/impeccable shape` for the sidebar before building, `layout` while building; record the sidebar in DESIGN.md.

**Blocked by:** 15 (Payment status from the request on, and Included)

**Status:** ready-for-agent

- [ ] Event phase reads with tests (e.g. "Plan is done once every feature is requested", "Pay can be done before Run with Pay everything now", "Wrap up is done once finalised and withdrawn")
- [ ] The sidebar replaces the module bar on every Platform screen, with the phase markers, current page, "All events", event name and countdown, and the bottom items
- [ ] No dead ends: Marketplace and the Guardian avatar go somewhere real until their 4b screens exist
- [ ] Phones: the menu button opens the sidebar as a sheet (focus stays inside, Escape closes, focus returns)
- [ ] View Transitions between Platform screens; instant under reduced motion
- [ ] Keyboard and screen reader: the sidebar is a labelled navigation, the current page is marked, phase markers have text, not only colour
- [ ] Impeccable `shape` ran first; DESIGN.md records the sidebar
- [ ] The Tour still runs (its targets may move; fix any that break)
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390 wide
