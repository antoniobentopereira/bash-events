---
name: Bash
description: The agent-first event platform of 2035, where the party glows through a calm, trusted backstage.
colors:
  night-blue: "#0E1632"
  deep-blue: "#255191"
  world-blue: "#4C97DE"
  focus-blue: "#3A7FD0"
  mist: "#C3D3EC"
  bash-red: "#E0193F"
  magenta: "#9E1D59"
  violet: "#8B3AA1"
  ember: "#420103"
  teal: "#2EC4B6"
  yellow: "#F2D94E"
  pink: "#F4A6C8"
  peach: "#F5C28E"
  paper: "#F6F8FC"
  white: "#FFFFFF"
  grey-50: "#EDEEF2"
  grey-100: "#E4E5EB"
  grey-200: "#D1D4DD"
  grey-300: "#AFB4C4"
  grey-500: "#828AA3"
  grey-600: "#5F6A89"
  grey-700: "#3D4A70"
  tint-teal: "#D5F3F0"
  tint-yellow: "#FCF4CA"
  tint-red: "#FBD9DF"
  tint-mist: "#E7EEF8"
  neon-coral: "#FF5A78"
  neon-coral-deep: "#FF2E5B"
  neon-core: "#FFD0D9"
typography:
  display:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 9vw, 7.5rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  body-site:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
  numbers:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    fontFeature: "tnum"
  display-hero:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 3.6vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  display-hero-phone:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  display-menu:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 9vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  display-time-jump:
    fontFamily: "Clash Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
  wordmark:
    fontFamily: "M PLUS Rounded 1c"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  input: "8px"
  picture: "12px"
  card: "16px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  button-primary:
    backgroundColor: "{colors.bash-red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  button-ghost-hover:
    backgroundColor: "{colors.grey-50}"
  button-demo:
    backgroundColor: "transparent"
    textColor: "{colors.grey-700}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  badge-ready:
    backgroundColor: "{colors.tint-teal}"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  badge-awaiting:
    backgroundColor: "{colors.tint-yellow}"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  badge-danger:
    backgroundColor: "{colors.tint-red}"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  badge-up-to-date:
    backgroundColor: "{colors.tint-mist}"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-blue}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-party:
    backgroundColor: "{colors.night-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "24px"
  input-search:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-blue}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    height: "32px"
    padding: "0 12px"
  filter-pill:
    backgroundColor: "{colors.tint-mist}"
    textColor: "{colors.night-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 8px 4px 12px"
  module-bar-item:
    backgroundColor: "transparent"
    textColor: "{colors.grey-700}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  module-bar-item-active:
    backgroundColor: "{colors.tint-mist}"
    textColor: "{colors.night-blue}"
  top-bar:
    backgroundColor: "{colors.night-blue}"
    textColor: "{colors.white}"
    height: "56px"
  tour-caption:
    backgroundColor: "{colors.night-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "16px 24px"
---

# Design System: Bash

## Overview

**Creative North Star: "The Backstage Pass"**

Bash is the calm, organised backstage of a real party. Most of the time the visitor is backstage: paper, night blue ink, white cards, tidy tables, one clear action per screen. That is where Ana trusts Bash with R$130k and her daughter's festa. Through the door, the party glows: night blue surfaces, the neon wordmark, Bash red calls to action, the Choice point ring and party night. The pass is the privilege of seeing both.

The Site is elegant and professional (Editorial direction, 2026-12-04): deep navy, large sentence-case Clash Grotesk headlines, a fine-line blueprint stage, full-bleed bands; the party shows in restraint, not cartoons. The Platform is trust first and party as an accent, dense like Linear and Stripe, with Cycle's component patterns. Both are light only. Surfaces are flat: no shadows, glass or gradients; the neon wordmark and favicon are the one glow. Components are confident and friendly: pills and round cards, flat colour, one bold red action per screen, precise but warm.

**Key Characteristics:**
- Night blue ink on cool paper; white cards; greys tinted from night blue.
- Night blue is the party surface (top bar, active event card, Choice points, party night, Tour).
- Bash red is rare and loud: the brand, the one filled action, an exclamation.
- Pills for navigation, buttons and badges; 16px cards; 8px inputs and table frames.
- Fonts, each with one job: Clash Grotesk for all text including Site display, Switzer numbers, M PLUS Rounded 1c ExtraBold for the wordmark. Tanker and Bagel Fat One were retired on 2026-12-04.

## Colors

A blue world (night, deep, world, mist) with a hot brand trio (red, magenta, violet) and four character colours that only ever appear as tints.

### Primary
- **Night Blue** (night-blue): the ink for all text on light, and the party surface (Platform top bar, active event card, Tour caption and intro clip, party night, Site hero).
- **Bash Red** (bash-red): the brand colour, the one filled action per screen, and danger, always with an icon and a label.

### Secondary
- **Deep Blue** (deep-blue): links and secondary emphasis on light surfaces.
- **World Blue** (world-blue): diagrams and the Hero world on the Site.
- **Focus Blue** (focus-blue, `--focus`): the focus ring. World blue one step darker (ticket 13 audit: world blue was 2.91:1 on paper); at least 3:1 on paper, white, tint-mist and night blue.
- **Neon coral, neon coral deep, neon core** (`--neon-*`): the wordmark only, never any other element.
- **Mist** (mist): headline text on night blue (Site hero), and the source of the mist tint for "Up to date" and active navigation.

### Tertiary
- **Magenta** (magenta) and **Violet** (violet): rare accents (the old wordmark gradient is retired). Never status.
- **Ember** (ember): the darkest red, reserved for deep accents on red bands.
- **Teal** (teal), **Yellow** (yellow), **Pink** (pink), **Peach** (peach): the character colours (illustration, Hero world, swarm cursors). On light surfaces they appear only as tinted fills behind dark text.

### Neutral
- **Paper** (paper): the page background everywhere.
- **White** (white): cards and table frames on paper; text on night blue.
- **Night-tinted greys** (grey-50 to grey-700): night blue mixed with white. grey-50 hover washes; grey-100 dividers; grey-200 borders and table frames; grey-300 strong or disabled outlines; grey-500 icons and placeholders (never body text); grey-600 muted text (at least 4.5:1 on white and paper); grey-700 secondary text.
- **Status tints** (tint-teal, tint-yellow, tint-red, tint-mist): badge fills, always with night blue text.

