# Supplier and venue photos

One picture per supplier and three per venue, in one warm grade, cropped to the card's 16:10.

- Named after the supplier: `<supplier id>-640.webp` and `<supplier id>-1280.webp`; a venue's gallery is `<venue id>-1` to `<venue id>-3`.
- Made with `python scripts/webp.py photo <file> <stem>` (warm grade, two sizes, at most 200 KB each). Crop to 16:10 first.
- Sources: photos gathered by hand from the real businesses the suppliers are modelled on (licence "Permission pending" until each owner's OK is kept; see ticket 26), Unsplash (credited), and logos drawn for the Demo (ceremonialists, hostesses).
- Every photo has its credit (source, author, licence, alt text) in `src/visuals/credits.ts`; `npm test` fails otherwise, and fails if a catalogue photo is missing.
- Checked by eye before it goes in: sharp, not stretched, no watermark, nothing that names a real venue or business.
