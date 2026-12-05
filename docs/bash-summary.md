# Bash in brief

Summary of `docs/founding-document.html` (v0.2). Numbers are hypotheses unless the full document marks them as reported. When in doubt, the full document wins; when a decision changes the product, update both.

## One line

AI plans, Bash makes it real, and a human answers for it.

## The problem (as seen from 2035)

AI agents can plan any event in seconds, but the physical world they must hire (venues, crews, sound, food, security, generators) is offline, unverified and paid informally. Today events are built on WhatsApp, PDFs, site visits and Pix sent on trust. A 300-person party in Rio means 3 to 5 WhatsApp quotes for each of about 9 suppliers, a budget in a spreadsheet, no contract and nobody accountable on the night.

Most of the pain is not discovery. It is coordination, commitment, payment and accountability:

- Buyers pick whoever answers first, not whoever is best (62% of corporate RFPs go to one of the first three venues to reply, Cvent).
- Quoting is slow; contracts are inflexible or missing; payments are informal.
- Too many vendors to coordinate (13 for an average US wedding, The Knot 2026).
- Nobody can see the event before it happens: events are sold with photos of empty rooms.
- Ticket fees are high (10% to 20% in Brazil) and ticketing lives apart from suppliers.
- No accountability on the day: no-shows and chaos are solved by phone.

## The thesis

Agents take the path of least resistance. Bash is designed to be that path: one place, and one API, where an agent or a person can see verified supply, check live availability, hold dates, sign standard contracts, pay safely and hand accountability to a human. The first customers are people; the fastest-growing customers by 2035 are their agents.

What an agent needs, and why it still fails in 2035 without Bash:

| An agent needs to | 2035 without Bash |
| --- | --- |
| See verified supply | Reads everything, cannot tell a real venue from a pretty listing |
| Know live availability | Messages hundreds of supplier bots; answers inconsistent, calendars stale |
| Hold a date | Can negotiate one, but nothing makes it binding |
| Sign a contract | Drafts perfectly, but every supplier uses different terms |
| Pay safely to many parties | Payment rails move money but do not hold it per milestone or resolve disputes |
| Trust ratings | Fake reviews are trivial; only ratings from paid, completed events count |
| See the event before it exists | Beautiful images, not tied to the real room's measurements, power and exits |
| Hand off accountability | Agents cannot answer on the night; a person still has to |

Six pillars: agents become the main buyers; physical work stays physical; trust needs history; money is the glue (the Mercado Livre / Mercado Pago logic); seeing is selling; people still want a person.

## The product: nine modules on one data core

People use the apps; agents use the same capabilities through the API and an MCP server. The data core (supply graph, event outcomes, ratings, prices, 3D library) learns from every finalised event.

