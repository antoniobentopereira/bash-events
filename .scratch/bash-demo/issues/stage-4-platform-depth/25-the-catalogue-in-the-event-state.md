# 25: The catalogue in the event state

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 128 to 134, 137 to 140; Implementation Decisions: Platform depth (stage 4), "Event state: Packages", "Event state: Bash's Choice", "Event state: Marketplace reads", "Event state: adding features", "Event state: money", "Content research")

**What to build:** The Marketplace has a real catalogue behind it. From the research (ticket 24): 4 to 6 fictional suppliers in every category, each with 2 or 3 Packages (included items, rating, price, sinal, Payment rule) and its commission rate; 12 to 15 fictional venues closely modelled on Rio ones (type, neighbourhood, capacity, style), 2 or 3 marked as 3D Studio candidates for stage 5. Which real venue inspired each goes in a private note outside the public repo (tell Antonio where it is). Bash's Choice in every category, computed for Ana's event (fit to date, guests and area, then rating and price). New Marketplace reads: categories with supplier counts; a category's suppliers that fit the event and all of them; what the event already has in a category. "Add to event" creates a new Not booked feature; it can be removed while Not booked.

Ana's draft keeps exactly its 14 features and picks Bash's Choice everywhere except Sound (the same supplier's bigger Package); the plan stays a few thousand under the R$130k budget, so the Guardian's tip stays a saving. The current Marketplace screen keeps working on the new data (its redesign is ticket 27).

**Blocked by:** 24 (Supplier research)

**Status:** ready-for-agent

- [ ] Catalogue data for every category and the venues, no real business names
- [ ] Tests: "Bash's Choice in each category fits the event"; "a category's fitting suppliers are a subset of Show all"; "a feature added to the event starts Not booked and can be removed only while Not booked"; "the Agent's draft has 14 features and stays under budget"; "the draft picks Bash's Choice everywhere except Sound"
- [ ] Existing event state and 14-step Tour tests still pass (whatever the Choice point answers)
- [ ] The private inspiration note is not committed
- [ ] `npm test` and `npm run build` pass; the Event overview, Contracts and Wallet checked in a browser with the new names
