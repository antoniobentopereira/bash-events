# Site copy

All words for the Site's five pages and the footer, drafted for review before any page is built (ticket 48, stage 6). Pages take their words from here.

**How to read this.** Pages run band by band, in the order the spec gives. Each band has its copy and, where it has one, a **Visual** line: a one-line description of the coded 2035 screen or object it shows (built in HTML, CSS and JS for the Site, not taken from the Demo). Notes in *italics* are for the build, not for the page.

**Rules.** Present tense of 2035. Bash's figures are stated as facts. Real-world sources appear only on Our story, cited (a licence credit, such as the film band's "Voice: ElevenLabs", is not a source). Sentence case, short lines, no em dashes. Terms follow `GLOSSARY.md`. Money as the Platform writes it, "R$ 122.500" (`formatMoney`; ticket 65 F4). The numbers do not need to match the brand film.

---

## Bash in 2035: the figures

One list, used everywhere a number appears. The founding document's 2035 targets are the spine; the rest is invented within reason.

| Figure | Copy |
| --- | --- |
| Bookings | R$ 8 billion booked through Bash in 2034 |
| Events | 110,000 events a year |
| Supply | 38,000 verified venues and suppliers |
| Venue twins | 21,000 venues scanned in 3D |
| Agents | 6 in 10 bookings start with an agent |
| People | Every event has a person who answers for it (1,400 Guardians, one 24/7 ops centre) |
| Speed | Brief to fully booked in under a day, on median |
| Outcomes | 99.4% of events close with no open incident |
| Reach | 32 cities in 6 countries |
| Fee | R$ 0 in fees for organisers on Personal |

Cities: every Brazilian state capital (27), Buenos Aires, Santiago, Bogotá, Mexico City and Lisbon. Madrid, Paris and London open later in 2035.

---

## 1. Home

### 1.1 Hero

*Keeps the static blueprint stage until stage 7. Keeps its own headline (not the brand line).*

- **Headline:** Think of the event. Bash takes it from there.
- **Lead:** Venues, suppliers, contracts and money in one place, planned by AI and answered for by a person.
- **Buttons:** Open Bash (red, filled) · Take the tour (ghost)

### 1.2 Arched paper card: the problem, then three beats

- **Problem line:** Your agent can plan any event in seconds. The world it has to hire still runs on chats, PDFs and trust.
- **Beat 1. AI plans.** Tell Bash what you want, in a sentence or a voice note. Your agent turns it into a full plan, priced from real events.
- **Beat 2. Bash makes it real.** Verified venues and suppliers, live dates, standard contracts and money held safely until the work is done.
- **Beat 3. A person answers for it.** Every event has a Guardian: someone with a name, who picks up when it matters.

### 1.3 Film band

- **Eyebrow:** The film
- **Title:** Bash in 95 seconds
- **Poster line:** From a 15th birthday to a stadium, one place to make it real.
- **Button:** Play the film (1:35)
- **Credit (small, under the card):** Voice: ElevenLabs
- **Placeholder until the file exists:** Film coming soon. *(Styled poster, no player.)*

