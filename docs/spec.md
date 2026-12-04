# Spec: Bash Demo (Site, Platform and Tour)

Status: ready-for-agent

## Problem Statement

Norte Compass evaluators must picture Bash as a company that already exists in 2035, and understand within a few minutes what it does, who it is for and why it works. A founding document alone asks them to read and imagine. They need to see Bash: an institutional Site that presents the company in 2035, and a Platform they can walk through, where an organiser plans a real event with an Agent, a Guardian and verified suppliers, and the visitor makes some of the decisions themselves.

## Solution

A static Demo with two connected parts:

- **Site**: the institutional website of Bash in 2035, with a navigation bar (Home, How it works, Pricing, Our story, For agents) and an "Open Bash" button.
- **Platform**: the organiser view of Bash, reached through a minimal fake sign-in ("Sign in as Ana / Organiser"). It is event-centric: Ana's Workspace home lists her events and highlights the active one, Sofia's festa de 15 anos. Every module of the product has a place; anything not built yet shows a "coming soon" state.

Inside the Platform, a **Take the tour** button starts the **Tour**: a predefined route through the real Platform screens that tells Ana's story from her Agent's draft to the party night and its finalisation. The Tour pauses at three **Choice points** (venue, the Guardian's tip, payment mode), and the visitor's choices carry through to every later screen. The visitor can leave the Tour at any time, explore freely, and continue the Tour later.

All data is fake and lives in the frontend. Ana's event, its Event features and their statuses live in one **event state** module that both the screens and the Tour change only through its actions.

## User Stories

### Site

1. As an evaluator, I want to land on a Home page that presents Bash as a company operating in 2035, so that I immediately picture it as real.
2. As an evaluator, I want a navigation bar with Home, How it works, Pricing, Our story and For agents, so that I can explore the company the way I would any real company site.
3. As an evaluator, I want a How it works page that explains the event lifecycle, so that I understand how an event goes from brief to finalisation on Bash.
4. As an evaluator, I want a Pricing page, so that I understand who pays Bash and how much.
5. As an evaluator, I want an Our story page with the 2027 to 2035 timeline, so that I understand what made Bash possible by 2035.
6. As an evaluator, I want a For agents page about the API, MCP server and mandates, so that I understand why Agents are Bash's fastest-growing customers.
7. As an evaluator, I want every Site page written in the present tense of 2035, so that the fiction holds.
8. As an evaluator, I want an "Open Bash" button visible from every Site page, so that I can enter the Platform whenever I am curious.
9. As an evaluator, I want a small, unobtrusive link back to antoniobento.me, so that I can return to the author's homepage.

### Sign-in

10. As an evaluator, I want "Open Bash" to lead to a minimal sign-in screen, so that entering the Platform feels like entering a real product.
11. As an evaluator, I want to sign in with one click as "Ana / Organiser", so that I do not need credentials for a demo.
12. As an evaluator, I want the sign-in screen to make the role clear, so that I know whose view of Bash I am about to see.

### Workspace home

13. As Ana, I want my home page to list all my events, so that I see everything I organise on Bash in one place.
14. As Ana, I want my active event (Sofia's festa de 15 anos) highlighted, so that I go straight to what matters now.
15. As Ana, I want past events ("Ana's 40th birthday (2031)", "Pedro's baptism (2033)") shown greyed out, so that Bash feels like a product I have used for years.
16. As Ana, I want a banner saying "Drafted on Bash by Ana's agent, please review", so that I know my Agent prepared the event and I should check its work.
17. As an evaluator, I want a small "today" date always visible in the Platform, so that I understand where we are in the story.

### Event overview

18. As Ana, I want an Event overview that shows my whole event at a glance, so that I never need a spreadsheet.
19. As Ana, I want every Event feature listed on the Event overview with its supplier, price, photo and Feature status, so that I know what is booked and what is not.
20. As Ana, I want each Event feature to be changeable from the Event overview, so that I can replace any choice my Agent made.
21. As Ana, I want Generator and Cleaning shown as "Included with venue" and already Ready, so that I see that Bash knows what the venue provides.
22. As Ana, I want a countdown to the party on the Event overview, so that I feel how much time is left.
23. As Ana, I want to see how close the event is to ready (how many features are Ready), so that I know what remains to do.
24. As Ana, I want a large Studio preview with "View in Studio", so that I can see the event before it exists.
25. As Ana, I want a Guardian card naming the person accountable for my event (Juliana Costa, Dedicated tier), so that I know who answers for it.
26. As Ana, I want the Guardian card to show tips, so that I benefit from an expert's eye without asking.
27. As Ana, I want to open a chat with my Guardian from the card, so that I can ask questions in writing.
28. As Ana, I want a call button on the Guardian card for business hours, so that I can talk to a person when it matters.

### Event features and marketplace

29. As Ana, I want to click the venue and open a venue marketplace with alternatives, so that I can compare options with live dates.
30. As Ana, I want each venue option to show its photo, capacity, price and what it includes, so that I choose with confidence.
31. As Ana, I want my chosen venue to replace the previous one everywhere in the Platform, so that the plan stays consistent.
32. As Ana, I want to change other Event features through the same marketplace pattern, so that every choice works the same way.
33. As Ana, I want to request an Event feature and sign Bash's Standard contract for that supplier type in the same step, so that booking is fast and the terms are clear.
34. As Ana, I want a requested feature to show "Awaiting confirmation", so that I know the supplier has to confirm.
35. As Ana, I want a feature whose supplier confirmed and needs no sinal to become Ready, so that I know it will show up.
36. As Ana, I want a feature whose supplier requires a sinal to show "Sinal needed" after confirmation, so that I know what I must do to reserve it.
37. As Ana, I want to pay the sinal and see the feature become Ready, so that my reservation is clear.
38. As Ana, I want to see each feature's contract, including its cancellation rule, so that I know what happens if I cancel.
39. As Ana, I want each feature's Payment status (Payment due, Up to date, Paid in full) shown separately from its Feature status, so that booking and money never get confused.
40. As Ana, I want to see each supplier's payment rule (before, at the start, after, or split), so that I know when money is due.
41. As Ana, I want the event to be marked ready only when every Event feature is Ready, so that "ready" means something.

### Other modules

42. As Ana, I want a Wallet that shows my balance and the schedule of payments due, so that I trust my money is protected.
43. As Ana, I want to choose how due payments go out (Automatic, Ask me first, Pay everything now), so that I keep control of my money.
44. As Ana, I want a Guests and run sheet module with guest lists, QR check-in and a minute-by-minute run sheet, so that the party night runs smoothly.
45. As Ana, I want a Financials view with cost, committed versus paid, and budget versus actual, so that I know where my R$130k went.
46. As Ana, I want Ticketing to say it is not used for this event, so that I understand it exists without hitting a dead end.
47. As Ana, I want an Agents screen showing my connected Agent and its mandate (spending limit, what it may sign), so that I know what it can do for me.
48. As an evaluator, I want any module not built yet to show a "coming soon" state, so that I never hit a dead end.
49. As an evaluator, I want "View in Studio" to open a "coming soon" 3D Studio until it is built, so that the most important feature is visibly part of the product.

### Tour: controls

50. As an evaluator, I want a Take the tour button in the Platform, so that I can see Bash in action without knowing where to click.
51. As an evaluator, I want a caption box that explains each Tour step, so that I understand what is happening and why it matters.
52. As an evaluator, I want Back and Next buttons, so that I move through the Tour at my own pace.
53. As an evaluator, I want a Play mode that advances on its own, so that I can sit back and watch.
54. As an evaluator, I want Play to pause at each Choice point until I decide, so that I never miss my turn.
55. As an evaluator, I want to exit the Tour at any time and keep exploring the Platform as the Tour left it, so that I can look around freely.
56. As an evaluator, I want a "Continue tour" button after I exit early, so that I can pick up where I left off.
57. As an evaluator, I want the Tour to end with "Explore Bash yourself", so that I keep using the Platform afterwards.

### Tour: Ana's story

58. As an evaluator, I want the Tour to open with a short intro clip pop-up of Ana having the idea and asking her Agent on her phone, so that I understand where the event came from.
59. As an evaluator, I want a button to replay the intro clip, so that I can watch it again.
60. As an evaluator, I want the Tour to show the Workspace home with the Agent's draft banner, so that I see the Agent-to-Bash hand-off.
61. As an evaluator, I want the Tour to walk me through the Event overview, so that I see the whole event at a glance.
62. As an evaluator, I want to be required to choose one of 3 venues at the first Choice point, so that the event becomes mine.
63. As an evaluator, I want the Guardian card to show the tip "the sound system is too big; reducing it won't hurt the experience and frees budget for decoration", with an Apply button, so that I see the human layer improving the event.
64. As an evaluator, I want Apply to let me pick a smaller sound system, so that the Guardian's advice turns into a real change.
65. As an evaluator, I want the Tour to stop at "View in Studio", so that I see that the event can be seen before it exists.
66. As an evaluator, I want the Tour to request all features and sign their contracts, so that I see booking happen in one place.
67. As an evaluator, I want days to pass and suppliers to confirm, with some features becoming Ready and others Sinal needed, so that I see the real booking rules.
68. As an evaluator, I want to see the sinais paid and every feature become Ready, so that I see the event get fully organised.
69. As an evaluator, I want to choose the payment mode at the third Choice point, so that I decide how money leaves the Wallet.
70. As an evaluator, I want a time jump animation (days passing, sun rising and setting, the countdown reaching zero) once the event is ready, so that I feel the weeks go by.
71. As an evaluator, I want to see the party night with the run sheet, QR check-in and a live alert handled by the ops centre, so that I see Bash and the Guardian at work when it matters.
72. As an evaluator, I want to see the event finalised with final payments, ratings and the Financials summary, so that I see the whole lifecycle close.
73. As an evaluator, I want my venue, sound system and payment mode to appear in every later screen (contracts, Wallet, party night, Financials), so that my choices visibly matter.
74. As an evaluator, I want the Tour's route never to branch, so that the story is always complete whatever I choose.

### Money and Tour rules (added in the stage 2 grill)

79. As Ana, I want to deposit money into the Wallet once, for the total of my chosen features, so that every payment comes from money already protected on Bash.
80. As Ana, I want each sinal to count toward the supplier's price, so that I never pay a deposit on top of the price.
81. As Ana, I want Automatic to pay each payment silently on its due date, so that I never have to think about it.
82. As Ana, I want Ask me first to hold due payments until I approve them, so that nothing leaves the Wallet without my say.
83. As Ana, I want Pay everything now to settle every remaining payment at once, so that I am done with money before the party.
84. As Ana, I want to withdraw what is left in the Wallet after finalising, so that savings (like the smaller sound system) come back to me.
85. As Ana, I want applying the Guardian's tip to show the savings without changing any other feature, so that nothing changes that I did not choose.
86. As an evaluator, I want Back to truly undo the last Tour step, so that the screens always match the step I am on.
87. As an evaluator, I want Take the tour to always start from the Agent's draft, so that the story begins at the beginning even after I explored.
88. As an evaluator, I want to make each choice by clicking in the real Platform screen, not in the caption box, so that I use Bash as Ana would.
89. As an evaluator, I want Continue tour to work even after I changed things by hand, so that exploring never breaks the Tour.

### Design (added in the stage 3 grill)

90. As an evaluator, I want the Site and the Platform to share one wordmark, palette and type, so that they read as one company.
91. As an evaluator, I want the Site to feel like a party (bold, playful, on Bash's blue), so that I feel what Bash sells before I read about it.
92. As Ana, I want the Platform to feel calm, precise and trustworthy, so that I am comfortable leaving R$130k in it.
93. As Ana, I want the party to show only in key moments (my active event, Choice points, the party night), so that joy never gets in the way of clarity.
94. As Ana, I want every Feature status and Payment status shown as a badge with a colour, an icon and a label, so that I can read it at a glance and never rely on colour alone.
95. As Ana, I want money columns whose digits line up, so that I can compare amounts at a glance and trust them.
96. As Ana, I want one clearly highlighted main action per screen, with the others quieter beside it, so that I always know what to do next.
97. As Ana, I want the module bar to show where I am, with an icon and a label for each module, so that I never get lost.
98. As an evaluator, I want demo stand-in buttons (such as "Supplier confirms" or moving today's date) to look different from product buttons and carry a "demo" tag, so that I do not mistake them for how Bash works.
99. As an evaluator, I want the Tour's caption box and intro clip to look like a narrator, distinct from the Platform, so that I always know what is the story and what is the product.
100. As an evaluator, I want the thing I must click at a Choice point to be ringed and gently pulsing, so that I find my turn without searching.
101. As an evaluator who prefers reduced motion, I want pulses and transitions to stop, so that the Demo is comfortable for me.
102. As a keyboard user, I want a visible focus ring on everything I can click, on light and dark surfaces, so that I can use the Demo without a mouse.
103. As an evaluator, I want text to meet WCAG 2.2 AA contrast everywhere, so that everything is readable.
104. As an evaluator, I want the Bash wordmark in the Site navigation, the Platform top bar and the browser tab, so that the brand is always present.
105. As an evaluator, I want a floating pill navigation on the Site with an "Open Bash" button (red, except on Home, where the hero's "Take the tour" is the one red action and Open Bash is a ghost pill), so that the way into the Platform is always obvious.
106. As an evaluator on a phone, I want the Site navigation to collapse into a menu, so that the Site still works on mobile.
107. As an evaluator, I want the Site Home to open on a bold hero ("AI PLANS. BASH MAKES IT REAL.") over an isometric stage, so that the first screen says what Bash is.
108. As Antonio, I want fonts and icons bundled with the build, so that nothing is requested from outside and nothing breaks under the subpath.

### Site landing (vision for stages 4 and 6)

109. As an evaluator, I want the Site Home hero to show a Hero world, an isometric world drawn as a blueprint (fine wireframe lines on deep navy) that cycles through the events Bash runs (backyard birthday, wedding, mid-sized corporate event, business convention, brand launch, sports tournament, ticketed concert, huge music festival), so that I see the range of Bash at a glance.
110. As an evaluator, I want each change of scene to be built by cursors (Agent cursors drop a brief, the Bash swarm builds the venue piece by piece in blueprint wireframe, and only when the whole build is done does it turn into the complete, solid scene, as a Guardian cursor gives the final tick), so that I understand "AI plans, Bash makes it real, and a human answers for it" without reading.
111. As an evaluator, I want the camera to zoom out as events grow, and the characters to shrink into crowds of dots streaming through the gates, so that I feel the scale Bash handles.
112. As an evaluator, I want the rest of the landing to continue with smooth scroll animations and view changes, so that the story keeps flowing below the hero.
113. As an evaluator, I want the Site to show real Platform screens in clean cards, so that what the Site promises is exactly what the Platform does.
114. As an evaluator, I want How it works, Pricing, Our story and For agents to keep the same fun feel while staying clean and informative, so that I can actually learn from them.

### Hosting and quality

75. As Antonio, I want the Demo to be static files with relative paths and hash routes, so that it works under antoniobento.me/<slug>/.
76. As Antonio, I want no server and nothing that could bill me, so that the Demo costs nothing to host.
77. As Antonio, I want no secrets in the public repo, so that publishing it is safe.
78. As Antonio, I want the 3D Studio to be addable later without reworking the Platform, so that stage 5 is not blocked by earlier choices.

## Implementation Decisions

- **Two parts, one product.** The Site and the Platform are one static build. The Site's "Open Bash" leads to the sign-in screen, which opens the organiser view of the Platform. Client-side routes are hash routes so the build works under a subpath. The stack is Vite + React + TypeScript (ADR 0001).
- **Event state module (the one deep module).** One frontend module (ADR 0002) owns all of Ana's fake data and its rules: Event features (category, chosen supplier, Feature status, Payment status, payment rule, whether a sinal and a contract are required, "Included with venue"), the venue alternatives, the visitor's choices (venue, sound system, payment mode), the Platform's "today" date and whether the event is ready. Screens read from it; screens and the Tour change it only through its actions.
- **Event state actions.** Choose supplier for a feature; request feature (signs the Standard contract); supplier confirms; fund Wallet; pay sinal; apply Guardian tip; choose Payment mode; advance time to a date; approve payments (Ask me first); settle payments due; finalise event; withdraw. Derived values: event ready (every feature Ready), features Ready count, countdown, payments due, plan total, savings against the budget, Wallet balance.
- **State lifetime.** The event state lives in memory only: a reload starts again from the Agent's draft.
- **Payment rules.** Each supplier has one Payment rule. Before: everything due at T−7 (14 April). At the start: due on the party day (21 April). After: due the day after (22 April). Split: 50% at T−7 and 50% the day after. Where a supplier requires a sinal, it is 30% of the price, paid at booking, and counts toward the first payment due. All amounts and percentages are data, not rules, and can change.
- **Wallet.** Ana funds the Wallet with one deposit of the plan total (Tour step 9, before paying the sinais). Every payment draws from the balance; whatever is left after finalising can be withdrawn.
- **Payment modes.** Automatic pays each payment when time reaches its due date. Ask me first keeps due payments as Payment due until Ana approves them; in the Tour there is one "Approve payments" moment during the time jump. Pay everything now settles every remaining payment as soon as it is chosen.
- **Guardian's tip.** Applying it and picking the smaller sound system only lowers the plan total; the savings show against the budget. No other Event feature changes.
- **Feature status machine.** Not booked → Awaiting confirmation (on request) → Ready (on confirmation, if no sinal) or Sinal needed (on confirmation, if sinal required) → Ready (on paying the sinal). "Included with venue" features start Ready. There are no timed holds. Payment status (Payment due, Up to date, Paid in full) is separate and follows each supplier's payment rule and the chosen payment mode.
- **Tour as a script of event state actions.** The Tour is a fixed list of steps. Each step names the Platform screen to show, the caption text, the event state actions it applies, and whether it is a Choice point. The route never branches; Choice points record the visitor's choice in the event state, and later steps read it. Exiting the Tour keeps the event state; "Continue tour" resumes from the current step.
- **Tour controls.** Take the tour always resets the event state to the Agent's draft and starts at step 1; the button lives in the Platform's top bar and becomes Continue tour after an early exit. Back rebuilds the state by replaying the script from the Agent's draft up to the previous step, reusing the choices already made (changes made outside the Tour are lost). Play advances on a timer and waits at Choice points. At a Choice point, Next is disabled and the visitor decides by clicking in the real Platform screen (venue marketplace, the Guardian card's Apply, the Wallet's Payment mode picker); that click records the choice and moves the Tour on. Tour actions skip anything already done (a feature already requested is not requested again), so the script never fails after manual changes.
- **Tour dates.** The Tour opens on Wednesday 7 March 2035; suppliers confirm on Wednesday 14 March; the time jump reaches the party, Saturday 21 April 20:00; finalise is Sunday 22 April.
- **Routing.** React Router in hash mode, so every screen has a `#/...` address that works under a subpath.
- **Tour route (13 steps).** Intro clip; Workspace home with the Agent's draft banner; Event overview; Choice point: venue (forced, one of 3); Choice point: Guardian's tip (Apply, pick a smaller sound system); View in Studio (coming soon); request all features; days pass and suppliers confirm; pay sinais; Choice point: payment mode; time jump to the party night; party night (run sheet, QR check-in, live alert handled by the ops centre); finalise (final payments, ratings, Financials) and "Explore Bash yourself".
- **Ana's event data.** Sofia's festa de 15 anos; 250 guests; Barra da Tijuca; budget R$130k; Saturday 21 April 2035, 20:00 to 03:00; the Tour opens on Wednesday 7 March 2035. Guardian: Juliana Costa, Dedicated tier, with the ops centre on the party night. Event features: Venue (3 options), Buffet, Bar, DJ 1, DJ 2, Sound (the one the Guardian flags), Lighting, Decoration, Cake and sweets, Photographer, Security (3 people), Ceremonialist, Generator and Cleaning (both Included with venue). Past events: "Ana's 40th birthday (2031)", "Pedro's baptism (2033)". Supplier names, prices, photos and which suppliers require a sinal or a contract are made during stage 4.
- **Platform screens.** Every module has a place: Workspace home, Event overview, venue and supplier marketplace, 3D Studio (coming soon), contracts, Wallet, Guests and run sheet, Financials, Ticketing (not used for this event), Agents (mandate), Guardian chat. Layout and navigation are decided in stage 4.
- **3D Studio entry.** The Studio preview on the Event overview is the main way into the 3D Studio. Until stage 5 it opens a "coming soon" state; the 3D Studio must read the same event state (chosen venue, features) when it is built.
- **Intro clip.** A pop-up at the start of the Tour with a replay button. How it is made (coded animation, video or illustrated frames) is decided in stage 4.
- **Language.** English UI and Site, with Brazilian reality kept: R$, Pix, sinal, festa de 15 anos, notas fiscais, Brazilian supplier names.
- **Hosting.** Static files only, entry file `index.html`, relative paths, hash routes, no server, no secrets, a small link back to `../`. Released by hand to `antoniobento.me/bash/` with a sync script (`docs/release-to-mysite.md`); Antonio commits and deploys the personal site himself.

### Design system (stage 3)

The binding design brief is "Stage 3 decisions" in `docs/status.md`; product context for the design skill is in `PRODUCT.md`, and the design system's record is `DESIGN.md` (written with Impeccable after the tokens exist).

- **Scope of stage 3.** A design system as CSS variables, a restyle of every existing screen and of the Tour, and a static Site Home hero. No layout, navigation or content redesign (stage 4). Small CSS transitions only; reduced motion is respected from the start.
- **Approach.** Plain CSS with variables, no Tailwind and no component library (note in ADR 0001); a few hand-made components. Icons from Lucide. Impeccable is the design skill.
- **Feel.** The Site leads with the party; the Platform is trust first with the party as an accent. Light only: the Platform is light with a night blue top bar, and night blue is the party surface (active event card, Choice points, party night, Tour).
- **Palette.** Blues: night blue #1B2A57, deep blue #255191, world blue #4C97DE, mist #C3D3EC. Brand: Bash red #E0193F, magenta #9E1D59, violet #8B3AA1, ember #420103. Characters and status: teal #2EC4B6, yellow #F2D94E, pink #F4A6C8, peach #F5C28E. Ink is night blue (never pure black); paper is a cool near-white (about #F6F8FC); cards are white; greys are tinted from night blue. Red is the brand, the CTA and the exclamation; danger also uses red, always with an icon and a label. Teal and yellow are never text on light surfaces, only tinted fills with dark text. Violet and magenta are for the brand and party moments, never status.
- **Status badges.** Pill, tint, icon and label. Feature status: Not booked grey outline; Awaiting confirmation yellow; Sinal needed red; Ready teal. Payment status: Payment due red; Up to date mist blue; Paid in full teal.
- **Type.** Self-hosted from Fontshare. Tanker for Site display headlines only (never in the Platform); Clash Grotesk for all other text; Switzer for numbers in tables and the Wallet balance (Clash Grotesk has no tabular digits, Switzer's digits are equal width); Bagel Fat One for the wordmark only. Platform base 14px, compact like Linear, headings Clash Grotesk 600, numbers right-aligned. Site base 18px, Tanker from about 80px.
- **Shape.** Flat surfaces: no shadows, glass or gradients, except the wordmark and favicon gradient. Pills for navigation, buttons and badges; 16px corners on cards; 8px on inputs and table frames.
- **Focus.** A 2px world blue focus ring with a small gap, on the Site and the Platform.
- **Wordmark and favicon.** "bash" in lowercase Bagel Fat One, tight negative tracking so the letters touch, filled left to right with red → magenta → violet; a white sticker outline on dark surfaces, none on light. Favicon: a bubble "b" with the same gradient on night blue. Both made in code, no image files.
- **Platform components.** Patterns from Cycle, in Bash's palette and fonts: one filled action per screen with ghost buttons beside it; module bar items with a leading icon, 13px medium text and a mist wash on hover and when active (restyled in place; a sidebar is a stage 4 decision); tinted pill badges; white cards on paper. Tables follow Linear and Stripe: compact, numbers right-aligned. The search input and filter pills (with a trailing X) are specified in DESIGN.md and built in stage 4 when a screen needs them.
- **Demo stand-ins.** Buttons that drive the demo rather than the product ("Supplier confirms", "move today to") use a dashed outline with a "demo" tag and are never the filled action.
- **Tour.** Caption box and intro clip on night blue with white text; Next is the red filled pill; Back, Play / Pause and Exit are ghost buttons. At a Choice point, the element to click gets a red pill ring with a gentle pulse (off with reduced motion).
- **Site navigation.** A floating nav (Editorial direction, chosen 2026-12-04): the wordmark on the left, plain mist page links in the centre (the current page on a soft wash), a red "Open Bash" pill on the right; on mobile, wordmark, Open Bash and an outlined Menu pill that opens a full-screen night blue sheet. The wordmark itself is under review (neon outline candidates).
- **Static Site Home hero (stage 3, Editorial direction chosen 2026-12-04).** Deep navy; a Clash Grotesk sentence-case headline anchored bottom-left, "Think of the event." in mist and "Bash takes it from there." in white, no red key word, then one supporting line, "Every venue, every supplier, everything connected. Powered by AI, backed by people." (Antonio's copy, 2026-12-04); an empty isometric stage drawn as a fine-line blueprint that bleeds off the bottom edge on desktop and sits above the headline on phones, ready for the Hero world. Antonio rejected the first version (Tanker poster headline, red "REAL" sticker, solid blue stage) as too gamified.

### Site landing (stages 4 and 6)

- **Hero world.** Blueprint aesthetic (chosen 2026-12-04): every scene is drawn in fine wireframe lines; the swarm builds each piece as wireframe, and only when the whole build is done does the scene transform into the complete, solid object. Whether characters stay, and how playful they are, is open for the stage 4 grill (the Site should feel elegant and professional, not gamified). Built in 2.5D: isometric SVG scenes and characters animated with GSAP, plus a canvas layer for the cursor swarms and crowds of dots (ADR 0003). GSAP ScrollTrigger and Lenis for scroll. Scenes cycle through the events Bash runs; each change is built by one or two labelled Agent cursors dropping a brief, the red Bash swarm building the venue piece by piece, and a single Guardian cursor giving the final tick. Bigger events zoom the camera out, and characters shrink into dots that stream through the gates. Example: a small wedding (arch, rows of guests, cake table, dancing) gives way to a tennis tournament (court lines, grandstands, food court, reception, entrance gates).
- **Landing structure.** The hero's world bleeds off its bottom edge into the next section, which rises over it as a paper card with an arched top. Then full-bleed bands about one viewport tall, with asymmetric display titles (Clash Grotesk, the Editorial direction; Tanker is no longer used on the Site) that bleed off the edge; the background shifts between paper, mist and night blue; at most one red band per page, red otherwise only on CTAs and key words. Diagrams use a restricted set (world blue, night blue and one red accent).
- **The Platform on the Site.** One big visual per section, in a clean contained card: real Platform screens rendered frozen and inert from a fixed event state, not screenshots.
- **Other Site pages.** Same fun feel, but clean and informative.

## Testing Decisions

- **One seam: the event state module.** Tests drive it only through its public actions and assert on what it exposes (Feature status, Payment status, choices, today's date, event ready). They never inspect its internals, so the implementation can change freely.
- **What a good test looks like.** It describes behaviour in the glossary's words, for example: "after requesting every feature and the suppliers confirming, features that require a sinal show Sinal needed and the others show Ready"; "the event is ready only when every feature is Ready"; "paying a sinal makes that feature Ready"; "Included with venue features start Ready"; "choosing Automatic marks due payments as paid when time advances past their due date".
- **Tour tests at the same seam.** Running the Tour script's actions up to a given step leaves the event state as expected, for example: "after step 10, the chosen venue and sound system are in every feature's contract and the chosen payment mode is set"; "every step from start to finish runs without error whatever the Choice point answers".
- **Money and Tour control tests at the same seam.** For example: "paying a sinal reduces the first payment due by the sinal"; "with Ask me first, advancing past a due date leaves it Payment due until payments are approved"; "Pay everything now leaves every feature Paid in full"; "the Wallet balance after finalising equals the deposit minus everything paid"; "replaying the script to step n gives the same state as running it forward to step n"; "running the script after manual changes (a feature requested by hand, the venue changed) never errors".
- **Not covered by automated tests.** Screen layout, animations, the intro clip and the Site's content are checked by looking at them.
- **Design (stage 3) adds no new test seam.** The restyle must not change behaviour, so the existing event state and Tour tests must keep passing. The look is checked by rendering the screens and with Impeccable: its detector hook on every UI edit, then critique and audit (including WCAG 2.2 AA contrast and focus) before the stage is done.
- **Prior art.** None yet; the repo has no code. Tests run on Vitest (ADR 0001).

## Out of Scope

- The Supplier view (Marcos) and its sign-in option: a future idea, only if time allows.
- The 3D Studio itself (stage 5). Only its "coming soon" entry is in scope here.
- The detailed content of each Site page (stage 6).
- In stage 3: the animated Hero world and scroll animations, a Platform sidebar, the search input and filter pills, dark mode (not planned at all), and any layout or content redesign.
- Platform layout and navigation details (stage 4).
- Tours for other personas (Lucas, Fernanda) and other events.
- Any backend, real payments, real authentication, real Agents or a real API.
- Ticketing beyond a "not used for this event" state.

## Further Notes

- Vocabulary follows `GLOSSARY.md`: Demo, Site, Platform, Tour, Choice point, Workspace home, Agent's draft, Event overview, Studio preview, Guardian, Event feature, Feature status, Standard contract, Payment status, Sinal, Wallet, Payment rule, Payment mode, Ops centre, Agent, Hero world.
- **Stage 2 (tracer bullet) builds a rough version of all of this.** Plain HTML with minimal CSS; placeholder data in one data file, separate from the rules ("Venue A / B / C", "Sound: Large / Small", round prices near R$130k, no photos); the screens the Tour visits that are not designed yet are bare pages printing the event state; the intro clip is a text pop-up with Replay; the time jump is a plain "6 weeks later" message; the party night (run sheet, check-in count, live alert) and the ratings are static text; Play advances every 6 seconds. The event state rules are complete and tested from stage 2. The Site is a stub Home with its navigation bar ("coming soon" pages), "Open Bash" and the link back.
- The founding document and `docs/bash-summary.md` were updated to match the sinal model (no timed refundable holds). Their brand sections (cobalt, coral, teal, Archivo, Inter) are replaced by the stage 3 brand at the end of stage 3.
- **Design references.**
  - *Site:* party.animade.tv (isometric world, funny characters, the blues); califa.github.io/swarm-site and surfsky.github.io/swarm-cursors-js/demo (swarm cursor motion); awwwards-style scroll storytelling. On Refero Styles: Agence Foudre (main: oversized display type anchored to a corner, sections filling the viewport, flat surfaces, whitespace, colour as an exclamation), Dayos (floating pill nav, move from the first section to the rest), MindMarket (hero bleeding into the next section), Flayks (full-bleed bands, asymmetric titles, background shifting between sections), Zapier (product screens in contained cards, simple geometric diagrams, restricted palette).
  - *Platform only:* Linear (calm, precise density, tables), Stripe (money and trust, tables), a pinch of Partiful (party energy in key moments), and Cycle on Refero Styles (component patterns only, not its colours or fonts: filled plus ghost buttons, sidebar items, search and filter pills, tinted pill badges, white cards on a light canvas).
  - In every case Bash's own palette, fonts and decisions win.
