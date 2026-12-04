# 22: Critique, audit, polish and release 4a

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 115 to 127, 141 to 147, 164, 168 to 171, 177; Implementation Decisions: Platform depth (stage 4), "Releases" and "Impeccable throughout"); `docs/release-to-mysite.md`

**What to build:** Release 4a is reviewed, fixed and live at `antoniobento.me/bash/`.

**Blocked by:** 14, 15, 16, 17, 18, 19, 20, 21

**Status:** ready-for-agent

- [ ] `/impeccable critique` and `/impeccable audit` run over the Platform and the Tour (sidebar, Event overview, Next step, batch dialogs, Demo control); findings presented to Antonio, who picks what to fix now and what waits for 4b / 4c
- [ ] `/impeccable polish` on the chosen findings; WCAG 2.2 AA contrast, focus and keyboard checked
- [ ] `/impeccable document` so DESIGN.md (and its sidecar) match what shipped
- [ ] `npm test` passes; `npm run build`; the built `index.html` uses only relative paths; the build checked under a `/bash/` subpath
- [ ] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite; Antonio deploys and checks the live URL
- [ ] `docs/status.md` updated: release 4a done, deferred findings listed, next step `to-tickets` for release 4b
