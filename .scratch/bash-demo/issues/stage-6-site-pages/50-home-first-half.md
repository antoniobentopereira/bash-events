# 50: Home, first half

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Home's top half is real, with words from the approved copy doc. Run Impeccable `shape` for Home first. Hero: final copy (its own headline, not the brand line) with Open Bash and Take the tour; the static blueprint stage stays (Hero world is stage 7). Then the arched paper card (the problem in one line, three beats), the film band (a poster with play; the mp4 is bundled and loaded only when played, with English captions, under 25 MiB; until the file exists a styled "film coming soon" poster, never a broken player), the brand line band ("AI plans. Bash makes it real." in huge type on night blue, "And a person answers for it." below), and "the agent drafts it" with its coded 2035 product visual (HTML, CSS and JS, idealised, not a Demo screen).

**Blocked by:** 48 (Site copy doc), 49 (Site shell)

**Status:** done

- [x] Impeccable `shape` done for Home
- [x] Hero, arched card, film band (placeholder poster), brand line band and agent band built from the copy doc
- [x] Product visual is coded and on brand, no Demo screenshots or components
- [x] Responsive and reduced motion checked by looking
- [x] `npm run build` passes

## Comments

- 2026-12-06 (done): Shape for Home done with Antonio: hero Open Bash stays red (same action as the nav's, reads as one); band rhythm hero (night) → arched card (mist) → film (paper) → brand line (night) → agent (paper); the agent's plan builds once on scroll, static under reduced motion. Home is now `src/site/Home.tsx` (moved out of `Site.tsx`), with `FilmBand.tsx` and `AgentDraft.tsx`; styles in `src/styles/home.css`. The copy doc's eyebrows ("The film", "Plan") are left out on purpose (Impeccable bans eyebrows). Film: drop `bash-film.mp4` and `bash-film.en.vtt` into `src/assets/film/` (README there); the glob only knows their URLs, so the mp4 is fetched on play; until then a "Film coming soon" poster, no player (play path checked with a dummy file: nothing fetched before play, video takes focus, captions track on). The plan visual is coded (one `role="img"`), its total, spare and count derived from the 11 prices; it reuses the Demo's garden photo (`venue-jardins-palacete-1`) under the invented name Casa Paineira. On phones the hero's blueprint stage now sits in the flow above the copy (the buttons made the copy taller and it crossed the stage). New token `--ease-reveal`. Checked in headless Chrome at 1440, 1024, 390x844 and 390x667, and under reduced motion. Code review (standards and spec) applied: captions required in the README, load failure keeps the poster, Switzer only on numbers, DESIGN.md drift fixed. Not changed: Site money stays as the copy doc writes it ("R$136,400"), not the Platform's pt-BR `formatMoney`.
