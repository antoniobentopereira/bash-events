# 68: Founding memo page

**Stage:** 8 (Polish and publish), ships with release 9 (ticket 69)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; words: the ticket 67 memo document

**What to build:** A new Site page for the Founding memo, the last item of the Site nav ("Founding memo"), linked from Our story and the footer, with its own hash route. It opens on a full-screen night blue cover: the neon wordmark, "The founding memo", "Rio de Janeiro · January 2027", the tagline and a Hero world style blueprint drawing itself in behind (still under reduced motion). Then the 2-minute summary, the memo with a sticky side table of contents that marks the current section (a menu on phones), and the "Bash in 2035" part, all in the Site's type and colours. The words live in their own content module, not in layout code. The fiction line is on the cover. A "Download PDF" button is in place (wired to the file in ticket 69). Space is left for the five visuals. Must look impressive.

**Blocked by:** 67 (Founding memo text)

**Status:** ready-for-agent

- [ ] "Founding memo" is the last Site nav item; linked from Our story and the footer
- [ ] Cover: night blue, neon wordmark, title, place and date, tagline, blueprint drawing in; still under reduced motion
- [ ] Summary, all sections and "Bash in 2035" render from a content module
- [ ] Sticky table of contents marks the current section; a menu on phones
- [ ] Fiction line on the cover; Download PDF button in place
- [ ] Glossary terms; readable at 1440 and 390; no console errors
- [ ] `npm run build` and existing tests pass
