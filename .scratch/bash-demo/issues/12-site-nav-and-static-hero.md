# 12: Site nav and the static hero

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 91, 105 to 107; Implementation Decisions: Design system (stage 3), Site navigation, Static Site Home hero); `DESIGN.md`

**What to build:** The Site opens on a bold party first screen: a floating pill navigation and a night blue hero with an oversized headline over an empty isometric stage, ready for the Hero world in stage 4. Use Impeccable `shape`.

**Blocked by:** 08 (Design foundations, wordmark and favicon)

**Status:** ready-for-agent

- [ ] Floating pill navigation, fixed while scrolling: the wordmark with sticker outline on the left, a white pill with Home · How it works · Pricing · Our story · For agents in the centre, a red "Open Bash" pill on the right
- [ ] On mobile: wordmark, Open Bash and a menu pill that opens the links in a full-screen night blue sheet (keyboard accessible, closes with Escape)
- [ ] Hero on night blue: "AI PLANS. BASH MAKES IT REAL." in Tanker, uppercase, oversized, anchored bottom-left in mist, with "REAL" in red (placeholder copy until stage 6)
- [ ] A light blue isometric stage placeholder (SVG, world blue and deep blue) that bleeds off the bottom edge of the hero, sized so stage 4 can drop the Hero world in without restyling
- [ ] The "coming soon" Site pages and the small link back to `../` restyled
- [ ] Responsive from phone to wide desktop; text meets WCAG 2.2 AA contrast; focus ring visible on night blue
- [ ] `npm test` passes; `npm run build` keeps only relative paths
