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

**Status:** done

- [x] The drawer opens from the Event overview and Contracts, shows the contract and signature block for every Feature status, and holds Sign this contract and Pay sinal / Fund the Wallet first
- [x] The Event overview's Features rows carry no booking actions; the screen keeps one filled action
- [x] Contracts copy and row height fixed; the shared cancellation terms appear once in the sign-all dialog
- [x] The Demo pointer from ticket 22 (waiting for suppliers) still shows on the Next step card
- [x] The 14-step Tour runs to the end; keyboard and screen reader usable; usable at 390
- [x] `/impeccable document` updates DESIGN.md
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390

## Comments

**2026-12-05, done.** `/impeccable shape` with Antonio: side panel from the right (full screen on phones), Contracts drops the Payment status column (and the Cancellation column; the Payment rule shows its short name), signatures show dates only (the event state now records `signedOn` and `countersignedOn`, tested). Built `src/platform/ContractDrawer.tsx` (feature name opens it on the Event overview and Contracts; focus starts on Close, Escape and backdrop close, focus returns to the name; Sign this contract with a ghost Change supplier, Pay sinal, or Fund the Wallet first; it stays open after an action). Event overview Features rows have no booking actions; Contracts rows are one line, no buttons, intro and Signed column say "you"; the sign-all dialog shows the shared cancellation terms once. Placeholder Changes and Force majeure clauses are in `CONTRACT_CLAUSES` (`src/data.ts`). DESIGN.md and the spec updated. 163 tests and the build pass; checked in headless Chrome at 1440 and 390 (every Feature status, Included with venue, focus return, no sideways overflow in the drawer) and the 14-step Tour ran to the end. The ticket 22 demo pointer on the Next step card is untouched. Not checked: a real screen reader, Safari / Firefox.
