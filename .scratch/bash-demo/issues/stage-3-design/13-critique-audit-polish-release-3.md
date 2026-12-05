# 13: Critique, audit, polish and release 3

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 90 to 108; Testing Decisions: Design (stage 3)); `docs/release-to-mysite.md`

**What to build:** Stage 3 is reviewed, fixed and live at `antoniobento.me/bash/`, and the docs describe the new brand.

**Blocked by:** 10 (Restyle the remaining Platform screens), 11 (Tour restyle), 12 (Site nav and the static hero)

**Status:** done (Antonio deploys mysite)

- [x] `/impeccable critique` and `/impeccable audit` run over the Site and the Platform (including the Tour); material findings fixed, WCAG 2.2 AA contrast, focus and keyboard use checked
- [x] `/impeccable polish` as the final pass
- [x] `DESIGN.md` matches what shipped
- [x] The brand sections of `docs/bash-summary.md` and `docs/founding-document.html` describe the new brand (palette, fonts, wordmark) instead of cobalt, coral, teal, Archivo and Inter
- [x] `npm test` passes (77 tests); `npm run build`; the built `index.html` uses only relative paths
- [x] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite; Antonio deploys and checks the live URL (pending: Antonio)
- [x] `docs/status.md` updated: stage 3 done, next step stage 4
