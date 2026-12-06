# Supplier and venue photos

Free-licence photos (Unsplash, Pexels), picked by hand and approved by Antonio, in one warm grade.

- Named after the supplier: `<supplier id>-640.webp` and `<supplier id>-1280.webp`; a venue's gallery is `<venue id>-1-...` to `<venue id>-3-...`.
- Made with `python scripts/webp.py photo <file> <stem>` (warm grade, two sizes, at most 200 KB each).
- Every photo has its credit (source page, author, licence, alt text) in `src/visuals/credits.ts`; `npm test` fails otherwise.
- Checked by eye before it goes in: sharp, not stretched, no watermark, nothing that names a real venue or business.
- A supplier without its photo yet shows a placeholder.
