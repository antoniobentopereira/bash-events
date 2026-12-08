# 70: Finish and final release

**Stage:** 8 (Polish and publish)

**Spec:** `docs/spec.md` (stories 292 to 336; Implementation Decisions: "Polish and publish (stage 8)"); binding record: "Stage 8 decisions" in `docs/status.md`; release method: `docs/release-to-mysite.md`

**What to build:** The last pass before submission. A technical audit (WCAG 2.2 AA, first-load weight, console errors, the build under a `/bash/` subpath). A light mobile check at 390 and 768 px: the Site fully, the Platform, Tour and 3D Studio blockers only. A sweep of every finding deferred from earlier critiques (listed in `docs/status.md` and the ticket comments): fix the cheap ones, close the rest as won't fix in writing. The share preview in `index.html` (title, one-line description, an image from the Site hero; works when pasted into WhatsApp, LinkedIn or a form). The connection note for the mysite session (short: the T portal already links into `bash/`; how to re-release). Then the final release and `docs/status.md` set up for stage 9.

**Blocked by:** 74 (Review fixes 5 and release 8), 69 (Memo visuals, PDF and release 9)

**Status:** done

- [x] Technical audit done; blockers fixed
- [x] Mobile check at 390 and 768; Site fixed, other blockers fixed
- [x] Every deferred finding fixed or closed as won't fix in writing
- [x] Share preview tags and image in place and checked
- [x] Connection note for mysite written
- [x] Final release: tests and build pass, checked from a `/bash/` subpath, synced into mysite and deployed
- [x] `docs/status.md` marks stage 8 done and points at stage 9

## Comments

**2026-12-08, built (Claude).**

**Technical audit.** The build served from `/bash/` (a local server, as the personal site serves it), every Site page and every Platform screen at 1440, 768 and 390 in headless Chrome, with axe-core's WCAG 2.2 AA rules, console messages, failed requests and sideways overflow recorded. Found and fixed: the memo's contents numbers at 3.99:1 (now grey-600); the Marketplace ratings put `aria-label` on a bare span (now `role="img"`); the Platform's Demo button was named "Demo control" while it reads "demo Demo" (WCAG 2.5.3: its "demo" tag is hidden from the name, so it is named "Demo", as it reads). A How it works contrast hit was the supplier cards caught mid fade-in (a false positive: settled, they pass). After the fixes: no axe violations on any page at any width, no failed requests, no sideways overflow. The only console message is the THREE.Clock deprecation warning on the 3D Studio (from react-three-fiber with three 0.187; upstream, harmless). **First load:** the film poster and the Studio render on Home now load lazily (`loading="lazy"`), so Home's first load went from about 1,060 kB to 829 kB before compression (the JS and CSS shrink to about a third with the server's compression).

**Mobile check.** Every Site page at 390 and 768, full length: nothing to fix (a How it works frame with "enu" beside the phase strip was the strip mid-transition; settled, it is right). The Platform's screens are usable at 390; the whole Tour was clicked through at 390, all 14 steps, the time jump and the closing card, with no errors: no blockers.

**Deferred findings.** Fixed: N4, the caption's waiting line now ends with "Go to the choice" (or "Go to the button" on Action points), which moves keyboard focus to the ringed control; ticket 55's leftover `ComingSoon` page and `BUILT_PAGES` filter (unused since every Site page is built) are gone, with their CSS and DESIGN.md line. Already fixed by earlier tickets: the hero's F2, F3 and F7 (Hero 2.0), `money()` duplicates (66), `--model-*` tokens (74). N6 passes WCAG 2.5.8 (axe's target-size rule found nothing at 390). Closed as won't fix, each a choice for a desktop-first demo or not worth the risk this late:
- 3D Studio F12 (the drag hint is a line under the title, not a chip in the canvas), F13 (the Moodboard sits under the list, no enlarging), F15 (no keyboard orbit: the three named views are keyboard buttons and cover what a visitor needs), F16 (the phone toolbar wraps to three rows; its 30px pills pass 2.5.8), F18 (step 6's caption placement was reworked in ticket 72; what is left is phones only).
- The THREE.Clock warning (upstream; a library upgrade is not worth the risk now).
- Tour F8 (the time jump can fade back over a Wallet already at the next date, only when resuming after an approval under Ask me first), F26 (steps 9 and 10 are two one-click Action points in a row: kept, each teaches one thing), F27 (the Platform's phone top bar takes three rows: usable, desktop-first), F28 (no jump to a visited Tour step: Back covers it), and route announcements that may speak close to the caption's live text.
- Code-review judgement calls left in earlier tickets (repeated chevron CSS, the page heroes' near copies, the nav pill height in sticky offsets, long canvas draw parameter lists, scene literals): code tidiness, no visible effect.
- The convention's frame drops seen in headless Chrome in stage 7: the scene was rebuilt in Hero 2.0 (ticket 64 measured 61 fps); not reproduced.

**Share preview.** `index.html` has a description, Open Graph and Twitter card tags (title "Bash · Think of the event. Bash takes it from there.", the hero's lead plus "A fictional 2035 company, a case study by Antonio Bento.", and `share.jpg`). The picture is the Home hero at the festa's moment, 1200 x 630, made by `scripts/share-image.mjs` into `public/share.jpg` (Vite copies it as is). Link previews need absolute URLs, so the tags name `https://antoniobento.me/bash/`; every asset path in the build stays relative.

**Connection note:** `docs/mysite-connection-note.md`.

**Code review** (standards and spec, 2026-12-08). Applied: DESIGN.md said the Demo button is named "Demo control" (now "Demo", as it reads) and lacked the new caption control; the control says "Go to the choice" / "Go to the button" instead of "Go to it"; it finds the ringed control by its boxes, so a fixed one counts too; `docs/spec.md`'s "relative-safe URLs" for the share preview now says the tags use absolute URLs (link previews need them) while asset paths stay relative. Left as judgement calls: `share-image.mjs` repeats the DevTools boilerplate of the other stills scripts (one-off scripts); the control reuses `.tour-replay`'s look; it stays inside the caption's live text, so it is read with the waiting line. For Antonio: WhatsApp can crop previews to a square from the centre, which would show the hall without the title; check one real paste after the release.

**Release 10** (2026-12-08): `npm run release` passed (329 tests, build, PDF, sync into `mysite/public/bash/`); the synced build was audited again from `/bash/` at 1440 and 390 (no axe violations, no failed requests). It also carries release 9 (ticket 69), which was synced but never committed. Waiting for Antonio's OK to commit and push in mysite.

**Deployed** (2026-12-08): mysite `8a236ae`, only `public/bash/`. From now on a bash-events session only syncs; mysite's commit and push happen in the mysite project (Antonio's rule, in `docs/release-to-mysite.md`).
