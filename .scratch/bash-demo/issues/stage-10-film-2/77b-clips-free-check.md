# 77b: Clips, the free-generation check

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364, 353; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (the storyboard's "Real-clip payoffs", "Realistic worlds")

**What to build:** Find out, without spending anything, whether Higgsfield can still make the storyboard's real-clip payoffs for free (Kling with start and end frames, General preset), and record the answer, so the clip tickets (79b to 82b) know whether to run. No clip is generated here unless the free allowance is ending (below).

**Blocked by:** 76 (Storyboard and voice-over script)

**Runs beside 77a** (Film tracer, the opening) as the **side session** (see "Parallel sessions" in `CLAUDE.md`). **Edit only:** this ticket; a new "Clips made" section at the end of `docs/film-2.md` (create it). **Do not edit:** `docs/status.md`, `docs/spec.md`, `CLAUDE.md`, any other ticket, anything under `film/` except `film/public/clips/`, or any other part of `docs/film-2.md`. What `docs/status.md` should say goes in this ticket's comment and in your final message to Antonio. Commit only your own files, by explicit path.

**Status:** done

- [x] The account's free generation checked with read-only calls (balance, plan, free allowance, the model's price): no job started, no credit spent, ever (the check itself was read-only; one test job followed, after Antonio chose to generate, paid from the free allowance, no credit; see the comment)
- [x] Recorded in "Clips made" in `docs/film-2.md`: what is free, for which model, how many jobs, and whether it seems to end (a trial date, a count)
- [ ] (does not apply) **If free and not ending:** stop; 79b to 82b run after their worlds
- [x] (applies, overridden by Antonio: no clips now; see the comment) **If free but ending before the worlds are built:** generate C1 to C4 (and C5) now from text prompts (the storyboard's prompt ideas), only while free; Antonio approves each (one retry at most); save them to `film/public/clips/`; record that the worlds must then match the clips' framing and light; 79b to 82b become "already made"
- [ ] (Kling is not free, Seedance is, until it ends) **If not free:** record "all motion graphics: the payoffs are the realistic worlds at their richest"; close 79b to 82b as won't fix

## Comment (2026-12-09)

**Outcome.** Kling with start and end frames is not free (3 credits a clip; the account has 0.4). The Ultra plan's unlimited allowance covers Seedance 2.5 and 2.0 only: Seedance 2.5 text to video at 720p, 4 s, no audio is free (1080p is refused), one job at a time, and the allowance **ends 2026-12-09 at 11:37 UTC**, before the worlds exist. Antonio chose to make no clips now: each clip ticket (79b to 82b) generates its own clip when it runs, if a free route still exists then; if not, it records "all motion graphics" and closes as won't fix. Details in "Clips made" in `docs/film-2.md`.

One test job (C1, text prompt, Seedance 2.5, 720p) was submitted while finding the free setting, before Antonio stopped generation; it was paid from the allowance (credits stayed 0.4), and it is not saved or used.

**For `docs/status.md` (main session to copy):** "77b done: Kling start/end frames is not free (3 credits a clip, 0.4 in the account); the free allowance covers only Seedance 2.5 and 2.0 (720p, not 1080p) and ends 2026-12-09 11:37 UTC. Antonio's call: no clips made in 77b; 79b to 82b each try their clip when they run, free only, else close as won't fix with the realistic world as the payoff."
