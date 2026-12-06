# 55: For agents

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** The For agents page replaces its coming-soon page. Impeccable `shape` first. A developer landing page: hero line, a static styled example MCP session clearly labelled as an example (an agent searches venues, places a request and signs within its Mandate), the capabilities (search, design, hold, contract, pay, sell, monitor), Mandates, machine-readable Venue twins and the agent share of bookings. "Read the docs" and "Get an API key" open the coming-soon note. No real endpoints.

**Blocked by:** 48 (Site copy doc), 49 (Site shell)

**Status:** done

- [x] Shape done; all bands built from the copy doc
- [x] Code panel is static text marked as an example
- [x] Docs and API key buttons open a coming-soon note
- [x] Responsive checked by looking; `npm run build` passes

## Comments

- 2026-12-06: Done. Shaped with Antonio (session inside the night hero with its turns landing once and a Replay, tool names beside the capabilities, the agent share of bookings as the red band). Words beyond the copy doc to confirm: the tool names (`place_layout`, `fund_wallet`, `sell_tickets`, `watch_event` are new; the other three come from the session), the Mandate card's lines ("Fernanda's company agent · Business plan", the four log entries, "Within Mandate", "Waiting for Fernanda"), the twin's tags, caption and extra JSON fields (room names Salão Grande, Varanda, Ateliê; size, ceiling 6.2 m, floor load, seated) and the red band's buttons (Read the docs, Open Bash, Take the tour).
