# Status

**Last updated:** 2026-12-02 (stage 1 grill done, before any code)
**Deadline:** Friday 4 December 2026, 23:59 (Brasília time)

## Now

Stage 1 grill and spec done. Spec: `.scratch/stage-1-product-and-demo/spec.md` (ready-for-agent). Next step: `to-tickets` on that spec, or move to stage 2 (design system grill) first.

## Funnel

Work top to bottom, one stage at a time. From stage 1 onward, each stage follows grill (when useful) → spec → tickets → implement.

- [x] **0. Setup.** Project folder, founding document in `docs/`, `CLAUDE.md`, `docs/status.md`, `docs/bash-summary.md`, `setup-matt-pocock-skills`.
- [ ] **1. Product and demo grill.** `grill-with-docs` on what the site and the platform show, the list of platform screens, and the Tour. Output: glossary, ADRs, spec. Grill, glossary and spec done; tickets next.
- [ ] **2. Design system grill.** Separate session; Antonio brings reference sites and screenshots. Output: `DESIGN.md` (principles, typography, colour, components, references). No code tokens at this stage.
- [ ] **3. Technical skeleton.** Choose the stack, create the project with the main pages and navigation, and confirm the build works under a subpath (`antoniobento.me/<slug>/`) before building content.
- [ ] **4. Landing page.** The institutional Site of Bash in 2035. Grill the page contents here.
- [ ] **5. Platform.** Every screen present; unfinished parts marked "coming soon"; the Tour runs as a predefined route through it. Grill layout and navigation here.
- [ ] **6. 3D Event Studio.** Tool and placement in the platform decided here.
- [ ] **7. Polish and publish.** Review, mobile, connection note for `mysite`, publish on antoniobento.me.
- [ ] **8. Submission.** Process video (max 3 min: what we tried, what did not work, how AI was used), list of AI tools, link submitted before the deadline.

## Stage 1 decisions

**Site.** Several pages behind a navigation bar: Home · How it works · Pricing · Our story · For agents, plus an "Open Bash" button. Written in the present tense of 2035; Our story holds the 2027 → 2035 timeline. If time runs short, How it works becomes a Home section and For agents is cut first. Page contents are grilled in stage 4.

**Sign-in.** "Open Bash" leads to a minimal fake sign-in: "Sign in as Ana / Organiser" (and later "Sign in as Marcos / Supplier" if the Supplier view is built). The choice opens that role view of the Platform.

**Platform.** Only the organiser view. Event-centric: Ana's home lists her events and highlights the active one. Every module from the founding document has a place; where and how is grilled in stage 5. The Event overview shows all Event features (each changeable), the Studio preview ("View in Studio", the main way into the 3D Studio), the Guardian card and a countdown. A small "today" date is always shown. The Guardian card shows tips, a chat and a call button.

**Event features.** Feature status: Not booked → Awaiting confirmation → (Sinal needed) → Ready. Ana requests a feature and signs Bash's standard contract for that supplier type; the supplier's confirmation countersigns; some suppliers then require a sinal, and paying it makes the feature Ready. No timed holds. Cancellation follows each contract. Payment status is separate: Payment due / Up to date / Paid in full, following each supplier's payment rule. The event is ready when every feature is Ready.

**Tour.** Only Ana's story. A **Take the tour** button lives in the Platform. Controls: caption with Back / Next, Play that pauses at Choice points, Exit at any time (keeps the Tour's state, shows "Continue tour"), and "Explore Bash yourself" at the end. Choices carry through to later screens; the route never branches. Route:
1. Intro clip pop-up (with a replay button): Ana has the idea and asks her agent on her phone. How it is made is decided in stage 5.
2. Workspace home: the 15 anos is active, with "Drafted on Bash by Ana's agent, please review".
3. Event overview: features, Studio preview, Guardian card, countdown.
4. Choice point, venue (forced): click the venue → venue marketplace → pick one of 3. Other features can be changed but it is not required.
5. Choice point, the Guardian's tip: "the sound system is too big; reducing it won't hurt the experience and frees budget for decoration" → Apply → pick a smaller sound system.
6. "View in Studio" (coming soon until stage 6).
7. Ana requests all features, signing contracts where needed → Awaiting confirmation.
8. Days pass; suppliers confirm → some Ready, some Sinal needed.
9. Ana pays the sinais → every feature Ready.
10. Choice point, payments: Automatic / Ask me first / Pay everything now.
11. Event ready → time jump animation (days passing, sun rising and setting, countdown to zero).
12. Party night: run sheet, QR check-in, a live alert handled by the ops centre.
13. Finalise: final payments, ratings, Financials summary → "Explore Bash yourself".

**Ana's event.** Sofia's festa de 15 anos, 250 guests, Barra da Tijuca, budget R$130k, Saturday 21 April 2035, 20:00 to 03:00; the Tour opens on Wednesday 7 March 2035. Guardian: one named person (e.g. Juliana Costa), Dedicated tier, with the ops centre on the night. Features: Venue (3 options), Buffet, Bar, DJ 1, DJ 2, Sound (the one the Guardian flags), Lighting, Decoration, Cake and sweets, Photographer, Security (3 people), Ceremonialist, Generator and Cleaning (both "Included with venue", already Ready). Workspace home also shows two past events: "Ana's 40th birthday (2031)" and "Pedro's baptism (2033)". Supplier names, prices and photos are made in stage 5.

**Language.** English UI and Site; Brazilian reality kept (R$, Pix, sinal, festa de 15 anos, notas fiscais, Brazilian supplier names).

## Ideas to develop when we get there

- **Supplier view (future, if time allows).** A second role view of the Platform for suppliers (e.g. Marcos, the AV supplier). Not in the funnel.
- **3D Studio.** See the event before it exists (founding document, Part 7). Tool still open; react-three-fiber is one option, not a decision.

## Open questions

- Stack (stage 3).
- How the intro clip is made (stage 5).
- 3D tool (stage 6).
- Final URL slug on antoniobento.me (stage 7).
