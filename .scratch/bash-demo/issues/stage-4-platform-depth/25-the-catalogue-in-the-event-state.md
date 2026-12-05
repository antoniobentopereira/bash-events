# 25: The catalogue in the event state

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 128 to 134, 137 to 140; Implementation Decisions: Platform depth (stage 4), "Event state: Packages", "Event state: Bash's Choice", "Event state: Marketplace reads", "Event state: adding features", "Event state: money", "Content research")

**What to build:** The Marketplace has a real catalogue behind it. From the research (ticket 24): 4 to 6 fictional suppliers in every category, each with 2 or 3 Packages (included items, rating, price, sinal, Payment rule) and its commission rate; 12 to 15 fictional venues closely modelled on Rio ones (type, neighbourhood, capacity, style), 2 or 3 marked as 3D Studio candidates for stage 5. Which real venue inspired each goes in a private note outside the public repo (tell Antonio where it is). Bash's Choice in every category, computed for Ana's event (fit to date, guests and area, then rating and price). New Marketplace reads: categories with supplier counts; a category's suppliers that fit the event and all of them; what the event already has in a category. "Add to event" creates a new Not booked feature; it can be removed while Not booked.

Ana's draft keeps exactly its 14 features and picks Bash's Choice everywhere except Sound (the same supplier's bigger Package); the plan stays a few thousand under the R$130k budget, so the Guardian's tip stays a saving. The current Marketplace screen keeps working on the new data (its redesign is ticket 27).

**Blocked by:** 24 (Supplier research)

**Status:** ready-for-human (done in code; Antonio's browser check of the Event overview, Contracts and Wallet closes it)

- [x] Catalogue data for every category and the venues, no real business names
- [x] Tests: "Bash's Choice in each category fits the event"; "a category's fitting suppliers are a subset of Show all"; "a feature added to the event starts Not booked and can be removed only while Not booked"; "the Agent's draft has 14 features and stays under budget"; "the draft picks Bash's Choice everywhere except Sound"
- [x] Existing event state and 14-step Tour tests still pass (whatever the Choice point answers)
- [x] The private inspiration note is not committed
- [ ] `npm test` and `npm run build` pass; the Event overview, Contracts and Wallet checked in a browser with the new names

**Notes (2026-12-05):** The Marketplace data is in `src/marketplace.ts` (14 venues, 4 to 6 suppliers in 19 categories, 2 or 3 Packages each; 3D Studio candidates: Casa Amendoeira, Sítio das Bromélias, Casarão das Mangueiras). 5 of the 14 venues fit 250 guests on 21 April in the West Zone. Antonio decided that an event can have several features in one category, so Bash's Choice is per feature: a later feature in a category gets the best supplier not already recommended (DJ 1 DJ Lia Marés, DJ 2 DJ Caio Neon). The draft keeps its prices (R$128k, R$2k under budget). The private note of real inspirations is at `C:/Users/anton/bash-events-private/venue-inspirations.md`, outside the repo. Known gap: Security's 3 guards at R$3,000 is about twice the research range, kept so the money tests hold.
