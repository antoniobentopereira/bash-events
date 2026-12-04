# 09: Platform shell and core components (Workspace home, Event overview, sign-in)

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 92 to 98; Implementation Decisions: Design system (stage 3), Platform components, Demo stand-ins); `DESIGN.md`

**What to build:** Ana enters a Platform that looks like a calm, precise real product. The shell (top bar and module bar) and the core components are built and used on the sign-in screen, the Workspace home and the Event overview. Layout and content stay as they are (stage 4 redesigns them). Use Impeccable `typeset` and `layout`.

**Blocked by:** 08 (Design foundations, wordmark and favicon)

**Status:** ready-for-agent

- [ ] Platform top bar on night blue: wordmark (sticker outline), "today" date, Take the tour / Continue tour button
- [ ] Module bar restyled in place (horizontal): each module with a leading Lucide icon and 13px medium text, mist wash on hover and on the active module
- [ ] Buttons: one filled action per screen (red pill), ghost buttons beside it, pill-shaped, small transitions only
- [ ] A distinct demo stand-in style (dashed outline with a "demo" tag), never the filled action; used for "Supplier confirms" on the Event overview
- [ ] Cards: white, 16px corners, flat (no shadows), comfortable spacing on paper
- [ ] Status badges for every Feature status (Not booked grey outline, Awaiting confirmation yellow, Sinal needed red, Ready teal) and Payment status (Payment due red, Up to date mist blue, Paid in full teal): pill, tint, icon and label, dark text; teal and yellow never used as text on light
- [ ] Compact table (Linear / Stripe): money in Switzer, right-aligned, digits lining up
- [ ] Sign-in screen restyled
- [ ] Workspace home: the active event card is the night blue party surface; past events read as past; the Agent's draft banner is clear
- [ ] Event overview: features table with badges, plan total and budget gap, Guardian card with the tip and Apply, Studio preview with "View in Studio", countdown
- [ ] Text meets WCAG 2.2 AA contrast; everything keeps the focus ring
- [ ] `npm test` passes (77 tests); no behaviour changes