### Named Rules
**The Red Is Rare Rule.** One filled red action per screen (the Tour caption's Next is the exception: it belongs to the narrator, not the screen); red otherwise only for the brand, a key word, or danger with icon and label. At most one red band per Site page.

**The No Bright Text Rule.** Teal and yellow are never text on light surfaces; they appear only as tinted fills behind night blue text.

**The Status Palette Rule.** Feature status: Not booked grey outline, Awaiting confirmation yellow, Sinal needed red, Ready teal. Payment status: Payment due red, Up to date mist, Paid in full teal, Included grey; before the request, no badge (a quiet dash). Violet and magenta never mean status.

## Typography

**Display Font:** Clash Grotesk 500 (Site display; Tanker retired 2026-12-04, its file is still in `src/assets/fonts/`)
**Body Font:** Clash Grotesk (fallback system-ui)
**Label/Mono Font:** Switzer for numbers (equal-width digits)
**Wordmark Font:** M PLUS Rounded 1c ExtraBold (the wordmark only)

**Character:** Clash Grotesk is a friendly, slightly quirky grotesk that stays legible at 14px; Switzer keeps money columns straight; M PLUS Rounded 1c gives the name the soft, rounded line of a neon tube.

All four are self-hosted woff2 files in `src/assets/fonts/` (licences beside them); no outside font requests.

### Hierarchy
- **Display** (Clash Grotesk 500, clamp(3.5rem, 9vw, 7.5rem), line-height 1.04, letter-spacing -0.02em, sentence case): Site headlines. Two deliberate steps below it: the Home hero headline (clamp(2.25rem, 3.6vw, 3.75rem) on desktop, 2.5rem on phones, small to leave room for the Hero world) and the menu sheet links (clamp(2.25rem, 9vw, 3.25rem)). Never in the Platform.
- **Headline** (Clash Grotesk 600, 24px Platform / 40px Site, 1.2): page headings.
- **Title** (Clash Grotesk 600, 16px, 1.2): card titles and section headings in the Platform (20px for larger sections).
- **Body** (Clash Grotesk 400, 14px Platform / 18px Site): Platform text is compact like Linear (line-height 1.45); Site text is roomy (1.5), lead paragraphs 22px.
- **Label** (Clash Grotesk 500, 13px): sidebar items, badges, buttons; table headers and sidebar phase names at 12px.
- **Numbers** (Switzer 400, tabular): money in tables and the Wallet balance (32px), right-aligned in table cells. Money is written "R$ 30.000" (pt-BR) with a non-breaking space after R$ (`formatMoney`), so an amount never splits across lines (critique 4c F18).

### Named Rules
**The One Job Per Font Rule.** Site display sizes never enter the Platform; the wordmark font is only ever the wordmark; Switzer only sets numbers.

**The Platform 14 / Site 18 Rule.** The Platform scale starts at 14px; the Site scale starts at 18px. Sign-in uses the Platform scale.

## Layout

Spacing runs on 4px steps: 4, 8, 12, 16, 24, 32, 48, 64, 96 (tokens `--space-1` to `--space-9`). The Platform is desktop-first and dense: a night blue top bar, a white sidebar on the left (248px), white cards on paper, tables in white frames. The Site is responsive: a floating pill nav, a full-viewport night blue hero, then full-bleed bands about one viewport tall. On mobile the Site nav collapses to the wordmark, Open Bash and a menu pill that opens a full-screen night blue sheet; the Platform and Tour only need to stay usable.

## Elevation & Depth

Flat by design. There are no shadows, blur or glass. Depth comes from tone: white cards on paper, night blue surfaces for the party moments, and 1px night-tinted borders (grey-200) where a frame is needed.

### Named Rules
**The Flat Backstage Rule.** No box-shadows and no gradients on surfaces. The one glow in the system is the neon wordmark (and its favicon).

## Shapes

Four corners, each with a role: pills (999px) for navigation, buttons, badges and filter pills; 16px for cards, the Tour caption and the intro clip; 12px for photos inside cards (`--radius-picture`); 8px for inputs, table frames and menu options. Borders are 1px grey-200 on light. The focus ring is a 2px focus blue (#3A7FD0) outline with a 2px gap, following the element's corners, on every focusable element on light and dark surfaces.

## Components

### Wordmark (built)
The name as a neon sign (chosen 2026-12-04). "bash" lowercase in M PLUS Rounded 1c ExtraBold (letter-spacing 0.01em), hollow: only the outline is drawn (`-webkit-text-stroke`, max(1.5px, 0.05em)). On dark surfaces (`onDark`) the tube glows: a light core (#FFD0D9) with three coral drop-shadow halos (#FF5A78 at 0.02em and 0.1em, #FF2E5B at 0.3em). On the Site it breathes gently over 3.6s between that full glow and a softer low (halos at 0.015em, 0.06em and 0.17em); in the Platform top bar it holds the full glow, so the only looping Platform motions stay Bash's Choice and the Choice point ring. Reduced motion stops the breath at the full glow. With the `small` prop (for sizes under about 32px: the Platform top bar at 1.75rem) the core thickens to max(2px, 0.075em) and only two tighter halos remain (0.02em and 0.08em), so the glow does not fill the counters. Every surface that shows the wordmark is night blue (sign-in too, since ticket 13); the light variant, a plain #FF2E5B outline with no glow, stays in code for a future light surface but is not used. Made in code (`src/brand/Wordmark.tsx`, `src/styles/wordmark.css`, colours in `--neon-*` tokens), sized with `--wordmark-size` (default 1.75rem). Used in the Site nav, the menu sheet, the Platform top bar and sign-in.

### Favicon (built)
A neon-tube "b" (a straight stem and a round bowl as one monoline tube: a light core over a translucent coral halo) on a deep navy rounded square. An inline SVG data URI in `index.html`.

### Buttons (built in ticket 09; `src/styles/components.css`, `src/ui/DemoButton.tsx`)
- **Shape:** pills (999px). Every `button` is a ghost pill by default; `.btn` gives a link the same look.
- **Primary:** `.btn-primary`, Bash red fill, white label, 13px/500. One per screen (Site: "Open Bash"; Sign-in: "Sign in as Ana"; Event overview: the Next step card's action; Wallet: the Next step's action when it happens there). Hover `--action-hover` (#C4102F). A modal dialog is its own layer and may hold one filled action over the screen's (the sign-all dialog's Sign, the contract drawer's action). Tables carry no row actions (ticket 28): booking actions live in the Next step card (all at once) and the contract drawer (one at a time), so a list never fills with buttons.
- **On night blue (top bar):** `.btn-on-dark`, white label, `--border-on-dark` (#5A6A95) outline, `--wash-on-dark` (#2B3B6B) hover.
- **Disabled:** grey-300 outline, grey-600 label.
- **Ghost:** transparent with a grey-200 outline and night blue label; hover a grey-50 wash. Sits beside the primary.
- **Demo stand-in:** dashed grey-500 outline (`--demo-border`, 4:1 on white; on night blue `--demo-border-on-dark`, mist 50%, 3.8:1: audit B9) with a small "demo" tag, for buttons that drive the demo rather than the product. Never the filled action. Every stand-in lives in the **Demo control** (`src/platform/DemoControl.tsx`, ticket 20); the one pointer to it on a product screen is the Next step card's demo line (below):
  - **Top bar (desktop):** a dashed "demo" pill reading "Demo" with a chevron, after Today's date; on night blue it uses the on-dark outline and a mist tag, and its outline brightens while open. It opens a small white panel under it (native `popover`, right edge lined up with the pill, dashed `--demo-border` border, no shadow) that closes on Escape, a second press or a press outside, focus returning to the pill.
  - **Panel:** a note line ("demo" tag, "Stand-ins that drive the demo, not part of Bash.") then two groups. **Jump to date:** "7 days before: <date>" and "Party day: <date>", disabled once today has passed them; once both have passed, a muted line says "The party has passed. Start over to plan it again." (critique 4c F17). A disabled demo button keeps its dash in grey-200 over a grey-50 wash, so it reads as off beside one that works. **Supplier confirms:** "All N confirm" (when more than one waits), then one row per feature awaiting confirmation (feature, supplier, a "confirms" button), or "No contract is awaiting confirmation." Buttons inside carry the dashed outline but not the tag (the note carries it once). After a confirm, focus moves to the group heading, since the pressed row leaves.
  - **Guards (ticket 39):** "Party day" stays disabled until something is booked (a contract requested beyond what is Included with venue), with a muted line under the buttons, "Party day opens once something is booked." (critique F12). A third group, **Start over**, holds a dashed "Back to the Agent's draft" button (RotateCcw); pressing it turns the group into an inline confirm ("Go back to the Agent's draft? Everything done since is undone.", a ghost Cancel with focus, then a dashed "Start over"), inline because a dialog would close the popover. Start over returns the event to the Agent's draft, forgets any Tour in progress, says "Back to the Agent's draft." and moves focus to the group's heading. While the Tour is on, a mist note under the first line says "The Tour is driving; exit it to use the Demo control." and every helper is disabled (one `fieldset`) (critique F14).
  - **Phones (under 900px):** the pill is hidden; the same panel content ends the Menu sheet, above a dashed rule. The sheet scrolls inside itself.
  - Rows awaiting confirmation on the Event overview show "Waiting for the supplier" in muted text instead of a button.
  - **Demo pointer** (ticket 22): outside the Tour, while suppliers confirm, the Next step card adds one demo line under its waiting note: a dashed `--demo-border` box (8px corners, grey-700 text) with the "demo" tag, "In this demo, you confirm for the suppliers." and a dashed "Open the Demo control" button. It opens the panel (`openDemoControl`; the Menu sheet on phones) with focus on "Supplier confirms". Hidden during the Tour, which confirms for the visitor.
  - The pill's accessible name is "Demo control" (its visible "demo" tag and "Demo" label would otherwise read twice).
- **On night blue (Tour):** Next is the red filled pill; Back and Exit are ghost pills with white labels.

### Status badges (built in ticket 09; `src/ui/StatusBadge.tsx`)
Pill, tinted fill, an icon (Lucide) and a label, night blue text. Not booked: grey outline, no fill. Awaiting confirmation: tint-yellow. Sinal needed and Payment due: tint-red. Ready and Paid in full: tint-teal. Up to date: tint-mist with a clock icon (a check is reserved for Ready and Paid in full, so on money a check always means money has moved). Included (Included with venue: never due, never paid): grey-100 fill, building icon. A feature not yet requested has no Payment status: a muted dash, with the hidden text "no payments yet" for screen readers.

### Cards / Containers (built in ticket 09; `.card`, `.card-party`)
- **Corner Style:** 16px.
- **Background:** white on paper; night blue with white text for the active event card and other party moments.
- **Draft banner** (active event card): a mist pill with the Agent icon, "Drafted on Bash by your Agent, please review", and beside it a small ghost "Looks good" pill on night blue; once the draft is reviewed (Looks good, or any feature requested) the button goes and the status line shows the Next step instead (see Workspace home below).
- **Past variant:** past events on the Workspace home drop the white fill and keep a 1px grey-200 outline with muted text, so they read as past.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none on white cards; 1px grey-200 only where a card sits on white.
- **Internal Padding:** 24px.

### Tables (built in ticket 09; `.data-table`)
Following Linear and Stripe: a white frame with 8px corners and a 1px grey-200 border, 12px headers in grey-600, grey-100 row dividers, numbers in Switzer right-aligned (`td.number`; a `th.number` header is right-aligned but stays in Clash Grotesk). Every table sits in a `.table-scroll` wrapper, so on a phone it scrolls sideways inside its frame instead of widening the page. Tables with a status column (Features, Contracts, the Wallet's Payments) stack instead under 40rem (`.stack-table`, release 4c, critique F27): each row becomes a block, the first cell and the status (`.stack-status`) share its first line, and the other cells follow one per line, 13px, after their column name in a 7rem muted gutter (`data-label`), which replaces the header row (not shown on phones). The wrapper is positioned (`position: relative`), so the visually hidden labels inside a table stay in the frame (without it they widened four screens to up to 635px at 390).

### Screen patterns (built in ticket 10; `src/styles/screens.css`)
- **Stat cards** (`src/ui/Stat.tsx`): white cards in a grid, a 13px grey-600 label and the amount in Switzer (20px; 32px for the one figure a screen is about, the Wallet balance). Over the budget adds a red warning icon to the label.
- **Notice:** a quiet message on paper (tint-mist, 8px corners, a deep blue Lucide icon), for states like "already requested" or "the event is finalised".
- **Marketplace** (ticket 27, `src/platform/marketplace/`, styles in `src/styles/marketplace.css`): three pages, no tables. **Category tiles** (`#/platform/marketplace`): one white card per category with a picture of the category, never a supplier's logo (`categoryImage` in `src/visuals/visuals.ts`, critique F15): its first supplier's photo, a chosen photo where that one misleads (the photo booth's neon van, not an "18" balloon), the technical categories' blueprint, and two service blueprints drawn for the tiles only (Ceremonialists: a microphone, the ceremonialist with a clipboard, the run sheet on an easel; Hostesses: two hostesses at an entrance arch, the welcome desk); then the name, "14 venues" or "5 suppliers" and a mist "2 in your event" pill; a 2px deep blue outline on hover. **A category** (`/marketplace/<category>?feature=<id>`): an "In your event" white card (one row per feature there: name, supplier link, Feature status, a small Remove while it is Not booked and was added by Ana), the line "Showing 5 of 14 venues that fit 250 guests on 21 April in the West Zone." with a ghost Show all (`aria-pressed`; Show all lists the rest with a grey reason such as "Booked on 21 April", photos dimmed), then supplier cards in a grid: picture, name (its link stretches over the whole card, and the focus ring surrounds the card), type and neighbourhood or the number of Packages, a star and rating, "from R$", an "In your event as DJ 1" mist pill. Bash's Choice keeps its red outline, sticker tag and "Why Bash picked it" note, and sorts first. **A supplier** (`/marketplace/<category>/<supplier>`): header with the rating and, for a venue, the capacity as a small figure (a number, "guests at most", a thin deep blue bar of how much Ana's party takes, one caption); a gallery (a venue's three photos, the first twice as big; one picture otherwise; a blueprint capped at 28rem wide so the Packages show above the fold, critique F14); **Packages**, with the mist notice saying what Choose will do ("Choose replaces your DJ 1 (...). Add to event keeps it and adds another."; on the page of the supplier it already has, "This is your Venue (...)." instead, critique 4c F14) under the heading, beside the buttons it explains (critique F29), then side-by-side white cards (only Bash's Choice has a border, critique F22) (price in Switzer with a star, "what's included" as mist icon chips (Lucide icon by keyword, a check otherwise), sinal and Payment rule; where Choose is offered, a 13px grey-700 line over a grey-100 rule says what it does to the money before it is pressed, "R$12.000 more than Casa Amendoeira · plan R$8.500 over budget" (over with the red warning icon; critique 4c F4); then the actions). Actions: **Choose** (replaces the feature the visitor came from, only while it can still be chosen) and **Add to event** (a ghost pill, never for a second venue, never once finalised); a Package already in the event shows a mist "In your event as DJ 3" with Remove; one that does not fit shows its reason instead of buttons. One filled action per page: Choose or Add on Bash's Choice, else the one Package left to choose. Focus moves to the Package's name after Add or Remove, and to the category's heading after a Remove in the category card. An unknown category or supplier says so with a link back to all categories (or the category; critique F30).
- **Workspace home and Ticketing** (ticket 34, `src/platform/WorkspaceHome.tsx`, `Ticketing.tsx`): the active event is the night blue party card with the chosen venue's photo (20rem on the left from 48rem up, above the text on phones), a status line (the draft banner until Ana reviews it, then "Next step: <step>", then "Wrapped up: every supplier is paid"; critique F6), the event name link, "45 days to go · venue name" and "Active · Event phase: Plan" (read from the Event phases; "Closed · Event phases: all done" at the end, critique 4c F19), and, while the draft is unreviewed, "Checked the venue and suppliers? [Looks good]" under the details (text first, then the button; F19). "Past events" are outlined cards with a cover photo of that party (Antonio's AI images `past-ana-40` and `past-pedro-baptism`, critique F26), the date, guests and total, and a small ghost **Plan it again** that opens a calm "Coming soon" note in place (`aria-expanded`). Ticketing is one white card: the outline "Not used for this event" pill, two lines of why, and a small dashed example ticket (event name, date, a drawn QR) beside the text from 40rem up, below it on phones.
- **Bash's Choice** (the AI's recommendation, data in `bashsChoice` in `src/data.ts`): a 2px Bash red outline (it wins over the chosen outline), a red sticker pill riding the top edge with a twinkling Sparkles icon and "Bash's Choice" (no match score: the reason says why; critique 4c F23), and a "Why Bash picked it" note (tint-red fill, dashed red border, a small uppercase label in `--action-hover`). The twinkle and the Tour's Choice point pulse are the only looping motions in the Platform; both stop under reduced motion. Red here is the brand voice, not danger. It never moves to the visitor's pick: once nothing in a category can change or be added (a booked venue), the tag stays on the existing feature's own Choice (`bashsChoiceInCategory`, critique 4c F2).
- **Picker** (`.segmented`, the Payment mode): ghost pills in a row; the current one has a check, a mist fill and a deep blue outline (`aria-pressed`). It stays in the tab order (not disabled); pressing it again does nothing except at the Tour's Choice point. Under it, `.mode-notes`: one line per mode (name in 600, what it does in grey-700, 13px; critique F12). Once the event is finalised the pills are disabled, the notes go and the line says the mode is closed.
- **Wallet primary action:** the one filled pill is the Next step's, when that step happens in the Wallet (Fund the Wallet, Pay sinais, Approve payments, Finalise, Withdraw what's left); otherwise every Wallet button is ghost, so the Wallet never disagrees with the Next step card (critique F1, F5). Action lines put the text first, then the button (F19): "Your plan needs R$126.500 more in the Wallet so payments can go out. [Fund]" ("Signed contracts need ..." once everything is signed), "7 payments due now, R$52.000 in all. [Approve R$52.000]". A money action removes or disables its own button, so focus then moves to the Wallet heading.
- **Finalise confirm** (ticket 36, `src/platform/FinaliseDialog.tsx`): "Finalise the event" (Wallet's After the party line and the Next step card) is disabled until the day after the party, with a muted reason beside it ("Available once every feature is Ready and the party is over" / "Available from Sunday 22 April 2035, the day after the party"). It opens a small modal in the sign-all frame, 32rem: "Finalise <event>?", what goes out now ("R$X to N suppliers, from the Wallet", or "Every supplier is already paid in full"), what closing means, then ghost Cancel (focus starts there) and the filled "Finalise and pay" (or "Finalise" when nothing is owed).
- **Withdraw panel** (Wallet, `src/platform/WithdrawPanel.tsx`): one heading only (the Wallet's "Withdraw"; the card is labelled "Take money out" for screen readers). With nothing in the Wallet it is one muted line; with nothing free (everything left is owed on signed contracts) it collapses to one line, "Nothing free to withdraw: all R$X is still to pay on signed contracts." with a ghost small pill "Withdraw anyway" that opens the panel and puts focus in the amount field, with a ghost Cancel beside Withdraw to fold it back (ticket 29). The panel is a white card with an amount field (R$, Switzer at 20px, pt-BR thousands, digits only) and a native slider (deep blue accent, steps of R$100) kept in step. Under the slider a 6px scale shows where the free money ends (teal: balance minus Still to pay on signed contracts) and the owed money begins (peach), with a dot legend and both amounts. Quick picks: "Free amount" (when it is neither 0 nor everything) and "Everything". It opens on the free amount. Below, one polite live line: "Leaves R$X in the Wallet, enough for every signed contract". Past the line the amount field turns peach (2px peach border, `--tint-peach` fill; while focused the focus blue border wins), a peach warning with a triangle icon names the shortfall, and the button reads "Withdraw R$X anyway". Peach is never text: night blue on the tint, the icon carries the warning with the words. If the Wallet is already short with nothing picked, the line says so and points to funding.
- **Fund the Wallet dialog** (ticket 29, `src/platform/FundWalletDialog.tsx`): every Fund button (the Wallet's action line, the Next step card) opens the same native modal, in the sign-all dialog's frame but 34rem wide. Header: "Fund the Wallet" and the amount in Switzer at 32px, a ghost Close pill (focus starts there). Step 1, the summary: "What it covers" as a short statement of lines (sinais at booking, payments before the party, on the night, the day after, each with its date; "Already in the Wallet" when topping up; "To deposit now" in 600), then the escrow line on tint-mist with a shield icon ("**The money stays in your Wallet until a payment goes out.** ..."); footer: a bank icon and "From your bank account, by Pix. No fee: suppliers pay Bash's commission.", ghost Cancel and the filled "Pay R$X with Pix". Step 2: a mock Pix QR (`PixCode.tsx`, night blue modules on white, three rounded finder squares, it encodes nothing) beside its status heading, which takes focus: "Waiting for payment" with a still deep blue dot (no new looping motion), the bank-app line and the dashed demo pointer ("In this demo, the payment arrives by itself."); after about 2 s it turns to "Paid" (the code fades back, a night blue check on a teal disc settles over it; under reduced motion both simply appear), is announced, and 1.2 s later the dialog closes itself and only then does the Wallet get the money, so the balance updates on screen and the Tour's Fund Action point passes. Escape, Close or the backdrop before Paid cancels without paying; after Paid they finish the deposit. Focus then goes to the Wallet heading or the Next step heading. The figures are read when the dialog opens, so nothing shifts while it is open.
- **Event overview layout** (ticket 18, `src/platform/EventOverview.tsx`): the header (event name, guests and place), the vitals strip, then a two-column row (the Next step card above a slim Studio preview on the left, about two thirds; the Guardian card on the right), then Features. At 1440 × 900 the Features table and its first rows sit above the fold. Under 900px the row stacks: vitals, Next step, Studio preview, Guardian, Features. The Features table is a status overview (ticket 28): feature name (opens its contract drawer), supplier (a Marketplace link), price (a dash for what comes with the venue, whose Supplier cell already says "Included with venue"; critique F24), Feature status and Payment status badges; no booking actions. One red badge per row: while a row is Sinal needed, its Payment status is the plain grey "Sinal first" (critique F4). The vitals and the Studio preview follow the moment: "Ready for tonight" / "The party happened", Payment mode "Closed with the event", "See tonight's party" / "See the party again" (critique F6; "See", not "Walk through", since release 5, F7). The Studio preview leads with a still picture of the chosen venue's twin at Night from Overview (12rem wide, 16:10, 12px corners, flush left in the card; full width above the text on phones; one bundled WebP per Venue twin from `scripts/studio-stills.mjs`, decorative since the line beside it names it; ticket 47), then names what the Studio will show (ticket 46): "<Venue> in 3D, with 9 of your 14 features" in semibold text colour, or "<Venue> isn't in 3D yet" and "Your features and the Moodboard are listed there." for a venue without a twin (a Box icon in place of the picture); it loads no 3D, and the page fetches the Studio's 3D code ahead when idle (as does pointing at the sidebar's 3D Studio link).
- **Vitals strip:** one white frame (1px grey-200, 16px corners) holding four figures divided by grey-100 hairlines: Countdown, Readiness, Plan against budget, Payment mode. Each has a 12px grey-600 label, a 20px/600 value (money and counts in Switzer) and a 13px grey-600 note (the party date, "Event not ready yet", "R$2.000 under R$130.000", where to choose the mode). Over the budget shows the red warning icon and words. Two by two under 640px. A `<dl>`, so each label belongs to its figure.
- **Next step card** (`src/platform/NextStepCard.tsx`): a white card with a 1px mist frame (the only framed card on the screen). Its heading is one line: a tint-mist "Next step" pill in deep blue (circled arrow icon; a party popper for The party is on and All done) beside the step name at 20px/600; then one 60ch line of why in grey-700; then the one action. It holds the Event overview's one filled red action (so the Guardian's Apply is a ghost pill); Review and sign all opens its summary dialog in place, and Looks good, Fund, Pay sinais, Approve and Finalise act in place (after any of them the card's heading takes focus, so the new step is heard and focus never drops to the page); Approve payments names the money: "7 payments due now, R$52.000 in all" and the button "Approve R$52.000"; where the action lives elsewhere it is a filled link pill with an arrow ("Choose in the Wallet"), and while suppliers confirm it is a waiting note instead (clock icon, "Expected by Wednesday 14 March 2035"), plus the demo pointer outside the Tour. While the Tour waits on a Choice point, the card's action drops its red fill (a ghost pill), so the ringed choice leads. Links can land on part of a screen (`useArrivalFocus`): the Wallet's Payment mode or Withdraw heading scrolls into view and takes focus.
- **Review and sign all dialog** (ticket 19, `src/platform/SignAllDialog.tsx`): opened from Contracts (a filled pill on an action line above the table, "Your Agent prepared 12 contracts: read them in one summary and sign once") and from the Next step card. A native modal `<dialog>`, 44rem wide (full width less 16px on phones), 16px corners, flat, over a night blue backdrop at 55%; it rises 8px and fades in over 200ms, instantly under reduced motion. Header: "Prepared by your Agent, for you to sign" at 20px/600, a summary line (count, total, sinais, numbers in Switzer) and a ghost Close pill. Body: the contracts as a scrolling list on paper, each a small white contract card (1px border, 8px corners): feature name and price on one line, supplier and Package in grey-700, then Sinal and Payment rule as a two-column term list (stacked on phones). The cancellation terms the contracts share are said once above the cards ("Cancellation, the same in every contract": the with-sinal and without-sinal rules, each only if a contract uses it), not on every card (critique F22). Footer, always visible: a pen icon and "You sign as **Ana Ribeiro** via Ana's agent mandate, <today>" (or "..., yourself, <today>" over the Mandate's limit), Cancel and the one filled "Sign 12 contracts". Over the limit, a tint-peach note with a warning icon sits under the header ("These contracts take the plan R$8.500 over the Mandate's R$130.000 spending limit, so your Agent cannot sign them for you: you sign them yourself"; critique F2); the contract drawer says the same in one line before "Sign this contract", and its signature block reads "Signed by Ana Ribeiro herself, over the Mandate's limit". Focus starts on Close (never on Sign), stays inside, Escape or the backdrop closes it and focus returns to the opener; after signing focus moves to the screen's heading (Contracts) or the Next step heading, and the result is announced.
- **Contract drawer** (ticket 28, `src/platform/ContractDrawer.tsx`): a feature's name is the button that opens it, on the Event overview's Features table and on each Contracts row (`.contract-open`: 500, styled as a link like the deep blue supplier links beside it, one link style per table (critique F24, release 4c); its underline thickens on hover). A native modal `<dialog>` pinned to the right edge, full height, 32rem wide (full screen on phones), white and flat over the night blue backdrop at 55%; it slides in from the right over 200ms, instantly under reduced motion. Focus starts on Close (never on the action). Header: the feature name at 20px/600, "Standard contract with <supplier>" in grey-700 (or "Part of the venue's contract with <venue>"), its Feature status badge, and a ghost Close pill. Body (scrolls): Parties (Organiser Ana Ribeiro, the supplier, Bash holding payments in the Wallet), Package and price (Package with what it includes, price, sinal, the Payment rule in full), Clauses (numbered: Cancellation, Changes, Force majeure; placeholder wording), sections split by a divider, term lists in two columns (stacked on phones). Footer, pinned, on paper: the signature block with a pen icon, only what has happened ("Not signed yet..." / "Signed by Ana Ribeiro via Ana's agent mandate, 7 March 2035" then "Waiting for <supplier> to countersign, expected by..." or "Countersigned by <supplier>, <date>"; dates only, the demo has no clock), then the one action: filled "Sign this contract" beside a ghost "Change supplier" (Not booked), filled "Pay sinal R$X" (Sinal needed), or the filled link "Fund the Wallet first" with the balance and the sinal beside it; none once Ready. The drawer stays open after an action (focus moves to its heading, the result is announced) so the signature block shows what changed; Escape or the backdrop closes it and focus returns to the feature name.
- **Contracts table** (ticket 28): one line per contract (cells do not wrap): Standard contract (opens the drawer), Supplier, Price, Feature status, Signed ("By you, awaiting the supplier"), Sinal, Payment rule (its short name; the drawer has it in full). No Payment status column and no Cancellation column (the drawer has the clauses); no row buttons. The intro speaks to "you".
- **Guardian panel** (ticket 33, `src/platform/GuardianPanel.tsx`, `GuardianTip.tsx`): a native modal `<dialog>` from the right, 26rem wide (full width on phones), the contract drawer's family (night blue backdrop at 55%, 200ms slide, instant under reduced motion, focus starts on Close, Escape or the backdrop closes it, focus returns to what opened it: the sidebar avatar, the Guardian card's Chat or Call, or the sign-all dialog's opener). One provider in the Platform shell renders it once. Header: Juliana's portrait avatar, "Juliana Costa", "Your named Guardian", ghost Close. The thread is a list of white cards on paper (not chat bubbles): a greeting for the moment (the draft, party night, after), then her tip before the party. Ana's own questions sit on the right on the mist wash, no border. Footer: three scripted reply chips for the moment (small ghost pills; `guardianReplies.ts`, answered from the event state; critique F8), then a ghost Call pill that reveals "Juliana Costa takes calls 9:00 to 18:00. Bash's ops centre covers the night." in a status region. The tip is one component shared with the Guardian card, so both read the same status: Open (tip, ghost Apply), Done (only the result: what it saved, the plan against the budget), Kept (one plain line, "You kept the Large system.", no tip text and no Apply, so it never reads as a reproach). Apply switches Sound to the smaller system in place, announces the new plan against the budget and closes the panel (critique F7). From party day on the card speaks of the night instead ("on call tonight with Bash's Ops centre"; "here if anything about the wrap up needs a person"), and the panel drops the tip. The sign-all dialog carries a tint-mist note under its header while the tip is Open ("Juliana suggested ...'s Small system (saves R$4.000). Signing now books the Large system.") with a ghost "See the tip first" that closes the dialog and opens the panel.

- **Pay sinais** (ticket 19): on the Wallet an action line under the balance, "7 suppliers ask for a sinal to reserve their feature: R$28.200 in all. [Pay sinais]", filled when it is the screen's most pressing step (after Fund). All or nothing: when the Wallet cannot cover every sinal the button is disabled and a muted note says "The Wallet is R$X short: fund it first". The Next step card's Pay sinais does the same in place. One sinal at a time is paid from its contract drawer (ticket 28); tables have no row buttons.
- **Info popover** (`src/ui/InfoPopover.tsx`, one reusable piece; texts in `TERM_INFO`): a deep blue 14px Lucide info icon in a 24px circle right after a term (sinal, Payment rule, Payment mode, named Guardian; a negative margin keeps the line height), with a 32px touch area; it follows scroll and resize only while open; mist wash on hover and while open. It opens a native popover (`popover="auto"`): a white panel, 1px grey-200 border, 8px corners, 13px text with the term in 600, up to 20rem wide, placed under the icon and kept inside the window. Click, tap, Enter or Space open it; Escape, a second press or a press elsewhere close it. The button says "What is a sinal?" and carries `aria-expanded`; the text follows it in reading order and is also said once in the status region when it opens.
- **Wallet payments table** (ticket 29, `src/platform/PaymentsTable.tsx`): one line per feature, five columns: Feature, Supplier, Next payment ("Sinal, at booking R$9.000", "Payment, Saturday 14 April 2035 R$10.000", or muted "All paid" / "With the venue"), Paid ("R$0 of R$30.000", the "of" part muted; a dash for Included) and Status, the feature's Payment status badge (or the quiet dash before signing). A feature with payments has a chevron button on its name (`aria-expanded`, the chevron turns 90° over 200ms, none under reduced motion); opening it shows its payments underneath, in the same columns, on paper, 13px grey-700, indented to the name: the label, the due date ("At booking" for a sinal), the amount, and the payment's own state in the Status column. Included features have no chevron and their names line up with the others. Cells never wrap; on phones the table scrolls sideways inside its frame.
- **Payment state** (a Wallet payment's own state: Paid, Due now, Scheduled, On confirming, Once signed): plain icon and grey-700 text, never a tinted pill, so it does not read as a Payment status. It always agrees with the badge above it: an unpaid sinal the supplier asks for is Due now (beside Payment due), never Scheduled. Due now alone is ink at 500 with its icon in Bash red.
- **Guests and run sheet** (ticket 31, `src/platform/GuestsAndRunSheet.tsx`, guests in `src/guests.ts`): one page ordered by the day. Before the party: Guests, then the Run sheet as the plan (a notice says check-in, live alerts and "now" show on the party night). On the party night ("Tonight, 20:00 to 03:00 at <venue>"): Live, Run sheet, Guests. After it (the day after, or finalised): "The night" in the past tense ("231 of 250 guests came", "was on duty... all night"), never "tonight" (F24). **Live / The night** is a night blue party card: "QR check-in" with the count in Switzer and a teal progress bar; the alert as a white panel headed by the solid red "Alert" pill (Siren, white label), "Ice at the bar" and a mist "Solved at 23:05" badge with a ShieldCheck (not teal with a check: those mean money moved or Ready), then a timeline of four steps (time in Switzer, a 24px dot with its icon joined by a 2px grey-100 line, the step name in 600 then the sentence): Reported (red tint, Siren, names the chosen Bar supplier), Ops centre acts (mist, Headset), Solved (teal, ShieldCheck, names the Bar supplier again), You're told (mist, MessageCircle); each step's icon and tone live in one map keyed by the step; under it, who is on duty in mist text. **Run sheet:** a data table (Time, What happens, Who: feature and chosen supplier); on the party night the demo stands at 23:20: lines already started go grey-600 at 400 (hidden ", done"), and a "now" row (a 2px deep blue rule across the table with a deep blue "Now 23:20" pill) sits after the last started line; after the party every line is done and there is no marker. **Guests:** the search input and the RSVP filter pills on one line, a polite count line ("250 guests", "Showing 8 of 250 guests"), then all 250 rows in their own scroller (30rem tall, focusable region "Guest list", sticky header): Name (500), Group, RSVP badge (Confirmed teal with UserCheck, Pending yellow with Hourglass, Declined outline with UserX; RSVP is not money, so no check icon), Table (Switzer, right; a dash and hidden "no table" for those who declined). No match: one line naming the search and filters, with a small ghost "Clear search and filters". **Export list** (`src/guestExport.ts`): a small ghost pill at the toolbar's end (Download icon, a chevron that turns over 120ms, none under reduced motion, `aria-expanded`) opens a small white menu under it (1px grey-200 border, 8px corners, no shadow): PDF (".pdf, to print or send") and Word (".docx, to edit"), each a deep blue file icon, the name in 500 and a 12px muted note. It exports the guests on screen (search and filters applied), made in the browser; the file's subtitle names the date, venue, count and filters ("8 of 250 guests, Declined"). The files: an A4 PDF in Helvetica (night blue title, grey-700 subtitle, a plain table with a night blue rule under the header, repeated on every page, names in bold, Table right, "Bash · page n" at the foot) and a Word file in the same layout (Calibri). The libraries (jsPDF with jspdf-autotable, docx) load only on export. While a file is made the pill reads "Exporting…" and is disabled; after, focus returns to it and the status region says "Downloaded the guest list as PDF: 8 guests." Escape or a press outside closes the menu; disabled when no guest matches.
- **Financials** (ticket 30, `src/platform/Financials.tsx`): the totals in the vitals frame (Budget, Cost of the plan, Committed, Paid, each with a 13px note: under or over the budget, contracts still to sign, still to pay), then the commission statement right under it, so the Tour's step 14 shows it above the fold: a tint-mist panel (16px corners, no border) with a deep blue HandCoins icon, the line at 16px/500 with the amount in Switzer 20px/600 ("You paid no fee. Suppliers paid Bash R$X in commission", plus "so far" until the event is finalised; "You pay no fee... nothing yet" before any payment) and one 13px note on the 10 to 12% rate. Then **Budget against cost**: one line per category (features of one category share it; what comes with the venue has no line), name, bar, values. The bar is three layers on one 12px pill track scaled to the largest budget or cost: the cost in mist, what is paid in deep blue over it, the budget as a 1.5px grey-500 outline drawn on top (so its end shows when the cost runs past it). The values beside it carry the meaning in words ("R$6.000 cost, R$10.000 budget · R$4.000 under", "R$6.000 cost, on budget", over with the red warning icon, "added, not in the draft"; a 13px muted line "R$X paid" or "Paid in full" under a category with payments, nothing under the rest, so "Nothing paid yet" is said once, by the Paid total; critique F25; once every category is paid the intro says "Every category is paid in full." once and the rows drop the line, critique 4c F20); the bars and the legend are hidden from screen readers. A 13px footnote names what the draft left unallocated and what comes with the venue. Under 48rem each line stacks: name, values, bar. Then **Notas fiscais**: a section head with the heading and a small ghost "Export for your accountant" (Download icon; it downloads a CSV made in the browser), a data table (Date, Nota fiscal "Nº 004101", Supplier, Payment with the feature muted, Amount), newest first, the latest 5 and a small ghost "Show all N" (chevron, `aria-expanded`); before any payment one muted line with a ReceiptText icon. The ratings and the Wallet leftover follow after finalising.
- **Agents** (ticket 32, `src/platform/Agents.tsx`, timeline in `src/agentTimeline.ts`, Mandate in `MANDATE` in `src/data.ts`): a short intro (Ana's agent is an AI from outside Bash, working through Bash's API, within its Mandate), then two white cards. **What it did** is the main column: the alert timeline with a wider date column ("3 Mar" in Switzer, `<time>`, `formatShortDayMonth`), a 24px mist dot with the step's icon (one map keyed by the step: brief, search, shortlist, pick, included, draft, dates, handover, signed) and the sentence in grey-700. The draft's entries are always the same, their numbers read from the catalogue and the Agent's draft (14 venues searched, 5 fit, 3 shortlisted, suppliers searched per category, Bash's Choice except Sound, held no dates, the choice of venue left to Ana); each day contracts were signed via the Mandate adds an entry (a FileSignature dot, mist like the rest: signing commits money but moves none, so no teal) with the count and the total; contracts Ana signed herself over the limit get their own entry with a PenLine dot ("You signed 12 Standard contracts yourself ... over the Mandate's R$130.000 limit, so they needed you"). **Mandate** is a 20rem card on the right (sticky; first, full width, under 64rem) with a ShieldCheck heading, "For <event>, since <date>", the spending limit in Switzer 20px with "Your budget" and how much is signed so far (and how far over the limit, when Ana signed past it), then "It may" (mist dots with a Bot) and "Always needs you" (deep blue outline dots with a Hand); no check icons, since a check means Ready or money moved. No actions on the screen: the Mandate cannot be changed in the Demo. Amounts in running text keep "R$" with the number (no-break space).
- **Ratings:** small white cards, five Lucide stars (filled night blue, empty grey-500 outline) with an accessible "n of 5 stars" label.
- **Coming soon / not used** (Ticketing and anything not built yet): the shared back link to the Event overview above one white card with an icon in a mist tile, an outline pill label ("Coming soon" or "Not used for this event") and the text; never a dead end. (The 3D Studio was one until stage 5; its Moodboard moved into the Studio's list.)
- **Portrait avatar** (`PortraitAvatar` in `src/visuals/SupplierPicture.tsx`): the 32px circle shows the person's AI portrait (a 96px face crop, `python scripts/webp.py avatar`), decorative beside the name, or their initials on deep blue until it is in. Juliana in the sidebar, the Guardian card and the Guardian panel; Ana at 24px in the top bar.
- **Photos** (`PhotoView`): the srcset gives each file's real width (`src/visuals/photoWidths.ts`, generated by `scripts/photo-widths.py`), a photo is never drawn wider than its widest file and is centred when that caps it, and the page's main photo (a supplier's first gallery photo, the Workspace event card) loads eagerly with high priority; the rest load lazily (audit N1, N2).
- **Skip to content** (`.skip-link`, Platform shell): the first Tab stop, off screen until focused, then a pill over the top bar; a button that focuses `<main>` (an `#anchor` would be read as a hash route; audit N5).
- **Current page:** the sidebar marks the current item with `aria-current="page"` (mist wash); every marketplace counts as Marketplace, Workspace home as All events.
- **Sidebar landmark:** a `<nav>` labelled "Platform" (audit N6); each phase marker carries hidden text (", done", ", now", ", later"), so state never rests on colour alone.
- **Announcements:** one visually hidden `role="status"` region in the Platform shell (`src/ui/Announcer.tsx`); every action that changes the event state (request, confirm, pay sinal, choose, apply, fund, approve, finalise, withdraw, jump to date) says one short sentence there. The Tour caption text is `aria-live="polite"`, so a new step is read out.
- **Sign-in:** the door into the Platform, on night blue like the Site: the glowing wordmark (3rem), a white heading, the red "Sign in as Ana" pill and a mist back link.

### Inputs / Fields (built in ticket 31, on Guests and run sheet)
- **Search input:** white, 1px grey-200 border, 8px corners, 32px tall, up to 20rem wide, a Lucide search icon in grey-500, placeholder in grey-600, a hidden label; the focus ring goes round the whole field. Search ignores accents and case and needs every word ("joao" finds João).
- **Focus:** the 2px focus blue ring with a gap; the border stays.
- **Filter pills:** each choice starts as a ghost pill with its count ("Declined 8", the count grey-700 in Switzer; accessible name "Show only Declined, 8 guests"); chosen, it becomes a tint-mist pill with a night blue label and a trailing X (Lucide, a 24px round button, mist on hover) that removes it. The X has its own focus ring and an accessible label ("Remove filter: Declined"); focus moves to the X when a filter is added and back to the choice when it is removed. Several can be on at once (any of them matches).

### Navigation
- **Platform top bar** (built; ticket 09): night blue, the neon wordmark (steady glow) on the left, today's date, Take the tour and Sign out.
- **Sidebar** (built; ticket 17, replaces the module bar): a 248px white column under the top bar, sticky and full height, scoped to the active event (`src/platform/Sidebar.tsx`).
  - Top: "All events" (back arrow, to Workspace home), the event name (16px/600) and the countdown ("45 days to go" and the party date; "Party day, from 20:00", true at any hour of the day (critique 4c F19); "Party was ...").
  - Middle: the **journey rail**. The five Event phases in order (Plan, Book, Pay, Run, Wrap up), each a 12px/600 name with a 14px dot, joined by a 2px line: done is a teal disc with a night blue check and the line below it turns teal; now is a deep blue ring with a centre dot, an ink name and a "Now" outline pill (1px deep blue border, deep blue text, no fill, so it never reads like the current page's mist wash; critique F23); later is a hollow grey-300 ring. Exactly one phase is now: the Next step's. Module items sit indented under their phase: Event overview, Marketplace, 3D Studio; Contracts; Wallet; Guests and run sheet; Financials.
  - Bottom, pinned below a divider: Agents, Ticketing, then the Guardian (a 32px deep blue initials avatar, her name and "Your Guardian").
  - Items keep Cycle's sidebar-item style: Lucide icon, 13px/500 label, pill shape, mist wash on hover and on the current page. No red anywhere in the sidebar.
  - Marketplace opens the category tiles (every Marketplace page counts as it). The Guardian avatar is a button that opens the Guardian panel (below); in the phone sheet it closes the sheet first, and closing the panel returns focus to the Menu button.
  - Phones (under 900px): the sidebar column is hidden; a Menu pill in the top bar opens the same sidebar as a sheet from the left (a native modal `<dialog>`, night blue backdrop at 55%): focus stays inside, Escape or the backdrop closes it, choosing an item closes it, focus returns to Menu. It slides in over 200ms, instantly under reduced motion.
  - On desktop the top bar is sticky (56px); the Tour's callout stays in the content area beside the sidebar.
- **Screen changes:** native View Transitions (no library), started by a click on any Platform link: the top bar and sidebar hold still, the old content fades out (120ms) and the new one eases in (200ms, 6px rise). Moves the code makes (the Tour's Next and Back, the closing card's links) use the same transition (`withViewTransition` in `src/platform/viewTransition.ts`); the Tour's spotlight, callout and pop-ups are named in it, so they stay on top and keep drawing live while the content swaps. Instant under reduced motion and in browsers without View Transitions. A new screen opens at its top (a layout effect in the shell), unless a link lands on part of it (`useArrivalFocus`) or the Tour scrolls its target into view.
- **Screen titles and announcements** (ticket 39, `src/ui/ScreenTitle.tsx`): each screen's browser title is its h1 then " · Bash" (the Site's home is plain "Bash"), and a screen change says that name in the one status region (`Announcer`, now at the app's root for the Site and the Platform). Wide tables sit in `TableScroll`, a named region the arrow keys scroll, a Tab stop only while it actually scrolls (audit 4c N8), and every table has a (visually hidden) caption. Targets are at least 24px (the info button, Sign out, the back link). A heading or region focused by script shows no ring unless the browser says focus is visible (`[tabindex="-1"]:focus:not(:focus-visible)`). The Choice point ring pulses with transform and opacity only. The intro clip is a non-modal dialog that takes focus when it opens and hands it to the caption when it closes; its lines are a polite live region.
- **Site nav** (built; ticket 12, Editorial direction 2026-12-04; `src/site/Site.tsx`, `src/styles/site.css`): fixed while scrolling, 16px from the top, on a three-column grid so the links stay truly centred. Wordmark left (2.25rem); plain mist page links centred (15px/500, no pill behind them; hover and the current page sit on a `--wash-on-dark` pill in white); the red "Open Bash" pill right. Site pills are 44px tall with 15px labels (`.site-pill`). Below 60rem the links give way to an outlined "Menu" pill (Lucide Menu icon, `--border-on-dark`) beside Open Bash.
- **Site menu sheet** (built; ticket 12): a native modal `<dialog>`, full screen, night blue: the wordmark and a ghost "Close" pill on top, then the page links stacked in Clash Grotesk 500 (36 to 52px), mist, white on hover; the current page is white with a pink underline. The dialog keeps focus inside, closes on Escape, a link or a page change, and returns focus to the Menu pill. The page behind does not scroll while it is open.

### Site hero (built; ticket 12, Editorial direction chosen 2026-12-04; `src/site/Home.tsx`, `src/site/HeroStage.tsx`)
Antonio rejected the first version (Tanker poster headline, red "REAL" sticker, solid blue stage) as too gamified, and chose the Editorial direction over a refined poster and a centred product hero.
- **Surface:** full viewport (100svh), night blue (deep navy), the copy anchored bottom-left. Below it come the bands and the footer (see Site shell).
- **Headline:** `.site-display` (Clash Grotesk 500, sentence case, letter-spacing -0.02em, word-spacing 0.04em, line-height 1.04) compact on purpose to leave room for the Hero world: clamp(2.25rem, 3.6vw, 3.75rem) on desktop (copy at most 36rem wide, bottom-left), 2.5rem on phones; two lines in two tones: "Think of the event." in mist, "Bash takes it from there." in white. No red key word.
- **Lead:** one 22px mist line under the headline, at most 34rem wide: "Venues, suppliers, contracts and money in one place, planned by AI and answered for by a person." (`docs/site-copy.md`, ticket 50).
- **Ways in** (revised by the stage 6 decisions, 2026-12-06): the nav's red Open Bash, and a **Take the tour** pill beside Open Bash in the hero, the closing band and the footer (never in the nav). Take the tour opens the Platform as Ana and starts the Tour (ticket 49).
- **The stage** (`.hero-world`): an empty 2:1 isometric slab in SVG drawn as a blueprint: mist edges at 55% and an 8 by 8 tile grid at 22%, 1px non-scaling lines, no fills. On desktop it fills the right two-thirds (66vw wide, 10vw past the right edge, 8vw below the bottom), its front corner cut by the hero's bottom edge; below 60rem it widens to 130vw and sits in the page flow above the copy (ticket 50), so its lines never cross the text. `.hero-world` is the slot for the Hero world in stage 4, which keeps the blueprint look (the swarm builds in wireframe; a scene turns solid only when its build is complete).
- **Coming-soon pages:** the same night blue surface: page title in `.site-display` bottom-left, an outline "Coming soon" pill (Lucide Hourglass) with a line pointing to the Platform, and a ghost "Back to Home" pill. Never a dead end.

### Site shell (built; ticket 49; `src/site/blocks.tsx`, footer in `src/site/Site.tsx`, styles in `src/styles/site.css`)
- **Bands** (`Band`): full-bleed sections, `clamp(5rem, 11vw, 9rem)` tall padding, in four tones: paper (ink, grey-700 lead), mist (`--mist` fill, ink), night blue (white title, mist lead) and red (Bash red, white text at 4.8:1; at most one per page). Inside, a 12-column grid (max 90rem) sets the title off-centre: `align="start"` on columns 1 to 8 (lead 1 to 6), `align="end"` on 5 to 12 (lead 7 to 12); one column under 60rem. Titles are Clash Grotesk 500, clamp(2.5rem, 6vw, 5.5rem), line-height 1.04, balanced; leads 22px; the body runs full width 64px below.
- **Arched card** (`ArchedCard`): a doorway, a half-ellipse top over 16px card corners, centred text under the arch, at most 64rem wide. Paper on coloured bands, white on a paper band.
- **Visual card** (`VisualCard`): a `<figure>` holding a coded 2035 product visual in a white frame (16px corners, 24px padding, an inline-size container; a grey-200 hairline only on a paper band), with an optional 15px caption below.
- **Coming-soon note** (`ComingSoonNote`): a ghost pill in the surface's text colour for a button with nowhere to go; pressing it shows its note (Lucide Hourglass, 15px) beside it in a status region; pressing again hides it.
- **Take the tour** (`TakeTourLink`): a ghost pill with the Lucide Compass. It opens `#/platform` with router state the Platform's Tour button reads once (`src/tour/siteEntry.ts`) and acts on as its own press would: continue a Tour left early, otherwise start one (asking first, with the same dialog, if that replaces changes made by hand); a running Tour is left alone.
- **White pill** (`.site-pill-light`): Open Bash on night blue and red surfaces, where a red pill would be one red too many.
- **Reveal on scroll** (`useReveal`, one shared IntersectionObserver): content is visible by default; only a band still below the fold is held back. As it enters, the title rises out of a clip (900ms), then the lead and the body fade up 32px (150ms and 280ms later), all on an exponential ease-out; the band's background never moves. Never applied under reduced motion or without IntersectionObserver.
- **Footer:** night blue under a mist hairline, so the neon wordmark has its surface. Left: the wordmark (clamp(3.5rem, 8vw, 5.5rem), breathing) over Open Bash (white pill) and Take the tour (ghost). Then "Pages" (the five pages, 22px white, the current page underlined in pink) and "Where Bash runs" (the cities, then "Madrid, Paris and London later in 2035." in mist). Underneath, past a hairline: the fiction note in mist on the left and "← antoniobento.me" (to `../`) on the right. One column on phones.

### Site Home, first half (built; ticket 50; `src/site/Home.tsx`, `FilmBand.tsx`, `AgentDraft.tsx`, styles in `src/styles/home.css`)
Words from `docs/site-copy.md` "1. Home". The copy doc's eyebrow labels ("The film", "Plan") are left out: headings carry their own weight. Band rhythm: hero (night) → arched card (mist) → film (paper) → brand line (night) → the agent drafts it (paper).
- **Hero:** the stage 6 headline and lead, then Open Bash (red filled pill; on the first screen it is the same action as the nav's red Open Bash, so they read as one) and Take the tour (ghost). Below 60rem the blueprint stage sits in the flow above the copy, so the taller copy never meets its lines.
- **Arched card:** on a mist band, a paper arch: the problem line (Clash 500, clamp(1.75rem, 3.4vw, 3rem), its second sentence in grey-600), then the three beats on grey-300 hairlines, side by side from 48rem; their titles read together as the brand line.
- **Film band:** title "Bash in 90 seconds" off-centre right, then a 16:9 night blue poster (taller on phones, so its words never crop): the blueprint stage faint behind the glowing wordmark, the poster line in mist, and a white play disc with "Play the film (1:30)". The film is `src/assets/film/bash-film.mp4` (captions `bash-film.en.vtt`, see the README there), fetched only on play; the player replaces the poster and takes focus, captions on. Until the file exists the poster shows an outline "Film coming soon" pill and no player.
- **Brand line:** full width on night blue, the page's biggest type (clamp(3rem, 8.4vw, 8.5rem), line-height 0.98): "AI plans." in mist over "Bash makes it real." in white; "And a person answers for it." in white at clamp(1.5rem, 2.8vw, 2.5rem) answers from columns 7 to 12.
- **The agent drafts it:** words on columns 1 to 5 (title clamp(2.5rem, 5vw, 4.5rem), the lead, three points on hairlines), the plan on 7 to 12 from 60rem; one column below. The plan is a coded 2035 screen at Platform size in a paper visual card: a night blue voice note bubble (mist waveform and transcript), "Sent to Bash by your agent", then a white plan card: a tint-yellow "Drafted by your agent, please review" banner, "Wedding for 150", the venue (photo, why line, tint-teal "28 Sep free"), 11 features (all Bash's Choice, a deep blue check each, two columns when the card is 32rem wide), the budget (R$136,400 of R$140,000, Switzer, a night blue bar on tint-mist) and two button stand-ins. It is one `role="img"` with a full description. As it scrolls into view it builds once (about 2.3 s): the voice note rises, the plan opens from the top, rows land 50ms apart, the budget fills last; under reduced motion it is simply there.

### Tour (built in ticket 11; `src/styles/tour.css`)
The Tour is a narrator, so it sits on night blue and floats over the Platform instead of looking like part of it. Since ticket 37 it is a guide that points at one thing at a time (`src/tour/TourGuide.tsx`, geometry in `src/tour/guide.ts`).
- **Targets:** each step names its target in the Tour script (`target`, first one on screen wins): 1 the intro clip; 2 the active event card; 3 the Next step card; 4, 7, 9, 10 whatever carries the ring (a ringed button in an action line brings its sentence; the other options of the same choice, `.choice-option`, a Bash's Choice tag riding a card and the cost line above a ringed Choose come with it); 11 the Payment mode pills and the lines that explain them (critique 4c F3); 5 the Guardian card; 6 the 3D Studio's canvas (or the line standing in for it), the callout kept clear of the Studio toolbar too (`KEEP_CLEAR`, ticket 46), which puts it in the bottom right corner at 1440; 8 the Feature status column; 12 Approve (Ask me first) or the Wallet's two stat cards (not the grid's full width), once the time jump overlay steps aside; 13 the live check-in card; 14 the commission panel. The closing card shows centred in the content area over a full dim with no hole (critique 4c F15). The guide measures only while something can move (a step change, scroll, resize, focus, the page changing, a glide still landing) and idles otherwise (audit 4c N5). Soon after arriving at a step (2 s), a focus the Tour lost to the page (a button that went, a screen that changed, the caption not yet placed) goes to the caption (audit 4c N1 to N3); an unplaced callout is transparent, not hidden, so it can take focus.
- **Spotlight:** a flat night blue dim at 50% over the whole Platform (top bar and sidebar too) with a rounded hole (20px corners) 12px around the target; no hole padding around the Tour's own night blue pop-ups. No blur or shadow (Flat Backstage). It only dims: everything under it stays clickable. It fades in and out (200ms) and is hidden while a modal dialog is open (the dialog's backdrop does that job).
- **Callout (desktop):** the caption box becomes a 23rem callout, text above the controls, 16px from the hole: right of the target, else left, below, above, on the first side that covers neither the target's elements nor the focused element, inside the free area (below the top bar, beside the sidebar, 16px from the edges); when no side is clear, the side or corner that covers least (a gap in the venue grid holds it).
- **Motion:** the page scrolls smoothly to bring a new target into the free area (centred, or its top first when taller). The callout and the hole glide together on an exponential ease-out (about 0.3s to settle) when the target changes or the callout must move; while the page scrolls they move rigidly with the target. Across screens the glide runs through the View Transition. Under reduced motion: no smooth scroll, glide or transition; steps are instant and the ring stays.
- **Phones (under 900px):** the caption stays a box at the bottom; the spotlight still shows; the page keeps room for the caption (`scroll-padding-bottom` from `--tour-caption-space`), so a new target and anything that takes focus land above it.
- **Caption box:** night blue, white text, 16px corners; the callout on desktop, floating 16px above the bottom edge on phones. Left: a 12px mist line "Tour · step n of 14" with a red "Choice point" pill on Choice points (or "Your turn" on Action points, only while it waits; critique 4c F22), a thin step progress bar (mist on `--wash-on-dark`), the caption at 16px, and while the Tour waits, a white semibold hint with a pink pointer icon; after the visitor acts, a short confirmation with a check icon ("Contracts signed") for about 0.6 s before the Tour moves on by itself. Right: Back, Next as the red filled pill, then Exit; Back and Exit are `.btn-on-dark` ghost pills with icons. The → and ← keys work as Next and Back (not in a field or a dialog) and do nothing else (no page or table scroll). "Take the tour" always starts from the Agent's draft, so when the visitor has changed the event outside the Tour it first asks in a confirm dialog (sign-all family): "Start the tour from the Agent's draft?", "The tour starts where Ana's Agent left the event. What you changed by hand is replaced.", "Keep my changes" (focus) and "Start the tour" (red); Continue tour never asks (critique F13). Starting or continuing the Tour moves focus to the caption box; ending or leaving it returns focus to Take the tour / Continue tour. Captions do not repeat "Choice point" (the pill says it), and use no direction words ("above"): the callout sits beside the target on desktop and below it on phones (critique 4c F6). A step's caption can follow where the visitor is (`captionFor`, critique 4c F5, F9): step 4 on the Venues page and on a venue's page, step 5 in the Sound marketplace, step 12 at each time jump stop ("Saturday 14 April 2035: 7 payments fall due...") and on the landing under each Payment mode. The box itself draws no focus ring; its buttons do (critique 4c F25). Disabled controls on night blue keep the dark outline and dim the label to grey-500; a disabled Next loses its red fill.
- **Closing card:** after Next on step 14 the caption box becomes a taller night blue card (not a 15th step), centred with no spotlight (at most 60rem wide on desktop; scrolls inside itself on a short screen). The chosen venue's first photo sits in an 18rem column on the left from 60rem up (above the content on phones). "Tour · the end", a 24px white title ("Sofia's party happened."), the party in numbers (Guests came: 231 checked in; Suppliers paid; Under budget, only when under; Ratings given: mist Switzer figures at 24px in a grid that wraps two by two on phones, read from the event state). Over budget is never a headline number: a muted sentence names it and its cause ("The plan ended R$4.500 over budget: Terraço da Lagoa costs R$12.000 more than the Agent's pick"; critique F3). "Three things to try" are full-width row links (mist text, a Lucide icon, an arrow at the end, a faint mist wash and underline on hover; F13): take the tour again; the Guardian panel; Agents. Then "Explore Bash yourself" (the one red filled pill), "Back to the Site" (ghost) and Back (ghost, last). Focus moves to the card when it appears; Back returns to step 14; every way out ends the Tour. → does nothing on the card.
- **Pop-ups** (intro clip): the same night blue surface, 16px corners, near the top centre: a small mist label with an icon (Ana's phone), the content, and a ghost Replay.
- **Time jump** (ticket 38; `src/tour/TimeJump.tsx`, styles at the end of `tour.css`): step 12 plays a full-screen night blue dialog over everything (caption and spotlight included) while the event state is already at the run's end. Top: a mist "Time jump" label with the hourglass, and a ghost Skip (Continue once landed). Centre: a wide dashed arc on a mist horizon line where a small yellow sun and a mist crescent moon ride a dial (sun at the top at noon), turning about once a second; the sky itself never changes colour, so nothing flashes. Below it the date (Clash Grotesk 600, 2rem to 3rem; on landing the hour joins it in mist: "· morning" at a stop, "· 20:00" on party night) and the countdown in mist ("30 days to the party", Switzer digits). Bottom: a timeline from 14 March to the party with a white marker, a mist filled track, and under Ask me first a ringed dot on each payment day (filled once passed); a payment day's label sits a line lower, so it never runs into the party's (critique 4c F21); the "· payments" and "· party" notes hide under 36rem. The filled track and the marker move with transforms (scaleX, and a track-wide rail moved by translateX), never width or left (audit 4c N5). Timing: the whole jump takes about 6 s, a shorter leg its share (at least 1.6 s), ease in and out; it holds on the landing 1.5 s, then fades out (0.2 s) to the Wallet. At a stop (Ask me first: 14 April, then the morning of 21 April) the landing reads "Payments due today: R$X. Approve them in the Wallet."; after Approve the confirmation shows and the jump comes back from that date. Under Automatic and Pay everything now it runs straight to "The party is starting." Skip and Escape land at once (a second press closes); Tab stays on the one button; the page behind does not scroll. Focus moves to Skip and back where it was (else the caption). A visually hidden live line says where the jump goes, then each landing. Reduced motion: no run, it opens on the landing. The Wallet names a payment due today "Today, Saturday 14 April 2035" and its action line says "due today".
- **Choice point ring** (`.choice-target`): a 2px Bash red pill ring 5px outside the element to click, breathing out to 9px and back (1.6s) on a pseudo-element, so it never moves the layout or the focus ring. Targets: the venue's supplier link, Bash's Choice among the venue cards in the Venues category (the other venues that answer the choice are lit by the spotlight but not ringed, so the grid is not a wall of red; critique 4c F7) and the Choose button on a venue's page; the Guardian tip's Apply (then "Pick the smaller sound system") and, for Sound, the supplier's card and the Small system's Choose; the Payment mode picker as one group; and on Action points, the button that does the step (Review and sign all and the dialog's Sign button, Fund the Wallet, Pay sinais, Approve payments, in the Wallet and on the Next step card). It shows only while the Tour waits on that choice or action, inside the spotlight's hole. Under reduced motion the pulse stops and the ring stays. Around Bash's Choice the ring sits outside the red Choose pill, which reads as one red target.
- **Held actions** (critique 4c F1; `tourHolds` in `tourScript.ts`, `TourHeldNote`): while the Tour runs, an action it does at a later step is not offered early, so a click ahead of the script never leaves the caption contradicting the screen. In its place, a 13px grey-700 line with a deep blue Compass icon: "The tour comes to this at step 7." (Review and sign all, Fund the Wallet, Pay sinais); Looks good (the Next step card, the Workspace card) reads "Choosing the venue, at step 4, tells Bash the draft looks good." Exit the tour to do any of it by hand.

### 3D Studio (shaped and built in ticket 42; `src/platform/studio/`, styles in `src/styles/screens.css`)
Shaped with Antonio on 2026-12-06 (`/impeccable shape`). Mode: Operate with an Experience centre: the canvas is the screen, the Platform shell stays around it (sidebar and top bar), and nothing on the page competes with the 3D.
- **Heading row (compact):** the back link to the Event overview, then one row: the "3D Studio" page heading (the Platform's 24px) with the venue name beside it (16px, medium), and the controls hint at the row's right ("Drag to turn, scroll to zoom, right-drag to pan"; on touch screens "Drag to turn, pinch to zoom, two fingers to pan").
- **Toolbar** (ticket 44): one slim row under the heading row, across the canvas and the list, so it fits on one line at 1440 (it wraps on phones). Small ghost pills in three groups and a toggle: the views (Overview, From the entrance, Dance floor), Day / Night (Lucide Sun and Moon), People (Lucide Users), then, at the row's far end, Infrastructure disabled with a plain muted "Coming soon" note beside it (no outline, so it never reads as a second button; release 5 F8). Pressed buttons take the Payment mode picker's look (deep blue border, mist tint) through `aria-pressed`, and a check in place of their icon (F14). The view stays pressed until the visitor turns the camera themselves; pressing a view again returns there. Always opens on Overview, Night, People on, whatever the date; nothing is remembered.
- **Views** (`studioViews.ts`, tested): Overview a three-quarter view from above the front right corner, aimed between the room's middle and the dance floor, close enough that the party, not the roof, is the subject (release 5 F1); From the entrance on the threshold, just outside the doorway, at a guest's eye height (1.7 m), looking over the seated guests' heads to the dance floor (F9); Dance floor from the front right, above the crowd and clear of the flower arch. Picking a feature in the list glides the camera to frame its objects (16 m away, from inside the room, looking down; F4); not for the venue and the decoration, which fill the room. The camera glides there in 1.2 s (ease in and out), at once under reduced motion; every view sits inside the orbit limits, so orbiting from it never jumps, and turning the camera mid-glide stops the glide.
- **Night and Day:** Night is the night blue sky, a mist hemisphere and a moonlight bright enough that the paper-white model reads ivory blue, not slate (release 5 F1), the dance floor glows mist and breathes slowly, each light rig head glows in one of Bash's party colours (pink, violet, world blue, teal, yellow) and moves to the next every 3 s with a short fade, and two coloured lights wash the dance floor. Under reduced motion the colours and the glow hold still. Day is the paper background (with a 1px border) and the soft daylight, the rig heads unlit world blue. Frames run continuously only at night with motion on and the canvas on screen; otherwise only when something changes (audit N2).
- **People** (`studioPeople.ts`, tested): one capsule token per confirmed guest in the guest list (238), mist or world blue, no faces, no motion, drawn as two instanced shapes. By day each sits on a chair at the guest's own table (pending guests' chairs stay empty); by night every third guest stands on the dance floor in a fixed loose scatter and the rest stay seated. A seated token is short, a standing one taller.
- **Canvas:** fills the main area beside the list, as tall as the screen allows under the heading row (26rem to 52rem), 16px corners, night blue (`--night-blue`) behind the model: the party surface, and the Studio opens at Night. Day turns it paper. A label names the venue for screen readers ("3D view of Casa Amendoeira with your event's features"). While the 3D code loads, the night blue box holds its place with a mist Box icon and "Building <Venue> in 3D…" (a status line; F10), so nothing jumps.
- **The model:** an architectural massing model, never realistic and never blueprint. Matte paper-white volumes (white and `--paper`, floor a step greyer), soft hemisphere light and one key light, no textures, no shadows. Colour only where it means something: the dance floor in mist, the DJ booth in deep blue, the speakers in night blue (their size is the Sound Package's, so the Guardian's tip shows), the light rigs' heads in world blue, and the decoration in Sofia's moodboard colours (blush `#e3aeb0`, ivory `#f3ead8`, gold `#c9a45c`): flower arches at the entrance and the dance floor, a blush centrepiece on each table, the cake's gold tier. The camera starts at Overview, further back for a bigger twin and on an upright canvas. Parts share one matte material per colour, and the chairs, table tops and centrepieces are drawn instanced (about 100 draw calls a frame; audit N2).
- **Venue twins** (ticket 43; `twinLayout.ts`, `TwinModel.tsx`, shared parts in `modelParts.tsx`): one parametric builder: the footprint, the roof (glass, rafters on posts, trusses, a ceiling left off, or none: open), a garden lawn, a pool and columns come from each twin's parameters; walls, ground and surroundings from its one signature. Every roof is drawn as a frame on slim posts, half see-through (45%), so the party shows from above (F1). Casa Amendoeira: a pitched glass roof (white ribs, see-through like every roof frame, mist panes at 30%) over the hall, the back wall open onto the lawn all round, trees on it. Terraço da Lagoa: no walls or roof, the two-storey house behind the deck, the pool set in the deck's front right, a low mist glass rail, steps down to a strip of sand and the sea (world blue, so it reads as water at night; F2). Galpão Recreio: peach brick walls with a full-height gable at the back, white trusses every 6 m, a mezzanine over the front left on three columns. Sítio das Bromélias: a roof frame on posts (rafters every 4 m, open sides) on a terrace cut into the hillside: lawns step up behind and down in front (solid banks), a pool on each lower lawn, teal trees all round. Centro de Eventos Atlântico: a plain hall with a full-height back wall and three mist air-conditioning units, on a business-centre floor plate with three empty halls and the lift core. Landscape colours stay in the palette: lawns tint teal, trees teal, pool and sea world blue, sand tint yellow, brick peach. Roof frames keep the room in view from above.
- **Layout pattern** (tested in `twinLayout.test.ts`): the DJ booth against the back edge with a speaker stack each side, the dance floor in front, the cake beside it on the left, bars along the right edge and buffets along the left (each in the first free stretch from the back), the entrance kept clear, then the round tables in rows nearest the dance floor first, going round the pool and the columns. A bar or buffet that finds no room is left out of the picture (still in the list).
- **"Your features" (right, 17rem; "In this scene" until release 5, F11):** a white card. Rows: the feature name (medium) over its supplier and Package (13px, muted), hairline dividers, no status badges (the Feature status shows in the selection card). Each row is a button that selects its feature (a disclosure: pressing it again clears); the selected row takes the toolbar's pressed look (deep blue border, mist tint). A small muted "In 3D" heading and the features in 3D, then "Not in 3D" and the rest. Hovering an object in the scene names its feature in a small white label beside the pointer (13px, medium; for the eye only, the list is the way in) and tints its row grey-50, as a row's own hover does (F3). Below, "Moodboard" folds open (a chevron that turns): a line on what it is, Sofia's moodboard and the three decoration concepts in a row.
- **Selection** (ticket 45): clicking an object, or its row, selects its feature. Its parts turn Bash's yellow (`--yellow`, `COLOURS.yellow`), lit a little from within so they read at Night as well as by Day; the light rigs' heads keep their party colours, and the dance floor and the round tables are the Venue's. Features sharing an object (DJ 1 and DJ 2 on the booth) light it together. A pointer hand over selectable objects; a click on the room or the background, a drag excluded, clears; so does Escape (outside a dialog or popover). The **selection card** follows its row in the tab order: a white card over the canvas's top right corner, next to the list (20rem; F5), the feature name (16px, semibold) and an X that clears, the supplier and Package (13px, muted), "Not in 3D" when it has no object, then the Feature status badge and an "Open contract" ghost pill that opens the contract drawer (focus returns to the pill on close). On phones it is a sheet fixed at the bottom of the screen, the page gains room under it and the pressed row scrolls clear of it (audit N1); without a canvas (not scanned, no WebGL) it opens in the list under its row.
- **Tour step 6** (ticket 46): the Studio on the visitor's venue at Night, the spotlight on the canvas, the caption "This is <Venue> on the night of the party, with the 9 features that stand in the room. Juliana's tip is in the room: the Small speakers. Drag to look around." (the tip's sentence only while the tip is Done; on the Studio only; release 5 F6). The camera turns once round the room from Overview, 24 s, easing in and out and ending where it began; turning the camera or choosing a view stops it. This is the only time the camera moves by itself; none under reduced motion.
- **No 3D:** a venue without a Venue twin, or a browser without WebGL, keeps the same night blue box with a mist icon and a white line ("<Venue> hasn't been scanned for the 3D Studio yet." with "See venues with a venue twin" under it; or "This browser can't show the 3D view."); the list and the Moodboard stay.
- **Phones (under 900px):** one column, the canvas first (up to 65% of the screen's height, so the page can still scroll past it), the list below; touch turns, pinches and pans the camera.

## Do's and Don'ts

### Do:
- **Do** use the tokens in `src/styles/tokens.css` (`--night-blue`, `--paper`, `--space-4`, `--radius-card`...) instead of raw values.
- **Do** keep one filled red action per screen, with ghost buttons beside it.
- **Do** give every status a tinted pill with an icon and a label, never colour alone.
- **Do** set money in Switzer with tabular digits, right-aligned in tables.
- **Do** keep transitions small (120 to 200ms) and let the global `prefers-reduced-motion` rule switch them off.
- **Do** use Lucide icons, imported one by one.

### Don't:
- **Don't** use shadows, glass, blur or gradients on surfaces; the neon wordmark and favicon are the only glow on the page. Inside the 3D Studio's canvas, Night's coloured light rigs and glowing dance floor, and the selected feature's yellow, are sanctioned (Stage 5 decisions: "Night brings the party mood"); they never reach the page around it.
- **Don't** use Site display sizes in the Platform, or the wordmark font for anything but the wordmark.
- **Don't** set teal or yellow text on light surfaces.
- **Don't** use violet or magenta for status.
- **Don't** add a dark theme or dark neon party looks; the system is light only, with night blue as the party surface. The neon wordmark is the one sanctioned exception (Antonio, 2026-12-04): it never spreads to other elements.
- **Don't** load fonts or icons from outside the repo.
