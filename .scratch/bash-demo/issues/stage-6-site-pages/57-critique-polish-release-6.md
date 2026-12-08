# 57: Critique, polish and release 6

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Release 6 is reviewed lightly and shipped. Run one `/impeccable critique` of the Site (and `audit` if time allows); Antonio picks findings; fix them with `polish`. Run `/impeccable document` so DESIGN.md matches what shipped; a light code review. Build, check relative paths in the built `index.html`, serve it from a subpath and check every Site page, Take the tour from the Site, and the Platform, then sync into `mysite/public/bash/` (Claude does not commit in mysite). Stage 6 ends here: mark it done in the funnel.

**Blocked by:** 52 (How it works), 53 (Pricing), 54 (Our story), 55 (For agents), 56 (Studio renders), 61 (Hero world critique and polish)

**Status:** done

- [x] Site nav contrast fixed (see the comment of 2026-12-06)
- [x] Critique saved under `.impeccable/`, score noted in `docs/status.md`
- [x] Antonio's picked findings fixed; the rest listed as deferred
- [x] DESIGN.md refreshed; light code review done
- [x] `npm test` and `npm run build` pass; paths and subpath checked
- [x] Synced into `mysite/public/bash/`; status says Antonio commits and deploys; stage 6 marked done

## Comments

- 2026-12-06 (from ticket 51, Antonio's call): fix the fixed Site nav's contrast in this polish. Its mist links nearly vanish over light bands (paper, mist), and over the closing red band its red Open Bash disappears into the band. Direction: give the nav a background that changes with the band it sits over, so it always contrasts.
- 2026-12-06 (critique, Antonio's picks): the Site critique (dual-agent; 22/32, 24 findings: 2 P1, 9 P2, 13 P3; snapshot `.impeccable/critique/2026-12-06T21-36-45Z__src-site.md`). Antonio chose a night bar behind the nav once the page scrolls (bare only at the top of the night heroes; Open Bash white over red bands) over the band-aware backing, and asked for every finding (F1 to F24) to be fixed.
- 2026-12-06 (done): all 24 findings worked. The nav is bare over the night heroes and a night blue bar once scrolled, Open Bash white over red bands; on How it works the stuck phase strip takes the bar's centre slot from 60rem (links fade but stay in the tab order). One closing cluster on every red band; ways deeper from four Home bands; features folded under "Two more in Plan"; the Run map is a massing model; the Guardian band leads with "AI does the work. People own the outcome."; Our story and For agents show fewer repeated figures; film title "Bash in under 90 seconds"; glosses for sinal and MCP; `text-wrap: pretty` across the Site; faster Home builds. Code review (two axes) ran and its fixes are in (shared `useScrollFrame` and `goToBandTitle`, a `--nav-foot` token, the sinal gloss reworded to avoid "deposit" per GLOSSARY). Partly done, for Antonio: F4 on phones (the strip stays a second row under the bar, not merged into it); F9 (builds are about half as long, the trigger is unchanged); F10 (38,000 still on Home and For agents; 21,000 on Our story and For agents); the Guardian title change is a copy call Antonio did not pick (easy to revert). DESIGN.md and `docs/site-copy.md` updated by hand (no token changed, so the `.impeccable/design.json` sidecar was not regenerated). 293 tests and the build pass; the build was checked from a `/bash/` subpath (every Site page, Take the tour, the Platform) and synced into `mysite/public/bash/` (not committed there).
- 2026-12-07 (Antonio's follow-ups): keep the Guardian title; leave the repeated figures. Done: the phase strip sits in the nav bar on phones too (wordmark and Open Bash fade, Menu keeps its icon; fits from 360px); coded visuals start their build 8% before the fold (`useReveal("visual")`, the default), band titles keep 12% inside it.
