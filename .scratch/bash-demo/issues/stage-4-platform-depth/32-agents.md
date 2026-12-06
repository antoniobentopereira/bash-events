# 32: Agents

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (story 158; Implementation Decisions: Platform depth (stage 4), "Agents")

**What to build:** Ana sees what her Agent may do and what it did. The Agents screen (from the sidebar's bottom) shows Ana's agent; its Mandate: spending limit, what it may sign, what always needs Ana; and a timeline of what it did for the draft ("Searched 48 venues, shortlisted 3, held no dates, left the choice to you"), with numbers consistent with the catalogue. It replaces a Planner screen. Static content, except where the event state already says what happened (for example contracts signed via the Mandate).

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Agents screen with the Mandate and the timeline; no "coming soon" left on it
- [x] Wording follows the glossary (Agent, Mandate, Agent's draft)
- [x] Keyboard and screen reader usable; usable at 390
- [x] `/impeccable document` updates DESIGN.md
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390

## Comments

**Done (2026-12-05).** `/impeccable shape` with Antonio decided: the Mandate as a card beside the timeline (first on phones); the Mandate as proposed (limit R$130.000, Ana's budget; it may search, draft, ask suppliers if the date is free without holding it, sign Standard contracts within the limit once Ana approves; always needs Ana: the venue, anything over the limit, non-Standard contracts, paying, cancelling, withdrawing); the timeline adds one entry per day contracts are signed via the Mandate. The draft's numbers come from the catalogue: 14 venues searched, 5 fit, 3 shortlisted (Bash's Choice ranking, `venueShortlist` in the event state), 46 suppliers in 10 categories, R$126.500, R$3.500 under budget. Open edge: if Ana adds features and signs past R$130.000, the signed entry still says "via the Mandate" (the Demo has no over-limit path yet).
