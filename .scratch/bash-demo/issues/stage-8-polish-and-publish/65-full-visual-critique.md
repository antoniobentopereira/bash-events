# 65: Full visual critique

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`

**What to build:** One Impeccable critique of everything an evaluator can see, at desktop: the Site (every page, Hero 2.0 included), the Platform, the Tour (all 14 steps, the intro strip, the closing card) and the 3D Studio, with the emphasis on visual quality. The report goes to Antonio, who picks which findings to fix; the picked findings are written into ticket 66 (split into more tickets, numbered on from the last stage 8 ticket, if there are too many for one session).

**Blocked by:** 64 (Hero 2.0, convention, phones and release 7)

**Status:** done

- [x] Critique covers the Site, Platform, Tour and 3D Studio at desktop
- [x] Report saved under `.impeccable/critique/` with findings ranked
- [x] Antonio picked the findings to fix
- [x] Ticket 66 lists the picked findings (or further tickets are made)

## Comment (2026-12-08, implementation)

Captured the whole Demo at 1440x900 in headless Chrome (128 frames: every Site page in slices, 11 Hero 2.0 frames over one loop, 13 Platform screens and the Demo control, the 3D Studio, all 14 Tour steps on arrival and settled, the intro strip, the time jump stops, the closing card), then ran the Impeccable critique as two separate assessments (design review; detector). Score 28/40 (Good, bottom of the band), 29 findings: 3 P1, 13 P2, 13 P3. Report: `.impeccable/critique/2026-12-08T05-32-52Z__src.md`. The P1s: F1 the Agents screen's Mandate card renders broken (a Site class overrides the Platform's), F2 the 3D Studio looks a generation older than Hero 2.0, F3 the Tour's closing card shows an empty room. The detector found 35 advisory items in source (mostly deliberate display sizes and the intro strip's drawing) and none on 16 rendered routes; the capture run found one bug (F28, the Fund dialog inside a `<p>`).

Antonio picked all 29 findings. Too many for one session, so they are split: 66 (Platform and consistency: F1, F4, F5, F8 to F11, F14, F25, F28, F29) → 71 (3D Studio look: F2, F20) → 72 (Tour: F3, F12, F13, F21) → 73 (Home and the Site's shell: F6, F15 to F19, F22, F23) → 74 (Site inner pages: F7, F24, F26, F27, and release 8). Ticket 70 is now blocked by 74 and 69.
