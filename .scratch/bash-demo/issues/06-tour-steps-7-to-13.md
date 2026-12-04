# 06: Tour steps 7 to 13

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 66 to 74, 79 to 84; Implementation Decisions: Tour route, Tour controls, Tour dates, Payment modes, Wallet; Testing Decisions: Tour tests; Further Notes: Stage 2)

**What to build:** The rest of Ana's story, on the same Tour engine: (7) Ana requests all features, signing their Standard contracts → Awaiting confirmation; (8) "today" moves to Wednesday 14 March and suppliers confirm → some Ready, some Sinal needed; (9) Ana funds the Wallet with the plan total and pays the sinais → every feature Ready; (10) Choice point, Payment mode, picked in the real Wallet; (11) event ready → a plain "6 weeks later" message moves "today" to Saturday 21 April 20:00, with one "Approve payments" moment if Ask me first was chosen; (12) party night: run sheet, QR check-in count and a live alert handled by the Ops centre, as static text; (13) finalise on Sunday 22 April: final payments, static ratings, Financials summary, and an "Explore Bash yourself" button that ends the Tour. The visitor's venue, sound system and Payment mode show on every later screen.

**Blocked by:** 04 (Money), 05 (Tour engine and steps 1 to 6)

**Status:** done

- [x] Steps 7 to 13 as described, each skipping anything already done
- [x] "Approve payments" moment only when the Payment mode is Ask me first; Play clicks it after the usual pause
- [x] Party night and ratings are static text; money and choices come from the event state
- [x] "Explore Bash yourself" ends the Tour and leaves the Platform as the Tour left it
- [x] Tests: "every step from start to finish runs without error for every combination of Choice point answers"; "after step 10, the chosen venue and sound system are in every feature's contract and the chosen Payment mode is set"; "after step 13, every feature with a price is Paid in full (Included with venue stays Up to date) and the event is finalised"; "running the script after manual changes (a feature requested by hand) never errors"
