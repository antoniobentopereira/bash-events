# 02: Event state and booking by hand

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 13 to 28, 33 to 37, 41, 49; Implementation Decisions: Event state module, Event state actions, Feature status machine, Ana's event data, State lifetime, 3D Studio entry; Testing Decisions; ADR 0002)

**What to build:** After signing in, Ana sees her Workspace home: Sofia's festa de 15 anos highlighted as active with the banner "Drafted on Bash by Ana's agent, please review", and two greyed-out past events ("Ana's 40th birthday (2031)", "Pedro's baptism (2033)"). Opening the active event shows the Event overview: every Event feature with its supplier, price, Feature status and Payment status; how many features are Ready; a countdown to Saturday 21 April 2035 20:00; a Studio preview whose "View in Studio" opens a "coming soon" 3D Studio page; and a Guardian card (Juliana Costa, Dedicated tier). From the overview Ana can request a feature (signing its Standard contract), have the supplier confirm, and pay the sinal where one is needed, watching the Feature status move. All of this reads from one event state module (in memory), fed by placeholder data kept in its own data file, separate from the rules.

**Blocked by:** 01 (Skeleton and first release)

**Status:** ready-for-agent

- [ ] Placeholder data file: the features listed in the spec, "Venue A / B / C", "Sound: Large / Small", round prices near R$130k, no photos; which suppliers require a sinal and each supplier's Payment rule are set here
- [ ] Event state module changed only through its actions; screens read from it
- [ ] Feature status machine: Not booked → Awaiting confirmation → Ready or Sinal needed → Ready; Generator and Cleaning start Ready as "Included with venue"
- [ ] Derived values: event ready, features Ready count, countdown, today
- [ ] Workspace home and Event overview as described, bare HTML
- [ ] "View in Studio" opens a "coming soon" page
- [ ] Tests through the module's actions only, for example: "requesting a feature makes it Awaiting confirmation"; "confirming a feature without a sinal makes it Ready"; "paying a sinal makes that feature Ready"; "Included with venue features start Ready"; "the event is ready only when every feature is Ready"
