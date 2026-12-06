# 29: Wallet redesign

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 148 to 150; Implementation Decisions: Platform depth (stage 4), "Wallet screen"); critique F2, F5, F9, F11 and the 4b list in `docs/status.md`

**What to build:** The Wallet's schedule is easy to read and moving money feels deliberate.

- Payments grouped by feature, one line each, expandable to its payments; one status column, so a "Scheduled" sinal never sits beside a red "Payment due" badge (F2, F9).
- Fund the Wallet opens a summary (amount, what it covers, the escrow line: the money stays in Ana's Wallet until a payment goes out) and a mock Pix QR that turns to "Paid" after a moment, then the balance updates (F5). The Next step card's Fund and the Tour's Fund Action point (step 9) go through the same summary; the Action point passes once it is paid.
- The Withdraw panel collapses to one line when nothing is free to withdraw, and has one heading (F11).

Design with Impeccable: `/impeccable shape` before building; the summary is a dialog (focus, Escape, return focus).

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Grouped, expandable rows with one status column, for every Payment status including Included and the quiet dash
- [x] Pix summary and QR for every Fund button; reduced motion shows "Paid" without animation
- [x] Withdraw panel collapsed at R$0 free, one heading
- [x] Tour step 9 waits for the Pix summary and moves on after "Paid"; the 14-step Tour runs to the end with each Payment mode
- [x] Keyboard and screen reader usable; usable at 390
- [x] `/impeccable document` updates DESIGN.md
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390

## Comments

**2026-12-05, done.** `/impeccable shape` with Antonio chose: summary first, then "Pay with Pix" shows the QR (Paid after about 2 s, the dialog closes itself and only then funds the Wallet); feature lines show Next payment and Paid of total; Withdraw at R$0 free is one line with "Withdraw anyway" (and a Cancel to fold it back). New event state reads `paymentState`, `nextPayment`, `fundingBreakdown` (tested). Components: `src/platform/FundWalletDialog.tsx`, `PaymentsTable.tsx`, `PixCode.tsx`. Checked in headless Chrome at 1440 and 390; the 14-step Tour ran to the end with each Payment mode. Left as is: the contract drawer's "Fund the Wallet first" stays a link to the Wallet (it navigates, it is not a Fund button); the waiting dot is still (DESIGN.md allows only two looping motions). Not checked: a real screen reader.
