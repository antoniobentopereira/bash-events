# 41: Critique, audit, polish and release 4c

**Stage:** 4 (Platform depth), release 4c

**Spec:** `docs/spec.md` (story 177; Implementation Decisions: Platform depth (stage 4), "Impeccable throughout", "Releases"); `docs/release-to-mysite.md`

**What to build:** Release 4c is reviewed, polished and shipped. Run `/impeccable critique` of the Platform and Tour (Tour as a guide and the time jump included) and `/impeccable audit`; Antonio picks which findings to fix now; fix them with `polish`; run `/impeccable document` so DESIGN.md and its sidecar match what shipped; run a code review. Then build, check relative paths in the built `index.html`, serve it from a subpath and check it, and sync it into `mysite/public/bash/` (Claude does not commit in mysite). Stage 4 ends here: mark it done in the funnel and keep the connection note for the `mysite` session current.

**Blocked by:** 37 (Tour as a guide), 38 (Time jump), 39 (Demo control guards and accessibility), 40 (Screen polish and past-event covers)

**Status:** ready-for-agent

- [ ] Critique and audit reports saved under `.impeccable/`, scores noted in `docs/status.md`
- [ ] Antonio's picked findings fixed; the rest listed as deferred in `docs/status.md`
- [ ] DESIGN.md and the sidecar refreshed
- [ ] Code review run, real issues fixed
- [ ] `npm test` and `npm run build` pass; relative paths checked; build served from a subpath and the whole Tour checked
- [ ] Synced into `mysite/public/bash/`; `docs/status.md` says Antonio commits and deploys mysite; stage 4 marked done in the funnel
