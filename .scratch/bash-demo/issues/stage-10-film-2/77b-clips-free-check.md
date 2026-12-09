# 77b: Clips, the free-generation check

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Find out, without spending anything, whether Higgsfield can still make the storyboard's real-clip payoffs for free (Kling with start and end frames, General preset), and record the answer, so the clip tickets (79b to 82b) know whether to run. No clip is generated here unless the free allowance is ending (below).

**Blocked by:** 76 (Storyboard and voice-over script)

**Runs beside 77a** (Film tracer, the opening) as the **side session** (see "Parallel sessions" in `CLAUDE.md`). **Edit only:** this ticket; a new "Clips made" section at the end of `docs/film-2.md` (create it). **Do not edit:** `docs/status.md`, `docs/spec.md`, `CLAUDE.md`, any other ticket, anything under `film/` except `film/public/clips/`, or any other part of `docs/film-2.md`. What `docs/status.md` should say goes in this ticket's comment and in your final message to Antonio. Commit only your own files, by explicit path.

**Status:** ready-for-agent

- [ ] The account's free generation checked with read-only calls (balance, plan, free allowance, the model's price): no job started, no credit spent, ever
- [ ] Recorded in "Clips made" in `docs/film-2.md`: what is free, for which model, how many jobs, and whether it seems to end (a trial date, a count)
- [ ] **If free and not ending:** stop; 79b to 82b run after their worlds
- [ ] **If free but ending before the worlds are built:** generate C1 to C4 (and C5) now from text prompts (the storyboard's prompt ideas), only while free; Antonio approves each (one retry at most); save them to `film/public/clips/`; record that the worlds must then match the clips' framing and light; 79b to 82b become "already made"
- [ ] **If not free:** record "all motion graphics: the payoffs are the realistic worlds at their richest"; close 79b to 82b as won't fix
