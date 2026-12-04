# 14: Packages in the event state

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 132 to 134; Implementation Decisions: Platform depth (stage 4), "Event state: Packages" and "Event state: Bash's Choice"); `GLOSSARY.md` (Package, Bash's Choice)

**What to build:** An Event feature's choice is a supplier and one of its Packages, everywhere in the Platform. This makes the rest of stage 4 easy: later tickets add the commission rate, the real catalogue and the Marketplace on top of it.

The placeholder data is reshaped: each current supplier gets one Package (venues: one Rental package), and Sound becomes **one supplier with two Packages**, a bigger one (the Agent's draft, "the Agent played safe on size") and a smaller one (Bash's Choice). Price, sinal and Payment rule belong to the Package. Applying the Guardian's tip keeps the sound supplier and switches to its smaller Package. Bash's Choice names a supplier and a Package. Real names and the full catalogue come in release 4b.

The current marketplace screen shows each supplier's Packages as simple cards with a Choose action per Package; its full redesign is in 4b. No other screen should look broken.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The event state stores a supplier and a Package per Event feature; choosing replaces the previous choice everywhere (Event overview, Contracts, Wallet, Guests, Financials)
- [ ] Price, sinal and Payment rule come from the chosen Package; the plan total, payments and Wallet rules work as before
- [ ] Sound is one supplier with two Packages; the Agent's draft picks the bigger one; Bash's Choice is the smaller one
- [ ] Applying the Guardian's tip leaves the sound supplier unchanged and picks its smaller Package; the saving shows as before
- [ ] Choosing is still locked once a feature is requested
- [ ] The marketplace screen lists each supplier with its Packages and a Choose per Package; the Tour's venue and sound Choice points still work
- [ ] Tests at the event state seam updated and added in the glossary's words (e.g. "choosing a supplier and Package replaces the previous choice", "applying the Guardian's tip leaves the sound supplier unchanged and picks its smaller Package"); the Tour tests still pass
- [ ] `npm test` and `npm run build` pass
