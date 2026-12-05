# 31: Guests and run sheet

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 155 to 157; Implementation Decisions: Platform depth (stage 4), "Guests and run sheet"); critique F24 in `docs/status.md`

**What to build:** Ana sees her guests before the party and a calm, controlled party night. Static data, not event state, except the chosen suppliers' names. Before the party: 250 generated guests with RSVP (Confirmed / Pending / Declined) and table number, with the search input and filter pills from DESIGN.md. Party night: check-in progress, the run sheet with a "now" marker, the ice alert as a timeline (reported, ops centre acts, solved, Ana told). After the party: no stale "tonight" copy (F24). Tour step 13 still works here.

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Guest list with search and filter pills (trailing X), fast with 250 rows
- [ ] Party night view: check-in progress, run sheet with "now" marker, alert timeline naming the chosen suppliers
- [ ] Copy right before, on and after party day
- [ ] Tour step 13 runs; keyboard and screen reader usable; usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
