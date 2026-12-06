# 40: Screen polish and past-event covers

**Stage:** 4 (Platform depth), release 4c

**Spec:** `docs/spec.md` (stories 211 to 213; Implementation Decisions: Platform depth (stage 4), "Release 4c polish (from the 4b critique)"); critique `.impeccable/critique/2026-12-06T05-23-40Z__src-app-tsx.md` and "Deferred to release 4c" in `docs/status.md`

**What to build:** The release 4b critique findings deferred to 4c.
- Voice (F17): the Platform speaks to Ana as "you" everywhere; "Ana Ribeiro" stays only in legal and signature lines; the sign-all heading reads "Prepared by your agent, for you to sign".
- F14: technical supplier pages cap the blueprint hero so Packages show above the fold.
- F15: Marketplace category tiles use category images, not supplier logos; the "18" balloon photo goes; the count gap closes.
- F22: Package cards get a border only for Bash's Choice.
- F24: the Features table has one link style and a dash in Price for Included features ("Included with venue" once).
- F25: Financials bars say their values unambiguously; "Nothing paid yet" is said once.
- F26: past events on the Workspace home get their own covers: AI images Antonio makes in Gemini from the prompts in the comment below; the current venue photos stay until the images arrive.
- F27: tables at 390 stack their rows so the status stays on screen.
- F29: the category callout moves to where it explains the buttons.
- F30: an unknown category route links back to all categories.

Partly for Antonio: the two cover images are his.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Every finding above fixed and checked by eye at 1440 and 390
- [x] No "Ana" in Platform copy addressed to Ana, except legal and signature lines
- [x] Past-event covers use Antonio's images once in `src/assets/ai/` (converted with `scripts/webp.py ai`), placeholders until then
- [x] Existing tests pass (update copy assertions only where the voice changed); `npm run build` passes

## Comments

### 2026-12-06, Claude: cover prompts for Antonio (Gemini)

Make these in Gemini, landscape 3:2. Save as PNG or JPG in `.scratch/ai-images/`, then ask Claude to convert them (`python scripts/webp.py ai <file> <id>`), or run it yourself. Ids: `past-ana-40`, `past-pedro-baptism`.

Shared style line (add to both): *Candid documentary photo, natural light, warm colour grade, shot on a full-frame camera with a 35mm lens, shallow depth of field, landscape 3:2, no text, no logos, no watermark, no faces looking at the camera.*

1. **`past-ana-40`**: Ana's 40th birthday, June 2031, 80 guests, an evening party in the garden of an old mansion in Rio.
   > An evening birthday party for 80 guests in the garden of a restored 1920s mansion in Rio de Janeiro, mild winter night. Warm string lights over a lawn, a long table with white flowers and candles, guests in smart casual clothes talking and laughing in small groups, a few holding glasses. In the middle distance, a woman in her early forties with dark wavy hair and a simple terracotta dress, seen from behind and slightly blurred, is being hugged by friends. The mansion's lit facade with tall arched windows in the soft background. Joyful, intimate, elegant, not staged.

2. **`past-pedro-baptism`**: Pedro's baptism, September 2033, 60 guests, a daytime lunch at a country house in the mountains near Rio.
   > A daytime baptism lunch for 60 guests at a country house in the green mountains near Rio de Janeiro, early spring. A long wooden table under large trees, white linen, simple white flowers and bromeliads, dishes being passed, dappled sunlight. Families talking, a grandmother holding a baby in a white christening gown, the baby's face turned away. A dark-haired woman in her early forties in a light linen dress, blurred in the background. Rolling green hills and a white farmhouse with a terracotta roof behind. Warm, calm, family feeling, not staged.

### 2026-12-06, Claude: done

Built as the list says. Choices made along the way: ceremonialists and hostesses have only logos, so their tiles get two blueprint drawings made for the tiles only (supplier pages keep the logos); the photo booth tile uses the neon van photo. "Agent" stays capitalised as in GLOSSARY.md ("Prepared by your Agent, for you to sign"; the spec line was updated to match). The dash in Price and the link-styled feature name also apply to the Contracts table, and an unknown supplier links back too. "Ana Ribeiro via Ana's agent mandate" stays in the signature lines and Juliana still greets "Hi Ana". Phone tables (Features, Contracts, Wallet payments) stack under 40rem with each value labelled; the header row is not shown there.
