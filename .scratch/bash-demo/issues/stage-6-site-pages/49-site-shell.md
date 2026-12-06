# 49: Site shell: footer, Take the tour entry, bands and reveal

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Every Site page shares a finished shell. A real footer replaces the bare link: wordmark, the five pages, Open Bash, Take the tour, the cities Bash runs in, the fiction note ("Bash is a fictional company imagined for 2035: a case study by Antonio Bento for Norte Ventures Compass") and the link back to `../`. A **Take the tour** button signs in as Ana and starts the Tour in one click (asking first if there is Tour progress to replace, as the Platform does). Shared building blocks for the pages: full-bleed bands (paper, mist, night blue, red) with asymmetric titles, the arched card, a contained card for product visuals, a coming-soon note (for buttons with nowhere to go), and an ease-in reveal as bands enter the viewport (plain CSS plus one small observer; instant under reduced motion). Footer words may be adjusted after ticket 48. Use Impeccable as in earlier stages.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Footer on every Site page with all items and the fiction note; responsive at 390 px
- [x] Take the tour from the Site lands in the Platform with the Tour running as Ana
- [x] Bands, arched card, visual card and coming-soon note available to the pages
- [x] Reveal on scroll works and is instant under reduced motion
- [x] `npm test` and `npm run build` pass

## Comments

- 2026-12-06 (done): Footer in `src/site/Site.tsx` (night blue so the neon wordmark has its surface; Open Bash as a white pill, Take the tour as a ghost pill). Building blocks in `src/site/blocks.tsx`: `Band` (paper, mist, night, red; title off-centre with `align`), `ArchedCard`, `VisualCard`, `ComingSoonNote`, `TakeTourLink`, `useReveal` (one shared observer; only bands below the fold are held back; never under reduced motion). Take the tour opens `#/platform` with router state (`src/tour/siteEntry.ts`) that the Platform's Tour button reads once and acts on as its own press would: continue a Tour left early, otherwise start (asking first if that replaces changes made by hand). Checked in headless Chrome: footer Take the tour lands on step 1 of 14 as Ana. Blocks are not used on a page yet (tickets 50 to 55). DESIGN.md "Site shell" documents them.
