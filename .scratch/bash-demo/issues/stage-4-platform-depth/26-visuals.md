# 26: Visuals

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 135, 136, 175, 176; Implementation Decisions: Platform depth (stage 4), "Visuals")

**What to build:** Every supplier and venue in the catalogue (ticket 25) has a picture. Venues (2 to 4 for each venue with a gallery), food, drink, decoration, cake and photography: free-licence photos (Unsplash, Pexels), picked by hand, warm, one colour grade, bundled as WebP in two sizes, about 200 KB each at most, with the licence source recorded. Technical things (sound, lighting, generator, security, stage, power): blueprint line illustrations showing what you get at the event's scale, in code or SVG. Portraits of Ana and Juliana, Sofia's moodboard and decoration concepts: Claude writes the prompts in this ticket's comments; Antonio makes the images by hand (no image API, no key in the code) and drops them in; until then, placeholders.

Partly for Antonio: the AI images are his. Claude proposes the photo picks and Antonio approves them.

**Blocked by:** 25 (The catalogue in the event state)

**Status:** ready-for-agent

- [ ] A photo or illustration for every supplier and venue in the catalogue, wired to the data
- [ ] Photos: WebP in two sizes, about 200 KB at most, one warm grade, sources recorded; each checked by eye (no blur, stretching or watermarks)
- [ ] Blueprint illustrations for the technical categories, matching DESIGN.md's blueprint style
- [ ] AI image prompts written down for Antonio; placeholders where his images are not in yet
- [ ] Nothing loads from outside; `npm run build` passes and the build size is noted in the status
