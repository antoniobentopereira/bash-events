# Status

**Last updated:** 2026-12-04 (stage 3 grill done)
## Now

Stage 3 (Design) grill is done; decisions are under "Stage 3 decisions" below. `/impeccable init` is done: `PRODUCT.md` at the root points to our docs (primary user Ana-type organisers; WCAG 2.2 AA). `to-spec` is done: `docs/spec.md` has design user stories 90 to 114, "Design system (stage 3)" and "Site landing (stages 4 and 6)" decisions, the reference lists, and no new test seam for stage 3. Impeccable is updated to v4.13.2. Stage 3 tickets are in `.scratch/bash-demo/issues/`: 08 design foundations, wordmark and favicon (then `/impeccable document` and `/impeccable hooks on`) → 09 Platform shell and core components (Workspace home, Event overview, sign-in) → 10 remaining Platform screens / 11 Tour restyle (either order) ; 12 Site nav and static hero (only needs 08, can run alongside 09 to 11) → 13 critique, audit, polish, brand docs and release 3. Next step: `implement` ticket 08.

Stage 2 is closed: Antonio clicked through the whole path and deployed release 2 to `antoniobento.me/bash/` (ticket 07 all checked).

History of stage 2: Tickets 01 to 07 are in `.scratch/bash-demo/issues/`: 01 skeleton and first release → 02 event state → 03 marketplace and Guardian tip / 04 money (either order) → 05 Tour steps 1 to 6 → 06 Tour steps 7 to 13 → 07 release 2.

Ticket 01 is done: Vite + React + TypeScript project at the repo root, hash routes (`#/`, four "coming soon" Site pages, `#/sign-in`, `#/platform`), `npm run sync` and a README release section. The build was checked in a browser under a `/bash/` subpath and synced into `mysite/public/bash/` (not committed there). Vitest runs with `pool: "vmThreads"` (Node 26 on Windows) and tests only `*.test.ts`, since ADR 0002 makes the event state the only automated test seam. Ticket 02 is done. Placeholder data (facts only) is in `src/data.ts`: 14 features, Venue A / B / C, Sound: Large / Small, plan total R$128k with the draft's choices, each supplier's sinal and Payment rule. The event state is `src/event-state/eventState.ts`: pure actions (`requestFeature`, `confirmFeature`, `paySinal`) that return a new state and skip anything already done, plus reads (`getFeatures`, `getFeature`, `getToday`, `daysToParty`, `readyCount`, `isEventReady`). `src/event-state/store.ts` holds the one live state in memory; screens call `act(action, ...args)` and `useEventState()`. Screens: Workspace home (`#/platform`), Event overview (`#/platform/event`, with a "Supplier confirms" stand-in button) and 3D Studio coming soon (`#/platform/studio`). Payment status is only a placeholder for now (Payment due while a sinal is needed, else Up to date); ticket 04 adds the real rules.

Ticket 03 is done. New event state actions and reads: `chooseSupplier` (only while a feature is Not booked; once requested, its contract is signed and the choice is locked, since cancelling is not modelled), `canChooseSupplier`, `applyGuardianTip`, `guardianTipStatus` (Open / Applied / Done; Done whenever Sound: Small is chosen), `guardianTipSaving` (R$4k), `planTotal` (R$128k in the draft) and `budgetGap` (budget minus plan total, negative when over). The tip's text and target live in `GUARDIAN_TIP` in `src/data.ts`. Screens: a bare Feature marketplace per feature (`src/platform/FeatureMarketplace.tsx`) at `#/platform/marketplace/<featureId>` (opened by clicking the supplier name on the Event overview); the Guardian card shows the tip with Apply, which opens the Sound marketplace; the Event overview shows the plan total and how far under or over the budget it is. Only Venue and Sound have alternatives in the placeholder data; other marketplaces list one option (stage 4 adds more).

