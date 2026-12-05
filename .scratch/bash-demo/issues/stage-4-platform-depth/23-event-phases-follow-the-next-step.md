# 23: Event phases follow the Next step

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 115, 116, 162, 178 to 182; Implementation Decisions: Platform depth (stage 4), "Event state: Event phases"); critique F17 and "Release 4b findings" in `docs/status.md`

**What to build:** The sidebar's Event phases always agree with the Next step card. Each Next step belongs to a phase (Plan: Review your Agent's draft; Book: Review and sign all, Waiting for suppliers; Pay: Fund the Wallet, Pay sinais, Choose a Payment mode, Approve payments; Run: The party is on; Wrap up: Finalise, Withdraw what's left). The Next step's phase is now, earlier phases are done, later ones later; All done marks every phase done. So exactly one phase is now: Pay while Ana funds and pays sinais, only Run on party night. Under Ask me first, a payment falling due brings the rail back to Pay until she approves (accepted). The ticket 17 rules (Plan done when every feature is requested, Book when ready, Pay when all Paid in full, two nows on party night) and their tests are replaced.

The Now pill's outline style (F23) is not here: it is in ticket 36.

**Blocked by:** None (can start immediately)

**Status:** ready-for-human (code done; only the browser walkthrough is left for Antonio)

- [x] The Event phases read follows the Next step, with tests in the glossary's words: "the Event phase now is the Next step's phase, and only one phase is now"; "while sinais are due, Pay is now"; "on party night only Run is now"; "after All done every phase is done"; "under Ask me first, a payment due makes Pay now again"
- [x] The old phase tests are removed or rewritten; the 14-step Tour tests still pass
- [ ] The sidebar (desktop and the phone sheet) shows the new markers; checked through the whole Tour in a browser, including Ask me first (not done in the agent session: no drivable browser. The opening state was checked in a headless screenshot, and a test checks the one Now against the Next step at every Tour step under every Payment mode)
- [x] Anything else showing the current phase reads the same rule
- [x] `npm test` and `npm run build` pass

**Note for ticket 34:** the Workspace home card's current Event phase (story 162) should read `nextStepPhase` or `eventPhases`, not a rule of its own.
