# 07: Release 2 (end of stage 2)

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 75 to 77; Implementation Decisions: Hosting); `docs/release-to-mysite.md`

**What to build:** The complete rough tracer bullet goes live at `antoniobento.me/bash/`: Home → Open Bash → sign-in → Workspace home → Event overview → all 13 Tour steps. Claude builds, checks and syncs; Antonio commits and deploys mysite.

**Blocked by:** 06 (Tour steps 7 to 13)

**Status:** ready-for-agent

- [ ] `npm test` passes
- [ ] `npm run build`; the built `index.html` uses only relative paths
- [ ] Served from a `/bash/` subpath, the whole path works by hand: Site Home, Open Bash, sign-in, the full Tour with each Payment mode, Exit and Continue tour, Back, the link back to `../`
- [ ] `npm run sync` into `mysite/public/bash/`; Claude does not commit in mysite
- [ ] Antonio deploys mysite and checks the live URL
- [ ] `docs/status.md` updated: stage 2 done, next step stage 3
