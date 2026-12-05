# 36: Critique, audit, polish and release 4b

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 128 to 163, 175 to 196; Implementation Decisions: Platform depth (stage 4), "Releases", "Impeccable throughout", "Navigation"); `docs/release-to-mysite.md`

**What to build:** Release 4b is reviewed, fixed and live at `antoniobento.me/bash/`.

**Blocked by:** 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35

**Status:** ready-for-agent

- [ ] Known polish, decided before the critique: the sidebar's Now marker becomes an outline pill (1px deep blue border, deep blue text, no fill); the current page keeps the mist wash (F23)
- [ ] Known polish: action lines put the text first, then the button, everywhere (F19)
- [ ] Any 4b-listed finding not closed by tickets 23 to 35 is checked and closed or moved to 4c with Antonio
- [ ] `/impeccable critique` and `/impeccable audit` over the Platform and the Tour; findings presented to Antonio, who picks what to fix now and what waits for 4c
- [ ] `/impeccable polish` on the chosen findings; WCAG 2.2 AA contrast, focus and keyboard checked
- [ ] `/impeccable document` so DESIGN.md (and its sidecar) match what shipped
- [ ] `npm test` passes; `npm run build`; the built `index.html` uses only relative paths; the build checked under a `/bash/` subpath; build size checked with the new images
- [ ] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite; Antonio deploys and checks the live URL
- [ ] `docs/status.md` updated: release 4b done, deferred findings listed, next step `to-tickets` for release 4c
