# 52: How it works

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** The How it works page replaces its coming-soon page. Impeccable `shape` first. Five bands, one per Event phase (Plan, Book, Pay, Run, Wrap up), each with what the agent, the Guardian and the suppliers do, the 12 lifecycle steps folded in, its features from the copy doc and one coded product visual. Ends with the suppliers band (Marcos's side) and a way into the Platform.

**Blocked by:** 48 (Site copy doc), 49 (Site shell)

**Status:** done

- [x] Shape done; five phase bands and the suppliers band built from the copy doc
- [x] Each phase has one coded visual
- [x] Responsive and reduced motion checked by looking
- [x] `npm run build` passes

## Comments

- 2026-12-06: Built. Shape with Antonio: alternating split bands, a phase strip that sticks under the nav and marks the phase being read, suppliers as the page's one red band. Hero adds the 12 steps grouped by phase; each band has a steps line with a 12-tick ruler. Six coded visuals in `src/site/PhaseVisuals.tsx`; page in `src/site/HowItWorks.tsx`, styles in `src/styles/how.css`, DESIGN.md "Site How it works". Checked in headless Chrome at 1440, 1024 and 390, and under reduced motion. Code review (standards and spec) done; fixes applied (28 Sep 2035 is a Friday, copy kept as written, jump-to-title clears the strip).
