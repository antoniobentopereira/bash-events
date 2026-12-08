# Connection note for the mysite session

For a Claude session working in Antonio's `mysite` repo. Short on purpose: Bash already works on the live site.

## Where Bash lives

- `antoniobento.me/bash/` serves `mysite/public/bash/`, the build output of the `bash-events` repo (a sibling folder, `C:\Users\anton\bash-events`). It is generated: never edit it by hand, it is wiped on every release.
- The homepage already links into it: the T portal in the name (`data-dest="case"`, `href="bash/"`), the "The Case: Bash" link under it, and `portals/destinations.js`; `tests/case-portal.spec.js` checks both. Nothing else in mysite needs to change.
- Bash links back to the homepage with `../` (the footer's "antoniobento.me").
- Every path in the build is relative and routes are hash routes (`bash/#/pricing`), so the folder works under `/bash/` with no server rules.
- `public/_headers` keeps `bash/assets/*` for a year (hashed names). Three files sit outside `assets/` with fixed names, so they follow the normal rules: `index.html`, `share.jpg` (the link preview picture) and `bash-founding-memo.pdf`.
- The share preview tags in `bash/index.html` name the absolute address `https://antoniobento.me/bash/` and `https://antoniobento.me/bash/share.jpg`. If Bash ever moves, those two tags change in `bash-events/index.html`.

## How to re-release

Two halves (the full method is `bash-events/docs/release-to-mysite.md`):

1. The bash-events session runs `npm run release` (tests, build, the Founding memo PDF, then the copy into `mysite/public/bash/`). It never commits or pushes in mysite.
2. The mysite session commits and pushes, touching only `public/bash/` (mysite often has its own work staged; leave it alone):

   ```
   git add -A public/bash
   git commit -m "Bash: release N (...)" -- public/bash
   git push
   ```

Cloudflare deploys on push.