Ticket 04 is done. The event state now holds the money: `fundWallet` (one deposit of the plan total, topped up only if the plan grew), `paySinal` (draws from the Wallet, skipped if it cannot cover it), `choosePaymentMode`, `advanceTo` (forward only), `approvePayments`, `finalise` (moves today to 22 April and pays every final payment whatever the mode; only once the event is ready) and `withdraw` (only after finalising). Reads: `getPayments` (each feature's schedule from its Payment rule, the sinal coming off the first payment), `getPaymentsDue`, `getPaymentMode`, `walletBalance`, `totalPaid`, `committedTotal`, `amountToFund`, `canPaySinal`, `isFinalised`, `withdrawn`. Rules: the Payment mode re-runs after every action (Automatic pays what is due; Pay everything now keeps paying every remaining payment of every Ready feature); sinals are only ever paid by Ana; Included with venue features have no payments and stay Up to date. Split share and T−7 are data (`SPLIT_FIRST_SHARE`, `DAYS_BEFORE_PARTY`), as is placeholder cancellation wording (`CANCELLATION_RULES`). Screens: a module bar under the top bar; bare Contracts, Wallet (with "move today to" stand-in buttons and Finalise / Withdraw) and Financials pages; Ticketing ("not used for this event") and Agents (coming soon).

Flags for ticket 06: (1) its test "after step 13, every feature is Paid in full" clashes with Included with venue features staying Up to date; reword it to "every feature with a price" or decide otherwise. (2) "Today" is a date only; step 11's "21 April 20:00" needs the time shown as text, not stored. (3) Actions that cannot run do nothing silently, so Tour tests should assert outcomes (e.g. finalised), not only "no error".

Ticket 05 is done. The Tour script is `src/tour/tourScript.ts`: `TOUR_STEPS` (screen, caption, actions, optional `choice` and `intro`), `runStep` (Next and Continue tour apply a step's actions to the state as it is), `replayTo` (Back and Take the tour rebuild from the Agent's draft, reusing the choices), `answersChoice` and `canLeaveStep` (a Choice point holds the Tour until the visitor picks, unless the feature was already requested by hand, so it never gets stuck). `src/tour/tourStore.ts` holds where the visitor is (mode off / on / exited, step, choices, playing) and the controls; the choices live there, keyed by feature id, and only the chosen supplier goes into the event state. `src/tour/Tour.tsx` has the top bar button (Take the tour ↔ Continue tour), the caption box fixed at the bottom (Back, Next, Play / Pause, Exit; "Explore Bash yourself" on the last step ends the Tour) and the intro clip stand-in (lines appear one by one, with Replay). The Feature marketplace reports picks with `tourChoseSupplier`; at a Choice point it offers every accepted supplier, including the one already chosen (so Venue A can be picked). `store.ts` gained `getEventState` / `setEventState` for the Tour only.

Flags for ticket 06: (4) the payment mode Choice point is answered in the Wallet, not a marketplace: `TourChoice` is supplier-shaped (`featureId`, `accepts`), so it needs a second kind of choice. (5) Steps 1 to 6 were not clicked through in a browser by Claude; Antonio should try the Tour once (`npm run dev`, Platform, Take the tour).

Ticket 06 is done. All 13 Tour steps run on the event state: (7) request every feature, on Contracts; (8) today moves to 14 March (`CONFIRMATION_DATE` in `src/data.ts`) and suppliers confirm; (9) fund the Wallet and pay the sinais; (10) Choice point, Payment mode, picked in the Wallet; (11) a "6 weeks later" message (closable) and today moves to 21 April, on the Wallet; (12) a new bare Guests and run sheet screen (`#/platform/guests`, in the module bar); (13) finalise, on Financials, with static ratings. `TourChoice` is now a union (`supplier` or `paymentMode`); `TourChoices` stays a string record keyed by feature id plus `paymentMode` and `paymentsApproved`. With Ask me first, step 11 holds Next until "Approve payments" is pressed in the Wallet (`approvePaymentsNow` records it so Back and replays keep it); Play presses it after the usual 6 s, then moves on after another 6 s. Run sheet, check-in count, live alert and ratings are placeholder data in `src/data.ts` (`RUN_SHEET`, `PARTY_NIGHT`, `RATINGS`), showing the chosen suppliers' names. Venue, sound and Payment mode show on Event overview, Contracts, Wallet, Guests and Financials. Flag 1 was resolved by wording the test "every feature with a price is Paid in full" (Included with venue stays Up to date). Flags 4 and 5 above are handled / still stand: Antonio should click through the whole Tour once in a browser (`npm run dev`, Platform, Take the tour), including Play and each Payment mode; Claude has not.

Review notes left for later (judgement calls, not bugs): `TourChoices` could become a typed object instead of string keys; Play approves payments even if the "6 weeks later" message is still open; `awaitsApproval` relies on `approvePayments` returning the same state when it pays nothing (commented).

## Funnel

Work top to bottom, one stage at a time. Build order is a tracer bullet: a rough end-to-end path first, then depth and design in rounds, Platform and Tour before the Site pages, so there is always something complete to submit. Every stage opens with a grill; tickets are made only for the current stage.

- [x] **0. Setup.** Project folder, founding document, `CLAUDE.md`, `docs/status.md`, `docs/bash-summary.md`, `setup-matt-pocock-skills`.
- [x] **1. Product grill and planning.** Product and Tour decisions, glossary, spec, build order, stack, ADRs. No tickets.
- [x] **2. Tracer bullet.** Create the Vite + React + TypeScript project (ADR 0001); set up the release to mysite (`docs/release-to-mysite.md`) and go live at `antoniobento.me/bash/` from day one; build a rough end-to-end path: Home → Open Bash → sign-in → Workspace home → Event overview → all 13 Tour steps running on the event state (ADR 0002), with tests.
- [ ] **3. Design.** Short design grill (Antonio's reference sites, colours, type, feel), then a styling pass over what exists. **Reminder: Antonio will use other skills to get cool components; bring this up when the stage starts.**
- [ ] **4. Platform depth.** Every screen real or "coming soon"; marketplace, contracts, Wallet, run sheet, Financials; intro clip and time jump animation.
- [ ] **5. 3D Studio (minimum).** The chosen venue in 3D with stage, bar, tables and dance floor, day / night, orbit camera, reading the event state; opened from the Studio preview.
- [ ] **6. Site pages.** Grill the content, then build Home, How it works, Pricing, Our story and For agents.
- [ ] **7. Polish and publish.** Review, mobile check, connection note for `mysite`, final release.
- [ ] **8. Submission.** Link (open to anyone), list of AI tools, process video (made elsewhere by Antonio).

## Planning decisions

- **Desktop-first.** The Site is responsive; the Platform, Tour and 3D Studio are designed for desktop and only need to be usable on mobile.
- **Slug:** `bash` (`antoniobento.me/bash/`).
- **Stack:** Vite + React + TypeScript, Vitest (ADR 0001).
## Stage 1 decisions

**Site.** Several pages behind a navigation bar: Home · How it works · Pricing · Our story · For agents, plus an "Open Bash" button. Written in the present tense of 2035; Our story holds the 2027 → 2035 timeline. Page contents are grilled in stage 6.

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

## Stage 2 decisions (grill done, 2026-12-04)

- **Rough on purpose.** Plain HTML, minimal CSS for readability only (e.g. caption box fixed at the bottom); no component library.
- **Placeholder data** in one data file, separate from the rules ("Venue A / B / C", "Sound: Large / Small", round prices near R$130k, no photos). Stage 4 swaps in real content.
- **Full event state rules now**, with tests: Feature status, Payment status, Payment rules, Payment modes, settling, finalise.
- **Payment rules:** Before = all at T−7 (14 April); At the start = 21 April; After = 22 April; Split = 50% at T−7 + 50% on 22 April. Sinal is 30%, paid at booking, counting toward the first payment due.
- **Wallet:** one deposit of the plan total at step 9 (before the sinais); balance shown; leftover withdrawable at finalise.
- **Payment modes:** Automatic pays silently as days pass; Ask me first holds payments as Payment due until one "Approve payments" moment during the time jump; Pay everything now pays everything when chosen.
- **Guardian tip:** the smaller sound system shows as savings only; Decoration is not changed.
- **Unbuilt screens the Tour visits** (marketplace, contracts, Wallet, run sheet, Financials) are bare pages printing the event state. "Coming soon" only for the 3D Studio and modules the Tour never visits (Ticketing, Agents).
- **Tour controls:** Back replays the script from the Agent's draft to step n−1 (manual changes outside the Tour are lost); "Take the tour" always resets to the Agent's draft; Play advances every 6 s and waits at Choice points; Choice points disable Next and are answered by clicking in the real screens; Tour actions skip anything already done, so "Continue tour" after manual changes never errors. The Take the tour / Continue tour button lives in the Platform top bar.
- **Stand-ins:** intro clip is a text pop-up with Replay; time jump is a plain "6 weeks later" message. Party night (run sheet, check-in count, live alert) and ratings are static text; only money and choices come from the state.
- **Dates:** opens Wed 7 March 2035 → confirmations Wed 14 March → party Sat 21 April 20:00 → finalise Sun 22 April.
- **State and routing:** in memory only (reload starts fresh); React Router in hash mode; npm.
- **Site:** a stub Home with nav bar (other pages "coming soon"), "Open Bash" and the link back to `../`.
- **Release:** `scripts/sync.mjs` + `npm run sync` + a README section (no ADR). First release as soon as the skeleton builds, second at the end of stage 2. Claude never commits in `mysite`; Antonio deploys it.
- **Glossary:** added Workspace home, Agent's draft, Wallet, Payment rule, Payment mode, Ops centre.

## Stage 3 decisions (grill done, 2026-12-04)

- **Scope.** A design system as CSS variables, a restyle of every existing screen and the Tour, and a static Site Home hero. No layout or content redesign (stage 4). Small CSS transitions only; `prefers-reduced-motion` respected from day one.
- **Tools.** Impeccable (pbakaus/impeccable) is the design skill, not frontend-design: init → document (DESIGN.md) after ticket 1 → hooks on → shape (Site hero), typeset and layout (restyle) → critique and audit → polish. Plain CSS with variables, no Tailwind, no component library (note added to ADR 0001). Icons: Lucide (`lucide-react`).
- **Feel.** Site leads with the party (bold, playful, on our blue, not dark neon). Platform is trust first, party as an accent (event card, Choice points, party night): light only, night blue top bar, night blue as the party surface.
- **Palette.** Blues: night blue #1B2A57, deep blue #255191, world blue #4C97DE, mist #C3D3EC. Brand: Bash red #E0193F (brand, CTA, exclamation; danger always with icon and label), magenta #9E1D59, violet #8B3AA1, ember #420103. Characters and status: teal #2EC4B6, yellow #F2D94E, pink #F4A6C8, peach #F5C28E. Ink = night blue; paper ≈ #F6F8FC; white cards; greys tinted from night blue. Teal and yellow never as text on light (contrast), only as tinted badge fills with dark text. Focus ring: 2px world blue with a gap, everywhere.
- **Status badges.** Pill, tint, icon and label. Feature status: Not booked grey outline · Awaiting confirmation yellow · Sinal needed red · Ready teal. Payment status: Payment due red · Up to date mist/blue · Paid in full teal. Violet and magenta never for status.
- **Type.** Self-hosted woff2 from Fontshare (no outside requests). Tanker: Site display headlines only, never the Platform. Clash Grotesk: all other text, Site and Platform. Switzer: numbers in tables and the Wallet balance (Clash Grotesk has no tabular digits; Switzer's default digits are equal width). Bagel Fat One: wordmark only. Platform base 14px (Linear-like density, headings Clash 600, numbers right-aligned); Site base 18px, Tanker from about 80px.
- **Shape.** Flat: no shadows, glass or gradients, except the wordmark and favicon gradient. Pills for nav, buttons and badges; 16px cards; 8px inputs and table frames.
- **Wordmark.** "bash" lowercase in Bagel Fat One, tight negative tracking (about −0.06em) so letters touch, left-to-right gradient red → magenta → violet; white sticker outline on dark backgrounds, none on light. Favicon: bubble "b", same gradient, on night blue. Both in code, no image files; used in Site nav, Platform top bar and browser tab.
- **Platform components (from Cycle, patterns only).** One filled action per screen with ghost buttons beside it; module bar restyled in place with Cycle sidebar-item style (icon, 13px/500, mist wash on hover and active), sidebar decided in stage 4; search input and filter pills (trailing X) specified in DESIGN.md, built in stage 4; tinted pill badges; white cards on paper. Tables follow Linear and Stripe. Demo stand-ins ("Supplier confirms", "move today to") get a dashed outline with a "demo" tag, never the filled action.
- **Tour.** Caption box and intro clip on night blue with white text; Next is the red filled pill; Back, Play / Pause, Exit are ghost. The Choice point target gets a red pill ring with a gentle pulse (off with reduced motion).
- **Site.** Floating pill nav (Dayos): sticker wordmark left, white pill with links centred, red "Open Bash" pill right; on mobile, wordmark + Open Bash + a menu pill opening a full-screen night blue sheet. Static hero: night blue, Tanker headline anchored bottom-left in mist, "AI PLANS. BASH MAKES IT REAL." with "REAL" in red (placeholder copy until stage 6), a light blue isometric stage placeholder bleeding off the bottom edge, ready for the Hero world.
- **For stage 4 (goes into the spec).** Landing vision and Hero world (glossary; ADR 0003: SVG scenes + canvas for swarms and crowds, GSAP, ScrollTrigger, Lenis); Agent cursors drop a brief, the red Bash swarm builds, a Guardian cursor gives the final tick. Landing structure: hero bleeds into a top-arc paper card, then full-bleed bands about one viewport tall with asymmetric Tanker titles bleeding off the edge, canvas shifting paper / mist / night blue, at most one red band per page. The Site shows the Platform as real, frozen Platform components in a contained card, not screenshots.
- **References.** Site: party.animade.tv, the two swarm cursor demos, awwwards-style scroll storytelling, and on Refero Agence Foudre (main), Dayos, MindMarket, Flayks, Zapier. Platform: Linear, Stripe, a pinch of Partiful, and Cycle on Refero (component patterns only).

## Ideas to develop when we get there

- **Supplier view (future, if time allows).** A second role view of the Platform for suppliers (e.g. Marcos, the AV supplier). Not in the funnel.
- **Tour Play timing (revisit in stage 3 or 4).** Stage 2 advances Play on a fixed 6 seconds per step. Tune it then: per-step durations, or time based on caption length, so long captions are not cut short.

## Open questions

- How the intro clip is made (stage 4).
- 3D details beyond the minimum (stage 5; react-three-fiber per ADR 0001).