- **Planner.** Describe the event in words, by text or voice ("a sunset party for 120 friends, beach vibe, open bar, around R$40k"), or start from a budget, a venue or nothing. Splits the budget by category from past events; translates intent into supplier requirements ("elite open bar" becomes a spirits list, bartenders per guest, ice volume); builds the timeline and checklist. A person can accept, edit or reject each suggestion.
- **3D Studio.** A venue twin with two linked layers: experience (stage, bar, lounge, lighting, day / sunset / night) and infrastructure (circuits and amps, exits, capacity, ceiling height, floor load). Walk it at guest eye height; automatic feasibility checks; venue staff and suppliers comment on the model; off-platform suppliers can be placed too; agents read it as structured data. Designing here produces the plan, bill of materials and supplier requirements.
- **Marketplace.** Verified venues and suppliers (sound, bars, catering, decoration, generators, cleaning, security, tents, transport, staff). Verified in person first, then kept current by AI. Live calendars and capacity per date; instant quotes from price rules; ratings only from paid, completed events (punctuality, quality, communication). Organisers can add their own off-platform suppliers.
- **Contracts + holds.** The organiser requests a supplier and signs Bash's standard contract for that supplier type (change, cancellation, force majeure); the supplier confirms on the platform, which countersigns; some suppliers then require a sinal (a deposit that counts toward the price) to reserve the date. Cancellation follows each contract. Signature by people or by agents within limits their owners set; change orders tracked (headcount −12 → catering and transport adjust).
- **Wallet + escrow.** Money enters the event wallet once (organiser deposit and/or ticket sales). The organiser pays each supplier manually, schedules milestone payments, or lets Bash pay automatically. Uncommitted balance can be withdrawn any time. Suppliers can take advances on confirmed bookings.
- **Ticketing.** Event page, tiers, batches (lotes) that rise as the date nears, promoters with tracked links, discount codes, meia-entrada rules. Revenue lands in the event wallet and can pay suppliers. Low or zero fee: a convenience, not the profit centre.
- **Guests + run sheet.** Guest lists, invitations, RSVPs, QR check-in; minute-by-minute run sheet shared with all suppliers; live alerts (supplier late, headcount changed, weather risk).
- **Financials.** Total cost, committed vs paid, ticket revenue by type, attendance, organiser margin, budget vs actual live; exports for accountants; notas fiscais per supplier payment.
- **Guardian console.** The human layer's tool: portfolio of events, alerts, decisions to approve, escalation to the 24/7 ops centre, finalisation and post-mortem.

**Agent API + MCP** exposes every capability (search, design, hold, contract, pay, sell, monitor), plus machine-readable venue twins and supplier specs, and mandates with spending limits that are logged and reversible where possible.

Interfaces: organiser app, supplier app, guest pages, agent API + MCP server, WhatsApp assistant.

## Event lifecycle

1. **Brief.** Describe the event, or start from a budget, a venue or nothing.
2. **Plan.** Budget per category from past events; options proposed.
3. **Design.** Build it in the 3D Studio; venue and suppliers comment.
4. **Hold.** Request the venue and suppliers; each confirms, and some ask for a sinal to reserve the date.
5. **Contract.** Standard contracts signed by people or agents.
6. **Fund.** Money enters the wallet: deposit and/or ticket sales.
7. **Sell.** Tickets, guest lists, promoters and codes, if needed.
8. **Pay.** Manual, on milestones or automatic; withdraw any time.
9. **Run.** Run sheet, check-in, live alerts; Guardian and 24/7 ops on call.
10. **Finalise.** Final payments, reconciliation, P&L, ratings on all sides.
11. **Learn.** Outcomes feed ratings, prices and recommendations.
12. **Repeat.** Clone the event, rebook suppliers, or scale it up.

## Money

Wallet states for every payment: **Funded** (deposit or ticket sales) → **Committed** (assigned to a signed contract) → **Milestone due** (e.g. 30% at booking, 50% at T−7) → **Released** (paid to the supplier) → **Closed** (event finalised). Side paths: **Withdraw** (uncommitted balance back to the organiser), **Dispute** (Guardian mediates under contract rules; money stays protected), **Advance** (supplier gets committed money early, for a fee).

Bash plans: every organiser uses Bash on one.

- **Personal** (free): no service fee; the Guardian is included (see the human layer).
- **Business** (monthly subscription by seats, from about R$1,500 a month): negotiated supplier discounts, seats and approvals, company agents with spending limits, invoicing and exports, a priority Guardian team.
- **Enterprise** (custom: retainer plus a share of the budget): big events and large companies, with a dedicated team.

