# 66: Review fixes 1, Platform and consistency

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** The first batch of the findings Antonio picked from the ticket 65 critique (he picked all 29; they are split across 66 and 71 to 74, in that order, and release 8 ships with 74). This batch: the Platform screens, and the places where the Site and the Platform disagree.

**Blocked by:** 65 (Full visual critique)

**Status:** done

- [x] F1 (P1): the Agents screen's Mandate card renders as one run-on line ("Spending limitR$ 130.000Your budget…"): the For agents page's `.mandate-limit` (`src/styles/agents.css:331`) overrides the Platform's (`src/styles/screens.css:1832`). Rename the Site class; check for any other class name shared by Site and Platform styles
- [x] F4: one money notation: the Site's helpers (`AgentDraft.tsx`, `ForAgents.tsx`, `PhaseVisuals.tsx`, `WalletFlow.tsx`) and Pricing copy write "R$122,500"; use `formatMoney` ("R$ 122.500", as DESIGN.md says) everywhere
- [x] F5: Ana's party has one venue: the Site's Studio band and Plan visual say "Salão Maré Alta, Barra" (`StudioFrame.tsx`, `PhaseVisuals.tsx`); make them Casa Amendoeira (or another client), figures kept consistent
- [x] F8: Event overview Features table and Contracts: no underlined links in table cells; the row is the target (hover wash, trailing chevron), underline on hover or focus only; supplier text grey-700
- [x] F9: Marketplace category tiles in one picture treatment (all drawn in code, or all photos graded to one look); lead with the categories in Ana's event, the rest folded under "More categories"
- [x] F10: "Why Bash picked it" on the venue card: a solid tint, sentence case, with the Bash's Choice sparkle (no dashed box: dashed means demo); "In your event" folded into the card's footer
- [x] F11: Guests: the guest list's frame keeps its bottom border; a fade and a "Showing 12 of 250" cue, or the table grows with the page
- [x] F14: Wallet balance as the Site's night card (lock, "held for suppliers"); the second figure on the same baseline and scale, or secondary text under the balance
- [x] F25: Event overview Payment status: "Sinal first" as a quiet grey outline badge (or a dash with a note), not plain text among badges
- [x] F28: Wallet: the Fund dialog renders inside `<p class="action-line">` (`Wallet.tsx:118,128,192`), invalid HTML and React warnings; make the action line a `<div>`
- [x] F29: Home's two 0.625rem labels (`home.css:1245, 1275`) raised to the smallest scale step
- [x] DESIGN.md updated where a rule changed; existing tests and `npm run build` pass; checked in headless Chrome at 1440

## Comment (2026-12-08, implement)

Done. What changed, per finding:

- **F1:** every Site Mandate class in `agents.css` and `ForAgents.tsx` is now `agents-mandate-*`; the Platform's Agents card stacks again. Other names in both Site and Platform styles: `.numbers` (shared on purpose), `.picture` (shared visuals.css), `.btn-on-dark` (a deliberate override on red bands), `.is-waiting` (always scoped). No collisions left.
- **F4:** the Site's four `money()` helpers are gone; they call `formatMoney`. Every Site amount reads "R$ 122.500" (non-breaking space), "R$ 50.000", "R$ 8 billion". Only words spoken in a quote keep their speech ("around R$140k"). `docs/site-copy.md` and DESIGN.md follow, and the copy doc's rules say so. Open for Antonio: "R$ 141.1 billion" (Our story) keeps an English decimal point.
- **F5:** "Salão Maré Alta" is Casa Amendoeira (Barra, glass roof, 280, 21 Apr 20:00 to 03:00 all match the data). The Site's room measurements (26.0 by 18.4 m) stay: the Platform shows none.
- **F8:** `.row-target` on Event overview Features and Contracts: the feature name in ink opens the contract and stretches over the row; grey-50 wash on hover or focus; a trailing chevron (hidden in the stacked phone table); underlines on hover or focus only; Supplier grey-700 (the overview's link sits above the row's target).
- **F9:** tiles in one treatment: blueprints as drawn, photos as a night blue and mist duotone (`.category-tile-picture`). "In your event" leads; the other 7 fold under "More categories (7)".
- **F10:** "Why Bash picked it" is a solid tint, sentence case, with the sparkle; "In your event as Venue" sits in the card's footer line with the rating and price, at the card's foot.
- **F11:** the frame carries the border, a fade at its foot until scrolled to the end, and "Show all 250 guests" / "Show fewer" (the list grows with the page). No "Showing 12 of 250": the count line already says "250 guests" and the button is the cue.
- **F14:** the Wallet balance is a night card: WalletCards "Balance", the figure at 32px, Lock and "R$ X held for suppliers" (`heldForSuppliers`, new selector with 2 tests), Paid to suppliers and Withdrawn as secondary text under a hairline. The Tour's Wallet target moved to `.wallet-balance-card`. `src/ui/Stat.tsx` and the unused `.stat*` rules are deleted (`.stat-label` stays).
- **F25:** `SinalFirstBadge`: grey outline, grey-700 text, an ArrowLeft towards the red badge.
- **F28:** action lines are `<div>`s in Wallet (and the one in Financials).
- **F29:** Home's two 10px labels are 12px (`--p-text-xs`).

Checked in headless Chrome at 1440 (Marketplace, a venue category, Event overview, Agents, Guests, Wallet, For agents). 307 tests and the build pass.

`code-review` ran (standards and spec). Applied: `heldForSuppliers` moved into event state with tests; the remaining old notation in DESIGN.md and the copy doc; the `.badge-quiet` comment. Left as judgement calls: the chevron toggle CSS now repeated three times (`.notas-toggle`, `.more-categories`, `.guest-show-all`; a shared `.chevron-open` rule would do), the row chevron cells copied in two tables, `.stat-label` now named after a deleted component, the Supplier link inside a row target having no visual mark until hover.
