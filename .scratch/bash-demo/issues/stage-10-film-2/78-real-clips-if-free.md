# 78: Real clips (if free)

**Stage:** 10 (Film 2.0)

**Spec:** `docs/spec.md` (stories 337 to 364; Implementation Decisions: "Film 2.0 (stage 10)"); binding record: `docs/film-2.md` (decisions, the track, tools, craft rules)

**What to build:** The short real event payoffs from the storyboard, made on Higgsfield only if free generation is still available. First check the account: if any job would cost a credit, stop, make nothing, and record in `docs/film-2.md` that the film is all motion graphics (the payoffs become coded scenes in 79 and 80).

**Blocked by:** 76 (Storyboard and voice-over script)

**Runs as a side session** beside 77 and the world tickets (see "Parallel sessions" in `CLAUDE.md`): edit only this ticket and the real-clips parts of `docs/film-2.md`; never `docs/status.md`. **Timing:** do the free-generation check first and record it here. Generate each clip only once its world exists, so its start frame is rendered from the realistic world: C4 after 82, C1 after 83, C2 after 84, C3 after 85. Exception: if the check shows the free allowance is ending, generate now from text prompts and record that the worlds must then match the clips.

**Status:** ready-for-agent

- [ ] Free generation checked before any job; no credit spent, ever
- [ ] If free: each payoff from its storyboard start frame (and end frame where the model allows it), 2 to 4 s, crowds only, wide or from behind, no recurring faces
- [ ] Antonio approves each clip (one retry each at most); clips saved for the film project, with their job ids in `docs/film-2.md`
- [ ] If not free: the decision "all motion graphics" recorded, and 79 and 80 told which shots become coded
