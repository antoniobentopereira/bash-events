# 27: Marketplace screens

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 128 to 133, 135 to 138; Implementation Decisions: Platform depth (stage 4), "Marketplace screens")

**What to build:** Ana browses Bash's catalogue like a real marketplace. From the sidebar the Marketplace opens on category tiles ("Bar, 6 suppliers"); inside a category, the line "Showing 5 of 14 venues that fit 250 guests on 21 April in the West Zone" with "Show all", and "In your event: <supplier, Package>" at the top when the event has it. Supplier cards with photo or illustration, rating and the Bash's Choice tag (with its match reason). A supplier page with gallery, "what's included" icon chips, capacity as a small figure and Packages as side-by-side cards with "Choose" or "Add to event". From an Event feature it opens on that category. No tables here.

The Tour's venue Choice point (step 4) and the Guardian's tip (step 5, the sound supplier's smaller Package) still work and ring the right targets.

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** 25 (The catalogue in the event state), 26 (Visuals)

**Status:** ready-for-agent

- [ ] Category tiles, the filtered category view with Show all, "In your event", supplier cards, supplier page with Packages
- [ ] Choose replaces the feature's choice (while it can still be chosen); Add to event adds a Not booked feature; removing it works while Not booked
- [ ] Tour steps 4 and 5 ring their targets and run to the end; Back keeps the choices
- [ ] Keyboard and screen reader usable; usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
