# 57: Critique, polish and release 6

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Release 6 is reviewed lightly and shipped. Run one `/impeccable critique` of the Site (and `audit` if time allows); Antonio picks findings; fix them with `polish`. Run `/impeccable document` so DESIGN.md matches what shipped; a light code review. Build, check relative paths in the built `index.html`, serve it from a subpath and check every Site page, Take the tour from the Site, and the Platform, then sync into `mysite/public/bash/` (Claude does not commit in mysite). Stage 6 ends here: mark it done in the funnel.

**Blocked by:** 52 (How it works), 53 (Pricing), 54 (Our story), 55 (For agents), 56 (Studio renders)

**Status:** ready-for-agent

- [ ] Critique saved under `.impeccable/`, score noted in `docs/status.md`
- [ ] Antonio's picked findings fixed; the rest listed as deferred
- [ ] DESIGN.md refreshed; light code review done
- [ ] `npm test` and `npm run build` pass; paths and subpath checked
- [ ] Synced into `mysite/public/bash/`; status says Antonio commits and deploys; stage 6 marked done

## Comments
