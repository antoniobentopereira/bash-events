# Bash in two pages

Summary of `docs/founding-document.html` (v0.2). Numbers are hypotheses unless the full document marks them as reported. When in doubt, the full document wins; when a decision changes the product, update both.

## One line

AI plans, Bash makes it real, and a human answers for it.

## The problem (as seen from 2035)

AI agents can plan any event in seconds, but the physical world they must hire (venues, crews, sound, food, security, generators) is offline, unverified and paid informally. Today events are built on WhatsApp, PDFs, site visits and Pix sent on trust. Buyers pick whoever answers first, suppliers drown in quote requests, contracts are missing, and nobody is accountable on the night.

## The thesis

Agents take the path of least resistance. Bash is designed to be that path: one place, and one API, where an agent or a person can see verified supply, check live availability, hold dates, sign standard contracts, pay safely and hand accountability to a human. The first customers are people; the fastest-growing customers by 2035 are their agents.

## The product: nine modules on one data core

- **Planner.** Describe the event in words; it splits the budget, proposes options, translates intent into supplier requirements, and builds the timeline and checklist.
- **3D Studio.** Venue twin; place stage, bar and tables; day, sunset and night; feasibility checks (power, capacity, exits); suppliers comment on the model; agents read it as data.
- **Marketplace.** Verified venues and suppliers, live calendars, instant quotes, ratings only from paid, completed events.
- **Contracts + holds.** 48 to 72 hour holds, standard templates, signature by people or by agents within limits.
- **Wallet + escrow.** Money enters once (organiser deposit and/or ticket sales); paid manually, on milestones or automatically; withdraw any time; advances for suppliers.
- **Ticketing.** Tiers, batches, promoters, meia-entrada; revenue lands in the event wallet.
- **Guests + run sheet.** Lists, RSVPs, QR check-in, minute-by-minute timeline, live alerts.
- **Financials.** Cost, committed vs paid, ticket revenue, margin, budget vs actual.
- **Guardian console.** Human oversight, alerts, 24/7 operations centre.

Interfaces: organiser app, supplier app, guest pages, agent API + MCP server, WhatsApp assistant.

Event lifecycle: Brief → Plan → Design → Hold → Contract → Fund → Sell → Pay → Run → Finalise → Learn → Repeat.

## The human layer

Every event has a named Guardian, and the team grows with the budget:

- **Essential** (up to R$100k): pooled virtual Guardian plus the 24/7 ops centre on event days.
- **Dedicated** (R$100k to R$1M): one named Guardian.
- **Team** (R$1M to R$40M): team of 3, including an on-site producer.
- **Major** (above R$40M): 10+ people, including former big-event organisers.

## Who it is for

Entry by event size, not type: small events of any type from day one in Rio (parties, festas de 15 anos, small corporate events, amateur tournaments). Medium, large and major sizes open over time.

Personas: Ana (44, festa de 15 anos for 200 guests in Barra, R$35k budget), Lucas (31, producer of 800 to 2,000 person parties), Fernanda (executive assistant whose agent books offsites), Marcos (AV supplier), a casa de festa owner, a Comic-Con style promoter.

## Money

Revenue: organiser service fee 5% to 8%, supplier commission 3% to 5%, ticket fee 0% to 5%, advances, optional supplier subscription, insurance commission, custom Bash Major contracts. Blended around 8% to 10% of bookings.

Example: a R$30k party gives R$1,800 buyer fee plus R$1,200 supplier commission, so R$3,000 to Bash.

## Market

Brazil event consumption R$141B (Abrape 2025 projection, reported). TAM Brazil (contracted supply) R$55B to 85B; SAM (Rio + São Paulo) R$10B to 18B; target around R$8B in bookings and R$700M in revenue in 2035.

## Path to 2035

Rio 2027 (small events, escrow via a partner, WhatsApp assistant, first 3D scans) → São Paulo 2028 (ticketing, agent API + MCP) → trust layer 2029 (insurance, photoreal renders) → agents become the main channel 2030 → Bash Major and own payment licence 2031 → Latin America 2032 to 2034 → global launch 2035 (Portugal, Spain, France and England first).

## Competition and moats

Closest competitor: Cvent (enterprise planners and hotels, software licences, 3D diagramming, AI agent skills). Bash differs on customer (everyone else), money (it holds the transaction), supply (informal WhatsApp suppliers), accountability (named Guardian), 3D (photoreal plus infrastructure checks) and geography (Brazil first). Others: Sympla and Ingresse, Eventbrite, Ticketmaster, wedding directories, agencies, generic AI assistants.

Moats: verified supply, 3D twin library, money flow, outcome data, agent default, human trust.

## Key risks

Off-platform deals, cold start, AI assistants as gatekeepers, payment regulation, supply quality and no-shows, Guardian costs that do not scale.

## Brand today

Name: Bash. The founding document uses cobalt, coral (money and risk) and teal (supply), with Archivo and Inter. The real design system is defined in stage 2 and may replace this.
