# 51: Home, second half

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** Home is complete. The 3D Studio band (night blue): a coded Studio frame (toolbar, layers panel, measurement lines, a circuit's amps such as "40 A circuit", a sound coverage heat map, crowd flow arrows) around a coded isometric venue in the massing-model style, built so that a photoreal render can later replace the venue under the same overlays (ticket 56). Then money that waits for the work, a person answers for it (Juliana), who uses Bash (Ana, Lucas, Fernanda, Marcos, the convention promoter, with scale), 2035 numbers, and the closing red band (the page's only red band) with Open Bash and Take the tour. Visuals show the range of events (15 anos, wedding, offsite, ticketed party, tennis tournament, convention). Optional: sync Home to mysite early.

**Blocked by:** 50 (Home, first half)

**Status:** done

- [x] Studio band looks like a professional tool, with the venue swappable for a render
- [x] Money, Guardian, who uses Bash, numbers and red closing band built from the copy doc
- [x] At most one red band; responsive and reduced motion checked by looking
- [x] `npm run build` passes

## Comments

- 2026-12-06 (done): Studio band in `src/site/StudioFrame.tsx`: the venue (an SVG isometric massing model, `MassingVenue`) and the overlays (SVG contours, flows and measures; HTML tags placed with `at()`) are separate layers over a fixed 840:580 stage; the overlay anchors live in `OVERLAY`, in the venue's metres, so ticket 56 passes the render as `venue` and moves anchors only if its framing differs. Money in `WalletFlow.tsx` (all figures derived: 1,200 x R$80 = R$96,000; suppliers R$65,600; sinal R$13,120 paid, R$52,480 held; margin R$30,400; the last tickets tick in on view), Guardian in `GuardianThread.tsx`, the rest in `Home.tsx`. Event range: 15 anos (Studio), wedding (agent band), ticketed party (money), tennis tournament (Guardian), offsite and convention (Who cards). Band rhythm: Studio night, money paper, Guardian mist, who paper, numbers mist, closing red. No new tests (no new number logic beyond sums in the visuals). Code review (standards and spec) applied: Studio date set to Ana's party (Sat 21 Apr, 20:00 to 03:00), no full-strength teal or pink on light surfaces outside the sound heat map, no inset shadows, model colours named once, class names prefixed `site-studio-`/`site-guardian-` (the Platform already had `.guardian-message` and `.studio-stage`), `BandPoints` shared with the agent band. Not changed: the fixed nav over light and red bands (pre-existing; for ticket 57). Optional mysite sync not done.
