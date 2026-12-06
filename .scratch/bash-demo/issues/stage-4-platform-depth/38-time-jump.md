# 38: Time jump

**Stage:** 4 (Platform depth), release 4c

**Spec:** `docs/spec.md` (stories 172 to 174 and 200 to 203; Implementation Decisions: Platform depth (stage 4), "Time jump (release 4c)"; Money and Tour rules: Payment modes; Tour route step 12; Testing: "Release 4c keeps both seams"); "Release 4c (grill, 2026-12-06)" in `docs/status.md`

**What to build:** Step 12's plain message becomes a coded full-screen overlay of about 6 s: the date runs from 14 March to 21 April, a sun and moon arc cycles, the countdown drops to zero, and it lands on party night. Under Ask me first it stops on each date payments fall due, read from the event state: 14 April (a week before: "Before" payments and the first half of "Split") and the morning of 21 April ("At the start" payments). At each stop "today" is that date, so the Wallet shows those payments as due today, never past-dated (closes critique 4b F21); the Approve payments Action point waits ("Your turn"), the sidebar's Pay is now, and the jump resumes after approval. Under Automatic and Pay everything now it never stops. Skip lands on the next stop, or on party night; instant under reduced motion. The overlay is a dialog: focus moves into it and comes back, Escape skips, and its date and stops are announced as live text (critique 4a F26, audit B4). No Wallet balance ticker.

Event state: a read of the dates between today and the party on which payments fall due (the stops). Tour script: step 12 advances stop by stop under Ask me first, holding on the Action point at each; Back and replays keep the approvals.

Design with Impeccable: `/impeccable shape` for the overlay, `animate` for the arc and date.

**Blocked by:** 37 (Tour as a guide)

**Status:** ready-for-agent

- [ ] Test (event state): the stop dates are 14 April and 21 April under Ask me first, none under Automatic and Pay everything now
- [ ] Test (Tour script): the Tour runs to the end under each Payment mode, approving at each stop under Ask me first
- [ ] At each stop the Wallet shows the payments as due today, the Next step is Approve payments, Pay is now; the jump resumes after approval
- [ ] Skip, Escape and reduced motion work; focus moves in and back; date and stops are announced
- [ ] Usable at 390 (nothing the visitor must tap is covered)
- [ ] DESIGN.md updated
- [ ] `npm test` and `npm run build` pass; checked in a browser with each Payment mode
