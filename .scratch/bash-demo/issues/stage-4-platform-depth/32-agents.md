# 32: Agents

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (story 158; Implementation Decisions: Platform depth (stage 4), "Agents")

**What to build:** Ana sees what her Agent may do and what it did. The Agents screen (from the sidebar's bottom) shows Ana's agent; its Mandate: spending limit, what it may sign, what always needs Ana; and a timeline of what it did for the draft ("Searched 48 venues, shortlisted 3, held no dates, left the choice to you"), with numbers consistent with the catalogue. It replaces a Planner screen. Static content, except where the event state already says what happened (for example contracts signed via the Mandate).

Design with Impeccable: `/impeccable shape` before building.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Agents screen with the Mandate and the timeline; no "coming soon" left on it
- [ ] Wording follows the glossary (Agent, Mandate, Agent's draft)
- [ ] Keyboard and screen reader usable; usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
