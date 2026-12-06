# 53: Pricing

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** The Pricing page replaces its coming-soon page. Impeccable `shape` first. The three Bash plans as cards (Personal free, Business from R$1,500 a month, Enterprise custom), "How Bash earns" as its own band (commission inside prices: 12%, 10% verified or high volume, about 5% on a supplier's own repeat clients; ticket fee 0 to 5%), Ana's worked example, supplier pricing and a short FAQ. If the worked example computes numbers, that calculation is one small pure function with a direct test; if the numbers are written in the copy, no test.

**Blocked by:** 48 (Site copy doc), 49 (Site shell)

**Status:** done

- [x] Shape done; plans, How Bash earns, worked example, supplier pricing and FAQ built from the copy doc
- [x] Worked example numbers agree with the Demo (tested only if computed)
- [x] Responsive checked by looking
- [x] `npm test` and `npm run build` pass

## Comments

- 2026-12-06: Built. Shape with Antonio: the three plans inside the night hero (Personal on paper with the red Open Bash, the others outlined with Talk to us notes), How Bash earns on paper with the buffet split bar (R$32,000 = R$28,800 + R$3,200, Bash's share in magenta), Ana's worked example as the page's one red band (a paper statement with the R$122,500 split bar and six rows; Take the tour of Ana's party), the supplier price list on mist, the FAQ open in two columns on paper. Ana's numbers are written, not computed, and agree with the Demo's tested end state (commission 3,000 + 3,200 + 7,260 = R$13,460; R$122,500 - 13,460 = R$109,040), so no new test. Words beyond the copy doc, for Antonio to confirm: the FAQ title "Questions about money.", the buffet card's header ("Buffet", "Sabor de Quintal · verified") and caption ("The buffet's price already holds Bash's commission. Ana pays R$32,000, as listed."), and Ana's statement foot ("Sofia's festa · Casa Amendoeira · 21 April 2035"). `TakeTourLink` takes a `label`. Checked in headless Chrome at 1440, 1024 and 390. Code review (standards and spec) applied: Bash plan naming per GLOSSARY, Switzer kept to numbers, one Recipient type, Ana's figures written once.
