# 28: Contract drawer and the Event overview as a status overview

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 141 to 144, 187 to 191; Implementation Decisions: Platform depth (stage 4), "Event overview" and "Contracts screens"); critique F8, F22 and the 4b list in `docs/status.md`

**What to build:** Every contract can be read in full, and booking actions live in two places only: the Next step card (all at once) and the contract drawer (one at a time).

- **Contract drawer.** Opens from a feature's name on the Event overview and from each Contracts row: parties, supplier and Package, price, sinal, Payment rule, short placeholder cancellation, change and force majeure clauses, and the signature block ("Signed by Ana Ribeiro via Ana's agent mandate, 7 Mar 2035 14:02 · Countersigned by <supplier>, 14 Mar"; only what has happened). A Not booked feature shows the unsigned Standard contract with "Sign this contract"; Sinal needed shows "Pay sinal", or "Fund the Wallet first" when the Wallet cannot cover it.
- **Event overview.** Features rows lose every booking action (no "Request and sign Standard contract" pills, no repeated "Fund the Wallet to pay the sinal" links), keeping only their badges; choosing or changing the supplier stays a Marketplace link.
- **Contracts.** Rows carry no action buttons; the intro says "you", not "Ana"; rows no longer wrap tall. Decide with Antonio whether the Payment status column stays (left open in ticket 15).
- **Sign-all dialog (F22).** The cancellation terms the contracts share are shown once, not on every card.

Design with Impeccable: `/impeccable shape` for the drawer; it is a dialog (focus, Escape, return focus).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The drawer opens from the Event overview and Contracts, shows the contract and signature block for every Feature status, and holds Sign this contract and Pay sinal / Fund the Wallet first
- [ ] The Event overview's Features rows carry no booking actions; the screen keeps one filled action
- [ ] Contracts copy and row height fixed; the shared cancellation terms appear once in the sign-all dialog
- [ ] The Demo pointer from ticket 22 (waiting for suppliers) still shows on the Next step card
- [ ] The 14-step Tour runs to the end; keyboard and screen reader usable; usable at 390
- [ ] `/impeccable document` updates DESIGN.md
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390
