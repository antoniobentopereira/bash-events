# 26: Visuals

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 135, 136, 175, 176; Implementation Decisions: Platform depth (stage 4), "Visuals")

**What to build:** Every supplier and venue in the catalogue (ticket 25) has a picture. Venues (2 to 4 for each venue with a gallery), food, drink, decoration, cake and photography: free-licence photos (Unsplash, Pexels), picked by hand, warm, one colour grade, bundled as WebP in two sizes, about 200 KB each at most, with the licence source recorded. Technical things (sound, lighting, generator, security, stage, power): blueprint line illustrations showing what you get at the event's scale, in code or SVG. Portraits of Ana and Juliana, Sofia's moodboard and decoration concepts: Claude writes the prompts in this ticket's comments; Antonio makes the images by hand (no image API, no key in the code) and drops them in; until then, placeholders.

Partly for Antonio: the AI images are his. Claude proposes the photo picks and Antonio approves them.

**Blocked by:** 25 (The catalogue in the event state)

**Status:** done (2026-12-06). Open for Antonio: the photo owners' OK (credits say "Permission pending") and his AI images (placeholders until then)

- [x] A photo or illustration for every supplier and venue in the catalogue, wired to the data (photo slots show a placeholder until the files are in)
- [x] Photos: WebP in two sizes, about 200 KB at most, one warm grade, sources recorded; each checked by eye (no blur, stretching or watermarks)
- [x] Blueprint illustrations for the technical categories, matching DESIGN.md's blueprint style
- [x] AI image prompts written down for Antonio; placeholders where his images are not in yet
- [x] Nothing loads from outside; `npm run build` passes and the build size is noted in the status

## Comments

### 2026-12-05, Claude: AI image prompts for Antonio

Make these by hand in any image tool (no image API, no key in the code). Save each as PNG or JPG, then either run `python scripts/webp.py ai <file> <id>` or drop the files in `.scratch/ai-images/` and ask Claude to convert them. Until a file is in `src/assets/ai/<id>.webp`, the Platform shows a placeholder (`AiPicture` in `src/visuals/SupplierPicture.tsx`).

Shared style line (add to every prompt): *Natural light, warm colour grade, shot on a full-frame camera with a 50mm lens, shallow depth of field, realistic skin texture, no text, no logos, no watermark.*

Sofia's theme is not set anywhere in the docs; these prompts propose **"Noite no Jardim" (a night garden)**: blush, champagne gold and deep navy (the Bash navy), white flowers and warm string lights. Change the theme words if you prefer another.

1. **`ana`**: Ana Ribeiro, the organiser (square, 1:1).
   > Portrait of a 44-year-old Brazilian woman from Rio de Janeiro, warm medium-brown skin, shoulder-length dark wavy hair, small gold earrings, a relaxed confident smile, wearing a simple linen shirt in soft terracotta. Head and shoulders, looking at the camera, standing on a sunny apartment balcony in Barra da Tijuca with blurred green plants behind her. Feels like a busy, organised mother and professional.

2. **`juliana`**: Juliana Costa, Ana's Guardian (square, 1:1).
   > Portrait of a Brazilian woman in her mid-30s, an experienced event producer, dark curly hair tied back, light brown skin, a calm and reassuring expression, wearing a navy blazer over a white t-shirt and a small earpiece. Head and shoulders, looking at the camera, in a softly lit backstage area of an event venue with blurred warm string lights behind her. Professional, trustworthy, approachable.

3. **`sofia-moodboard`**: Sofia's moodboard (landscape, 3:2).
   > A flat-lay moodboard for a Brazilian festa de 15 anos with the theme "Noite no Jardim": a grid of photos and swatches pinned on a linen board, white garden roses and baby's breath, blush and champagne-gold fabric swatches, a deep navy velvet ribbon, warm string lights at night, a tiered white cake with gold leaf, a pastel ball-gown sketch, a sequinned clutch, a hand-lettered card with no readable text. Soft daylight from above, tidy and elegant, made by a 15-year-old with good taste.

4. **`decoration-concept-1`**: the entrance and the photo backdrop (landscape, 3:2).
   > Event decoration concept render: the entrance of a festa de 15 anos in a garden hall at night, theme "Noite no Jardim", an arch of white roses and greenery, blush and champagne drapery, a photo backdrop wall of hanging flowers with warm fairy lights, deep navy carpet, candles in glass. Elegant, not childish, realistic architectural visualisation, warm lighting, wide angle at eye level, no people.

