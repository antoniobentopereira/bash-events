# Founding memo

All words for the Founding memo page and its PDF (ticket 67, stage 8), for Antonio to read and edit before the page is built (ticket 68). The page takes its words from here.

**How to read this.** The memo runs in the order the page shows it: the cover, the 2-minute summary, the memo's sections (written by Bash's founders in January 2027, first person plural), the sources, then "Bash in 2035" (written by Bash in 2035). Notes in *italics* are for the build, not for the page. The five visuals are described where they sit and again in "Visual notes" at the end.

**Rules.** No em dashes. Terms follow `GLOSSARY.md`. Money as the Site writes it ("R$ 30.000"; billions as words, "R$ 8 billion"). In the founders' part, anything after January 2027 is a plan, so it is written as one ("we aim", "by 2030"); figures from the real world carry a source. Figures in "Bash in 2035" match the Site's figures list in `docs/site-copy.md`. The source is `docs/founding-document.html`; its draft parts (How to use, Open questions, Presentation ideas, the decisions log) are left out.

---

## Cover

*Full-screen night blue; the neon wordmark; a Hero world blueprint drawing itself behind. The PDF's page 1 is this cover, still.*

- **Wordmark:** bash
- **Eyebrow:** Founding memo
- **Title:** The place where agents and people make events real.
- **Place and date:** Rio de Janeiro · January 2027
- **Tagline:** Why every event will be planned by agents, and why someone must still answer for it.
- **Reading time:** A 25-minute read · a 2-minute summary first
- **Buttons:** Read the summary · Download PDF
- **Fiction line (small, at the foot of the cover and on the PDF's page 1):** Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass.

### Published note (above the summary)

*A short note in Bash's 2035 voice, set apart from the founders' text.*

We wrote this memo in a rented room in Barra da Tijuca in January 2027, before our first event. We publish it as it was, numbers and guesses included, because it is still the clearest account of why Bash exists. What happened next is at the end, in "Bash in 2035".

---

## The memo in two minutes

*Sits right after the cover, before the side table of contents starts. On the page: five short blocks with a bold lead line each.*

**The problem.** A 300-person party in Rio today means three to five quotes from each of about nine suppliers, a budget in a spreadsheet, deposits sent by Pix on trust and nobody to call when the generator fails at 11 pm. Finding suppliers is not the hard part. Committing, paying and having someone answer for the result are.

**What is changing.** AI agents can already plan an event in seconds, and assistants already sell tickets inside chat. Within a few years most event buying will start with an agent. But the physical world those agents must hire (venues, crews, sound, food, security, power) is offline, unverified and paid informally. An agent can draft the perfect plan and still have nowhere to make it real.

**What we are building.** Bash is one place, and one API, where a person or their agent can see verified venues and suppliers, check live dates, sign standard contracts, pay into a protected Wallet and hand the night to a human. Every event has a Guardian: a person who answers for it. The organiser on a personal event pays no fee; suppliers pay a commission from inside their price.

**Why it wins.** Agents take the path with the fewest unknowns. We will be that path: supply checked in person, dates that are true, terms that are the same for everyone, money held until the work is done and ratings that only paid, completed events can create. Each event makes the data, the ratings and the library of venue twins better, and none of that can be copied.

**The plan.** We start in January 2027 with small events in Barra, Recreio and Jacarepaguá, supply first. São Paulo and the agent API follow in 2028, every Brazilian capital in 2030, Latin America from 2031, Europe in 2035. By 2035 we aim to carry about R$ 8 billion of bookings a year, with six in ten started by an agent and every one of them still answered for by a person.

**In one line.** AI plans, Bash makes it real, and a person answers for it.

---

## 1. The problem: events still run on trust

**Our claim.** Most of the pain in events is not discovery. It is coordination, commitment, payment and accountability, and today nobody owns those four.

Picture Ana, planning her daughter's festa de 15 anos for 200 guests in Barra with R$ 35.000. She needs a venue, a buffet, a bar, a DJ, decoration, security, a generator and more. For each she asks three to five suppliers on WhatsApp, compares quotes in a spreadsheet and sends a sinal by Pix to hold the date, with no contract. On the night, if the power trips, she is the one on the phone.

This is not a Brazilian quirk. It is how events work almost everywhere below the corporate top end, and the evidence is consistent:

- **Buyers pick whoever answers first, not whoever is best.** 62% of corporate requests for proposals go to one of the first three venues to reply, and 80% of planners want an answer within four days (Cvent). Speed of reply wins over fit.
- **Quoting is slow.** Small meeting planners are 86% more likely to choose a venue that lets them book online (Cvent, 2026).
- **Contracts are missing or rigid.** 52% of corporate buyers name inflexible contracts as a problem, and 69% say food and drink cost more than expected (Amex GBT, Meetings and Events Forecast 2026). Families usually sign nothing at all.
- **Payments are informal.** Deposits go by Pix on trust, with no protection for either side. Some ticket platforms pay producers only after the event, so the producer funds the suppliers out of pocket.
- **There are too many vendors.** The average wedding in the United States needs 13 vendors, costs about US$ 34,000 and hosts 117 guests (The Knot, 2026 Real Weddings Study).
- **Nobody can see the event before it happens.** Venues sell with photos of empty rooms. Whether the power holds is discovered on the night.
- **Ticket fees are high and live apart from suppliers.** Brazilian ticket fees run from 10% to 20% (Sympla's 10% plus 2% to 2.5% processing, and market comparisons), and the ticket money sits on one platform while the suppliers are paid from another.
- **No one is accountable on the day.** No-shows and failures are solved by phone, by whoever is holding it.

There is a pattern under these problems. In live events, the money concentrates with whoever controls access: ticketing runs at margins of roughly 37% to 46% and sponsorship around 65%, while the promoters carrying the risk earn 3% to 6% or lose money (Live Nation and CTS Eventim, 2025 results). We do not want to be one more risk carrier. We want to be the gate that removes risk for both sides.

---

## 2. The market

**Our claim.** Events are a very large market made of many small transactions, and the part we can serve (contracted supply for events below the mega-event level) is big enough in Rio and São Paulo alone to build a large company.

Global "events market" estimates differ by two to four times between research firms, so we anchor on figures we can trace instead of one total. Business events alone account for about US$ 1.3 trillion of direct spending worldwide (Events Industry Council and Oxford Economics). Exhibitions add about €150 billion of direct spend (UFI, 2026). Weddings in the United States alone are about US$ 68 billion a year in core spend, derived from The Knot's study.

In Brazil, Abrape projected R$ 141.1 billion of consumption on events in 2025, across a supply chain of about 836,700 firms. Rock in Rio 2026 drew more than 700,000 visitors and an estimated R$ 3.36 billion in economic impact. Abrape is an industry association and its figures support policy campaigns, so we treat them as an upper bound.

From these anchors we size what Bash can address. Every figure below the reported ones is our assumption, to be tested.

| Layer | What it is | Bookings a year | Bash revenue a year |
| --- | --- | --- | --- |
| Total, world | Contracted venue and supplier spend for events (30% to 40% of business events spend, plus private events and weddings) | US$ 0.5 to 1 trillion | US$ 15 to 30 billion |
| Total, Brazil | Contracted event supply (40% to 60% of the R$ 141.1 billion) | R$ 55 to 85 billion | R$ 2 to 3 billion |
| Serviceable | Rio and São Paulo, without mega-events and hotel business locked in exclusive contracts | R$ 10 to 18 billion | R$ 350 to 630 million |
| Our aim, 2030 | 2% to 4% of the serviceable market | R$ 300 to 600 million | R$ 25 to 55 million |
| Our aim, 2035 | About a tenth of Brazil's contracted supply, plus Latin America and a first step into Europe | about R$ 8 billion | R$ 600 to 800 million |

A cross-check from the supply side: about 25,000 active event suppliers in Rio and São Paulo, at about R$ 400.000 of event revenue each, give about R$ 10 billion. The revenue column uses about 3.5% of bookings for the market layers and 9% to 10% for our own aims. Ticket sales are not counted.

The market is also shaped by size, not type. The same kind of event can be tiny or enormous: a formatura can be a R$ 30.000 party or a medical school graduation with the country's biggest artists, costing millions. So we will enter by size. Small events of any type (up to about R$ 100.000) open in 2027, medium events (up to R$ 1 million) in 2028, large events (up to R$ 40 million) in 2030 and major events above that in 2031.

> **Visual 1: market sizing.** *Placed after the table.* See "Visual notes".

---

## 3. The thesis: agents take the path of least resistance

**Our claim.** By 2035 most event buying will start with an agent, and agents will send their work to the place where they can finish the job with the fewest unknowns. Bash is designed to be that place.

A coding agent that needs to process images installs a well-known library; it does not write one from scratch. An agent asked to "throw a 300-person party in Barra on 14 March under R$ 80.000" will do the same. Without Bash it faces hundreds of separate supplier chatbots, stale listings, reviews it cannot trust and payments it cannot protect. With Bash it gets one interface where it can see verified supply, hold dates, sign, pay and hand a person the accountability.

Agents will be able to do each task on their own. What they will lack is a place where the tasks connect, with shared rules, real data and someone accountable.

| An agent needs to | In 2035, without Bash |
| --- | --- |
| See verified supply | It can read everything online, but cannot tell a real venue from a pretty listing |
| Know live availability | It can message hundreds of supplier bots at once; the answers are inconsistent and the calendars stale |
| Hold a date | It can negotiate a hold, but nothing makes it binding across thousands of small suppliers |
| Sign a contract | It drafts perfectly, but every supplier uses different terms, so comparing stays hard |
| Pay many parties safely | Agent payment rails (Visa Intelligent Commerce, Google's AP2, the Agentic Commerce Protocol) move money; they do not hold it per milestone or settle disputes |
| Trust ratings | Fake reviews cost nothing to make; only ratings tied to paid, completed events mean anything |
| See the event before it exists | It can generate a beautiful image, but not one tied to the real room's measurements, power and exits |
| Hand off accountability | It acts, but cannot answer for the night; a person still has to |

Six beliefs hold the thesis up:

1. **Agents become the main buyers.** Assistants already sell tickets inside chat: Ticketmaster launched inside ChatGPT in 2026.
2. **Physical work stays physical.** AI makes planning nearly free. Staging, power, security and food still need people and equipment, so value moves to whoever coordinates that layer reliably.
3. **Trust needs history.** Ratings built from paid, completed events cannot be faked or copied.
4. **Money is the glue.** Once deposits, ticket revenue and payouts run through one Wallet, the event stays whole. Mercado Livre proved this with Mercado Pago.
5. **Seeing is selling.** 3D renders changed how property is sold. Events will follow, and whoever holds the model holds the project.
6. **People still want a person.** The bigger and more emotional the event, the more organisers want a named human. AI scales the human; it does not replace accountability.

Our first customers are people. Our fastest-growing customers, by 2035, will be their agents. We design for both from the first day.

---

## 4. The product, and how Bash's AI works

**Our claim.** One product serves both people and agents: the same capabilities sit behind the organiser's app and behind an API, and every event follows the same lifecycle from a sentence to the last payment.

### The lifecycle

An event on Bash moves through five phases, and the organiser always sees which one is now and what the next step is.

- **Plan.** Describe the event, or start from a budget, a venue or nothing. Bash splits the budget by category from past events, proposes a venue and every supplier the event needs, and places the event in the 3D Studio.
- **Book.** Request the venue and suppliers. Each request signs Bash's Standard contract for that supplier type; the supplier confirms on Bash, which countersigns. Some suppliers then ask for a sinal, a deposit that counts toward the price, to reserve the date.
- **Pay.** Money enters the event's Wallet once, from the organiser's deposit, from ticket sales or both. It leaves on the dates each contract sets.
- **Run.** A minute-by-minute run sheet shared with every supplier, check-in at the door, live alerts, and the Guardian and the ops centre on call.
- **Wrap up.** Final payments, a nota fiscal for every payment, a full account of the money, ratings on all sides, and the option to plan it again.

> **Visual 3: the event lifecycle.** *Placed here.* See "Visual notes".

### How Bash's AI works

Bash's intelligence does the work between a sentence and a signed event. Agents from outside, acting for people and companies, reach the same intelligence through our API.

- **The planner.** An organiser describes the event in their own words, by text or voice: "a sunset party for 120 friends, beach vibe, open bar, around R$ 40.000". The planner turns intent into supplier requirements. "Elite open bar" becomes a spirits list, a bartender count per guest and a volume of ice, not a generic bar quote. It splits the budget from past events and drafts the whole event, with its timeline, for the organiser to review. Nothing is booked until a person, or an agent within its limits, says so.
- **Matching to verified supply.** For each Event feature, Bash recommends one supplier and one of its Packages, Bash's Choice: of the Packages that fit the event's date, guests and space, the best rated, then the cheapest. Every recommendation shows its reason and a match score. It is only a suggestion; the organiser can see every fitting supplier and choose another.
- **Checking the plan against itself.** Bash checks each supplier against the venue and the others: the sound system against the venue's circuits, the guest count against the exits, the size of the speakers against the size of the party. When something does not fit, the Guardian sees it and suggests the change.
- **Agents through the API and MCP.** Every capability is exposed to outside agents: search, design, hold, contract, pay, sell and monitor. From 2028 we will publish the API and a server for the Model Context Protocol, the open standard through which agents plug into tools, so any assistant can book on Bash without custom work. Venue twins are machine-readable, so an agent can check a layout with no human in the loop.
- **The Mandate.** An agent acts on Bash only within a Mandate: what its person or company lets it do. A Mandate sets a spending limit, what the agent may sign and what always needs the person. Anything that would take the signed total over the limit is the person's own signature, never the agent's. Every action is logged, and reversible where the contract allows.

### The modules

Under the apps and the API sits one data core (supply, prices, ratings, event outcomes and venue twins) that learns from every finished event. Around it: the Marketplace of verified venues and suppliers with live calendars and instant quotes; the 3D Studio, where each venue twin has an experience layer (stage, bar, tables, light at any hour) and an infrastructure layer (circuits, exits, capacity, floor load) that suppliers comment on; contracts with change orders that cascade (twelve fewer guests, and catering and transport adjust); the Wallet; ticketing with batches (lotes), promoters and meia-entrada rules, whose money pays the suppliers; guest lists and QR check-in; live financials; and the Guardian console.

---

## 5. Supply: winning and keeping venues and suppliers

**Our claim.** Supply quality is the product. In an agent world a wrong listing does not cost a click; it causes a physical failure on someone's night. So we will win suppliers with tools they want, verify them in person, and keep them with money they can count on.

### Winning them

We start supply first, in one dense area: Barra, Recreio and Jacarepaguá, full of casas de festa, buffets and party suppliers. Our wedge is a free WhatsApp quote assistant. A supplier gives us a structured profile (what they offer, their prices by date and size, their calendar) and the assistant answers the forty quote requests they get each week, in minutes, in their voice. They get time back; we get the structured supply data a marketplace needs. In the first year we will also scan venues in 3D for free.

Everything a supplier needs to run their business on Bash is free: listing, verification, the 3D scan, calendar, price rules, the quote assistant. Suppliers pay only when they are paid.

### Verifying them

Every venue and supplier is checked in person before it is listed: the business exists, the venue's capacity and power are what it says, the gear is the gear in the photos. After that, AI keeps the profile current from calendars, conversations and completed events, and a supplier whose calendar goes stale stops being recommended.

### The scan team and the venue twins

A small scan team visits each venue with a phone and a laser measure and builds its venue twin: a measured 3D copy of the room with its circuits, exits, capacity per area, ceiling height and floor load. In 2027 this is slow, partly manual work, and we accept the cost for the venues that matter most. Phone scans already produce usable 3D models, and the cost falls every year; by around 2031 we expect venues to scan themselves, with a walkthrough becoming a measured twin in minutes. The scan team is the bridge until then. A venue without a twin is simply marked as not scanned yet.

### Keeping them

- **The Standard contract.** One contract per supplier type, the same for everyone, with clear change, cancellation and force majeure rules. Suppliers stop writing their own; agents can compare like with like.
- **Guaranteed payment.** Once money for a contract is in the Wallet, the supplier can see it is there. It is released on the contract's rule (before, at the start, after, or split), and a disputed amount stays protected while the Guardian mediates. From 2029, suppliers will be able to take an advance on a confirmed booking, paid before the event.
- **Ratings that can't be faked.** Only paid, completed events create ratings, scored on punctuality, quality and communication. A good reputation built on Bash grows only on Bash.
- **Demand they could not reach alone.** Agents find a supplier by live availability, so idle weekdays get filled by corporate events and the Saturday sells out sooner.

---

## 6. The Guardians: a person who answers for every event

**Our claim.** AI does the work; people own the outcome. A named human answering for every event is what lets a family trust a platform with their daughter's party, and what lets an agent hand off the one thing it cannot do.

### Why they matter

An agent can plan, negotiate, sign and pay. It cannot stand in a venue at 11 pm, decide what to do about a failed generator and be held responsible for that decision. The Guardian is that person: they review the plan, decide the exceptions, mediate disputes and close the event. On the night, a 24/7 ops centre watches every event live and sends replacements from a backup network.

### Who the Guardian is

Who answers for an event follows from the Bash plan and the event's size:

- **Personal, under about R$ 50.000.** A pooled Guardian, working in business hours across a portfolio of events, with the ops centre on the night.
- **Personal, above about R$ 50.000.** A named Guardian with a priority line; an on-site producer for events above R$ 1 million.
- **Business.** A priority Guardian team that knows the company's rules and approvals.
- **Enterprise.** A dedicated team of three to ten or more, led by former big-event organisers, handling permits and authorities.

### How they scale

On a small event, AI does the routine work and the Guardian handles exceptions. That is what makes the cost work. Our rough model: a Guardian costs about R$ 10.000 a month fully loaded, and the ops centre adds about R$ 100 per small event. A pooled Guardian handling 25 small events a month in 2027 costs about R$ 400 per event; as agents take on more of the routine work we expect 60 a month by 2030 (about R$ 170) and around 120 by 2035 (about R$ 85). A named Guardian handles five to ten events a month, about R$ 1.250 per event, which is why named Guardians start where the Supplier commission can pay for them. We will measure events per Guardian every month.

### What we aim for by 2035

More than a thousand Guardians, every event with a person who answers for it, and almost every event closing with no open incident.

---

## 7. Money

**Our claim.** Money is where trust is made. If deposits, ticket revenue and payouts run through one Wallet, every side is protected, the event stays on Bash, and we can earn from suppliers instead of charging the organiser.

### The Wallet

Money enters the event's Wallet once, from the organiser's deposit, from ticket sales, or both. It leaves for a supplier only on a signed contract, on that supplier's payment rule. The organiser chooses how due payments go out: automatically, after asking them first, or all at once. Any amount can be withdrawn at any time; the Wallet warns before a withdrawal would leave less than is still owed on signed contracts.

Every payment moves from **funded** to **committed** (assigned to a signed contract), **due**, **released** and **closed**. A **dispute** keeps the money held while the Guardian mediates under the contract; an **advance** pays a supplier committed money early, for a fee.

### Sinais

Some suppliers ask for a sinal after they confirm: a deposit that reserves the date and counts toward the price. On Bash a sinal is paid into a signed contract, not sent by Pix on trust, and paying it makes the feature ready.

### Escrow and payouts

Holding client money in Brazil requires authorisation from the Central Bank. We start with a licensed payment partner: event money sits in segregated accounts at a regulated institution, and payouts go by Pix, which settles instantly and costs almost nothing. When volume justifies it (we expect 2031) we will apply for our own licence as a payment institution.

### Bash plans

Every organiser uses Bash on a Bash plan:

- **Personal: free.** For anyone planning their own event. No service fee, ever; the Guardian included.
- **Business: from about R$ 1.500 a month.** For companies, producers and planners: supplier discounts, seats and approvals, company agents with spending limits, invoicing, a priority Guardian team.
- **Enterprise: custom.** For big events and large companies: a retainer plus a share of the budget, with a dedicated team.

### The Supplier commission and other revenue

Bash earns mainly from the Supplier commission: 12% of the supplier's price, 10% for verified or high-volume suppliers, and about 5% on a supplier's own repeat clients, so bringing them to Bash costs little. The commission is already inside the price the organiser sees. Suppliers charge the same on and off Bash, so the organiser on Personal pays nothing extra. Around the commission sit the Business and Enterprise plans, a ticket fee of 0% to 5% (free when the event already pays Bash another way), a monthly rate on advances, and a share of the premium on insurance bought at checkout. Blended, we expect revenue of about 9% to 10% of bookings.

Two examples show the mechanism:

- **A private party on Personal.** A R$ 30.000 festa de 15 anos. The organiser pays R$ 30.000 and no fee. Suppliers receive R$ 26.400 after a 12% commission. Bash earns R$ 3.600.
- **A ticketed party.** 1,000 tickets at R$ 80 put R$ 80.000 in the Wallet, plus a 3% ticket fee of R$ 2.400 paid by buyers. The producer books R$ 45.000 of suppliers, who receive R$ 39.600 after a 12% commission. Bash earns R$ 7.800; the producer withdraws a R$ 35.000 margin the morning after.

> **Visual 2: the money flow.** *Placed after the two examples.* See "Visual notes".

### Unit economics

Bash's revenue per event, before acquisition costs. Human cost uses the Guardian model above; payment costs are close to zero on Pix. All figures are our assumptions.

| Event | Supplier spend | Bash plan | Bash revenue | Human cost | Contribution |
| --- | --- | --- | --- | --- | --- |
| Kid's birthday party | R$ 8.000 | Personal | R$ 960 | R$ 300 | R$ 660 |
| Festa de 15 anos, 200 guests | R$ 30.000 | Personal | R$ 3.600 | R$ 500 | R$ 3.100 |
| Ticketed party, 1,000 people | R$ 45.000 | Personal | R$ 7.800 | R$ 700 | R$ 7.100 |
| Wedding, 150 guests | R$ 120.000 | Personal | R$ 14.400 | R$ 3.000 | R$ 11.400 |
| Corporate event, 300 people | R$ 500.000 | Business | R$ 50.000 plus the subscription | R$ 15.000 | R$ 35.000 or more |
| Convention, 10,000 a day | R$ 20 million or more | Enterprise | R$ 800.000 or more | a dedicated team | custom |

Even the smallest event pays for its Guardian. The larger the event, the more the named human is worth to the organiser, and the more the commission can pay for them.

---

## 8. Regulation and trust

**Our claim.** An events platform that holds money, handles personal data and lets agents sign is regulated three times over. We will treat each rule as a feature, not a cost, because trust is what we sell.

- **Personal data (LGPD).** Guest lists, phone numbers, ID for meia-entrada and check-in data are personal data under Brazil's General Data Protection Law (Lei 13.709/2018). We collect only what an event needs, keep it only as long as needed, never sell it, and let every guest see and delete their data. We answer to the national authority, the ANPD.
- **Payments licensing.** Holding and moving client money needs Central Bank authorisation (Lei 12.865/2013 and its rules for payment institutions). We start on a licensed partner's rails, with client money segregated from ours, and apply for our own payment institution licence when volume justifies it. Advances are credit, so they will run through a licensed credit partner until we hold the right licence. Insurance is sold by a licensed insurer, with Bash as distributor, under the insurance regulator, SUSEP.
- **AI rules.** Brazil's AI bill (PL 2338/2023) is moving through Congress, and Europe's AI Act will apply when we arrive there. Whatever their final form, we will build to the same principles: people know when an agent acted, every agent action is logged, a Mandate limits what an agent may sign, the person signs anything over its limit, and a human answers for the outcome.
- **Consumers and events.** Our contracts follow the Consumer Defence Code (Código de Defesa do Consumidor) for personal events; ticketing follows the meia-entrada law (Lei 12.933/2013); every supplier payment has its nota fiscal.

---

## 9. Partners

**Our claim.** We will build the event layer ourselves and partner for everything that is already solved, so the team spends its time on supply, money and the human layer.

### Who we start with in 2027

*Real companies, named for what each brings; Antonio's call (stage 8). Names in text only, no logos.*

- **Celcoin.** Banking-as-a-service and Pix infrastructure, so event money sits in segregated accounts at a licensed institution until we hold our own licence.
- **Meta, through the WhatsApp Business Platform.** The channel for our first product, the quote assistant, because WhatsApp is where Brazilian suppliers already work.
- **Clicksign.** Electronic signatures with legal validity in Brazil, for every Standard contract, signed by people or by agents within their Mandate.
- **NFE.io.** Notas fiscais issued automatically for every supplier payment.
- **Polycam.** Phone-based 3D scanning, so our scan team can capture a venue in an afternoon in year one.
- **Anthropic.** The models behind the planner and the quote assistant, with a second model provider kept ready, so no single provider is a point of failure.
- **Climatempo.** Weather forecasts for outdoor events, feeding the live alerts that warn a Guardian about rain before the organiser notices.
- **Sebrae.** Training for small suppliers in going digital: profiles, price rules and contracts. Most of our supply is small businesses, and Sebrae already reaches them.
- **Abrape.** The events industry association: market data, and a voice for event businesses with the authorities.

### Partnerships we expect to need

As we grow, we will connect to the agent payment rails (Visa Intelligent Commerce, Google's AP2 and the Agentic Commerce Protocol) so outside agents can fund a Wallet within their Mandate; add an insurer for cancellation, rain and liability cover at checkout (2029); and work with city halls and fire departments on sending permit files directly (2032).

*The 2035 partners, invented, are in "Bash in 2035".*

---

## 10. Competition

**Our claim.** Many companies serve a piece of the event. Nobody connects verified supply, protected money, agents and a person who answers for it, for the long tail of events and suppliers.

- **Sympla and Ingresse.** Ticketing and event pages in Brazil, with a strong brand among producers. No suppliers, no venues, no escrow; fees of 10% to 20%.
- **Eventbrite and Ticketmaster.** Ticketing with global reach, Ticketmaster now inside the big assistants. Tickets only, not suppliers or private events.
- **Wedding directories** (Casamentos.com.br, The Knot). Search traffic for weddings; contracting and payment happen elsewhere.
- **Lead sites** (GetNinjas and others). Sell leads to service providers, not outcomes, with no model of an event.
- **Agencies and cerimonialistas.** Relationships, taste and trust, but they do not scale and their tools are spreadsheets and WhatsApp. We will make them power users, not enemies.
- **General AI assistants.** They own the conversation, but need a reliable supply layer to act. We intend to be that layer.

### The closest one: Cvent

Cvent is building something that looks like our vision, with a 25-year head start, and we take it seriously. It has more than 34,000 customers and was taken private by Blackstone in a US$ 4.6 billion deal in 2023. In July 2026 it announced more than 70 product launches backed by a US$ 1 billion technology investment, including CventIQ Skills, which let AI agents run event workflows directly, among them from Claude and Salesforce Agentforce. It sourced US$ 16.5 billion of group business in 2024.

Where we differ: Cvent serves enterprise planners, marketers and hotels; we start with everyone else. Cvent earns from software licences and hotel leads; we earn from the transaction and hold the money. Its network is hotel-centred; ours is the informal supply that runs on WhatsApp. It sells tools; we put a person on the hook for the outcome. Its 3D diagrams floor plans; our Studio checks the real room's infrastructure for suppliers and agents. And we are built for Brazil first, with Pix, meia-entrada and notas fiscais.

We will not fight Cvent for enterprise meetings. We will win the segments it is not built for, become the best supply layer in Brazil and Latin America, and stay ready for either outcome: Cvent's agents booking Bash supply, or interest in buying us. If Cvent moves into payments and small events, our difference narrows to the money flow, the Guardians and local supply, so that is where we invest first.

---

## 11. The flywheel and the moats

**Our claim.** Every completed event makes the next one cheaper, safer and more likely to happen on Bash, and what it leaves behind cannot be bought.

The flywheel: more verified supply gives better options and better 3D; better options bring more organisers and agents; more organisers and agents mean more completed events; more completed events give better ratings and data; better ratings and data lower risk and prices; and lower risk attracts more supply.

> **Visual 4: the flywheel.** *Placed here.* See "Visual notes".

What it leaves behind are six moats:

- **Verified supply.** Every venue and supplier checked in person, then kept current. A copycat starts with stale, unverified listings.
- **The venue twin library.** Thousands of measured twins with infrastructure data, slow and costly to replicate.
- **The money flow.** Deposits, tickets and payouts in one Wallet. Leaving means redoing contracts, payments and invoices.
- **Outcome data.** Ratings from paid, completed events and the history of real prices. It cannot be bought.
- **The agent default.** Once agents learn that jobs finish on Bash, they come back without being asked.
- **Human trust.** A named person on every event and, at the top, a team of former big-event organisers.

---

## 12. Go-to-market

**Our claim.** Supply first, in one small area, until it is the obvious place to book there; then demand, from the people who plan the most events.

Our first 24 months:

| Months | What happens |
| --- | --- |
| 1 to 2 | Interview 50 suppliers and 30 organisers in Barra and Recreio; sign the payment partner. |
| 3 to 4 | The quote assistant, free, for 30 casas de festa and buffets; scan their venues. |
| 5 to 6 | The first 20 events through contracts and the Wallet, with a Guardian on each. |
| 7 to 12 | The planner, version one; 500 suppliers; partnerships with cerimonialistas. |
| 13 to 15 | Ticketing joins the Wallet; the first producers. |
| 16 to 18 | São Paulo, with the same supply-first playbook; the agent API and MCP server. |
| 19 to 21 | The first bookings made by agents; small corporate events and sports. |
| 22 to 24 | A seed round on bookings, revenue per booking and repeat use. |

Demand comes in three waves. First, cerimonialistas and party planners: they plan many events a year and become our power users. Second, any small event in the area: festas de 15 anos, birthdays, formaturas, small corporate events, amateur tournaments such as a tennis open or a beach volleyball cup. Third, companies: executive assistants and HR teams in Rio, then agencies, then the agents those companies run.

The number we steer by is money settled through the Wallet: it measures real trust, money that stayed on Bash. Around it we watch the share of bookings started by an agent (our thesis in one number), how often pairs who met on Bash book again on Bash (our leakage), events closed with no open incident, events per Guardian, and the time from brief to fully booked, which should be hours, not weeks.

---

## 13. Team and how it scales

**Our claim.** Bash needs three kinds of people from the start (product and AI, payments and operations, events), and a team that grows with the human layer, not ahead of it.

We are three founders: one who builds product and AI, one from payments and operations, and one who has produced events in Rio for a decade and knows its suppliers by name. In 2027 our first hires are a Guardian lead, a payments and compliance lead, two engineers, and a scan and verification team of two who visit every venue we list.

The team scales in three layers:

- **Product and engineering** stays small and grows with the platform, not with the number of events.
- **Supply** (verification, scans, supplier success) grows with each new city, which opens with the same playbook and a small local team.
- **The human layer** (Guardians and the ops centre) grows with events, but more slowly every year, as agents take the routine work. From 2031, Bash Enterprise will bring former big-event organisers onto the payroll.
We hire Guardians from the trade: producers, cerimonialistas, venue managers. They know what a bad night looks like.

---

## 14. Risks, and how we handle each

**Our claim.** Each serious risk has a specific answer built into the product, not just a plan to deal with it later.

- **Off-platform deals.** Organisers find a supplier on Bash and close on WhatsApp. *Our answer:* the organiser pays no fee, so going around Bash saves them nothing and loses the protected Wallet, the Guardian and the insurance. Suppliers pay about 5% on their own repeat clients; ratings count only for work done on Bash; contact details are shared after the contract, not before; and the free tools only work for events on Bash.
- **Cold start.** No supply, no buyers; no buyers, no supply. *Our answer:* supply first in one dense area, with the free quote assistant and free scans as the wedge, and cerimonialistas as the first power users.
- **Assistants become gatekeepers.** The big assistants own demand and charge for placement. *Our answer:* own what they cannot (verified supply, holds, the money flow, people), be the best-documented API and MCP server from 2028.
- **Payment regulation.** Holding client money needs a licence. *Our answer:* a licensed partner from day one, and our own licence when volume justifies it.
- **Supply quality and no-shows.** A wrong listing causes a physical failure on the day. *Our answer:* verification in person, ratings only from completed events, a backup supplier network with the 24/7 ops centre, and money released only on delivery.
- **Human costs that do not scale.** Guardians turn us into an agency. *Our answer:* pooled Guardians on small events, AI doing the routine work, named Guardians only where the Supplier commission or a Business or Enterprise plan pays for them, and events per Guardian measured every month.
- **Liability.** Who pays when something goes wrong? *Our answer:* clear Standard contracts in which Bash is the intermediary, not the producer (except on Enterprise); insurance at checkout from 2029; professional liability cover for Bash.
- **Big-event execution.** One failed large event damages the brand. *Our answer:* large events only from 2030 and major ones from 2031, as co-producer on mid-size events first, with former big-event organisers hired to lead.
- **A slower AI timeline.** If agents arrive later than we think, the thesis is late. *Our answer:* the product works for people today. Agents make it bigger; they are not needed for it to work.
- **Fraud.** Fake suppliers, stolen cards, invented disputes. *Our answer:* in-person verification, money held until delivery, proof of delivery for every milestone, and the Guardian as the person who looks.

---

## 15. Roadmap, 2027 to 2035

**Our claim.** Start small and deep, learn from every event, and add size, cities and features step by step. Every milestone here is a plan, not a promise; the targets are ours to beat or revise.

- **2027, Rio.** The payment partner, the quote assistant, the first scans, the first events through the Wallet by mid-year, the planner and the Standard contracts. Small events of any type. *Target: 500 suppliers, 1,000 events, R$ 5 million of bookings, two Guardians.*
- **2028, Rio and São Paulo.** Ticketing joins the Wallet; the agent API and MCP server, version one; the 3D Studio opens to suppliers; a seed round. Medium events open. *Target: 3,000 suppliers, 6,000 events, R$ 40 million.*
- **2029, the trust layer.** Insurance at checkout, advances to suppliers, the full 3D Studio with feasibility checks and photoreal renders on request, ratings from more than 10,000 completed events. *Target: 8,000 suppliers, 15% of bookings started by agents, R$ 150 million.*
- **2030, agents arrive.** Agents book end to end within Mandates; every Brazilian state capital; large events open; pooled Guardians handle 60 events a month. *Target: 30% of bookings by agents, R$ 500 million.*
- **2031, Bash Enterprise.** A big-events team of former organisers; our own payment institution licence; venues scan themselves; major events open; Buenos Aires and Santiago. *Target: R$ 1.1 billion, the first event above R$ 40 million.*
- **2032 to 2034, Latin America.** Bogotá and Mexico City; permits sent from Bash to city halls; conventions at full scale. *Target: from R$ 2 billion to R$ 5.4 billion.*
- **2035, global.** Most bookings start with an agent; every venue has a twin; every payment goes through the Wallet; a person still answers for every event. The first European cities, starting with Portugal, then Spain, France and England. *Target: about R$ 8 billion of bookings, about R$ 700 million of revenue, more than 60% of bookings by agents.*

> **Visual 5: the roadmap.** *Placed here.* See "Visual notes".

---

## 16. What we ask of ourselves

*A short closing section of the founders' part, before the sources.*

We are building something that will only work if three things are true at once: agents become the main buyers of events, the physical world they buy from can be made trustworthy, and people still want a person to answer for the night. We think all three are true. If we are wrong about the first, Bash is still a better way for people to make events. If we are wrong about the second, no one can build this. We are betting that the third will never be wrong.

Every event on Bash should end the same way: paid, rated, and with no one left holding the phone.

*The founders of Bash, Rio de Janeiro, January 2027*

---

## Sources

*Small type, numbered. Research synthesised with AI from company filings, trade bodies and trade press. Figures beyond the reported ones are the founders' assumptions, stated as such in the text. URLs from the founding document's Sources list.*

1. Abrape, R$ 141.1 billion projection for 2025. abrape.com.br
2. Abrape, employment in the events sector. abrape.com.br
3. Diário do Rio, Rock in Rio 2026 in numbers.
4. Live Nation Entertainment, full year 2025 results.
5. CTS Eventim, 2025 results.
6. Cvent, group sourcing volume record, 2024.
7. Cvent, hotel group sales and RFP response statistics.
8. Hotel Online, 20 statistics for hotel group sales teams.
9. Amex GBT, Meetings and Events Forecast 2026.
10. The Knot Worldwide, 2026 Real Weddings Study.
11. CNM, Économie des festivals 2024.
12. Events Industry Council and Oxford Economics, the global economic significance of business events (PCMA).
13. UFI, Global Exhibition Industry Report 2026.
14. Lumency and IEG, global sponsorship trends.
15. StubHub, annual report (10-K) 2025.
16. Ticketmaster, its app in ChatGPT.
17. Visa Intelligent Commerce, explained.
18. The state of agentic commerce.
19. Sympla, meia-entrada rules.
20. Tikzet, ticket service fees in Brazil.
21. Instituto Itinerante, alternatives to Sympla and payout timing.
22. Cvent, CONNECT 2026: 70+ innovations and a US$ 1 billion investment.
23. Business Wire, CventIQ Skills for AI agents.
24. Business Travel News Europe, Cvent's technology roadmap.
25. Cvent, Event Diagramming: 13,000 customers.
26. Cvent, company overview.
27. Yahoo Finance, Blackstone and Cvent.
28. Cvent's acquisitions of Reposite and Wedding Spot.
29. Brazil, Lei 13.709/2018 (LGPD); Lei 12.865/2013 (payment arrangements and institutions); Lei 12.933/2013 (meia-entrada); PL 2338/2023 (the AI bill).

*Sources 1 to 28 link to the URLs in `docs/founding-document.html`; source 29 links to the official texts at planalto.gov.br and camara.leg.br. Ticket 68 wires the links.*

---

## Bash in 2035

*A new part, set apart from the founders' memo (a full-width band or a change of ground), with its own heading in the table of contents. Written by Bash in 2035, present tense.*

**Lead.** Eight years later, here is where events stand, how agents changed the way they are bought, and what Bash has become. The founders' targets were guesses; some we missed, some we beat. These are the numbers now.

### The market now

Brazilians now spend about R$ 230 billion a year on events, and about R$ 110 billion of that is contracted supply: venues, food, bars, sound, light, decoration, security, power, staff. Across Latin America the contracted market is roughly twice Brazil's; in Europe, where we are just arriving, it is many times larger again.

The segments have not changed much in kind. They have changed in how they buy:

- **Private celebrations** (festas de 15 anos, birthdays, weddings, formaturas) are still the most numerous events and about four in ten of the reais booked on Bash. They are where an organiser most wants a person to call.
- **Corporate events** (offsites, launches, conferences, training days) are about a third of bookings, and the segment most bought by agents: a company agent with a Mandate books a two-day offsite in under an hour.
- **Ticketed parties and sports** (producers' monthly parties, amateur and professional tournaments) are about a sixth, and the segment where ticket money paying suppliers from one Wallet changed the most.
- **Major events** (conventions, festivals, large tournaments) are fewer than one in a thousand events but about a tenth of bookings, run by Bash Enterprise.

### How agents changed buying

Six in ten bookings on Bash now start with an agent, and the act of buying changed with them.

- **The request for proposals is gone.** An agent no longer emails three venues and waits. It asks for everything that fits the date, the guests and the budget, gets live answers from verified supply, and negotiates with the venue's and suppliers' own agents inside a Mandate. "Who answered first?" became "who has delivered?"
- **The brief got shorter.** People say what they want in a sentence or a voice note. The plan, the budget split and the supplier requirements come back whole. The median event on Bash goes from brief to fully booked in under a day.
- **Suppliers have agents too.** Most of our suppliers answer through their own agents, set by their price rules and calendars.
- **Outcomes beat advertising.** Agents read verified capacity, live calendars and ratings from paid events, not slogans. A small buffet with a perfect record now beats a big one with a big ad budget.
- **People still sign the big things.** Agents book within their limits; anything over a Mandate comes back to a person.

### The business at scale

In 2034, R$ 8 billion was booked through Bash: 110,000 events, with 38,000 verified venues and suppliers in 32 cities in 6 countries. 21,000 venues have a twin.

Revenue was about R$ 720 million, roughly 9% of bookings:

- **Supplier commission**, about R$ 560 million. Most suppliers now pay 10%, being verified or high volume, and much of the volume is repeat clients at about 5% or on Enterprise terms.
- **Business and Enterprise plans**, about R$ 80 million, from about 4,000 companies and the big events.
- **Advances and insurance**, about R$ 50 million. Advances start at 1.2% a month; insurance is bound at checkout on about half of all events.
- **Ticket fees**, about R$ 30 million, free on most events that already pay Bash another way.

Organisers on Personal still pay R$ 0 in fees. Ana's festa de 15 anos shows the model at the size of one family: R$ 122.500 booked, R$ 0 in fees for Ana, R$ 109.040 to her twelve suppliers, and R$ 13.460 of Supplier commission, which pays for her named Guardian, the ops centre on the night and the protection on every payment.

The human layer is our largest cost and our reason to exist: Guardians and the ops centre cost about a third of revenue, down from more than half in our first years. Bash has been profitable since 2032.

### The Guardians in 2035

Every one of the 110,000 events had a person who answered for it.

- **1,400 Guardians** and one 24/7 ops centre across three time zones.
- **About 80 pooled Guardians** for the small personal events, each following about 80 a month, against 25 in 2027.
- **About 320 named Guardians** for personal events above R$ 50.000, each with five to ten events a month.
- **About 1,000 people in Guardian teams** for Business companies and Bash Enterprise, many of them former producers and big-event organisers.
- **99.4% of events** close with no open incident.
- **Under an hour** to a replacement supplier in every city we serve, from a backup network that is already booked.

The 1,000th Guardian joined in November 2033. We still hire them from the trade.

### Partners in 2035

*Invented companies, standing for partnerships that only exist in 2035; marked here as invented for the build, not on the page. The 2027 partners stay in the founders' part.*

- **Plateia.** Audience response for business events. With the audience's opt-in, a speaker sees one curve of the room's attention through a presentation, aggregated across everyone who agreed: no one is identified, no images are kept, and nothing is stored beyond the curve. It is a trust point: the room learns, and no person is watched.
- **Abrigo Seguros.** Rain insurance that pays itself: if more than 10 mm falls on an outdoor event in its hours, the payout reaches the Wallet before the organiser asks.
- **Volt Móvel.** A shared network of mobile power across our cities, so a venue's circuits are never the limit and a failed generator is replaced from the nearest one.
- **Rota Crew.** A network of certified event crew (bartenders, security, stagehands, first aid) booked by the hour, with call times read straight from the run sheet.
- **Gêmeo.** The open standard for venue twins that venues use to scan themselves, so a twin made for Bash can be read by any agent.

### Where Bash stands

Bash is the default place where agents and people make events real in Brazil and Latin America, and it has just arrived in Europe: Lisbon opened in January 2035, with Madrid, Paris and London next. We carry about a tenth of the contracted event supply in the cities we serve.

Cvent remains strong in enterprise meetings and hotels, and its agents now book Bash supply in Brazil. The big assistants send their users' events to us rather than build their own event layer: verified supply, held money and people on the night cannot be generated.

What did not change is the line we wrote in 2027. AI plans, Bash makes it real, and a person answers for it. Every one of our 110,000 events last year had one.

*Bash, Rio de Janeiro, 2035*

---

## Visual notes

*The five visuals are drawn in code in the Site's style (no images), and print into the PDF. Each sits where its marker is in the text above.*

1. **Market sizing** (section 2, after the table). Nested shapes, largest to smallest: the world's contracted event supply (US$ 0.5 to 1 trillion), Brazil's (R$ 55 to 85 billion), Rio and São Paulo (R$ 10 to 18 billion), Bash's aim for 2030 (R$ 300 to 600 million) and for 2035 (about R$ 8 billion). Each shape names its layer and figure; the 2035 aim is the one accent colour. A small tag says which figures are reported and which are assumptions.
2. **The money flow** (section 7, after the two examples). The private party as a flow from left to right: the organiser's R$ 30.000 into the Wallet, out to the venue, buffet, bar, sound and decoration, with the R$ 3.600 Supplier commission split off to Bash, and a "no fee" label on the organiser. Optionally a second small flow for the ticketed party (ticket buyers R$ 80.000 plus the R$ 2.400 fee, suppliers R$ 39.600, Bash R$ 5.400 plus the fee, the producer's R$ 35.000 margin). Shows that the organiser pays the supplier's price and nothing more.
3. **The event lifecycle** (section 4, after "The lifecycle"). The five phases as a horizontal rail (Plan, Book, Pay, Run, Wrap up), the same names and order as the Platform's sidebar, each with its steps below (Brief, Plan, Design · Hold, Contract · Fund, Sell, Pay · Run · Finalise, Learn, Repeat) and a line for who acts: the agent drafts, the supplier confirms, the Guardian answers.
4. **The flywheel** (section 11). Six nodes on a circle with arrows between them: more verified supply, better options and 3D, more organisers and agents, more completed events, better ratings and data, lower risk and prices. The six moats sit beside it as short labels, not inside the circle.
5. **The roadmap** (section 15). A timeline from 2027 to 2035 with one row per track (cities, event sizes, product, money, agents' share of bookings) and the yearly booking targets as a small line rising from R$ 5 million to R$ 8 billion. In the founders' voice it is a plan, so its labels are targets.

---

## Check against the Platform and the Site

*The light check the ticket asks for: main ideas only, figures need not match.*

| Idea in the memo | Where it shows today |
| --- | --- |
| Five phases: Plan, Book, Pay, Run, Wrap up | The Platform's sidebar Event phases; How it works' phase rail |
| The planner drafts the event; nothing is booked until a person says so | The Agent's draft, where the Tour starts; Home's "Your agent drafts it. You decide." |
| Bash's Choice: best rated of what fits, then cheapest, with a reason | The Marketplace's Bash's Choice tag and match score |
| Standard contract signed on request, countersigned on confirmation; sinais for some suppliers | Feature status (Not booked, Awaiting confirmation, Sinal needed, Ready) |
| Wallet: deposit once, pay on each contract's rule, withdraw any amount, with a warning | The Wallet screen; Payment rules (Before, At the start, After, Split); Payment modes (Automatic, Ask me first, Pay everything now) |
| A Guardian on every event, pooled under R$ 50.000, named above, teams on Business and Enterprise | The Guardian card and its tip (the smaller sound system); Pricing's plans |
| Checking the plan against itself (sound against the venue's power) | The Guardian's tip in the Tour; How it works' requirements graph |
| The Mandate | The Platform's Mandate; For agents' Mandate band |
| 3D Studio and venue twins, a scan team, "not scanned yet" | The 3D Studio from the Studio preview; venues without a twin read as not scanned |
| Supplier commission inside the price, R$ 0 for organisers on Personal | Pricing's "How Bash earns" and Ana's worked example (R$ 13.460) |
| Notas fiscais per payment, exports | The Platform's Wrap up (notas fiscais, CSV export) |
| 2035 figures (R$ 8 billion, 110,000 events, 38,000 suppliers, 21,000 twins, 6 in 10 by agents, 1,400 Guardians, 32 cities, Lisbon) | The Site's figures list, Home's "Bash today", Our story |
| Milestones (payment partner 2027, API 2028, insurance 2029, licence 2031, Lisbon 2035) | Our story's timeline |

Differences, left on purpose: the founders' 2027 targets are plans, and "Bash in 2035" says where they were missed or beaten (for example, the founders hoped for about 120 small events a month per pooled Guardian; in 2035 it is about 80). The founders' unit economics use round illustrative events; the 2035 part uses Ana's real Demo numbers (R$ 122.500, R$ 13.460), as Pricing does.
