# Bash: Norte Compass case study

## What this is

Bash is an invented company for 2035: an agent-first event platform where AI agents and people plan, see, contract, pay for and run real events, with a human Guardian accountable for every event.

This repo builds the case study for the Norte Ventures Compass program: an institutional website for Bash "as if it existed in 2035" that leads into a navigable demo of the platform.
## Read at the start of every session

1. This file (loaded automatically).
2. `docs/status.md`: where the project is, the funnel of stages, decisions so far, and what comes next.
3. `docs/bash-summary.md`: the product, personas and use cases in brief.

Read only when needed: `docs/founding-document.html`, the full founding document (thesis, market, product modules, money flows, roadmap, personas, risks). It is large, so search it or read the relevant part instead of loading it whole. Most of its detail (personas, use cases, modules, lifecycle, wallet states, revenue, risks, roadmap) lives as data arrays in the `<script>` at the bottom, not in the visible HTML. It may be edited when a decision changes the product; keep it consistent with `bash-summary.md`.

## The person you are working with

Antonio (Bento) is a generalist, not a developer, and is learning while building.

- Explain technical choices in one or two plain sentences.
- Prefer the simplest option that works; ask before adding complexity.
- He writes in Portuguese or English; reply in the language he uses.
- Everything written in the repo (code, docs, ADRs, tickets) is in English.
- Use commas, colons or parentheses where an em dash might go; written content has no em dashes.

## Workflow

Work one stage of the funnel in `docs/status.md` at a time, with Matt Pocock's skills. Every stage opens with `grill-with-docs`; then `to-spec` updates the spec when the stage changes it, `to-tickets` makes tickets for the current stage only, and `implement` builds them. The product spec for the whole Demo is `docs/spec.md`: `to-spec` updates it there (not in `.scratch/`), and every stage's tickets go in a folder per stage under `.scratch/bash-demo/issues/` (`stage-<n>-<slug>/`, e.g. `stage-4-platform-depth/`), numbered across stages, each with a `Stage:` line and a pointer to the spec.

At the end of every session, update `docs/status.md`: current state and next step. A separate claude.ai planning chat reads this file, so keep it accurate.

### Parallel sessions

*Temporary, for the film (stage 10): delete this section when ticket 85 (final cut and release 11) is done; that ticket has it as a box.*

Tickets that run together share a number with an "a" and "b" suffix (77a and 77b): Antonio runs them in two sessions at once in this same folder. The **"a" ticket is the main session; the "b" ticket is the side session.** Each such ticket says what it must not edit; that list wins. Both share one working tree, so:

- **The side session edits only its own ticket file and the parts its ticket names** (for the clip tickets: their row in "Clips made" in `docs/film-2.md` and `film/public/clips/`). It never edits `docs/status.md`, `docs/spec.md`, `CLAUDE.md` or another ticket; anything for them goes in its ticket's comment, and its final message tells Antonio what the main session should copy into `docs/status.md`.
- **Only the main session updates `docs/status.md`,** and it adds the side session's outcome from that ticket's comment when it next updates the file.
- **Commit only your own files:** `git add` with explicit paths, never `git add -A` or `git add .`; check `git status` first and leave the other session's changes unstaged.
- **Never undo a change you did not make.** A file changed on disk by the other session is its work: re-read before editing.

## Hosting constraints

The Demo lives at `antoniobento.me/bash/`. Its build output is copied by hand into Antonio's personal site repo (`mysite`, public, hosted on Cloudflare) under `public/bash/`; the method is in `docs/release-to-mysite.md`.

- Static files only. The entry file is `index.html` at the root of the build output.
- Relative paths only, never a leading slash (with Vite: `base: './'`). Check the built `index.html`.
- Client-side routing must survive a subpath: use hash routes (`#/page`) or equivalent.
- No server, unless it is a free Cloudflare Worker. Never add anything that could bill Antonio without asking him first.
- The repo is public: never commit API keys, tokens or secrets.
- Include a small, unobtrusive link back to the homepage (`../`).
- When the project is done, write a connection note for the `mysite` session (last stages in `docs/status.md`).

## Product rules

Terms follow `GLOSSARY.md`.

- The Site and the Platform are one product: the Site presents Bash in 2035 and leads into the Platform.
- The Platform has all its screens. Anything not built yet shows a "coming soon" state or a placeholder, never a dead end.
- The Tour is a predefined route through the real Platform screens, driven by the event state (ADR 0002), pausing at Choice points.
- The 3D Studio is required, entered from the Studio preview, and reads the event state.
- Desktop-first: the Site is responsive; the Platform, Tour and 3D Studio are designed for desktop and only need to be usable on mobile.
- No backend: data is fake and lives in the frontend.

## Agent skills

### Issue tracker

Local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
