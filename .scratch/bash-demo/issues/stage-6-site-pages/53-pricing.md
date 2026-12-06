# 53: Pricing

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** The Pricing page replaces its coming-soon page. Impeccable `shape` first. The three Bash plans as cards (Personal free, Business from R$1,500 a month, Enterprise custom), "How Bash earns" as its own band (commission inside prices: 12%, 10% verified or high volume, about 5% on a supplier's own repeat clients; ticket fee 0 to 5%), Ana's worked example, supplier pricing and a short FAQ. If the worked example computes numbers, that calculation is one small pure function with a direct test; if the numbers are written in the copy, no test.

**Blocked by:** 48 (Site copy doc), 49 (Site shell)

**Status:** ready-for-agent

- [ ] Shape done; plans, How Bash earns, worked example, supplier pricing and FAQ built from the copy doc
- [ ] Worked example numbers agree with the Demo (tested only if computed)
- [ ] Responsive checked by looking
- [ ] `npm test` and `npm run build` pass

## Comments
