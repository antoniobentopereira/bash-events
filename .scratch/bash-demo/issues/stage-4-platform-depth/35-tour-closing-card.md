# 35: Tour closing card

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 192 to 195; Implementation Decisions: Platform depth (stage 4), "Tour script", Tour route step 14); critique F16 in `docs/status.md`

**What to build:** The Tour ends on the party, not on a ledger. The Tour keeps 14 steps; step 14 stays on Financials, ending on the commission line. After Next on step 14 the caption becomes a closing card (not a 15th step): the party in numbers (250 guests, 14 suppliers paid, how far under budget, ratings given, read from the event state); three things to try (take the tour again and choose differently; talk to Juliana in the Guardian panel; see what Ana's agent did in Agents); "Explore Bash yourself" (filled) and "Back to the Site" (ghost).

Design with Impeccable: `/impeccable shape` for the card.

**Blocked by:** 30 (Financials redesign), 32 (Agents), 33 (Guardian panel and the tip's Kept status)

**Status:** done

- [x] After step 14, Next (and →) shows the closing card; Back returns to step 14
- [x] Numbers come from the event state and match Financials for every Choice point answer
- [x] The three links work (take the tour again restarts from the Agent's draft; the panel opens; Agents opens) and close the Tour
- [x] Focus moves to the card; keyboard and screen reader usable; usable at 390
- [x] DESIGN.md updated by hand (`/impeccable document` and the sidecar refresh wait for ticket 36)
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