Revenue: supplier commission (12% of the price; 10% for verified or high-volume suppliers; about 5% on a supplier's own repeat clients), already inside the prices the organiser sees, so there is no organiser fee on Personal; plus Business and Enterprise subscriptions, ticket fee 0% to 5%, advances and insurance commission. Blended around 9% to 10% of bookings.

- **Private event.** A R$30k party on Personal: the organiser pays R$30,000 and no fee; suppliers receive R$26,400 after a 12% commission (R$3,600). Bash earns R$3,600.
- **Ticketed event.** 1,000 tickets × R$80 put R$80,000 in the wallet (plus a 3% ticket fee, R$2,400, from buyers). The producer books R$45,000 of suppliers, who receive R$39,600 after a 12% commission (R$5,400). Bash earns R$7,800; the producer withdraws a R$35,000 margin after the event.

Unit economics (Bash revenue per event, before human cost): kid's birthday R$960, festa de 15 anos (R$30k) R$3,600, ticketed party R$7,800, Ana's festa de 15 anos in the Demo (R$124k) R$13,640, wedding R$14,400, 300-person corporate event on Business R$50,000 (10% on verified suppliers) plus the subscription.

## The human layer

AI does the work; humans own the outcome. Every event has a Guardian accountable for it, and who it is follows from the Bash plan and the event's size. The supplier commission pays for it, so Personal stays free:

- **Personal, under about R$50k:** pooled Guardian in business hours (about 25 to 40 events each a month) plus the 24/7 ops centre on event days.
- **Personal, above about R$50k:** one named Guardian, priority line; an on-site producer above R$1M.
- **Business:** a priority Guardian team that knows the company's rules and approvals.
- **Enterprise:** a dedicated team of 3 to 10+, including former big-event organisers, handling permits and authorities.

On a small event, agents do the planning, quoting, contracting and follow-ups; the Guardian reviews, decides exceptions and is the person the organiser calls. During event hours the ops centre handles monitoring, no-shows and emergency replacements. Afterwards the Guardian closes the event: payments, ratings, lessons.

## Who it is for

Entry by event size, not type: small events of any type from day one in Rio (parties, festas de 15 anos, kids' birthdays, small corporate events, amateur tournaments). Medium opens 2028, large 2030, major 2031.

| Persona | Situation | Wants |
| --- | --- | --- |
| Ana, 44, mother | Festa de 15 anos for 200 guests in Barra, R$35k, no time | See the party before paying; one person to call; no surprises |
| Lucas, 31, producer | Monthly parties for 800 to 2,000; Sympla, WhatsApp, spreadsheet | Ticket money paying suppliers; live margin; lower fees |
| Fernanda, EA at a fintech | Organises offsites; her agent already books travel | An agent that books the event too, within policy, with invoices |
| Marcos, AV supplier | Sound and lighting in Jacarepaguá; 40 WhatsApp quotes a week | Prepaid bookings, idle weekdays filled, cash before the event |
| Casa de festa owner | 300-capacity venue; Saturdays sell out, weekdays do not | Committed holds, visibility to agents, 3D tours |
| Comic-Con style promoter | 10,000 visitors a day, hundreds of suppliers, many permits | One system for zoning, suppliers, permits, exhibitors and money |

## Use cases, step by step

- **15 anos party (Ana).** Brief (200 guests, Barra, R$35k, theme) → budget split and 3 venues with live dates → walks venues in 3D, picks one → reserves it with a sinal, buffet / DJ / decor suggested → suppliers comment on the layout → Guardian reviews, flags power for the DJ → Ana signs and funds the wallet → milestone payments scheduled → ops centre on call on the night → final payments, ratings, photos. *Outcome: no Pix on trust, sees the party before paying, one person to call.*
- **Corporate offsite by agent (Fernanda).** Company agent sends a mandate (150 people, 2 days, budget, rules) → 7 venues match → requests 3, all confirm → venue agents counter-offer → agent accepts the best fit within mandate → contract signed, deposit in escrow → Guardian checks plan and transport → catering, AV, transport confirmed → headcount −12, plan adjusts → invoices, reconciliation, ratings. *Outcome: no human copies data between systems; the Guardian supervises exceptions only.*
- **Ticketed party (Lucas).** Event page, batches, promoters → buyers pay into the wallet → books venue, sound, bar, security → suppliers accept, milestones set → live P&L → pays suppliers from the wallet → QR check-in with meia-entrada checks → automatic night-of settlement → withdraws margin next morning. *Outcome: one platform for tickets and suppliers, live margin, no second ticketing fee.*
- **Supplier's view (Marcos).** Gear scanned and verified → connects calendar, sets price rules → organisers and agents find him by live availability → assistant answers quotes in minutes → holds and contracts → deposit committed → asks for and receives an advance → delivers → balance released, rating grows. *Outcome: fewer useless quotes, money he can count on, a reputation that grows only on Bash.*
- **Big convention (promoter, Bash Enterprise).** Brief and Enterprise team assigned → venue twin and zoning in the 3D Studio (main stage, exhibitor hall, artist alley, food courts) → permits with city hall, fire department, police, minors' court → supplier plan for ~1,000 staff → exhibitors and sponsors sign → day passes and VIP tickets → milestone payments to hundreds of suppliers → inspections → on-site command centre → final P&L and post-mortem.

## Market

Brazil event consumption R$141B (Abrape 2025 projection, reported). TAM Brazil (contracted supply) R$55B to 85B; SAM (Rio + São Paulo) R$10B to 18B; target around R$8B in bookings and R$700M in revenue in 2035, with 60%+ of bookings started by agents.

## Path to 2035

Rio 2027 (small events, escrow via a partner, WhatsApp assistant, first 3D scans, Planner v1) → São Paulo 2028 (ticketing, agent API + MCP) → trust layer 2029 (insurance, advances, photoreal renders) → agents become the main channel 2030 → Bash Enterprise for big events and own payment licence 2031 → Latin America 2032 to 2034 → global launch 2035 (Portugal, Spain, France and England first).

Go-to-market: supply first in Barra, Recreio and Jacarepaguá, with a free WhatsApp quote assistant and free 3D scans as the wedge; then cerimonialistas as power users, then small events of every type, then corporate.

North star metric: GMV settled through the wallet. Others: agent share of bookings, on-platform retention, take rate, event success, events per Guardian, supply freshness, time to plan.

## Competition and moats

Closest competitor: Cvent (enterprise planners and hotels, software licences, 3D diagramming, AI agent skills). Bash differs on customer (everyone else), money (it holds the transaction), supply (informal WhatsApp suppliers), accountability (named Guardian), 3D (photoreal plus infrastructure checks) and geography (Brazil first, with Pix, meia-entrada and notas fiscais). Others: Sympla and Ingresse, Eventbrite, Ticketmaster, wedding directories, lead sites, agencies, generic AI assistants.

Moats: verified supply, 3D twin library, money flow, outcome data, agent default, human trust.

## Key risks

Off-platform deals, cold start, AI assistants as gatekeepers, payment regulation, supply quality and no-shows, Guardian costs that do not scale, liability, early 3D cost, big-event execution, seasonality, a slower AI timeline, fraud.

## Brand

Name: Bash. Wordmark: "bash" in lowercase, a hollow coral-pink neon outline in M PLUS Rounded 1c ExtraBold, glowing on deep navy (it breathes slowly on the Site, holds a steady glow in the Platform; every surface that shows it, sign-in included, is deep navy). Favicon: a neon-tube "b" on deep navy.

Palette: deep navy (night blue) #0E1632 as ink and party surface, deep blue #255191, world blue #4C97DE, mist #C3D3EC, paper #F6F8FC; Bash red #E0193F for the brand and the one filled action per screen; magenta and violet as accents; teal, yellow, pink and peach for status tints. Type: Clash Grotesk for all text (Site and Platform), Switzer for numbers. Flat (no shadows or gradients), pills and 16px cards; the Site is editorial and elegant, the Platform trust first. The full system is in `DESIGN.md`. The founding document keeps its own document styling (cobalt, Archivo, Inter), which is not the Bash brand.
