# 43: Venue twins

**Stage:** 5 (3D Studio, minimum)

**Spec:** `docs/spec.md` (stories 215 to 217, 220; Implementation Decisions: "3D Studio (stage 5)", "Venue twins", "Style"); `docs/status.md` "Stage 5 decisions"

**What to build:** Each of the 5 venues that fit Ana's event has its own recognisable Venue twin, built by one parametric builder (footprint, covered or open, garden, pool, glass roof) plus one signature element from its description: Casa Amendoeira's glass roof with the dance floor opening onto the lawn; Terraço da Lagoa's deck and pool facing the sea; Galpão Recreio's brick warehouse and mezzanine; Sítio das Bromélias' covered hall among trees on a slope with lawns; Centro de Eventos Atlântico's plain air-conditioned hall on a business-centre floor (one of its four halls). Tables, bar, stage, buffet, cake table and dance floor follow one layout pattern adapted to each footprint, so nothing overlaps walls or water. The look is finished as an architectural massing model: matte paper-white volumes, flat colours from Bash's palette, soft light, no textures; decoration accents use the colours of Sofia's moodboard. All made in code from simple shapes, no downloaded models.

**Blocked by:** 42 (3D Studio tracer bullet)

**Status:** ready-for-agent

- [ ] One parametric builder makes all 5 twins; each has its signature element
- [ ] The layout fits each footprint (no object through a wall, into the pool or off a slope)
- [ ] Massing-model look: matte white, flat palette colours, soft light, no textures; decoration in the moodboard's colours
- [ ] Each of the 5 checked by looking (screenshots at 1440) after choosing it in the Marketplace
- [ ] DESIGN.md "3D Studio" entry updated; `npm test` and `npm run build` pass

## Comments
