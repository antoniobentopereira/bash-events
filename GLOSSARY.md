# Bash case study

The vocabulary of the Norte Compass deliverable: an institutional site for Bash in 2035 that leads into a navigable platform with a guided tour.

## The deliverable

**Demo**:
The whole deliverable: the institutional site plus the platform.
_Avoid_: Prototype, mock-up

**Site**:
The institutional website of Bash in 2035, with several pages reached from a navigation bar.
_Avoid_: Landing (except for the site's home page)

**Platform**:
The organiser app of Bash, with all its screens, reached from the site. The only role view built; other roles appear as "coming soon".
_Avoid_: App, dashboard, product demo

**Tour**:
The predefined, play-button route through the real Platform screens, which fills them in and uses them as it goes.
_Avoid_: Tutorial, walkthrough, guided demo

**Hero world**:
The animated isometric world at the top of the Site's home page, cycling through the kinds of events Bash runs; each change of scene is built by cursors: Agent cursors drop a brief, the Bash swarm builds the venue in blueprint wireframe, and when the build is complete the scene turns solid as a Guardian cursor gives the final tick.
_Avoid_: Simulation, hero animation, 3D world (the 3D Studio is the only 3D)

**Choice point**:
A moment where the Tour pauses for the visitor to make their own decision before it continues.
_Avoid_: Interaction, step, checkpoint

## The product

**Workspace home**:
The organiser's home in the Platform: all their events, with the active one highlighted.
_Avoid_: Dashboard, home page, my events

**Agent's draft**:
The event as the organiser's Agent prepared it, before the organiser reviews it; where the Tour starts.
_Avoid_: Draft (alone), template, proposal

**Event overview**:
The main page of one event: everything about it at a glance, including every venue and supplier, the 3D preview and the Guardian card.
_Avoid_: Event dashboard, event home, plan page

**Studio preview**:
The 3D preview on the Event overview that is the way into the 3D Studio ("View in Studio").
_Avoid_: Thumbnail, 3D button

**Guardian**:
The named person or team accountable for an event; in the Platform, a card that shows their tips (e.g. "the sound system is bigger than this party needs") and opens a chat or a call during business hours.
_Avoid_: Account manager, support agent, concierge, warden

**Event feature**:
One component the organiser hires to make up the event: the venue, a supplier (catering, bar, energy, security) or an attraction. Shown as "Features" in the Platform.
_Avoid_: Party feature, item, booking, service, component

**Feature marketplace**:
The page listing the suppliers the organiser can choose for one Event feature (e.g. the venue marketplace), opened from the Event overview; choosing one replaces the previous choice everywhere in the Platform.
_Avoid_: Marketplace (alone), catalogue, store, supplier search

**Bash's Choice**:
The one supplier Bash's AI recommends in a Feature marketplace that has several options, shown with a match score and a one-line reason. Only a suggestion: it never changes the organiser's choice by itself.
_Avoid_: Best pick, featured, sponsored

**Feature status**:
Where an Event feature stands on booking: **Not booked** → **Awaiting confirmation** (the supplier must confirm on the Platform) → **Sinal needed** (only for suppliers that require a sinal) → **Ready**. An event is ready when every feature is Ready.
_Avoid_: Uncontracted, on hold, booked

**Standard contract**:
Bash's contract template for one supplier type, signed by the organiser when requesting an Event feature and countersigned by the supplier's confirmation.
_Avoid_: Agreement, terms

**Payment status**:
Where an Event feature stands on money, tracked apart from its booking status: **Payment due** (something must be paid now), **Up to date** (nothing due yet) or **Paid in full**.
_Avoid_: Billing status

**Sinal**:
The deposit that reserves an Event feature, required by some suppliers after they confirm; it counts toward the price, and paying it makes the feature Ready.
_Avoid_: Signal, hold fee, deposit, advance (an advance is money paid early to a supplier)

**Wallet**:
The event's money: the organiser's deposits come in, payments to suppliers go out, and the uncommitted rest can be withdrawn.
_Avoid_: Account, balance, escrow (escrow is how the Wallet protects money, not its name)

**Payment rule**:
When a supplier must be paid, set by the supplier: **Before**, **At the start**, **After** or **Split**.
_Avoid_: Payment terms, schedule

**Payment mode**:
How due payments leave the Wallet, chosen by the organiser: **Automatic**, **Ask me first** or **Pay everything now**.
_Avoid_: Payment setting, autopay

**Ops centre**:
Bash's 24/7 team that monitors events while they run and handles problems on the night, alongside the Guardian.
_Avoid_: Support, help desk, control room

**Agent**:
An AI from outside Bash acting for a person or company, reaching Bash through its API (e.g. Ana's agent). Bash's own intelligence is just "Bash".
_Avoid_: Bot, assistant (for an outside AI); "Bash agent" (for Bash's own AI)
