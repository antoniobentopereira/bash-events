# 01: Skeleton and first release

**Stage:** 2 (tracer bullet)

**Spec:** `docs/spec.md` (stories 1 to 12, 17, 75 to 77; Implementation Decisions: Two parts, Routing, Hosting; Further Notes: Stage 2)

**What to build:** A visitor opens `antoniobento.me/bash/` and lands on a stub Site Home with the navigation bar (Home, How it works, Pricing, Our story, For agents), an "Open Bash" button and a small link back to the homepage (`../`). The other Site pages show "coming soon". "Open Bash" leads to a minimal sign-in screen with one option, "Sign in as Ana / Organiser", which opens an empty Platform shell whose top bar shows the "today" date (Wednesday 7 March 2035). Plain HTML, minimal CSS. The project is Vite + React + TypeScript with Vitest (ADR 0001) and React Router in hash mode. Release by hand as in `docs/release-to-mysite.md`: a sync script copies the build into `mysite/public/bash/`, and Antonio commits and deploys mysite.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Vite + React + TypeScript project with Vitest; `npm test` runs (one trivial passing test is fine)
- [ ] Hash routes: Site Home, the four other Site pages ("coming soon"), sign-in, Platform shell
- [ ] Site Home has the navigation bar, "Open Bash" and an unobtrusive link to `../`
- [ ] Sign-in shows "Sign in as Ana / Organiser" and opens the Platform shell
- [ ] Platform shell top bar shows the "today" date
- [ ] `base: './'`; the built `index.html` uses only relative paths (checked by looking at it)
- [ ] `scripts/sync.mjs` and `npm run sync`: refuses to run if the build or `mysite/public/` is missing, wipes `mysite/public/bash/` before copying
- [ ] README section on how to release
- [ ] Build checked when served from a `/bash/` subpath, not only from the root
- [ ] Synced to `mysite/public/bash/`; Claude does not commit in mysite (Antonio deploys release 1)
