# 10: Restyle the remaining Platform screens

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 94 to 98; Implementation Decisions: Design system (stage 3)); `DESIGN.md`

**What to build:** Every other Platform screen uses the components from ticket 09, so the whole Platform reads as one product. Layout and content stay as they are.

**Blocked by:** 09 (Platform shell and core components)

**Status:** ready-for-agent

- [ ] Feature marketplace: supplier options as cards, the current choice clear, one filled action
- [ ] Contracts: compact table with Feature status badges, money in Switzer right-aligned
- [ ] Wallet: balance in Switzer, payments table with Payment status badges, the Payment mode picker, Finalise and Withdraw; the "move today to" buttons use the demo stand-in style
- [ ] Guests and run sheet: run sheet, check-in count and live alert restyled; the alert uses red with an icon and a label
- [ ] Financials: summary figures and tables in Switzer, ratings restyled
- [ ] Coming-soon pages (3D Studio, Ticketing "not used for this event", Agents) restyled, never a dead end
- [ ] Text meets WCAG 2.2 AA contrast; everything keeps the focus ring
- [ ] `npm test` passes (77 tests); no behaviour changes
