# 43: Venue twins

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 215 to 217, 220; Implementation Decisions: "3D Studio (stage 5)", "Venue twins", "Style"); `docs/status.md` "Stage 5 decisions"

**What to build:** Each of the 5 venues that fit Ana's event has its own recognisable Venue twin, built by one parametric builder (footprint, covered or open, garden, pool, glass roof) plus one signature element from its description: Casa Amendoeira's glass roof with the dance floor opening onto the lawn; Terraço da Lagoa's deck and pool facing the sea; Galpão Recreio's brick warehouse and mezzanine; Sítio das Bromélias' covered hall among trees on a slope with lawns; Centro de Eventos Atlântico's plain air-conditioned hall on a business-centre floor (one of its four halls). Tables, bar, stage, buffet, cake table and dance floor follow one layout pattern adapted to each footprint, so nothing overlaps walls or water. The look is finished as an architectural massing model: matte paper-white volumes, flat colours from Bash's palette, soft light, no textures; decoration accents use the colours of Sofia's moodboard. All made in code from simple shapes, no downloaded models.

**Blocked by:** 42 (3D Studio tracer bullet)

**Status:** done

- [x] One parametric builder makes all 5 twins; each has its signature element
- [x] The layout fits each footprint (no object through a wall, into the pool or off a slope)
- [x] Massing-model look: matte white, flat palette colours, soft light, no textures; decoration in the moodboard's colours
- [x] Each of the 5 checked by looking (screenshots at 1440) after choosing it in the Marketplace
- [x] DESIGN.md "3D Studio" entry updated; `npm test` and `npm run build` pass

## Comments

- 2026-12-06 (implement): built. Twin parameters and layout in `src/platform/studio/twinLayout.ts` (footprint, roof or open, garden, pool, columns, signature; tested in `twinLayout.test.ts`: all 25 tables, the bar, buffet and cake fit every twin, also with a second bar and buffet, and nothing overlaps a wall, the pool, a column or another object). The builder is `TwinModel.tsx` (lawn, pool, columns and roof from the parameters; walls, ground and surroundings from the signature); shared colours and the box in `modelParts.tsx`; `StudioCanvas.tsx` places the objects from the layout and starts the camera further back for a bigger twin. Checked by screenshots at 1440 after choosing each venue in the Marketplace (headless Chrome, software WebGL). Review follow-ups for 47: a third bar or buffet that finds no room is left out of the 3D (still in the list); Amendoeira's back opens onto the lawn behind the DJ booth rather than straight off the dance floor; the layout test checks the floor plan, not the 3D parts (light rig posts, arches); the glass panes are the one see-through, less matte material.
