# 04: Money

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 38 to 40, 42, 43, 45 to 48, 79 to 84; Implementation Decisions: Payment rules, Wallet, Payment modes, Feature status machine; Testing Decisions: money tests)

**What to build:** Ana can fund the Wallet with one deposit of the plan total, pay sinais from it, and choose a Payment mode (Automatic, Ask me first, Pay everything now). As "today" advances, payments fall due by each supplier's Payment rule and are paid, held for approval or already settled depending on the mode. After finalising, she can withdraw what is left. Bare pages print it all from the event state: a Wallet (balance, payments with amounts, due dates and Payment status, the mode picker), a contracts page (each feature's Standard contract, supplier, price, Payment rule and cancellation rule) and Financials (cost, committed vs paid, budget vs actual). Ticketing ("not used for this event") and Agents show "coming soon".

**Blocked by:** 02 (Event state and booking by hand)

**Status:** done

- [x] Payment rules: Before = all at T−7 (14 April); At the start = 21 April; After = 22 April; Split = 50% at T−7 and 50% on 22 April
- [x] Sinal is 30% of the price (a data value), paid at booking, counting toward the first payment due
- [x] Actions: fund Wallet, pay sinal draws from the balance, choose Payment mode, advance time to a date, approve payments, settle payments due, finalise, withdraw (settling payments due is `approvePayments`, which Automatic also runs)
- [x] Payment status per feature: Payment due / Up to date / Paid in full
- [x] Payment modes: Automatic pays on the due date; Ask me first keeps Payment due until approved; Pay everything now settles everything when chosen
- [x] Bare Wallet, contracts and Financials pages; Ticketing and Agents "coming soon"
- [x] Tests, for example: "paying a sinal reduces the first payment due by the sinal"; "with Automatic, advancing past a due date marks it paid"; "with Ask me first, advancing past a due date leaves it Payment due until payments are approved"; "Pay everything now leaves every feature Paid in full"; "the Wallet balance after finalising equals the deposit minus everything paid"
