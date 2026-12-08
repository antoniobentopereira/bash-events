# 73: Review fixes 4, Home and the Site's shell

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md` (its All Findings table has each finding's location and fix)

**What to build:** Home's hero shows its best asset whole, Home's template blocks get Bash's own look, and the Site's shell (nav, closing bands, footer, Sign in) loses its rough edges.

**Blocked by:** 72 (Review fixes 3)

**Status:** ready-for-agent

- [ ] F6: the Hero world fits the screen at 1440: no empty upper 40%, every finished scene inside about x 620 to 1400, the slab not cut by the bottom; caption and pause follow; checked at 1280 and 1920 too
- [ ] F22: the convention's moment reads at 1440: the five streams and the artist alley queue visible against the crowd (brighter single-file dots, or the camera closer for the moment)
- [ ] F15: "Every size, one place" becomes a scale strip from backyard to convention using the Hero world's four finished scenes as thumbnails, each with its persona and number; no small icons
- [ ] F17: "Bash today": every figure in one face; "Every event has a person who answers for it" leaves the grid as the band's closing line
- [ ] F19: the film band's content centred in its card (or the card shorter), a poster frame behind the play button
- [ ] F16: the footer drops the Open Bash / Take the tour pair that repeats the red closing band; in every cluster the filled action comes first
- [ ] F18: the scrolled nav bar stays visible over night bands (a faint mist border or a slightly lighter fill)
- [ ] F23: Sign in: a Hero world blueprint still behind it, a line saying the visitor signs in as Ana in a demo, a Site-size button
- [ ] DESIGN.md updated; tests and build pass; checked in headless Chrome at 1440 and 390
