# Status

**Last updated:** 2026-12-02 (stages 0 and 1 done, before any code)
**Deadline:** Friday 4 December 2026, 23:59 (Brasília time)

## Now

Stage 1 done: product grill, glossary, spec (`docs/spec.md`), planning grill, ADRs 0001 and 0002. Next step: stage 2, the tracer bullet. Open it with `grill-with-docs`, then `to-tickets` for stage 2 only.

## Funnel

Work top to bottom, one stage at a time. Build order is a tracer bullet: a rough end-to-end path first, then depth and design in rounds, Platform and Tour before the Site pages, so there is always something complete to submit. Every stage opens with a grill; tickets are made only for the current stage.

- [x] **0. Setup.** Project folder, founding document, `CLAUDE.md`, `docs/status.md`, `docs/bash-summary.md`, `setup-matt-pocock-skills`.
- [x] **1. Product grill and planning.** Product and Tour decisions, glossary, spec, build order, stack, ADRs. No tickets.
- [ ] **2. Tracer bullet.** Create the Vite + React + TypeScript project (ADR 0001); set up the release to mysite (`docs/release-to-mysite.md`) and go live at `antoniobento.me/bash/` from day one; build a rough end-to-end path: Home → Open Bash → sign-in → Workspace home → Event overview → all 13 Tour steps running on the event state (ADR 0002), with tests.
- [ ] **3. Design.** Short design grill (Antonio's reference sites, colours, type, feel), then a styling pass over what exists. **Reminder: Antonio will use other skills to get cool components; bring this up when the stage starts.**
- [ ] **4. Platform depth.** Every screen real or "coming soon"; marketplace, contracts, Wallet, run sheet, Financials; intro clip and time jump animation.
- [ ] **5. 3D Studio (minimum).** The chosen venue in 3D with stage, bar, tables and dance floor, day / night, orbit camera, reading the event state; opened from the Studio preview.
- [ ] **6. Site pages.** Grill the content, then build Home, How it works, Pricing, Our story and For agents.
- [ ] **7. Polish and publish.** Review, mobile check, connection note for `mysite`, final release.
- [ ] **8. Submission.** Link (open to anyone), list of AI tools, process video (made elsewhere by Antonio), submitted before the deadline.

## Planning decisions

- **Desktop-first.** The Site is responsive; the Platform, Tour and 3D Studio are designed for desktop and only need to be usable on mobile.
- **Slug:** `bash` (`antoniobento.me/bash/`).
- **Stack:** Vite + React + TypeScript, Vitest (ADR 0001).
- **Scope priority if time runs short:** the Tour and Platform first, then the 3D Studio, then the Site pages (How it works folds into Home, For agents is cut first).

## Stage 1 decisions

**Site.** Several pages behind a navigation bar: Home · How it works · Pricing · Our story · For agents, plus an "Open Bash" button. Written in the present tense of 2035; Our story holds the 2027 → 2035 timeline. If time runs short, How it works becomes a Home section and For agents is cut first. Page contents are grilled in stage 6.

**Sign-in.** "Open Bash" leads to a minimal fake sign-in: "Sign in as Ana / Organiser" (and later "Sign in as Marcos / Supplier" if the Supplier view is built). The choice opens that role view of the Platform.

**Platform.** Only the organiser view. Event-centric: Ana's home lists her events and highlights the active one. Every module from the founding document has a place; where and how is grilled in stage 4. The Event overview shows all Event features (each changeable), the Studio preview ("View in Studio", the main way into the 3D Studio), the Guardian card and a countdown. A small "today" date is always shown. The Guardian card shows tips, a chat and a call button.

**Event features.** Feature status: Not booked → Awaiting confirmation → (Sinal needed) → Ready. Ana requests a feature and signs Bash's standard contract for that supplier type; the supplier's confirmation countersigns; some suppliers then require a sinal, and paying it makes the feature Ready. No timed holds. Cancellation follows each contract. Payment status is separate: Payment due / Up to date / Paid in full, following each supplier's payment rule. The event is ready when every feature is Ready.

**Tour.** Only Ana's story. A **Take the tour** button lives in the Platform. Controls: caption with Back / Next, Play that pauses at Choice points, Exit at any time (keeps the Tour's state, shows "Continue tour"), and "Explore Bash yourself" at the end. Choices carry through to later screens; the route never branches. Route:
1. Intro clip pop-up (with a replay button): Ana has the idea and asks her agent on her phone. How it is made is decided in stage 4.
2. Workspace home: the 15 anos is active, with "Drafted on Bash by Ana's agent, please review".
3. Event overview: features, Studio preview, Guardian card, countdown.
4. Choice point, venue (forced): click the venue → venue marketplace → pick one of 3. Other features can be changed but it is not required.
5. Choice point, the Guardian's tip: "the sound system is too big; reducing it won't hurt the experience and frees budget for decoration" → Apply → pick a smaller sound system.
6. "View in Studio" (coming soon until stage 5).
7. Ana requests all features, signing contracts where needed → Awaiting confirmation.
8. Days pass; suppliers confirm → some Ready, some Sinal needed.
9. Ana pays the sinais → every feature Ready.
10. Choice point, payments: Automatic / Ask me first / Pay everything now.
11. Event ready → time jump animation (days passing, sun rising and setting, countdown to zero).
12. Party night: run sheet, QR check-in, a live alert handled by the ops centre.
13. Finalise: final payments, ratings, Financials summary → "Explore Bash yourself".

**Ana's event.** Sofia's festa de 15 anos, 250 guests, Barra da Tijuca, budget R$130k, Saturday 21 April 2035, 20:00 to 03:00; the Tour opens on Wednesday 7 March 2035. Guardian: one named person (e.g. Juliana Costa), Dedicated tier, with the ops centre on the night. Features: Venue (3 options), Buffet, Bar, DJ 1, DJ 2, Sound (the one the Guardian flags), Lighting, Decoration, Cake and sweets, Photographer, Security (3 people), Ceremonialist, Generator and Cleaning (both "Included with venue", already Ready). Workspace home also shows two past events: "Ana's 40th birthday (2031)" and "Pedro's baptism (2033)". Supplier names, prices and photos are made in stage 4.

**Language.** English UI and Site; Brazilian reality kept (R$, Pix, sinal, festa de 15 anos, notas fiscais, Brazilian supplier names).

## Ideas to develop when we get there

- **Supplier view (future, if time allows).** A second role view of the Platform for suppliers (e.g. Marcos, the AV supplier). Not in the funnel.

## Open questions

- How the intro clip is made (stage 4).
- 3D details beyond the minimum (stage 5; react-three-fiber per ADR 0001).
