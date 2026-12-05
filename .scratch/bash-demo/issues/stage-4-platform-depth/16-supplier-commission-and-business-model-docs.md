# 16: Supplier commission and the business model docs

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 25, 151; Implementation Decisions: Platform depth (stage 4), "Event state: money" and "Business model in the docs"); `GLOSSARY.md` (Supplier commission, Bash plan, Guardian)

**What to build:** Ana sees how Bash earns without paying a fee herself. Each supplier carries its commission rate in the data (12% standard, 10% verified or high volume; the about 5% repeat-client rate never applies to Ana). Financials says "You paid no fee. Suppliers paid Bash R$X in commission", from a new event state read. Juliana's Guardian card says "Your named Guardian" instead of "Dedicated tier".

The docs follow the new business model: Bash plans (Personal, Business, Enterprise) replace the Guardian tiers; revenue is supplier commission plus Business and Enterprise subscriptions, ticket fee (0 to 5%), advances and insurance; no organiser service fee on Personal. Update `docs/bash-summary.md` and the founding document (revenue, worked examples, unit economics, human layer), keeping them consistent with each other and with the glossary.

**Blocked by:** 14 (Packages in the event state)

**Status:** done

- [x] Each supplier has a commission rate in the data; a new read gives the commission total on what has been paid (or committed; say which in the Financials wording)
- [x] Financials shows the "You paid no fee. Suppliers paid Bash R$X in commission" line
- [x] The Guardian card reads "Your named Guardian"; no "Dedicated tier" left in the Platform
- [x] Test: "the commission total equals the sum of each paid supplier's rate times its price"
- [x] `docs/bash-summary.md` and `docs/founding-document.html` describe Bash plans, the Guardian by plan and event size, and the new revenue model with reworked examples and unit economics; no organiser service fee on Personal
- [x] `npm test` and `npm run build` pass
