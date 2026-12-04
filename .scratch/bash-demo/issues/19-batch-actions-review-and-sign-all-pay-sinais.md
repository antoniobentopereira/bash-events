# 19: Batch actions: Review and sign all, Pay sinais

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 66, 68, 141 to 143, 150; Implementation Decisions: Platform depth (stage 4), "Contracts screens" and "Event state: money"); critique F3 in `docs/status.md`

**What to build:** Ana books and reserves everything in two moves instead of dozens.

- **Review and sign all** on Contracts opens one summary headed "Prepared by Ana's agent, signed by Ana": each Not booked feature's supplier and Package, price, sinal, Payment rule and cancellation rule, then one signature. Signing requests every one of those features. The single row actions stay.
- **Pay sinais** in the Wallet pays every sinal due with one button (only if the Wallet can cover them; otherwise it says how much is missing).

Both are event state actions, so the Next step card (ticket 18, if done) and the Tour (ticket 21) can use them. The contract drawer and the rest of the Contracts and Wallet redesign are release 4b.

Design with Impeccable: `/impeccable shape` for the summary before building; it is a dialog, so focus, Escape and return focus must work.

**Blocked by:** 14 (Packages in the event state)

**Status:** ready-for-agent

- [ ] "Review and sign all" action with a test ("after Review and sign all, every feature that was Not booked is Awaiting confirmation")
- [ ] "Pay sinais" action with tests ("Pay sinais makes every Sinal needed feature Ready"; "Pay sinais does nothing the Wallet cannot cover")
- [ ] The summary dialog lists every contract to sign with its terms and one signature; keyboard and screen reader usable
- [ ] Row actions still work; the screen keeps one filled action
- [ ] If ticket 18 is done, its Next step card triggers these actions directly
- [ ] `npm test` and `npm run build` pass; checked in a browser