**Visual:** a poster frame from the film (the festa's cake, its sparklers lit) with a round play button; captions on by default when played.

### 1.4 Brand line band (night blue)

- **Huge type:** AI plans. Bash makes it real.
- **Below:** And a person answers for it.

### 1.5 The agent drafts it

- **Eyebrow:** Plan
- **Title:** Your agent drafts it. You decide.
- **Body:** Say "a wedding for 150 in Santa Teresa, late September, garden feel, around R$140k." Your agent sends the brief to Bash and gets back a whole event: a venue with the date free, every supplier it needs, a budget split from thousands of real weddings, and a timeline. Nothing is booked until you say so.
- **Points:**
  - Start from a sentence, a photo, a budget or a venue.
  - Every pick shows why: fit, ratings from paid events, price.
  - Change anything; the plan adjusts around it.

**Visual:** a voice note bubble ("a wedding for 150 in Santa Teresa...") unfolding into a plan card: venue with "28 Sep free", 11 features with Bash's Choice tags, a budget bar at R$ 136.400 of R$ 140.000, and a "Drafted by your agent, please review" banner.

### 1.6 3D Studio (night blue)

- **Eyebrow:** See it first
- **Title:** See the party before you pay for it.
- **Body:** Every venue on Bash has a venue twin: a measured 3D copy of the real room, with photoreal renders on request. Your event goes in it, with its stage, bar, tables and lights, at the hour it happens. Bash checks what the eye can't: power per circuit, exits, capacity, floor load and where the sound will reach.
- **Points:**
  - Day, sunset or night, from any seat in the room.
  - Feasibility checked before anyone signs.
  - Suppliers comment on the model, not in a chat.

**Visual:** a Studio frame (toolbar, layers panel with Experience and Infrastructure on) around a venue ready for a party; overlays: measurement lines ("18.4 m"), a circuit tag ("40 A circuit, 31 A used"), a sound coverage heat map over the dance floor, crowd flow arrows toward the exits. *(The venue is a Higgsfield render, prompt 1 in section 8.)*

### 1.7 Money that waits for the work

- **Eyebrow:** Pay
- **Title:** Money that waits for the work.
- **Body:** Money goes into the event's Wallet once. It leaves when the work is done: a sinal (paid up front to hold the date), the rest on the milestones in the contract. Suppliers can see their money is there. You can take back what isn't committed, any time. Selling tickets? Ticket money lands in the same Wallet and pays the suppliers.
- **Points:**
  - Held safely, released on milestones.
  - Pay by hand, on a schedule, or let Bash pay for you.
  - No Pix on trust. Ever.

**Visual:** Lucas's ticketed party for 1,200: ticket sales flowing into the Wallet (R$ 96.000 in), four supplier rows with milestone bars (Sinal paid, 50% on the night, rest the morning after), and a live margin figure ticking up.

### 1.8 A person answers for it

- **Eyebrow:** Guardian
- **Title:** AI does the work. People own the outcome. (Ticket 57, critique F10: set large in two tones; "A person answers for it" is the brand line's.)
- **Body:** Every event on Bash has a Guardian who reviews the plan, steps in on exceptions and picks up the phone. On the night, a 24/7 ops centre watches every event live and has a replacement on the way before you notice.
- **Points:**
  - A named Guardian on events above R$ 50.000; a team on Business and Enterprise.
  - The ops centre covers nights and weekends.
  - Included on every plan, Personal too.

**Visual:** a Guardian thread on the final day of an amateur tennis tournament: an alert ("Rain from 16:40, 80%"), the Guardian's reply ("Trophy ceremony moves under the clubhouse roof; tent crew on the way"), a timeline that ticks to "Solved, organiser told", and her avatar with "Your Guardian".

### 1.9 Who uses Bash

- **Title:** Every size, one place.
- **Intro:** Bash enters by size, not type. The same tools run a garden wedding and a convention.
- **Scale strip** (ticket 73, critique F15; replaced the five persona cards), smallest to largest:
  - **150 guests. Clara and Rafael, a wedding.** A garden in Santa Teresa. One brief from their agent; Bash books 11 suppliers.
  - **250 guests. Ana, mother.** A festa de 15 in Barra. She sees the party before paying and has one person to call.
  - **1,200 a day. A tennis club.** An amateur open: courts, stands and food stalls. Ticket money pays its 26 suppliers.
  - **10,000 a day. A convention promoter.** 212 suppliers in one system: zoning, permits, exhibitors and money.

**Visual:** the Hero world's four finished scenes as stills, growing from left to right, each above its number, who runs it and one line. No icons.

### 1.10 Bash in numbers

- **Title:** Bash today.
- **Figures:** R$ 8 billion booked in 2034 · 110,000 events a year · 38,000 verified venues and suppliers · 6 in 10 bookings start with an agent.
- **Closing line** (under the figures, critique F17): Every event has a person who answers for it.

### 1.11 Closing band (red, the page's one red band)

- **Title:** Your next event starts here.
- **Line:** Open Bash, or take a guided tour through a real party.
- **Buttons:** Open Bash · Take the tour

---

## 2. How it works

### 2.1 Hero

- **Title:** How an event happens on Bash.
- **Lead:** Five phases, from the first idea to the last payment. Your agent does the work, suppliers deliver, and a Guardian answers for it all the way.
- **Phase strip:** Plan · Book · Pay · Run · Wrap up *(anchors to the bands below, matching the Platform's sidebar)*

### 2.2 Plan

- **Steps folded in:** Brief, Plan, Design
- **Title:** Plan: from a sentence to a whole event.
- **Features:**
  - **Brief from anything.** A sentence, a voice note, a moodboard, last year's event or just a budget. Bash turns intent into supplier requirements: "elite open bar" becomes a spirits list, a bartender count and the ice.
  - **Date intelligence.** Which dates are free, which cost less, and what else is on in the city that weekend.
  - **3D Studio, with photoreal renders on request.** Your event in a measured twin of the venue, at the hour it happens.
  - **Feasibility checks.** Power per circuit, exits, capacity, floor load, sound coverage and a neighbour-noise check, before anyone signs.
  - **Crowd flow simulation.** Watch 250 guests arrive, queue at the bar and leave; move the bar if the line blocks an exit.
- **Who does what:** *Agent* drafts the plan and the budget. *Guardian* reviews it and flags what the agent missed. *Suppliers* comment on the 3D model.

**Visual:** Ana's festa de 15 anos: a feasibility panel beside a small isometric plan, with checks ticking green ("Exits: 4 of 4 clear", "Floor load OK") and one amber ("Sound reaches the neighbours at 52 dB after 22:00: turn the speakers 15°").

### 2.3 Book

- **Steps folded in:** Hold, Contract
- **Title:** Book: no chats, no PDFs.
- **Features:**
  - **Agent-to-agent negotiation.** Your agent talks to the venue's and suppliers' agents, inside the Mandate you set: a spending limit, what it may sign, what always needs you.
  - **The requirements graph.** Every supplier is checked against the others and the venue: the sound needs 40 A, the venue gives 63 A; the cake table needs shade at 15:00.
  - **One signature, plain language.** Standard contracts for each supplier type, summarised in a page you can read. Suppliers confirm on Bash; some ask for a sinal, paid up front to hold the date.
  - **Change orders that cascade.** 12 fewer guests: catering, chairs and transport adjust in every contract at once.
- **Who does what:** *Agent* negotiates and prepares the contracts. *Guardian* checks anything unusual. *Suppliers* confirm and countersign.

**Visual:** Fernanda's offsite for 150: an agent-to-agent thread (venue's counter-offer, "Accepted within Mandate: R$ 148.000 of R$ 420.000"), then a one-page summary with seven suppliers and a single "Sign all" line.

### 2.4 Pay

- **Steps folded in:** Fund, Sell, Pay
- **Title:** Pay: money held safely until the work is done.
- **Features:**
  - **Protected Wallet.** One deposit; payments leave on the contract's milestones. Withdraw what isn't committed, any time.
  - **Chip in.** Family and friends add money by link, with a note. The couple sees who gave what.
  - **Insurance at checkout.** Cancellation, rain and liability cover, bound with the booking.
  - **Ticketing in the same Wallet.** Batches, promoters, meia-entrada rules; ticket money pays the suppliers.
- **Who does what:** *Agent* schedules the payments. *Guardian* mediates if a payment is disputed. *Suppliers* see committed money before they buy stock.

**Visual:** a wedding Wallet: balance R$ 138.200, a "Chip in" card ("Tia Lúcia added R$ 2.000: for the bar!"), a milestone list with Sinal paid and Due 21 Sep, and an "Insured" badge.

### 2.5 Run

- **Steps folded in:** Run
- **Title:** Run: the night is covered.
- **Features:**
  - **Live run sheet.** Minute by minute, shared with every supplier, with live arrival: you see the buffet van 6 minutes out.
  - **24/7 ops centre.** Watches every event live. A supplier late or a generator down: a replacement is on the way, from a backup network that is already booked.
  - **Guest concierge.** Guests ask the event's assistant where to park, what's vegetarian, when the valsa starts.
  - **QR check-in.** Phones at the door, a live count, meia-entrada checked for ticketed events.
- **Who does what:** *Agent* keeps the run sheet current. *Guardian* and the ops centre handle exceptions. *Suppliers* check in and follow the sheet.

**Visual:** a convention's first morning: a check-in counter (8,412 of 10,000), a run sheet with a "now" line at 10:15, supplier pins arriving on a small venue map, and one alert resolved by the ops centre.

### 2.6 Wrap up

- **Steps folded in:** Finalise, Learn, Repeat
- **Title:** Wrap up: closed, rated, remembered.
- **Features:**
  - **Proof of delivery.** Photos, check-ins and timestamps close each milestone. Disputes are protected: money stays held while the Guardian mediates under the contract.
  - **Ratings that can't be faked.** Only from paid, completed events, on punctuality, quality and communication.
  - **Plan it again.** Clone the event, rebook the same suppliers, or scale it up.
  - **Event memory.** What worked, what ran out, who people loved: kept for next time, yours and nobody else's.
- **Who does what:** *Agent* reconciles and exports. *Guardian* closes the event. *Suppliers* get paid and rated.

**Visual:** Lucas's monthly party, the morning after: margin R$ 41.300 withdrawn, five supplier ratings, and an Event memory card ("Ice ran out at 01:40: order 30% more") with "Plan it again" for next month.

### 2.7 Suppliers (closing band)

- **Title:** Bash has two sides.
- **Lead:** Suppliers run their business on Bash too: fewer useless quotes, money they can count on and a reputation that only grows.
- **Features:**
  - **Calendar sync.** One calendar, kept true for every agent that asks.
  - **Price rules.** Set prices by date, size and distance; quotes come out instantly.
  - **Quote assistant.** Answers requests in minutes, in your voice, from your profile.
  - **Scans and a verified badge.** Bash checks you in person and scans your venue or gear.
  - **Crew scheduling.** Who works which event, with call times from the run sheet.
  - **Advances.** Committed money paid early, before the event.
  - **Shared gear pool.** Rent generators, tents and staging from other suppliers when yours are out.
- **Button:** Join Bash as a supplier *(opens a coming-soon note)*

**Visual:** Marcos's supplier calendar for May: weekends booked, two weekdays filled by corporate events, an incoming request with an instant quote, and an "Advance available: R$ 18.000" card.

---

## 3. Pricing

### 3.1 Hero

- **Title:** Free to plan. Free to party.
- **Lead:** On Personal you pay suppliers' prices and nothing else. Companies and big events choose a plan that fits.

### 3.2 Plans (three cards)

**Personal: Free**
- For families, friends and anyone planning their own event.
- No service fee, ever.
- Your agent, the 3D Studio, contracts and the Wallet.
- A Guardian on every event: shared under R$ 50.000, named above it.
- 24/7 ops centre on the night.
- **Button:** Open Bash

**Business: from R$ 1.500 a month**
- For companies, producers and planners.
- Everything in Personal, plus:
- Negotiated supplier discounts.
- Seats, roles and approvals.
- Company agents with spending limits.
- Invoicing, notas fiscais and exports.
- A priority Guardian team that knows your rules.
- **Button:** Talk to us *(coming-soon note)*

**Enterprise: custom**
- For conventions, festivals, tournaments and large companies.
- Everything in Business, plus:
- A dedicated team of 3 to 10+, led by former big-event organisers.
- Permits, zoning and authorities.
- Custom contracts, API and MCP access, insurance.
- Ops SLA on the day.
- **Button:** Talk to us *(coming-soon note)*

### 3.3 How Bash earns

- **Title:** How Bash earns.
- **Lead:** Mostly from suppliers, inside the prices you already see. Here is all of it.
- **Rows:**
  - **Supplier commission.** 12% of the price. 10% for verified or high-volume suppliers. About 5% on a supplier's own repeat clients, so bringing them to Bash costs little.
  - **Ticket fee.** 0 to 5%, and free when the event already pays Bash another way.
  - **Business and Enterprise plans.** A subscription or a retainer.
  - **Advances and insurance.** A monthly rate on money advanced to suppliers; a share of the premium on cover bought at checkout.
- **Note:** Suppliers set their own prices and charge the same on and off Bash. You never pay a fee on top.

**Visual:** one price split as a bar: "Buffet R$ 32.000 = R$ 28.800 to the supplier + R$ 3.200 to Bash (10%, verified)".

### 3.4 Worked example: Ana's festa de 15 anos

*Real numbers from the Demo's Tour (Guardian's tip applied, Casa Amendoeira).*

- **Title:** Ana's party, in reais.
- **Lead:** Sofia's festa de 15 anos. 250 guests in Barra da Tijuca, 14 features, a budget of R$ 130.000, on Personal.
- **Rows:**
  - Ana's plan: **R$ 122.500** (R$ 7.500 under budget)
  - Ana's fee to Bash: **R$ 0**
  - Suppliers paid: **12** (generator and cleaning came with the venue)
  - Suppliers received: **R$ 109.040**
  - Commission suppliers paid Bash: **R$ 13.460** (10% from the verified venue and buffet, 12% from the rest)
  - Her Guardian: **named**, because the event is above R$ 50.000
- **Bar labels** (inside the split bar, ticket 74): 12 suppliers · R$ 109.040 · Bash
- **Line:** Bash's R$ 13.460 commission pays for Juliana, Ana's named Guardian, the ops centre on the night and the protection on every payment.
- **Button:** Take the tour of Ana's party

### 3.5 For suppliers

- **Title:** For suppliers: pay only when you're paid.
- **Rows:**
  - Listing, profile and verification: free.
  - 3D scan of your venue or gear: free.
  - Calendar, price rules, quote assistant and crew scheduling: free.
  - Commission: only on bookings paid through Bash (12%, 10% verified or high volume, about 5% on your own repeat clients).
  - Advances: from 1.2% a month on the amount advanced.

### 3.6 FAQ

- **Why is Personal free?** Suppliers pay Bash a commission out of their price. It costs them less than chasing quotes and unpaid Pix.
- **Are prices higher on Bash?** No. Suppliers charge the same on and off Bash; it is part of being listed.
- **What does the Guardian cost?** Nothing extra. A Guardian is included on every plan.
- **Can I get my money back from the Wallet?** Yes, anything not committed to a signed contract, any time.
- **What if a supplier doesn't show up?** The ops centre sends a replacement, and the money for the missing work stays protected.
- **Can my own agent use Bash?** Yes. Give it a Mandate and it books within it. See For agents.
- **Do I pay to sell tickets?** 0 to 5%, and nothing when your event already pays Bash another way.

---

## 4. Our story

### 4.1 Why Bash exists (the 2027 problem)

- **Title:** Events were the last thing still built on trust and WhatsApp.
- **Body:** In 2027, a 300-person party in Rio meant three to five quotes for each of nine suppliers, a budget in a spreadsheet, deposits sent by Pix on trust and nobody to call when the generator failed at 11 pm. Agents could already plan anything in seconds. They had nowhere to make it real.
- **The 2027 phone** (the hero's object, ticket 74; a group chat, no real app's look):
  - Head: Festa 15 anos · suppliers / 9 suppliers, 1 organiser
  - Buffet: Quote attached. Valid until Friday. *(file: orcamento_v3.pdf)* 14:02
  - Organiser: Can you do R$ 95 a head? 14:10
  - DJ: Send the sinal by Pix today to hold the date. 16:41
  - Organiser: Sent. Receipt below. *(file: comprovante_pix.jpg)* 16:45
  - Venue: The generator's down. Who do we call? 23:04
  - 47 unread
- **Evidence (cited):**
  - Brazilians were expected to spend R$ 141.1 billion on events in 2025. (Abrape, 2025)
  - 62% of corporate requests went to one of the first three venues to reply, not the best one. (Cvent)
  - 52% of corporate buyers named inflexible contracts as a problem; 69% said food and drink cost more than expected. (Amex GBT, Meetings and Events Forecast 2026)
  - In the US, the average wedding needed 13 vendors. (The Knot, 2026 Real Weddings Study)
  - Ticket fees in Brazil ran from 10% to 20%. (Sympla and market comparisons)
  - Assistants had started selling tickets inside chat. (Ticketmaster in ChatGPT, 2026)
- **Closing line:** Most of the pain was never finding a supplier. It was everything after: committing, paying, and someone answering for it.

*Sources: the links in the founding document's Sources list. Show them as small footnotes under the band.*

### 4.2 Timeline, January 2027 to 2035

- **Title:** From one room in Barra to 32 cities.
- **Tags:** Product · Market · Money · Event · People
- ★ marks a big moment, with the coded object that symbolises it.
- Each year shows its ★ lines (or, in 2032 to 2034, one lead line: Jul 2032 permits, Nov 2033 the 1,000th Guardian, Mar 2034 agents above half); the rest fold under **"N more in 2030"**, which reads **"Fewer in 2030"** once opened (ticket 74).

**2027**
1. ★ **Jan 2027 · People** · Bash starts in a rented room in Barra da Tijuca with one question: why does a party still run on chats? *Object: a phone with chat bubbles spilling over its edges.*
2. **Feb 2027 · Market** · 50 suppliers and 30 organisers interviewed in Barra and Recreio.
3. **Mar 2027 · Money** · A licensed payment partner signs on: event money is protected from day one.
4. **Apr 2027 · Product** · A free quote assistant answers requests for 30 casas de festa and buffets.
5. **May 2027 · Product** · The first venues are scanned in 3D, by hand, with a phone.
6. ★ **Jun 2027 · Event** · The first event paid through Bash: a festa de 15 anos in Recreio, 180 guests, no Pix on trust. *Object: a standard contract with two signatures and a sinal stamp.*
7. **Sep 2027 · Product** · Planner v1: describe the party in your own words, get a plan.
8. **Dec 2027 · Market** · Year one: 500 suppliers, 1,000 events, R$ 5 million booked.

**2028**
9. **Feb 2028 · Product** · Ticketing joins the Wallet: ticket money pays the suppliers.
10. **Apr 2028 · Market** · São Paulo opens, supply first.
11. ★ **Jun 2028 · Product** · The API and MCP server open. Three days later, the first booking made by an agent: an office lunch for 40 in Pinheiros. *Object: a neon cursor clicking "Sign".*
12. **Aug 2028 · Event** · The first sports event: a beach volleyball cup in Copacabana.
13. **Oct 2028 · Money** · Seed round, on bookings and repeat customers.
14. **Dec 2028 · Market** · 3,000 suppliers, 6,000 events, R$ 40 million booked.

**2029**
15. **Mar 2029 · Money** · Insurance at checkout: cancellation and rain cover in one tap.
16. **May 2029 · Money** · Advances: suppliers are paid before the event on confirmed bookings.
17. ★ **Jul 2029 · Product** · The 3D Studio, with feasibility checks for power, exits and capacity, and photoreal renders on request. *Object: an isometric venue block with a "40 A" tag.*
18. **Sep 2029 · People** · 10,000 completed events; ratings now come only from them.
19. **Nov 2029 · Market** · 15% of bookings start with an agent.

**2030**
20. ★ **Feb 2030 · Event** · Rio Open: the fan village's suppliers are booked and paid through Bash. *Object: a tennis ball on a court line.*
21. **Apr 2030 · Product** · Agents book end to end, within the Mandates people give them.
22. **Jun 2030 · Market** · Bash runs in every Brazilian state capital.
23. **Sep 2030 · People** · The ops centre goes 24/7, with replacements in under an hour in 12 cities.
24. **Dec 2030 · Market** · 30% of bookings by agents; R$ 500 million booked.

**2031**
25. ★ **Mar 2031 · Money** · Bash becomes a licensed payment institution. *Object: a Wallet card with a lock.*
26. **May 2031 · People** · Bash Enterprise: a team of former big-event organisers joins.
27. **Aug 2031 · Product** · Venues scan themselves: a phone walkthrough becomes a measured twin in minutes.
28. **Oct 2031 · Event** · The first major event: a three-day geek convention in São Paulo, 10,000 visitors a day.
29. **Nov 2031 · Market** · Buenos Aires and Santiago open.

**2032**
30. **Mar 2032 · Product** · The shared gear pool: suppliers rent each other's generators, tents and staging.
31. **Jul 2032 · Product** · Permits on Bash: the event file goes straight to city hall and the fire department.
32. **Oct 2032 · Market** · Bogotá and Mexico City open; R$ 2 billion booked in the year.

**2033**
33. **Feb 2033 · Event** · An ATP Challenger in Florianópolis runs on Bash: courts, stands, food court and 600 crew.
34. **Jun 2033 · Product** · Event memory: every event remembers what worked, for next time.
35. **Nov 2033 · People** · The 1,000th Guardian.

**2034**
36. **Mar 2034 · Market** · Agents make more than half of all bookings.
37. **Jul 2034 · Product** · The requirements graph: every supplier checked against the others and the venue before anyone signs.
38. **Dec 2034 · Money** · R$ 8 billion booked in the year.

**2035**
39. ★ **Jan 2035 · Market** · Lisbon opens, Bash's first city in Europe. Madrid, Paris and London are next. *Object: a globe with a line from Rio to Lisbon.*
40. **Feb 2035 · Market** · 6 in 10 bookings start with an agent.
41. **Mar 2035 · People** · 110,000 events a year, and every one still has a person who answers for it.

### 4.3 Bash in 2035

- **Title:** What Bash became.
- **Figures:** 21,000 venue twins · 32 cities in 6 countries · 1,400 Guardians. (Ticket 57, critique F10: the others are on Home's "Bash today", so each page owns its figures.)

### 4.4 Six principles

- **Title:** What we believe.
1. **Agents are the main buyers.** Most events now start with an agent. We build the place where an agent can finish the job.
2. **Physical work stays physical.** Planning is nearly free. Stages, power, food and security still need people and gear, so that is where we put our care.
3. **Trust needs history.** Ratings come only from paid, completed events. They can't be bought or copied.
4. **Money is the glue.** When deposits, tickets and payouts run through one Wallet, everyone is protected and the event stays whole.
5. **Seeing is selling.** Nobody should pay for a party they can't see. Every venue gets a twin.
6. **People still want a person.** AI scales the work. It doesn't replace someone who answers for it.

---

## 5. For agents

### 5.1 Hero

- **Title:** The fastest way for an agent to make an event real.
- **Lead:** Search verified supply, hold dates, sign standard contracts and pay safely, through one API and an MCP server (the standard way agents plug into tools). Every booking is backed by a person who answers for it.
- **Buttons:** Read the docs · Get an API key *(both open a coming-soon note)*

### 5.2 Example MCP session

- **Label above the panel:** Example session. Illustrative only, not a live endpoint.
- **Caption:** Fernanda's company agent books a two-day offsite for 150 people, within its Mandate.

```text
agent ▸ search_venues
        { city: "Rio de Janeiro", guests: 150, nights: 2,
          dates: ["2035-05-14", "2035-05-15"], max_brl: 420000 }

bash  ◂ 7 venues fit. Top match:
        Sítio das Bromélias · match 96 · rating 4.8 (212 events)
        venue twin v14 · 3 halls · 220 seated · 3 × 63 A · step-free

agent ▸ request_feature
        { event: "offsite-may", venue: "sitio-das-bromelias",
          package: "two-day-retreat" }

bash  ◂ Venue confirmed the dates.
        Standard contract: venue v7 · R$ 148.000 · sinal 30% · rule: Split

agent ▸ sign_contract
        { request: "req_8Q2", mandate: "fernanda-ops-2035" }

bash  ◂ Signed within Mandate (R$ 148.000 of R$ 420.000 used).
        Sinal R$ 44.400 held in the Wallet.
        Guardian team notified: priority, Business plan.
```

### 5.3 Capabilities

- **Title:** Everything a person can do on Bash, an agent can do too.
- **List:** Search · Design · Hold · Contract · Pay · Sell · Monitor
  - **Search.** Verified venues and suppliers with live calendars and instant quotes from price rules.
  - **Design.** Place the event in a venue twin and run the feasibility checks.
  - **Hold.** Request suppliers; get confirmations and sinal terms back.
  - **Contract.** Sign standard contracts, the same for every supplier of a type.
  - **Pay.** Fund the Wallet, schedule milestones, withdraw what's left.
  - **Sell.** Ticket batches, promoters and codes.
  - **Monitor.** Run sheet, check-in and live alerts, as events.

### 5.4 Mandates

- **Title:** Mandates: your agent's limits, in writing.
- **Body:** A Mandate is what a person or a company lets an agent do: a spending limit, what it may sign, and what always comes back to a human. Every action is logged, and reversible where the contract allows.
- **Example:** Spending limit R$ 420.000 · May sign venue, catering, AV and transport · Always asks: anything over the limit, any change after signing.

**Visual:** a Mandate card in the Bash design system with three rows (Limit, May sign, Always asks) and a small log of the agent's last four actions.

### 5.5 Machine-readable venue twins

- **Title:** Venue twins agents can read.
- **Body:** Every twin is structured data, not just a picture: rooms, measurements, circuits and amps, exits, capacity per area, ceiling height and floor load. An agent can design a layout and check it with no human in the loop, then show the person a photoreal render.

**Visual:** a split panel: on the left, an isometric twin; on the right, its JSON (rooms, `power: { circuits: 3, amps: 63 }`, `exits: 4`, `max_standing: 320`).

### 5.6 Why agents choose Bash

- **Title:** 6 in 10 bookings on Bash start with an agent.
- **Body:** Agents take the path with the fewest unknowns. On Bash the supply is verified, the dates are live, the terms are the same for everyone, the money is protected and a person answers on the night. So agents come back.
- **Figures:** 38,000 verified venues and suppliers · 21,000 venue twins. (Ticket 57: "6 in 10" is already the title.)

---

## 6. Footer (every page)

- **Wordmark:** bash
- **Pages:** Home · How it works · Pricing · Our story · For agents
- **Actions:** Open Bash · Take the tour
- **Cities:** Rio de Janeiro · São Paulo · every Brazilian state capital · Buenos Aires · Santiago · Bogotá · Mexico City · Lisbon. Madrid, Paris and London later in 2035.
- **Fiction note:** Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass.
- **Back link:** ← antoniobento.me *(links to `../`)*

---

## 7. Coming-soon notes

- **Read the docs:** The developer docs are on their way. This is a case study, so there are no live endpoints yet.
- **Get an API key:** API keys aren't available in this demo.
- **Talk to us (Business, Enterprise):** Sales isn't part of this demo. Open Bash to see the organiser's side.
- **Join Bash as a supplier:** The supplier side of Bash is coming soon. Open Bash to see the organiser's side.

---

## 8. Higgsfield prompts for the 3D Studio band (run 2026-12-06; Antonio picked prompt 1)

*Run last in the stage, after the film production ends (Nano Banana Pro requested; the jobs ran on Higgsfield's free unlimited allowance, which reported the model as Nano Banana 2; no credits spent). Shown to Antonio before running. 16:9, elevated three-quarter view so the coded overlays sit on clear floor.*

1. **Garden hall under a glass roof, blue hour.** Photoreal architectural render of an empty event hall ready for a party, seen from a raised three-quarter angle: a steel and glass roof over a pale stone floor, 25 round tables of 10 with white linen and low flower centrepieces in coral and pink, a wooden dance floor that opens onto a lawn through tall glass doors, a DJ booth with two speakers, a long bar counter on the left, warm string lights and a few coloured stage lights just switched on, blue hour sky through the roof. No people, no logos, no text, no signage. Clean, warm, high detail, natural materials, soft shadows.
2. **Brick warehouse with a mezzanine, night.** Photoreal render of a converted brick warehouse set for a party, raised three-quarter view: exposed brick walls, black steel mezzanine along one side, polished concrete floor, a low stage with a lighting truss and moving heads glowing magenta and violet, a glossy dance floor, cocktail tables and a long bar under pendant lamps, open doors to a dark street. Empty of people, no logos, no text, no posters. Cinematic but realistic, high detail.
3. **Deck by the sea, sunset.** Photoreal render of an open wooden deck beside a pool facing the sea at sunset, prepared for a party for 200: round tables with white linen and peach flowers, a bar counter of light wood, a small stage with two speakers, festoon lights strung overhead, palm trees, the sea and a low hill on the horizon. Raised three-quarter view. No people, no logos, no text, no boats with names. Warm golden light, realistic, high detail.

## Added in ticket 57 (the Site critique's polish)

Short labels the polish added, with where they sit.

- **Home, a way deeper at the end of four bands' points:** "How agents book on Bash" (agent band, to For agents) · "Every phase, step by step" (3D Studio, to How it works) · "How Bash earns" (money, to Pricing) · "Why Bash exists" (Guardian, to Our story).
- **How it works, folded features:** "Two more in Plan", "One more in Book", "One more in Pay", "One more in Run", "One more in Wrap up", "Three more for suppliers".
- **Pricing, after the FAQ:** "Still curious?" with Take the tour of Ana's party.
- **For agents, hero:** "See a Mandate" (scrolls to the Mandates band) before Read the docs and Get an API key.
