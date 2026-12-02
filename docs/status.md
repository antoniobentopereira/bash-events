# Status

**Last updated:** 2026-12-02 (planning, before any code)
**Deadline:** Friday 4 December 2026, 23:59 (Brasília time)

## Now

Stage 0 (setup) almost done. Next step: run `setup-matt-pocock-skills` (issue tracker: local markdown), then start stage 1.

## Funnel

Work top to bottom, one stage at a time. From stage 1 onward, each stage follows grill (when useful) → spec → tickets → implement.

- [x] **0. Setup.** Project folder, founding document in `docs/`, `CLAUDE.md`, `docs/status.md`, `docs/bash-summary.md`. Remaining: `setup-matt-pocock-skills`.
- [ ] **1. Product and demo grill.** `grill-with-docs` on what the site and the platform show, the list of platform screens, and the demo tour. Output: glossary, ADRs, spec.
- [ ] **2. Design system grill.** Separate session; Antonio brings reference sites and screenshots. Output: `DESIGN.md` (principles, typography, colour, components, references). No code tokens at this stage.
- [ ] **3. Technical skeleton.** Choose the stack, create the project with the main pages and navigation, and confirm the build works under a subpath (`antoniobento.me/<slug>/`) before building content.
- [ ] **4. Landing page.** The institutional site of Bash in 2035.
- [ ] **5. Platform.** Every screen present; unfinished parts marked "coming soon"; the demo tour runs as a predefined route through it.
- [ ] **6. 3D Event Studio.** Tool and placement in the platform decided here.
- [ ] **7. Polish and publish.** Review, mobile, connection note for `mysite`, publish on antoniobento.me.
- [ ] **8. Submission.** Process video (max 3 min: what we tried, what did not work, how AI was used), list of AI tools, link submitted before the deadline.

## Ideas to develop when we get there

- **Demo story (stages 1 and 5).** Hybrid: Ana asks her own AI agent to organise a party. The agent suggests Bash, drafts the event through the Bash API, then asks Ana to check its work. Ana opens the platform and edits things herself, without the agent. A starting idea, to refine in the grill.
- **Demo format.** Interactive tutorial with a play button that drives the platform and opens moments for the visitor's own choices.
- **3D Studio.** See the event before it exists (founding document, Part 7). Tool still open; react-three-fiber is one option, not a decision.

## Open questions

- Stack (stage 3).
- 3D tool (stage 6).
- Final URL slug on antoniobento.me (stage 7).

## Changelog

- **2026-12-02.** Planning in claude.ai. Company renamed from Trilho to Bash (Trilho does not work phonetically in English). Deliverable: English institutional site plus platform with a guided demo, hosted inside antoniobento.me. Claude Design dropped: everything is built in Claude Code with the Matt Pocock workflow. The design system gets its own grill stage. The 3D Studio is required but comes after the landing page and the platform.
- **2026-12-02.** Repo setup. Ran `setup-matt-pocock-skills` (local markdown tickets, default triage labels, single-context glossary and ADRs). Initialized git and created the public GitHub repo `antoniobentopereira/bash-events` (HTTPS). What did not work: the GitHub CLI was not installed at first, so repo creation waited until Antonio installed and logged in to it.
