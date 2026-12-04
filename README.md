# Bash

Case study for the Norte Ventures Compass program: the Site of Bash, an agent-first event platform "as if it existed in 2035", leading into a navigable demo of the Platform. Live at `antoniobento.me/bash/`.

Start with `CLAUDE.md` and `docs/status.md`.

## Develop

```
npm install
npm run dev        # local dev server
npm test           # Vitest
npm run typecheck  # TypeScript
```

Day to day, check changes locally with `npm run dev`. Deploy only when a version is ready to show.

## Deploy to antoniobento.me/bash/

The Demo is released by hand into the personal site repo (`mysite`), which must sit in the same parent folder as this repo. Full method: `docs/release-to-mysite.md`.

1. In this repo, run:

   ```
   npm run release
   ```

   It runs the tests, builds into `dist/` (with a typecheck) and copies `dist/` into `../mysite/public/bash/`. If any step fails, it stops there and mysite is not touched.

2. Optional: run `npm run preview` here to look at the built version before publishing.
3. In the `mysite` repo, commit and push. Cloudflare puts it live.

The steps can also be run one at a time: `npm test`, `npm run build`, `npm run sync`.

- `sync` refuses to run if `dist/` or `../mysite/public/` is missing.
- `sync` deletes and replaces `mysite/public/bash/` every time, so never edit that folder by hand.
- `sync` is never run automatically: mysite only changes when you choose to release.
- Before releasing, check the build served from a `/bash/` subpath, not only from the root. The build uses relative paths (`base: './'`) and hash routes (`#/...`), so it works under any subpath.
