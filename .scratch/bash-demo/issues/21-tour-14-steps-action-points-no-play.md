# 21: Tour: 14 steps, Action points, no Play

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 53, 54, 66, 68, 168 to 171; Implementation Decisions: "Tour controls", "Tour route (14 steps since stage 4)", Platform depth (stage 4) "Tour script"); `GLOSSARY.md` (Tour, Choice point, Action point)

**What to build:** The visitor does what Ana does. The Tour grows to 14 steps:

(1) Intro clip; (2) Workspace home (narration); (3) Event overview, pointing at the Next step card and the sidebar's Event phases; (4) Choice point: venue (also ends "Review your Agent's draft"); (5) Choice point: Guardian's tip (the sound supplier's smaller Package); (6) View in Studio; (7) **Action point: Review and sign all**; (8) days pass and suppliers confirm; (9) **Action point: fund the Wallet**; (10) **Action point: pay sinais**; (11) Choice point: payment mode; (12) "6 weeks later" to the party night, with an **Action point: Approve payments** under Ask me first; (13) party night; (14) finalise and "Explore Bash yourself".

At a Choice point or Action point, Next is disabled until the visitor acts in the real screen (or the state already shows it done, so the Tour never gets stuck). After the visitor acts, a short confirmation shows (about 0.6 s, e.g. "Venue chosen: ...", "Contracts signed") and the Tour moves on by itself. Choice points say "Choice point"; Action points say "Your turn". The → and ← keys work as Next and Back (not while typing in a field).

**Play is removed** (moved here from release 4c by Antonio's approval): the button, its timer and its auto-press of Approve payments, from the code, tests, spec and glossary. The spotlight, callout and glide stay in 4c; the time jump animation stays in 4c (here step 12 keeps the "6 weeks later" message).

**Blocked by:** 18 (Next step and the Event overview layout), 19 (Batch actions: Review and sign all, Pay sinais)

**Status:** ready-for-agent

- [ ] The Tour script has 14 steps with Choice points and Action points as above; Back and Continue tour still replay correctly
- [ ] Action points hold Next until done and pass when the state already shows them done; the confirmation shows and the Tour advances by itself
- [ ] "Your turn" vs "Choice point" in the caption; the ring shows on Action point targets too
- [ ] Arrow keys move the Tour; they do nothing while focus is in a text field or a dialog
- [ ] Play is gone from the UI, code, tests, `docs/spec.md` and `GLOSSARY.md` (check nothing still mentions it except as history)
- [ ] Tests: "an Action point holds the Tour until its action is done, and passes if the state already shows it done"; "replaying to step n gives the same state as running forward to step n" for all 14 steps; "the 14-step Tour runs to the end whatever the Choice point answers"; existing step-number tests renumbered
- [ ] Claude clicks through the whole Tour in a browser with each Payment mode
- [ ] `npm test` and `npm run build` pass
