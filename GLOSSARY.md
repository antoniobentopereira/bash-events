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
The predefined route through the real Platform screens, moved on by the visitor (Next or the arrow keys), which fills the screens in and uses them as it goes, pointing at one thing at a time.
_Avoid_: Tutorial, walkthrough, guided demo

**Hero world**:
The animated isometric world at the top of the Site's home page, cycling through the kinds of events Bash runs; each change of scene is built by cursors: Agent cursors drop a brief, the Bash swarm builds the venue in blueprint wireframe, and when the build is complete the scene turns solid as a Guardian cursor gives the final tick. People appear only as dots, never as characters.
_Avoid_: Simulation, hero animation, 3D world (the 3D Studio is where an event is seen in 3D)

**Founding memo**:
The document Bash's founders wrote in January 2027 on why every event will be planned by agents and why someone must still answer for it, published on the Site in 2035 and followed by "Bash in 2035", a part written by Bash on the market then and where it stands. Its words live in `docs/founding-memo.md`.
_Avoid_: Founding document (the internal working draft it came from), white paper, pitch deck

**Choice point**:
A moment where the Tour waits for the visitor to make their own decision before it continues (the venue, the Guardian's tip, the Payment mode).
_Avoid_: Interaction, step, checkpoint

**Demo control**:
The small "Demo" pill in the Platform's top bar (inside the Menu on phones) holding the stand-ins that drive the demo rather than the product: Jump to date, Supplier confirms and Start over (back to the Agent's draft). Disabled while the Tour is on.
_Avoid_: Debug menu, dev tools, admin panel

**Action point**:
A moment where the Tour waits for the visitor to do a step themselves, with no decision to make (sign, fund, pay sinais, approve payments). The caption says "Your turn".
_Avoid_: Choice point (when nothing is being decided), task

## The product

**Workspace home**:
The organiser's home in the Platform: all their events, with the active one highlighted.
_Avoid_: Dashboard, home page, my events

**Agent's draft**:
The event as the organiser's Agent prepared it, before the organiser reviews it; where the Tour starts.
_Avoid_: Draft (alone), template, proposal

**Event phase**:
One of the five stretches of an event's life, shown in the Platform's sidebar as done, now or later: **Plan**, **Book**, **Pay**, **Run** and **Wrap up**. The phase now is the one the Next step belongs to; a phase is done when the organiser has nothing left to do in it, even while scheduled payments still go out on their own.
_Avoid_: Stage, step, lifecycle step

**Next step**:
The one action Bash suggests the organiser does next on an event, read from where the event stands.
_Avoid_: To-do, task, call to action

**Event overview**:
The main page of one event: everything about it at a glance, including every venue and supplier, the 3D preview and the Guardian card.
_Avoid_: Event dashboard, event home, plan page

**Studio preview**:
The 3D preview on the Event overview that is the way into the 3D Studio ("View in Studio").
_Avoid_: Thumbnail, 3D button

**3D Studio**:
The Platform's module where an event is seen in 3D in its chosen venue, before it exists. Bash's scan team visits venues to build their venue twins.
_Avoid_: 3D view, viewer, simulator

**Venue twin**:
The 3D model of a venue that the 3D Studio places an event's features in. A venue without one has not been scanned yet.
_Avoid_: 3D model, scan, render

**Guardian**:
The person or team accountable for an event; in the Platform, a card that shows their tips (e.g. "the sound system is bigger than this party needs") and opens a chat or a call during business hours. Who the Guardian is follows from the Bash plan and the event's size: pooled on small personal events, a named person above about R$50k, a team on Business and Enterprise.
_Avoid_: Account manager, support agent, concierge, warden

**Event feature**:
One component the organiser hires to make up the event: the venue, a supplier (catering, bar, energy, security) or an attraction. Shown as "Features" in the Platform.
_Avoid_: Party feature, item, booking, service, component

**Marketplace**:
Bash's catalogue of verified venues and suppliers and their Packages. Opened from an Event feature, it shows only what fits that feature and the event; choosing there replaces the previous choice everywhere in the Platform.
_Avoid_: Feature marketplace, catalogue, store, supplier search

**Package**:
One offer a supplier sells, with what it includes and its price (e.g. a bar's Classic, Premium or Signature). An Event feature's choice is always a supplier and one of its Packages.
_Avoid_: Plan, product, option, tier

**Bash's Choice**:
The supplier and Package Bash's AI recommends for an Event feature, shown with a match score and a one-line reason: of the Packages that fit the event (date, guests, area), the best rated, then the cheapest. An event can have several features in one category (two DJs, two bars); each later one is recommended the best supplier not already recommended for an earlier one. Only a suggestion: it never changes the organiser's choice by itself.
_Avoid_: Best pick, featured, sponsored

**Feature status**:
Where an Event feature stands on booking: **Not booked** → **Awaiting confirmation** (the supplier must confirm on the Platform) → **Sinal needed** (only for suppliers that require a sinal) → **Ready**. An event is ready when every feature is Ready.
_Avoid_: Uncontracted, on hold, booked

**Standard contract**:
Bash's contract template for one supplier type, signed by the organiser when requesting an Event feature and countersigned by the supplier's confirmation.
_Avoid_: Agreement, terms

**Payment status**:
Where an Event feature stands on money, tracked apart from its booking status: **Payment due** (something must be paid now), **Up to date** (nothing due yet), **Paid in full**, or **Included** (provided by the venue: never due, never paid). It applies from the request on: a feature not yet requested has no Payment status ("no payments yet").
_Avoid_: Billing status

**Sinal**:
The deposit that reserves an Event feature, required by some suppliers after they confirm; it counts toward the price, and paying it makes the feature Ready.
_Avoid_: Signal, hold fee, deposit, advance (an advance is money paid early to a supplier)

**Wallet**:
The event's money: the organiser's deposits come in, payments to suppliers go out, and any amount can be withdrawn at any time; the Wallet warns when a withdrawal would leave less than is still to pay on signed contracts.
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

**Mandate**:
What an organiser lets their Agent do on Bash: its spending limit, what it may sign, and what always needs the organiser. Signing that takes the signed total over the spending limit is the organiser's own signature, not the Agent's.
_Avoid_: Permissions, settings, delegation

**Bash plan**:
What an organiser uses Bash on: **Personal** (free), **Business** (monthly subscription) or **Enterprise** (custom). Always written by name on screen.
_Avoid_: Plan (alone, which is the Event phase), tier, subscription (alone)

**Supplier commission**:
Bash's share of each supplier's price, already inside the price the organiser sees, so organisers on a personal event pay no fee of their own.
_Avoid_: Fee, service fee, take rate

**Agent**:
An AI from outside Bash acting for a person or company, reaching Bash through its API (e.g. Ana's agent). Bash's own intelligence is just "Bash".
_Avoid_: Bot, assistant (for an outside AI); "Bash agent" (for Bash's own AI)
