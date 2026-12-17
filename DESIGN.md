---
name: Developer Portfolio (public site)
description: A developer's career read as a transit line, with platform-sign boards, spot-ink line colours and a route that fills as you scroll.
colors:
  ground: "#f2f3f1"
  panel: "#ffffff"
  board: "#14181d"
  board-2: "#232930"
  ink: "#111418"
  ink-2: "#4a525b"
  rule: "#d3d7d2"
  on-board: "#f5f6f4"
  on-board-2: "#b4bcc4"
  on-signal: "#111418"
  line-red: "#e1251b"
  line-blue: "#0067b1"
  line-green: "#00843d"
  line-yellow: "#ffc20e"
  line-purple: "#8e3b97"
typography:
  display:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  reading:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Overpass Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  none: "0px"
  node: "9999px"
spacing:
  line-x: "0.75rem"
  line-x-md: "2.25rem"
  gutter: "1rem"
  gutter-md: "1.5rem"
  board-x: "1.5rem"
  board-x-md: "3rem"
  station: "4rem"
  station-md: "6rem"
components:
  button-signal:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  button-signal-hover:
    backgroundColor: "{colors.on-board}"
  button-board-outline:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-ink-hover:
    backgroundColor: "{colors.line-red}"
    textColor: "{colors.panel}"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  line-badge:
    backgroundColor: "{colors.line-red}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "32px"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  input-field-focus:
    backgroundColor: "{colors.panel}"
  card-ticket:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  nav-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board-2}"
    padding: "12px 24px"
---

# Design System: Developer Portfolio (public site)

## Overview

**Creative North Star: "The Career Line"**

The public site is a transit line map and its platform signage. The visitor boards at the role (a dark platform board carrying the name), rides a single route line past each shipped project as a station, passes a departure board of write-ups and a rack of credential tickets, and ends at a terminus with contact and CV. Everything is flat enamel and printed sign: a cool near-white ground, near-black sign boards that stay dark in both themes, a heavy wayfinding grotesk (Overpass) and tabular mono for numbers and dates.

Colour is spent like a transit authority spends it: five line inks used as solid spot fields (strips, badges, node fills), never as tints, gradients or washes. Density is moderate; boards get generous padding and empty space, and the stations below them sit on a hard 2px ink rule rhythm. Motion is one grammar: a single 400ms ease-out arrival, and a route line that fills with scroll while a train marker rides it.

