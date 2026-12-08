# Release to the personal site

How the build reaches `antoniobento.me/<slug>/`. Copied from the method the sibling `vc-map` project uses; apply it when the technical skeleton is built. Projects are sibling folders: `C:\Users\anton\bash-events`, `C:\Users\anton\mysite`, and so on.

1. **Self-contained build that works from any subpath.** With Vite, `base: './'` so every asset URL is relative (other bundlers: the equivalent relative base or public path). The output has its own `index.html` and bundles everything (images, data). No backend, no secrets.
2. **A sync script** (e.g. `scripts/sync.mjs`) that copies the built output into `mysite/public/<slug>/`. It refuses to run when the build is missing or when `mysite/public/` is not next to this repo, and wipes the target before each copy so deleted files do not linger. The relative depth from the script to `C:\Users\anton\` depends on where the script lives (from `<repo>/scripts/`: `../../mysite/public/<slug>/`).
3. **A package script** `"sync": "node scripts/sync.mjs"`, next to `"build"`.
4. **Release by hand** when a version is ready: `npm run release` (tests, build, the Founding memo's PDF, sync; the PDF step, `scripts/memo-pdf.mjs`, prints the built memo page with the local Chrome into `dist/bash-founding-memo.pdf`, and sync refuses to run without it), then commit and push `public/bash/` alone in the `mysite` repo (rules below). Linking the project from the mysite homepage is also done in mysite.

Rules:

- Sync is a deliberate manual step, never run automatically on save or build: mysite changes only when Antonio chooses to release.
- `mysite/public/<slug>/` is generated output, wiped on every sync; never edit it by hand.
- **A release touches only `mysite/public/bash/`, never any other part of mysite** (Antonio, 2026-12-08). mysite often has its own uncommitted or staged work (the homepage, portals, styles): leave it as it is. Commit with a pathspec so nothing else rides along, even what is already staged: `git add -A public/bash` then `git commit -m "Bash: release N (...)" -- public/bash`, then `git push`. Commit and push in mysite need Antonio's OK each time.
- Before releasing, check the build served from the subpath (`/<slug>/`), not only from the root.
- vc-map recorded this in an ADR and a README section; worth doing the same here once the stack is chosen.
