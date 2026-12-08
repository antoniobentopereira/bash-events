# 66: Review fixes 1, Platform and consistency

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** The first batch of the findings Antonio picked from the ticket 65 critique (he picked all 29; they are split across 66 and 71 to 74, in that order, and release 8 ships with 74). This batch: the Platform screens, and the places where the Site and the Platform disagree.

**Blocked by:** 65 (Full visual critique)

**Status:** ready-for-agent

- [ ] F1 (P1): the Agents screen's Mandate card renders as one run-on line ("Spending limitR$ 130.000Your budget…"): the For agents page's `.mandate-limit` (`src/styles/agents.css:331`) overrides the Platform's (`src/styles/screens.css:1832`). Rename the Site class; check for any other class name shared by Site and Platform styles
- [ ] F4: one money notation: the Site's helpers (`AgentDraft.tsx`, `ForAgents.tsx`, `PhaseVisuals.tsx`, `WalletFlow.tsx`) and Pricing copy write "R$122,500"; use `formatMoney` ("R$ 122.500", as DESIGN.md says) everywhere
- [ ] F5: Ana's party has one venue: the Site's Studio band and Plan visual say "Salão Maré Alta, Barra" (`StudioFrame.tsx`, `PhaseVisuals.tsx`); make them Casa Amendoeira (or another client), figures kept consistent
- [ ] F8: Event overview Features table and Contracts: no underlined links in table cells; the row is the target (hover wash, trailing chevron), underline on hover or focus only; supplier text grey-700
- [ ] F9: Marketplace category tiles in one picture treatment (all drawn in code, or all photos graded to one look); lead with the categories in Ana's event, the rest folded under "More categories"
- [ ] F10: "Why Bash picked it" on the venue card: a solid tint, sentence case, with the Bash's Choice sparkle (no dashed box: dashed means demo); "In your event" folded into the card's footer
- [ ] F11: Guests: the guest list's frame keeps its bottom border; a fade and a "Showing 12 of 250" cue, or the table grows with the page
- [ ] F14: Wallet balance as the Site's night card (lock, "held for suppliers"); the second figure on the same baseline and scale, or secondary text under the balance
- [ ] F25: Event overview Payment status: "Sinal first" as a quiet grey outline badge (or a dash with a note), not plain text among badges
- [ ] F28: Wallet: the Fund dialog renders inside `<p class="action-line">` (`Wallet.tsx:118,128,192`), invalid HTML and React warnings; make the action line a `<div>`
- [ ] F29: Home's two 0.625rem labels (`home.css:1245, 1275`) raised to the smallest scale step
- [ ] DESIGN.md updated where a rule changed; existing tests and `npm run build` pass; checked in headless Chrome at 1440
