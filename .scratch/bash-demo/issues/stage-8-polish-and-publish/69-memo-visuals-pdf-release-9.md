# 69: Memo visuals, PDF and release 9

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; release method: `docs/release-to-mysite.md`

**What to build:** The memo's five visuals, coded in the Site's style (no images): market sizing, the money flow (Wallet, sinais, escrow, payouts, commission), the event lifecycle, the flywheel and the roadmap 2027 to 2035, as the ticket 67 notes describe. Then the PDF: a local script prints the built memo page with headless Chrome using a print layout (the cover, still, as page 1; no nav; page breaks before major sections; visuals kept; the fiction line) into a static `bash-founding-memo.pdf` that ships with the build; it runs as part of the release so the PDF always matches the page; "Download PDF" downloads it. No server, no paid service. Then release 9.

**Blocked by:** 68 (Founding memo page)

**Status:** ready-for-human (approved; release 9 synced into mysite, its commit and push waiting for Antonio's OK)

- [x] Five visuals in place, readable at 1440 and 390, accessible (text alternatives)
- [x] Print layout: cover as page 1, no nav, sensible page breaks, visuals kept
- [x] PDF made by a script that runs with the release; the button downloads it under a `/bash/` subpath
- [x] Antonio reviewed the page and the PDF
- [ ] Release 9: tests and build pass, checked from a `/bash/` subpath, synced into mysite and deployed

## Comment (2026-12-08, build)

Built: the five visuals in `src/site/memo/MemoVisuals.tsx` (styles under "Visuals" in `memo.css`), each with a visually hidden text alternative; the print layout at the end of `memo.css`; `scripts/memo-pdf.mjs` (`npm run pdf`) serves `dist/` under `/bash/` locally, prints the memo with the local Chrome (reduced motion, so the cover is still) into `dist/bash-founding-memo.pdf` (38 A4 pages). `npm run release` is now tests, build, pdf, sync, and sync refuses to run without the PDF. Checked at 1440 and 390 and from a `/bash/` subpath (the PDF downloads, no console errors); 329 tests and the build pass.

Code review fixes: the 2035 aim no longer sits inside Rio and São Paulo (it reaches past Brazil, so it sits inside World beside Brazil); the roadmap has separate Product and Money rows; the PDF margin line ends "for Norte Ventures Compass"; amounts through `formatMoney`; the ticket fee in magenta, not solid pink; Switzer only on numbers; the roadmap scroller out of the tab order; the PDF script takes a free port, times out instead of hanging, and guards its local server. Left as is: the money flow's supplier split (labelled illustrative), figure labels below 18px (noted in DESIGN.md), `npm run build` alone gives no PDF (only `npm run release` or `npm run pdf` make it).