Scope: this system governs the public routes only (`/`, `/about`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/certificates`, `/contact`). The admin routes (`/login`, `/admin/**`) keep their incumbent green-paper look, including the dark-mode overrides after the "Incumbent admin palette" comment in `src/app.css`. Do not apply this system there, and do not let those overrides leak into public components.

**Key Characteristics:**
- Dark sign boards (name board, page headers, navbar, departure board, terminus, footer) that stay dark in light and dark themes.
- One vertical route line per long page, filled with line red by scroll; station nodes light yellow as reached.
- Line badges: a square spot-ink block with a two-letter mono code beside a bold label.
- Square corners everywhere; circles appear only as station and nav nodes.
- No shadows, no gradients, no glass, no blur. Depth is board-on-ground contrast and 2px ink rules.
- Tabular mono for every date, count and code.

## Colors

A cool enamel neutral system carrying five saturated transit inks as flat spot colours.

### Primary
- **Signal Yellow** (line-yellow): the one action colour. Primary buttons ("View projects", "Contact", "Send"), reached station nodes, the active nav node, departure-board dates, text selection, and the focus ring on boards and in dark mode. Text on it is always Signal Ink.
- **Line Red** (line-red): the house line. The board top strip, the navbar underline bar, the brand square, the scroll fill of the route line, link underlines (`decoration-line-red`), the role badge on the name board, the ink-button hover, and the text caret.

### Secondary
- **Line Blue** (line-blue): a line ink for badges and strips (blog page strip), and the light-theme focus ring.
- **Line Green** (line-green): a line ink for badges and strips (certificates strip) and the form success bar.
- **Line Purple** (line-purple): a line ink for badges and strips (about page strip).

The five inks are assigned to categories, issuers and skills deterministically by `lineFor(name)` (hash of the name) or in sequence by `lineAt(index)` in `src/lib/utils/line.ts`. White text sits on red, blue, green and purple; Signal Ink sits on yellow.

### Neutral
- **Enamel Ground** (ground): page background.
- **Panel White** (panel): raised content surfaces on the ground: the stack interchange strip, ticket cards, the contact form.
- **Sign Board** (board): the near-black signage surface for navbar, page headers, the name board, departure board, terminus, footer, and image wells behind covers.
- **Board Seam** (board-2): rules and inset panels on a board (the hero image well, departure-board row rules, footer divider).
- **Ink** (ink): primary text and the 2px structural rules on the ground.
- **Ink Muted** (ink-2): secondary text, descriptions, dates on the ground.
- **Rule Grey** (rule): hairlines and the unfilled route-line track.
- **On-Board White** (on-board) and **On-Board Muted** (on-board-2): primary and secondary text on boards.
- **Signal Ink** (on-signal): the fixed dark text on Signal Yellow; it does not flip with the theme.

**Dark theme.** `[data-theme='dark']` remaps only the neutrals: ground #0e1114, panel #161a1f, board #1c2128, board-2 #272d36, ink #edf0f2, ink-2 #a9b2bb, rule #2b323b, and the focus ring becomes Signal Yellow. The line inks, on-board text and Signal Ink are theme-invariant. Values live in `src/app.css`; the sidecar records them per token.

### Named Rules
**The Spot Ink Rule.** Line colours are solid fields only: strips, badge blocks, node fills, underlines, status bars. Never tint them, fade them, put them in a gradient, or use them as large page backgrounds.

**The Yellow Is The Train Rule.** Signal Yellow marks the single next action and "you are here" state. One yellow button per board or form; secondary actions use outline buttons.

**The Boards Stay Dark Rule.** Sign boards are dark in both themes, like real signage; never invert a board to light in light mode.

## Typography

**Display Font:** Overpass (variable 100-900, self-hosted, with ui-sans-serif, system-ui fallback)
**Label/Mono Font:** Overpass Mono (variable 300-700, with ui-monospace fallback)

**Character:** Overpass is a highway-signage grotesk; set heavy and tight it reads as wayfinding. Its mono sibling gives every number and code a fixed-width slot, like a departure board.

### Hierarchy
- **Display** (900, clamp 2.75rem to 6rem, 0.92, -0.035em): the name on the home platform board only.
- **Headline** (900, 2.25rem mobile to 3.75rem, 0.98, -0.03em, max 22ch): the station name board (PageHeader) h1 on every inner page; the terminus heading uses the same weight at 1.875rem to 3rem.
- **Title** (800, 1.875rem mobile to 2.75rem, 1.05, -0.02em): station headings on the route line.
- **Title Small** (800, 1.5rem to 2rem, tight, -0.015em): project titles in project stops. Ticket and departure-row titles step down to 1.125-1.25rem at 700-800.
- **Body** (400, 1rem, 1.75): descriptions in Ink Muted, capped at 52-60ch. Leads on boards are 1.125-1.25rem at 2rem line height, capped at 40-56ch.
- **Reading** (400, 1.125rem, 1.8, max 68ch, pre-wrap): CMS long-form text on project and post detail pages (`.reading`).
- **Label** (Overpass Mono, 0.75rem, tabular numerals): dates, counts, the copyright line, departure-board column heads, badge codes (bold), image callouts (bold).
- **UI** (Overpass 600-800, 0.8-1rem): nav links (0.8rem 600), buttons (0.875-1rem 700-800), field labels (0.875rem 700).

### Named Rules
**The Tabular Slot Rule.** Every date, count and code is Overpass Mono with `tabular-nums` (`.tnum`). Never set a date in the sans.

**The Heavy Sign Rule.** Headings are 800-900 with negative tracking. Do not use light or regular weights for headings, and do not introduce a second display family.

## Layout

A single centred column, max 72rem (`max-w-6xl`), with 1rem side gutters (1.5rem from 768px). Boards span the full column and use 1.5rem horizontal padding (3rem from 768px) and 2.5-3.5rem vertical padding.

Long pages (home, projects index) run on the route line: a relative container defines `--line-x` (0.75rem, 2.25rem from 768px) and holds one `RouteLine`. Stations are indented by `calc(var(--line-x) * 2 + 0.75rem)` and spaced 4rem (6rem from 768px) apart; their nodes hang in the line gutter. Content inside stations sits between 2px ink rules (project stops are separated by `border-t-2 border-ink`, the list closed by `border-b-2`).

The home first viewport is the name board with a two-column split (about 1.35 : 0.65) when a hero image exists, followed directly by the stack interchange strip, a panel bordered on three sides by 2px ink so it reads as attached under the board. Project stops split text and image about 1 : 1.15 from 768px. Ticket grids are 1, 2 (768px) and 3 (1024px) columns. Breakpoints are Tailwind defaults; only `md` (768px) and `lg` (1024px) are used.

## Elevation & Depth

Flat. There are no box shadows, gradients, blurs or translucent layers anywhere on the public site. Depth is conveyed by surface contrast (dark board on enamel ground, white panel on ground) and by 2px ink rules that frame panels, tickets and form fields. The one moving element with mass is the train marker on the route line.

### Named Rules
**The Enamel Rule.** Surfaces are flat printed enamel. If something needs to stand out, give it a board, a panel with a 2px ink border, or a spot-ink strip; never a shadow.

## Shapes

Square corners on every surface, button, badge, field and image (0px). Circles are the one exception and belong to the line: station nodes (24px with a 5px ink ring), project stop nodes (16px, 4px ring), nav and mobile-nav nodes (12-16px, 2px ring). The terminus is a solid bar, not a circle. The train marker is a small rounded vehicle drawn in SVG (3px corner); that rounding is illustration, not UI.

Recurring geometry: a 6-8px spot-ink strip across the top edge of boards, tickets and project covers; the 20px brand square in line red; a 6px five-colour band at the top of the footer; thin leader lines (a 24px hairline) attaching callout labels and figure captions to imagery.

## Components

### Buttons
Blocky signage buttons: square, bold, icon optional on the left or a trailing arrow.
- **Shape:** square corners (0px).
- **Signal (primary):** Signal Yellow fill, Signal Ink text, 800 weight, 16px 24px padding. On a board it hovers to On-Board White; on a light panel (contact form) it hovers to Ink with ground text.
- **Board outline:** on boards, a 2px On-Board White border with board fill; hover fills On-Board White with board text. A quieter variant uses a 60% On-Board Muted border and muted text, brightening on hover.
- **Ink (on the ground):** Ink fill with ground text, 700 weight; hover to Line Red with white text.
- **Outline (on the ground):** 2px Ink border; hover fills Ink.
- **Text link action:** bold 0.875rem with a 2px Line Red bottom border and trailing arrow ("All projects"); hover turns the text red.
- **Focus:** every interactive element shows a 3px solid outline at 2px offset: Line Blue on light surfaces, Signal Yellow on boards (`.on-board`) and in dark theme.

### Chips: Line Badge
The signature chip. A square spot-ink block (24, 32 or 40px tall) holding a bold two-letter Overpass Mono code (`lineCode`), followed by the name in 600-weight sans. Used for skills (interchange strip, about), project and post categories, and the role on the name board. The colour comes from `lineFor`/`lineAt`; never pick badge colours by hand.

### Cards / Containers
- **Project stop:** not a card. A row between 2px ink rules with a node on the line, badge plus mono date, title with a red underline on hover, description, then actions. The cover sits in a board-coloured 16:10 well with a category-ink strip on top, scales to 1.03 over 500ms on hover, and carries mook-style callout labels: an ink category tag on a leader line at the bottom-left, and a yellow mono "Featured" tag at the top-right for featured projects.
- **Ticket (certificate):** Panel White with a 2px ink border, an 8px issuer-ink strip on top, optional 16:10 image well with signage underneath as the fallback, issuer in muted bold, title in 800, mono date and a red-underlined credential link at the foot. Internal padding 20px.
- **Gallery figure:** square-cornered image in a board well, caption below as bold title plus muted line.

### Inputs / Fields
- **Style:** 2px Ink border, Enamel Ground fill, Ink text, square, 12px 16px padding; placeholder in Ink Muted; caret in Line Red.
- **Focus:** fill shifts to Panel White plus the standard 3px focus outline.
- **Status:** success and error render as full-width solid bars (Line Green / Line Red, white bold text) at the top of the form.

### Navigation
The navbar is a sticky sign board with a 4px Line Red bar beneath it. Brand: the red square plus the CMS brand in 800. Desktop links are stations on a thin horizontal line (40% On-Board Muted): each link is a 12px ring above a 0.8rem 600 label; the current page's node fills Signal Yellow and its label goes On-Board White; hover brightens. Mobile collapses to a vertical line of 16px nodes in a drawer under the board. The theme toggle is a two-cell square segmented control (sun / moon) with the selected cell filled On-Board White.

### Route Line (signature)
One SVG path down the line gutter: a 6px Rule Grey track overlaid by a 6px Line Red fill whose dash offset tracks scroll (anchored at 55% of the viewport). A train marker (board body, yellow window, red stripe) rides the fill. Every `[data-station]` node the fill passes gets `data-reached` and transitions its fill to Signal Yellow over 400ms `cubic-bezier(0.16, 1, 0.3, 1)`; the terminus bar turns red. Under reduced motion the line renders fully filled and static.

### Station Name Board (PageHeader)
Every inner page opens with a sign board: an 8px strip in the page's line colour (projects red, about purple, blog blue, certificates green, contact yellow, details take the category line), the headline in 900, optional meta row (badge plus mono date or count) and lead in On-Board Muted.

### Departure Board
Write-ups are rows on a board: mono yellow date in a fixed 8.5rem column, bold title, small line badge, and a "Read" affordance that turns yellow on hover. Rows are separated by Board Seam rules; a mono column-head row appears from 768px.

## Do's and Don'ts

### Do:
- **Do** put every page opener, the navbar, the departure board, the terminus and the footer on a dark sign board that stays dark in both themes.
- **Do** colour categories, skills and issuers through `lineFor` / `lineAt` so the same name always rides the same line.
- **Do** set every date, count and code in Overpass Mono with tabular numerals.
- **Do** keep one Signal Yellow action per board or form; give secondary actions the outline treatment.
- **Do** separate stacked content with 2px Ink rules and frame panels with 2px Ink borders.
- **Do** use the single motion grammar: 400ms `cubic-bezier(0.16, 1, 0.3, 1)`, and let reduced motion lock everything static.
- **Do** survive missing content: image wells fall back to board fill with a mono line code or signage, and empty lists get a ruled empty-state line.

### Don't:
- **Don't** round corners on surfaces, buttons, badges, fields or images; circles are reserved for line nodes.
- **Don't** add box shadows, gradients, glass, blur or translucent overlays.
- **Don't** tint, fade or blend the line inks; they are solid spot fields.
- **Don't** put Ink or a theme-flipping colour on Signal Yellow; use Signal Ink (`on-signal`).
- **Don't** add a second route line or decorative SVG lines on a page that already has one.
- **Don't** apply this system to `/login` or `/admin/**`, and don't reuse the incumbent admin overrides in public components.
