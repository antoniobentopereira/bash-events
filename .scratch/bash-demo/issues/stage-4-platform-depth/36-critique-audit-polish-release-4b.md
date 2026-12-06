# 36: Critique, audit, polish and release 4b

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 128 to 163, 175 to 196; Implementation Decisions: Platform depth (stage 4), "Releases", "Impeccable throughout", "Navigation"); `docs/release-to-mysite.md`

**What to build:** Release 4b is reviewed, fixed and live at `antoniobento.me/bash/`.

**Blocked by:** 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35

**Status:** done (Antonio deploys mysite)

- [x] Known polish, decided before the critique: the sidebar's Now marker becomes an outline pill (1px deep blue border, deep blue text, no fill); the current page keeps the mist wash (F23)
- [x] Known polish: action lines put the text first, then the button, everywhere (F19)
- [x] Any 4b-listed finding not closed by tickets 23 to 35 is checked and closed or moved to 4c with Antonio
- [x] `/impeccable critique` and `/impeccable audit` over the Platform and the Tour; findings presented to Antonio, who picks what to fix now and what waits for 4c
- [x] `/impeccable polish` on the chosen findings; WCAG 2.2 AA contrast, focus and keyboard checked
- [x] `/impeccable document` so DESIGN.md (and its sidecar) match what shipped
- [x] `npm test` passes; `npm run build`; the built `index.html` uses only relative paths; the build checked under a `/bash/` subpath; build size checked with the new images
- [x] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite; Antonio deploys and checks the live URL
- [x] `docs/status.md` updated: release 4b done, deferred findings listed, next step `to-tickets` for release 4c

## Done (2026-12-06)

- Known polish: outline Now pill (F23); action lines text first, then the button (F19), on Contracts, the Wallet, the Workspace card and Financials' Export.
- 4b-listed findings checked by the critique: F2, F5, F8, F9, F10, F11, F17, F22, F23, Contracts "Ana", Withdraw headings, Contracts rows closed; F16, F19 and F24 closed in this ticket (closing card, action lines, stale copy as F6).
- Critique (28/40, `.impeccable/critique/2026-12-06T05-23-40Z__src-app-tsx.md`) and audit (16/20, `.impeccable/audit/2026-12-06T05-23-53Z__project.md`). Antonio chose to fix now: F1, F2 (P1), F3 to F13, F16, F19, F28, F31 and audit N1 to N7, plus renaming the Botafogo venue to "Flutuante Enseada". Deferred to 4c: F14, F15, F17, F18, F20 to F27, F29, F30 (F20 and F18 ended up closed by the F6 and F7 fixes).
- DESIGN.md and `.impeccable/design.json` refreshed; spec and glossary updated ("Release 4b polish" bullet).
- 235 tests, build (15 MB), relative paths, checked under `/bash/` in headless Chrome; `npm run sync` done. Antonio commits and deploys in mysite.
