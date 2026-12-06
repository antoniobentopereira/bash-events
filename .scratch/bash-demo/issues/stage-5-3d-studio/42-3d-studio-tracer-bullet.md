# 42: 3D Studio tracer bullet

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 214, 218, 219, 221 to 223, 226, 234 to 239, 242; Implementation Decisions: "3D Studio (stage 5)"); `docs/status.md` "Stage 5 decisions"; GLOSSARY (3D Studio, Venue twin)

**What to build:** "View in Studio" opens a real 3D scene of the event in its chosen venue, replacing the coming soon page. Start with `/impeccable shape` for the Studio page (layout inside the Platform shell: canvas filling the main area, a slim toolbar on top, the narrow "In this scene" list beside it, canvas first and list below on phones). Add react-three-fiber and drei (ADR 0001) in a chunk loaded only on the Studio route. Add the event state's scene read: the chosen venue's twin (or not scanned), the objects placed from the Event features (25 round tables of 10, dance floor, DJ booth, speakers sized by the Sound Package, bar counter, buffet tables, cake table, light rigs, decoration accents), and the features not in 3D (Photographer, Security, Ceremonialist, Generator and Cleaning, added categories without an object). Every feature appears whatever its Feature status. The catalogue marks exactly the 5 venues that fit Ana's event as having a Venue twin, replacing the "3D Studio candidate" flag. The canvas draws a plain generic venue shell with every object as simple shapes (the real twins come in 43), with orbit, zoom and pan. The page has the "In this scene" list (in 3D, then not in 3D), a collapsible "Moodboard" item holding Sofia's moodboard and the three decoration concepts, the "not scanned yet" state for a venue without a twin ("<Venue> hasn't been scanned for the 3D Studio yet.", the list, the Moodboard, a link "See venues with a venue twin" to the Venues marketplace), a canvas label naming the venue, and a fallback line when the browser cannot show 3D (list and Moodboard still shown). Tour step 6 must still run (its target may point at the canvas or page heading until 46).

**Blocked by:** None (can start immediately)

**Status:** done

- [x] `/impeccable shape` run for the Studio page; decisions recorded in DESIGN.md
- [x] react-three-fiber and drei load only when the Studio opens (the Site and other Platform routes download none of it; checked in the build output)
- [x] Scene read in the event state, tested in the glossary's words: each venue that fits Ana's event has a Venue twin; a venue without one reads as not scanned; applying the Guardian's tip makes the speakers the Small system; a removed feature leaves the scene and an added one joins it or is listed as not in 3D; every feature is either in the scene or listed as not in 3D
- [x] The "3D Studio candidate" flag is replaced by "has a Venue twin" on exactly the 5 fitting venues
- [x] The Studio shows the chosen venue with all objects placed, orbit, zoom and pan working; changing the venue or applying the tip changes the scene
- [x] "In this scene" list, collapsible Moodboard, "not scanned yet" state with its link, canvas label, no-WebGL fallback
- [x] Inside the Platform shell; usable at 390 (canvas first, list below, touch orbit, no sideways scroll)
- [x] `npm test` and `npm run build` pass; the Tour still runs to the end

## Comments

- 2026-12-06 (implement): built. `/impeccable shape` with Antonio: compact heading row (heading, venue name, controls hint), list rows show name plus supplier and Package (no status badges), night blue canvas; recorded in DESIGN.md "3D Studio". Scene read `studioScene(state)` in `src/event-state/studioScene.ts` (7 tests in the glossary's words); `hasVenueTwin` replaces `studioCandidate` on the 5 fitting venues. Page `src/platform/studio/Studio.tsx`; canvas `StudioCanvas.tsx` is its own lazy chunk (about 940 kB, 249 kB gzipped; `WebGLRenderer` appears in no other chunk). Generic hall with 25 tables of 10, dance floor, DJ booth, speakers Small or Large by the Package's guest limit, bar, buffet, cake, light truss, blush and ivory arches. A venue change shows only in the name and the not-scanned state until 43 gives each venue its own twin. Tour step 6 targets `.studio-stage` and its caption lost "(coming soon)"; 46 finishes it. `ModuleComingSoon` and the `.coming-soon` card CSS were removed (unused). Checked by eye at 1440 and a narrow window (Chrome with software WebGL) and at 390 (no sideways scroll); the not-scanned state was not screenshotted (it needs Casarão chosen through Show all). Review follow-ups left for 47: `venueTwin` holds the venue's id (could be renamed), `.coming-soon-icon` now only styles Ticketing.
