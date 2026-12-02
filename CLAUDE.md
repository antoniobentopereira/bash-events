# Bash: Norte Compass case study

## What this is

Bash is an invented company for 2035: an agent-first event platform where AI agents and people plan, see, contract, pay for and run real events, with a human Guardian accountable for every event.

This repo builds the case study for the Norte Ventures Compass program: an institutional website for Bash "as if it existed in 2035" that leads into a navigable demo of the platform.

**Deadline: Friday 4 December 2026, 23:59 (Brasília time).**

## Read at the start of every session

1. This file (loaded automatically).
2. `docs/status.md`: where the project is, what comes next, recent changes.
3. `docs/bash-summary.md`: the product in two pages.

Read only when needed: `docs/founding-document.html`, the full founding document (thesis, market, product modules, money flows, roadmap, personas, risks). It is large, so search it or read the relevant part instead of loading it whole. It may be edited when a decision changes the product; keep it consistent with `bash-summary.md`.

## The person you are working with

Antonio (Bento) is a generalist, not a developer, and is learning while building.

- Explain technical choices in one or two plain sentences.
- Prefer the simplest option that works; ask before adding complexity.
- He writes in Portuguese or English; reply in the language he uses.
- Everything written in the repo (code, docs, ADRs, tickets) is in English.
- Never use em dashes in written content.

## Workflow

Matt Pocock's skills: `grill-with-docs` → `to-spec` → `to-tickets` → `implement`, one stage of the funnel at a time (the funnel is in `docs/status.md`).

- Decisions are recorded as ADRs, and terms in the glossary, by `grill-with-docs` (locations set by `setup-matt-pocock-skills`).
- Tickets are local markdown files.
- One ticket per session when possible, starting from a fresh context.
- At the end of every session, update `docs/status.md`: current state, next step, and one changelog line. Include what did not work: the changelog feeds the final process video.
- High-level planning also happens in a separate claude.ai chat that reads `docs/status.md`, so keep it accurate.

## Hosting constraints

The finished site will live at `antoniobento.me/<slug>/`. Its build output is copied into Antonio's personal site repo (`mysite`, public, hosted on Cloudflare) under `public/<slug>/`.

- Static files only. The entry file is `index.html` at the root of the build output.
- Relative paths only, never a leading slash (with Vite: `base: './'`). Check the built `index.html`.
- Client-side routing must survive a subpath: use hash routes (`#/page`) or equivalent.
- No server, unless it is a free Cloudflare Worker. Never add anything that could bill Antonio without asking him first.
- The repo is public: never commit API keys, tokens or secrets.
- Include a small, unobtrusive link back to the homepage (`../`).
- When the project is done, write a connection note for the `mysite` session (last stages in `docs/status.md`).

## Product rules

- The institutional site and the platform are one product: the site presents Bash in 2035 and leads into the platform.
- The platform has all its screens. Anything not built yet shows a "coming soon" state or a placeholder, never a dead end.
- The demo is a guided, interactive tour of the platform: the visitor presses play and the tour navigates the real screens, fills them in and uses them, pausing at moments where the visitor makes their own choices. It is a predefined route through the platform, not a separate set of screens.
- The 3D Event Studio is required, but it is built after the landing page and the platform. Its tool and where it lives in the platform are decided when we get there. Avoid choices now that would make adding it later hard.
- No backend: data is fake and lives in the frontend.

## Stack

Not decided yet. Chosen in the technical skeleton stage and recorded in an ADR.

## Agent skills

### Issue tracker

Local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
