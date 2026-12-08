# 70: Finish and final release

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; release method: `docs/release-to-mysite.md`

**What to build:** The last pass before submission. A technical audit (WCAG 2.2 AA, first-load weight, console errors, the build under a `/bash/` subpath). A light mobile check at 390 and 768 px: the Site fully, the Platform, Tour and 3D Studio blockers only. A sweep of every finding deferred from earlier critiques (listed in `docs/status.md` and the ticket comments): fix the cheap ones, close the rest as won't fix in writing. The share preview in `index.html` (title, one-line description, an image from the Site hero; works when pasted into WhatsApp, LinkedIn or a form). The connection note for the mysite session (short: the T portal already links into `bash/`; how to re-release). Then the final release and `docs/status.md` set up for stage 9.

**Blocked by:** 74 (Review fixes 5 and release 8), 69 (Memo visuals, PDF and release 9)

**Status:** ready-for-agent

- [ ] Technical audit done; blockers fixed
- [ ] Mobile check at 390 and 768; Site fixed, other blockers fixed
- [ ] Every deferred finding fixed or closed as won't fix in writing
- [ ] Share preview tags and image in place and checked
- [ ] Connection note for mysite written
- [ ] Final release: tests and build pass, checked from a `/bash/` subpath, synced into mysite and deployed
- [ ] `docs/status.md` marks stage 8 done and points at stage 9
