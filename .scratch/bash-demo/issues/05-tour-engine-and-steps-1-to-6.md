# 05: Tour engine and steps 1 to 6

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 50 to 65, 86 to 89; Implementation Decisions: Tour as a script, Tour route, Tour controls; Testing Decisions: Tour tests; ADR 0002)

**What to build:** A Take the tour button in the Platform's top bar resets the event to the Agent's draft and starts the Tour: a caption box fixed at the bottom with Back, Next, Play and Exit. The Tour is a fixed script of event state actions, each step naming its screen, caption, actions and whether it is a Choice point. Steps 1 to 6: (1) intro pop-up with a few lines of text (Ana asks her agent on her phone) and a Replay button; (2) Workspace home with the Agent's draft banner; (3) Event overview; (4) Choice point, venue: Next is disabled until the visitor picks Venue A, B or C in the real marketplace; (5) Choice point, the Guardian's tip: Apply and pick the smaller sound system on the real Guardian card; (6) View in Studio ("coming soon"). Back replays the script from the Agent's draft up to the previous step, reusing choices already made. Play advances every 6 seconds and waits at Choice points. Exit keeps the event state and turns the button into Continue tour, which resumes from the current step. Tour actions skip anything already done.

**Blocked by:** 03 (Marketplace and the Guardian's tip)

**Status:** ready-for-agent

- [ ] Tour script as data: screen, caption, actions, Choice point flag per step
- [ ] Caption box with Back / Next / Play / Exit; Take the tour ↔ Continue tour in the top bar
- [ ] Take the tour resets to the Agent's draft
- [ ] Choice points answered only by clicking in the real Platform screens; that click records the choice and moves the Tour on
- [ ] Back replays from the Agent's draft; Play every 6 seconds, waiting at Choice points
- [ ] Steps 1 to 6 as described, with the intro text pop-up and Replay
- [ ] Tests: "replaying the script to step n gives the same state as running it forward to step n"; "after step 5, the chosen venue and the smaller sound system are in the event state"; "running the script after manual changes (venue changed by hand) never errors"
