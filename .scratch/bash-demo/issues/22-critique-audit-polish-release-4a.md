# 22: Critique, audit, polish and release 4a

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 115 to 127, 141 to 147, 164, 168 to 171, 177; Implementation Decisions: Platform depth (stage 4), "Releases" and "Impeccable throughout"); `docs/release-to-mysite.md`

**What to build:** Release 4a is reviewed, fixed and live at `antoniobento.me/bash/`.

**Blocked by:** 14, 15, 16, 17, 18, 19, 20, 21

**Status:** done (Antonio deploys mysite)

- [x] `/impeccable critique` and `/impeccable audit` run over the Platform and the Tour (sidebar, Event overview, Next step, batch dialogs, Demo control); findings presented to Antonio, who picks what to fix now and what waits for 4b / 4c
- [x] Known polish, decided before the critique: when suppliers are waiting, the Event overview points a visitor outside the Tour to the Demo control (for example on the "Waiting for the supplier" rows or the Next step card), still styled as a demo stand-in (from the ticket 20 review)
- [x] Known polish: at 390 the Event overview and Contracts pages no longer scroll sideways (flagged in ticket 19)
- [x] `/impeccable polish` on the chosen findings; WCAG 2.2 AA contrast, focus and keyboard checked
- [x] `/impeccable document` so DESIGN.md (and its sidecar) match what shipped
- [x] `npm test` passes; `npm run build`; the built `index.html` uses only relative paths; the build checked under a `/bash/` subpath
- [x] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite; Antonio deploys and checks the live URL
- [x] `docs/status.md` updated: release 4a done, deferred findings listed, next step `to-tickets` for release 4b
