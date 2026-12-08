# 74: Review fixes 5, the Site's inner pages and release 8

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; findings: the ticket 65 critique, `.impeccable/critique/2026-12-08T05-32-52Z__src.md`; release method: `docs/release-to-mysite.md`

**What to build:** The last batch of the ticket 65 findings: the Site's other drawings take the Hero 2.0 look, and the inner pages lose their template seams. Then release 8 (all of 66 and 71 to 74) to mysite, committed and pushed with Antonio's OK.

**Blocked by:** 73 (Review fixes 4)

**Status:** done

- [x] F7: the Site's coded isometrics (How it works Plan and Run halls, For agents twin, Our story objects) take Hero 2.0's materials at lower detail; at least the Plan visual is a still of the Hero festa with the feasibility checks beside it
- [x] F24: Pricing "Ana's party, in reais.": title and lead on one column edge; the split bar's segments labelled inline
- [x] F26: Our story and How it works heroes: an object in the empty right half (the 2027 phone chat; the phase strip as a visual)
- [x] F27: Our story timeline: the seven big moments with objects, minor milestones folded ("N more in 2030"), year numerals sticky
- [x] DESIGN.md updated; tests and build pass; checked in headless Chrome at 1440 and 390
- [x] Release 8: checked from a `/bash/` subpath, synced into mysite and deployed

## Comment (2026-12-08, implementation)

- **F7:** How it works Plan shows the Hero festa still (`scale-festa.webp`, the same as Home's scale strip) with the neighbours' ring and tag set in percent on it. The Run map, the For agents twin and Our story's venue and tennis objects wear Hero 2.0's materials at lower detail: new `src/site/isoMaterials.tsx` (grass, parquet, carpet, paving, roof patterns in the `--hw-*` colours, which moved to `:root`), `Box` gains a `top` material and `Drum` is exported; `MassingVenue` and the unused tones are gone.
- **F24:** Ana's band aligns start (title, lead and line on one left edge); the split bar labels its segments inside ("12 suppliers · R$ 109.040", "Bash"; Bash's word hidden under 36rem).
- **F26:** Our story's hero has the 2027 phone (one group chat with the suppliers, ending with the generator at 23:04); How it works' 12 steps are a phase rail in the right half from 60rem, each phase name a button to its band (own call).
- **F27:** each year shows its big moments, the rest fold under "N more in 2030" in date order; own call: 2032 to 2034 (no big moment) keep one lead line in view. Years were already sticky.
- Checked in headless Chrome at 1440 and 390, and the build served from `/bash/`; 320 tests and the build pass.
- Code review: fixed the global button hover wash on the two new buttons, the fold's 13px text (now 18px), dead `iso()`, dead tones and `--model-*` vars, the road's surface constant, the supplier count in `ANA`, the unused `tiles` material, and the rail's red last dot (now mist, red stays rare). Left as is: the fold's chevron duplicates `.phase-more`'s (different element, a `<button>` keeps date order).
- **Release 8** checked from a `/bash/` subpath, synced and pushed in mysite (`006fa52`, only `public/bash/`; mysite's own staged homepage changes left untouched), with Antonio's OK.
