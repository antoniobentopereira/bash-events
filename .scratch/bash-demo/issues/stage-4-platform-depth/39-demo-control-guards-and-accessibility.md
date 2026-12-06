# 39: Demo control guards and accessibility

**Stage:** 4 (Platform depth), release 4c

**Spec:** `docs/spec.md` (stories 204 to 210; Implementation Decisions: Platform depth (stage 4), "Demo control", "Accessibility (release 4c, from the 4a audit)"; Testing: "Release 4c keeps both seams"); ticket 22 deferred list and "Release 4c (grill, 2026-12-06)" in `docs/status.md`

**What to build:** Two groups of fixes deferred from the release 4a critique and audit.

Demo control and Tour guards: "Start over" in the Demo control returns the event to the Agent's draft, after a confirm (critique 4a F12); "Party day" is disabled until something is booked, with a line saying why (F12); during the Tour the Demo control is disabled with a note ("The Tour is driving; exit it to use the Demo control", F14); "Take the tour" asks before it replaces progress made by hand (F13).

Accessibility: the intro clip is a real dialog (focus moved in and returned, its lines as live text; audit B4, critique F26; its design stays for a separate session); each screen sets `document.title` and the route change is announced (B5); table scrollers are focusable and every table has a caption (B6); every target is at least 24px (B8: the info button, Sign out, the back link); dashed demo borders reach 3:1 (B9); the Choice point ring's pulse moves with transform, not `inset`; the info popover listens to scroll only while open; the stragglers in `.page-intro p` and `.studio-preview p` are fixed; programmatically focused headings show no full-width focus box (`:focus:not(:focus-visible)`, critique 4b F23).

**Blocked by:** 37 (Tour as a guide)

**Status:** ready-for-agent

- [ ] Test (event state): "Party day" is possible only once something is booked
- [ ] Start over (with confirm), Party day disabled with its reason, Demo control disabled during the Tour, Take the tour asks before replacing manual progress
- [ ] Intro clip: focus in and back, live text
- [ ] Each screen has its own title and the change is announced
- [ ] Table scrollers focusable, tables captioned; targets at least 24px; demo borders at 3:1
- [ ] Pulse via transform; popover listens only while open; stragglers fixed; no full-width focus box on focused headings
- [ ] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390, keyboard only
