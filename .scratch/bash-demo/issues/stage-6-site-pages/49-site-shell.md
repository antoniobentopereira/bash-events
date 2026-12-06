# 49: Site shell: footer, Take the tour entry, bands and reveal

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Every Site page shares a finished shell. A real footer replaces the bare link: wordmark, the five pages, Open Bash, Take the tour, the cities Bash runs in, the fiction note ("Bash is a fictional company imagined for 2035: a case study by Antonio Bento for Norte Ventures Compass") and the link back to `../`. A **Take the tour** button signs in as Ana and starts the Tour in one click (asking first if there is Tour progress to replace, as the Platform does). Shared building blocks for the pages: full-bleed bands (paper, mist, night blue, red) with asymmetric titles, the arched card, a contained card for product visuals, a coming-soon note (for buttons with nowhere to go), and an ease-in reveal as bands enter the viewport (plain CSS plus one small observer; instant under reduced motion). Footer words may be adjusted after ticket 48. Use Impeccable as in earlier stages.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Footer on every Site page with all items and the fiction note; responsive at 390 px
- [ ] Take the tour from the Site lands in the Platform with the Tour running as Ana
- [ ] Bands, arched card, visual card and coming-soon note available to the pages
- [ ] Reveal on scroll works and is instant under reduced motion
- [ ] `npm test` and `npm run build` pass

## Comments
