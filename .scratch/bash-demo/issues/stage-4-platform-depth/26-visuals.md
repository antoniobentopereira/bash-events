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
