# 47: Critique, audit, polish and release 5

**Stage:** 5 (3D Studio, minimum), release 5

**Spec:** `docs/spec.md` (Implementation Decisions: "3D Studio (stage 5)", "Impeccable", "Studio preview card"); `docs/release-to-mysite.md`

**What to build:** Release 5 is reviewed, polished and shipped. Run `/impeccable critique` of the 3D Studio and Tour step 6 and `/impeccable audit`; Antonio picks which findings to fix now; fix them with `polish`. **Ask Antonio whether to add still pictures to the Studio preview card** (one per Venue twin, made once by a script and bundled, shown for the chosen venue), and build them if he says yes. Run `/impeccable document` so DESIGN.md and its sidecar match what shipped; run a code review. Then build, check relative paths in the built `index.html`, serve it from a subpath and check it (Studio chunk loads, no broken paths), and sync it into `mysite/public/bash/` (Claude does not commit in mysite). Stage 5 ends here: mark it done in the funnel.

**Blocked by:** 43 (Venue twins), 44 (Views, night and people), 45 (Selection and Open contract), 46 (Tour step 6 and the Studio preview card)

**Status:** done

- [x] Critique and audit reports saved under `.impeccable/`, scores noted in `docs/status.md`
- [x] Antonio asked about still pictures in the Studio preview card; built if yes
- [x] Antonio's picked findings fixed; the rest listed as deferred in `docs/status.md`
- [x] DESIGN.md and the sidecar refreshed; code review run, real issues fixed
- [x] `npm test` and `npm run build` pass; relative paths checked; build served from a subpath, Studio and the whole Tour checked
- [x] Synced into `mysite/public/bash/`; `docs/status.md` says Antonio commits and deploys mysite; stage 5 marked done in the funnel

## Comments

Done 2026-12-06. Critique 28/40, audit 17/20. Antonio picked all four groups (step 6 sells the party, find things in 3D, small fixes, performance) and said yes to the still pictures; deferred F12, F13, F15, F16, F18 and the THREE.Clock warning (listed in `docs/status.md`). Synced into mysite; Antonio commits and deploys it.