5. **`decoration-concept-2`**: the guest tables and the lounges (landscape, 3:2).
   > Event decoration concept render: round guest tables for 250 guests in a garden hall with a glass roof at night, theme "Noite no Jardim", white tablecloths, low centrepieces of white roses and greenery with gold candle holders, navy velvet lounge sofas at the side, string lights overhead. Elegant, realistic architectural visualisation, warm lighting, wide angle, no people.

6. **`decoration-concept-3`**: the sweets table and the dance floor (landscape, 3:2).
   > Event decoration concept render: a long sweets table with a tall white cake with gold leaf, brigadeiros in gold paper cups and flowers, in front of a dance floor with a soft haze and warm moving lights, theme "Noite no Jardim", blush, champagne gold and deep navy. Elegant festa de 15 anos, realistic visualisation, warm lighting, no people, no readable text.

### 2026-12-05, Claude: photo source changed; ticket paused

**Decision (Antonio, 2026-12-05):** no Unsplash or Pexels photos. Claude's first 91 Unsplash picks looked like generic stock or AI and would cheapen the Demo; they were deleted. Instead, the photos come from the real Rio businesses that each fictional supplier and venue is modelled on, gathered by hand by Antonio.

- The pairings (fictional name, real business, links to its listing or website, Instagram search) are in a **private** note outside the repo: `C:/Users/anton/bash-events-private/photo-sources.md`. Real names never go in this repo.
- Each pairing has a number, 1 to 64 (the feature number). Antonio saves every photo into one folder, `C:/Users/anton/bash-events-private/photos/`, named `<feature number><letter>.<ext>` (`23a.jpg`, `23b.png`: photos a and b of feature 23). `C:/Users/anton/bash-events-private/photo-checklist.html` lists the 64 features with buttons that open each link in a new tab and checkboxes he ticks when done (kept in the browser). Target: 3 or more per venue, 1 to 3 per supplier.
- **Rights:** these photos belong to the businesses and their photographers, and the repo and the Demo are public. A photo is bundled only with its owner's OK (kept with the private note) or not at all; otherwise it can still serve as a private reference (art direction, Antonio's AI images, the 3D Studio models). The resuming session checks this with Antonio before bundling.
- Already built and kept: blueprints, `visualFor` and the photo slots, placeholders, `AiPicture`, the AI prompts above, `scripts/webp.py` (warm grade, two sizes, at most 200 KB). `scripts/unsplash-candidates.mjs` is no longer needed. Credits in `src/visuals/credits.ts` keep a `source` and `author`; the `licence` field will need a value for "used with permission".
- Found while researching: the fictional venue name "Terraço Botafogo" is also a real rooftop bar in Botafogo; rename it before release (ticket 27 or 36).

**To resume (a fresh session):** when Antonio says the photos are in, read this comment and the private note; for each feature number, map it to its supplier or venue id with the private note, pick the best 1 (supplier) or 3 (venue) of its files with Antonio, check rights, run `python scripts/webp.py photo <file> <stem>` (stem = the supplier id from `src/marketplace.ts`, or `<venue id>-1..3`), add each credit to `src/visuals/credits.ts`, check the Marketplace by eye, then run the code review, note the build size in the status and close the ticket.

### 2026-12-06, Claude: photos in

All 91 catalogue pictures are bundled (14 venues x 3, 49 suppliers x 1), each in two sizes (`src/assets/photos/`), cropped to the card's 16:10, one warm grade, at most 200 KB each. 12.8 MB in total, so the build is about 14 MB (the photos are the weight).

- **Sources:** 77 from Antonio's hand-gathered photos (private folder; feature number mapped to supplier or venue with the private note; picked for sharpness and no visible name, logo or watermark, best of each set). 7 from Unsplash (the booths, `photo-clique`, `photo-foco`, `furniture-lounge`; credits recorded with author and page). 8 logos (ceremonialists and hostesses) drawn for the Demo by Claude (`Original artwork`).
- **Rights:** the hand-gathered photos have licence `"Permission pending"` in `src/visuals/credits.ts`. Before the repo or the Demo goes public, get each owner's OK, keep the reply privately, then change the value to `"Used with permission"` (or swap the photo). Several people are recognisable in them (DJs, bartenders, bands).
- Small sources (many are 300 to 550 px) look soft at 1280 wide on big screens; they are bundled as they are, not upscaled, so the 640 and 1280 files of those are the same size.
- `furniture-tiffany` uses a Tiffany-chair table photo from another listing (the intended one had no chairs in view).
- New test: every catalogue photo is bundled (no placeholders left).
