# 69: Memo visuals, PDF and release 9

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; release method: `docs/release-to-mysite.md`

**What to build:** The memo's five visuals, coded in the Site's style (no images): market sizing, the money flow (Wallet, sinais, escrow, payouts, commission), the event lifecycle, the flywheel and the roadmap 2027 to 2035, as the ticket 67 notes describe. Then the PDF: a local script prints the built memo page with headless Chrome using a print layout (the cover, still, as page 1; no nav; page breaks before major sections; visuals kept; the fiction line) into a static `bash-founding-memo.pdf` that ships with the build; it runs as part of the release so the PDF always matches the page; "Download PDF" downloads it. No server, no paid service. Then release 9.

**Blocked by:** 68 (Founding memo page)

**Status:** ready-for-agent

- [ ] Five visuals in place, readable at 1440 and 390, accessible (text alternatives)
- [ ] Print layout: cover as page 1, no nav, sensible page breaks, visuals kept
- [ ] PDF made by a script that runs with the release; the button downloads it under a `/bash/` subpath
- [ ] Antonio reviewed the page and the PDF
- [ ] Release 9: tests and build pass, checked from a `/bash/` subpath, synced into mysite and deployed
