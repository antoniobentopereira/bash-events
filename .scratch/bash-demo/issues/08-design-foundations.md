# 08: Design foundations, wordmark and favicon

**Stage:** 3 (Design)

**Spec:** `docs/spec.md` (stories 90, 101 to 104, 108; Implementation Decisions: Design system (stage 3)); binding brief in `docs/status.md` "Stage 3 decisions"

**What to build:** The Demo switches to Bash's new identity at the base level. Every page uses the new fonts, ink and paper; the gradient "bash" wordmark shows in the Platform top bar, the Site navigation and (as a bubble "b" favicon) the browser tab. Nothing else is redesigned yet; later tickets build on these tokens.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] All design tokens exist as CSS variables: the full palette (blues, brand, characters and status), ink (night blue), paper (about #F6F8FC), white cards, greys tinted from night blue, corners (pill, 16px, 8px), a spacing scale, and two type scales (Platform base 14px, Site base 18px)
- [ ] Fonts are self-hosted woff2 files in the repo, no outside requests: Clash Grotesk (all text), Switzer (numbers in tables and the Wallet balance), Tanker (Site display only), Bagel Fat One (wordmark only); their licence terms are noted next to the files
- [ ] Clash Grotesk is the default text font on the Site and in the Platform
- [ ] The wordmark: "bash" in lowercase Bagel Fat One, tight negative tracking so the letters touch (about −0.06em, by eye), filled left to right red → magenta → violet; a white sticker outline on dark surfaces, none on light; made in code, no image files
- [ ] The favicon: a bubble "b" with the same gradient on night blue, made in code (inline SVG), referenced with a relative path or data URI
- [ ] The wordmark replaces the plain "Bash" text in the Platform top bar and the Site navigation
- [ ] Lucide (`lucide-react`) is installed; only imported icons end up in the build
- [ ] A 2px world blue focus ring with a small gap shows on every focusable element, on light and dark surfaces
- [ ] A global `prefers-reduced-motion` rule turns transitions and animations off
- [ ] `npm test` passes (77 tests); `npm run build` keeps only relative paths, fonts included
- [ ] `/impeccable document` writes `DESIGN.md` from the built tokens, including the specified-but-not-built search input and filter pills (trailing X); `/impeccable hooks on` is switched on
