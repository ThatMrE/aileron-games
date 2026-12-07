---
name: Wetware Arcana
description: A biopunk tarot deck drawn as anatomical atlas plates, pulled in ink on laid rag paper.
colors:
  bistre-ink: "#33241a"
  bistre-light: "#6b5742"
  struck-gold: "#8c5a1f"
  gold-ornament: "#b08235"
  vermilion: "#a8321e"
  oxblood: "#7a2222"
  verdigris: "#4a6b5c"
  laid-sheet: "#e6dcc8"
  plate-ground: "#ede4d3"
  sheet-shadow: "#dccfb6"
  field-paper: "#f4eee2"
  ink-solid: "#6b4415"
  ink-solid-deep: "#53330f"
  paper-relief: "#f6f1e6"
  rule-ink: "rgba(51,36,26,0.30)"
  wash-ink: "rgba(51,36,26,0.035)"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(2.3rem, 5.4vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    letterSpacing: "0.05em"
  body:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body-italic:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "0.92rem"
    fontStyle: "italic"
    lineHeight: 1.7
  label:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "0.69rem"
    fontWeight: 400
    letterSpacing: "0.16em"
    textTransform: "uppercase"
  measure:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "0.69rem"
    letterSpacing: "0.13em"
    textTransform: "uppercase"
    fontFeature: "tabular-nums"
  plate-title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "22"
    fontWeight: 700
    letterSpacing: "1.1"
    textTransform: "uppercase"
  plate-key:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "11"
rounded:
  none: "0"
  hair: "3px"
  soft: "6px"
  panel: "10px"
  pill: "99px"
spacing:
  hair: "0.4rem"
  xs: "0.55rem"
  sm: "0.9rem"
  md: "1.1rem"
  lg: "1.4rem"
  xl: "1.6rem"
  section: "2.4rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-solid}"
    textColor: "{colors.paper-relief}"
    typography: "{typography.label}"
    rounded: "{rounded.hair}"
    padding: "0.62rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-solid-deep}"
    textColor: "{colors.paper-relief}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.struck-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.hair}"
    padding: "0.62rem 1.15rem"
  button-install:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.field-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.hair}"
    padding: "0.62rem 1.15rem"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.bistre-light}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.85rem"
  chip-pressed:
    backgroundColor: "{colors.wash-ink}"
    textColor: "{colors.struck-gold}"
    rounded: "{rounded.pill}"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.bistre-light}"
    typography: "{typography.label}"
    rounded: "{rounded.hair}"
    padding: "0.55rem 1.1rem"
  tab-selected:
    backgroundColor: "{colors.ink-solid}"
    textColor: "{colors.paper-relief}"
    rounded: "{rounded.hair}"
  input:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.bistre-ink}"
    rounded: "{rounded.hair}"
    padding: "0.6rem 0.7rem"
  console:
    backgroundColor: "{colors.plate-ground}"
    textColor: "{colors.bistre-ink}"
    rounded: "{rounded.soft}"
    padding: "1.1rem 1.15rem"
  card-plate:
    backgroundColor: "{colors.plate-ground}"
    textColor: "{colors.bistre-ink}"
    rounded: "{rounded.hair}"
    width: "320"
    height: "549"
---

# Design System: Wetware Arcana

## Overview

**Creative North Star: "The Anatomical Atlas Plate"**

Every card is one plate from a scientific atlas. The atlas tradition already does
what this deck needs: it draws the opened body as revelation, stands it in a
landscape like a saint, and letters a key beside it so each revealed structure is
named. The halo is the atlas's own engraved burst marking the thing being
revealed, not an ornament laid over a figure. The whole surface — not just the
cards — is a sheet of warm laid rag paper that the press has bitten into.

The system is governed by one constraint that outranks every visual preference:
**a physical printed deck is the goal.** Nothing structural may depend on
emitted light, every colour must survive CMYK, and a card must hold at roughly
70×120mm. That is why there is no glow anywhere in the palette, why line weight
is a single tuned constant rather than a hairline, and why no type on a card is
set below 10 SVG units. At 320 units across a 70mm card, one unit is 0.219mm, so
10 units is the 6pt floor a printed card needs.

This world explicitly replaced a near-black lab terminal with a neon cyan
accent, and it refuses the cream-parchment occult revival on the other side of
it. The substrate is warm but not nostalgic; the ink is bistre, not black; the
accents are a struck gold, a vermilion, an oxblood and a verdigris — all
printable pigments, all sitting *inside* the lines.

**Key Characteristics:**

- Paper as a real substrate, not a background colour: visible tooth and laid chainlines
- Bistre engraving ink as the only line colour; strokes carry form
- One engraved line weight (`INK = 1.55`) multiplying every stroke in every motif
- Struck gold halo — a radial *band*, zero-opacity at both ends, never a glow
- Lettered vermilion key (A / B / C) struck onto the figure and read back below it
- Plate marks and letterpress rules instead of borders and boxes
- One print palette: #EFE7D7 laid paper, #33241A bistre ink, CMYK-safe
- A mutation is a press fault (second strike off register), never a screen glitch

## Colors

A printer's palette: one ink, one paper, and four pigments that a press could
actually mix — nothing in it depends on a backlight.

### Primary
- **Struck Gold** (`{colors.struck-gold}`): The primary accent, and dark enough
  to read as text on paper. It carries interactive affordance everywhere: field
  labels, nav logo, active chip borders, slot position labels, focus outlines on
  card buttons, and the hero's emphasised word. On a card it is the halo and the
  nimbus rays on the verso.
- **Gold Ornament** (`{colors.gold-ornament}`): A lighter burnished gold reserved
  for ornament and rules — including the selection highlight. Never body text; it
  does not clear contrast at text sizes.
- **Deep Ink Gold** (`{colors.ink-solid}` / `{colors.ink-solid-deep}` on hover):
  The solid fill under committed controls — the primary button and the selected
  tab. It is the same gold bitten deep enough to carry reversed type.

### Secondary
- **Vermilion** (`{colors.vermilion}`): The naming red. It marks the separator
  between a card's keywords, the off-register note on a mutated plate, the
  reversal marker in a spread caption and the modal's upright/reversed headings.
  It is the colour of *naming*, nothing else.
- **Oxblood** (`{colors.oxblood}`): Emphasis and consequence. The caret, the
  global focus-visible outline, link underline colour, the install control, the
  off-register notice on a mutated plate, and the bolded clause in the lede.

### Tertiary
- **Verdigris** (`{colors.verdigris}`): The cool translucent wash. It balances
  the two warm reds in motif art and appears as the second wash (`glow`) in
  several print runs. It is the only cool pigment in the system.

### Neutral
- **Bistre Engraving Ink** (`{colors.bistre-ink}`): The only line colour and all
  body text. Every rule, hatch, plate mark and stroke resolves to this ink or to
  a transparency of it.
- **Printed Lighter** (`{colors.bistre-light}`): The same ink pulled thin —
  secondary copy, captions, group labels, footer small print.
- **Laid Rag Sheet** (`{colors.laid-sheet}`): The page ground. Carries the paper
  tooth (two turbulence plates at 50% opacity, multiplied) and the laid
  chainlines (a 26px repeating rule at 3.5% opacity).
- **Plate Ground** (`{colors.plate-ground}`): The lit part of the sheet — the
  nav bar, the dialog, and the card body.
- **Sheet in Shadow** (`{colors.sheet-shadow}`): The sheet under a laid card —
  the scrollbar track and the card's outer edge stroke.
- **Field Paper** (`{colors.field-paper}`) and **Paper Relief**
  (`{colors.paper-relief}`): Input grounds, and the near-white used for type
  reversed out of solid ink.
- **Rule Ink** (`{colors.rule-ink}`) and **Wash Ink** (`{colors.wash-ink}`):
  Transparencies of the engraving ink for every hairline rule and every tinted
  panel. Panels are a wash of the ink, never a separate grey.

### Named Rules

**The Ink-and-Paper Rule.** Every colour in this system is either an ink or a
paper. If a value cannot be mixed by a press and printed CMYK, it does not
belong in the system — no glow, no luminosity, no screen blend, no neon.
Audit test: name the pigment. If you cannot, it is not a token.

**The Struck-Not-Lit Rule.** The gold halo is a radial gradient that is
*zero-opacity at both its centre and its edge* and only 0.30 opaque in a thin
band at 0.74 of its radius. It reads as a burst bitten into the plate. A halo
that is brightest at its centre is a light source, which this world does not
have.

**The Naming Hazard.** The custom-property *names* were deliberately kept from
the terminal world that this one replaced, so the whole 350-line sheet kept
resolving during the swap. `--cyan` is now struck gold, `--pink` is vermilion,
`--purple` is verdigris, `--dark` / `--dark2` / `--dark3` are three papers, and
`--text` is bistre ink. **Read the value, never the name.** New work should add
honestly-named properties rather than extend this set, and must never infer a
colour from one of these names.

**The Card Is 7:12 Rule.** The sheet is 320 × 549, which is a 70 × 120mm card
at 0.219mm per unit. It was 320 × 520 for a long time — 1:1.625, and 6.3mm too
short — so every proportion judgement made on screen was made in a shape the
printed deck could not be. One term, *print run*, names the ink/paper pair
everywhere: in the control, in the strain line, in the code and here.

**The Back Cannot Be Read Rule.** The verso is 180 degrees rotationally
symmetric, because the deck deals about a third of its cards reversed and a
back that is any other way up tells a reader which cards are reversed before
one is turned. It is not eyeballed: every off-centre mark is built once and
drawn twice, the second time rotated half a turn about the centre, so the two
halves are the same marks by construction. Only marks that are already their
own rotation sit outside that - the plate rule, and the nimbus, whose rays
alternate every fourth of forty-eight, so half a turn lands them on themselves.

It carries **no lettering and no border**. A word on a back must be set twice,
once inverted, and an upside-down line is a worse thing to look at across a
spread than no line at all. A rule parallel to the trim is worse still: it is
the one mark that makes a 1.6mm cutting error obvious, and across a fanned
deck the eye catches every card where the blade landed differently. The laid
lines run the full height and off both side edges instead, so nothing on the
back can be measured against the cut. The face keeps its plate mark; the back
is the one surface where that character is not worth the risk.

**The One Palette Rule.** The deck prints in one ink on one paper: #33241A
bistre on #EFE7D7 laid rag. There were eight seeded palettes, which worked
while the deck drew itself and the seed reached every mark on a card. Painted
art is a raster and takes no palette, so seven of the eight framed artwork
that disagreed with them. A printed deck has one palette in any case.

**The Seeded Print Run Rule is withdrawn.** It described eight seeded media
(`wildtype`, `hemorrhage`, `chloroplast`, and five more), each supplying seven
colour slots. The `MEDIA` array is gone and so is the rule; the deck prints in
one palette. Kept here as a note only because the rule outlived the code by
long enough to be quoted at me.

**The One Hand Rule.** A card's prompt is built in exactly one place:
`scripts/lib/prompt.mjs`, from the contract in `scripts/lib/recraft-scenes.mjs`.
Nothing else may define art direction. This repository once held five at once —
the contract; hand-written Midjourney prompts in `docs/tarot-art-prompts.md`
that `deck.mjs` loaded onto every record and `gen-art.mjs` generated from; a
screenprint STYLE in `make-pack.mjs`; another in `make-grok-zip.mjs`; and a
prose "style contract" inside the Gemini pack's template asking for *two inks
and a paper tone, like a risograph print*, on a deck whose contract forbids
emitted light. The deck had more than one hand because it had more than one
script. If a new pack is wanted, it formats the contract; it does not restate
it.

**The Seam Is Not A Violation Rule.** A palette violation is a *region* of the
wrong colour, not a pixel of it. Where a flat ochre ground meets a flat green
accent the rasteriser must put something between them, and halfway from 40deg
to 140deg is 90deg: chartreuse, which both pigments forbid. Measured per pixel,
every malachite card in the deck failed and the art was not the reason. So
`check-art-style.mjs` counts only pixels sitting inside a region of their own
hue, six of eight neighbours included. That splits the cases apart: the
original M16, whose teal water is a real field, scores 4.4%, while the cards
whose only fault was the seam drop to between 0.0% and 0.5%. Per pixel all five
read 5-8% and look identical. A 5x5 median was tried first and is worthless
here, because the median of ochre and green neighbours MANUFACTURES chartreuse
- M6's tail rose from 3.9% to 5.2% under the filter meant to remove it. Both
controls live in `test/fixtures` and `--self-test` measures them, so the
tolerance cannot be loosened without the known-bad plate passing.

**The Closed Palette Rule.** A card may use its ground and exactly one accent
pigment, and the prompt names every forbidden hue family out loud — a generator
honours "no teal, no cyan" far more reliably than it honours "only". The clause
this replaced ended *the only non-gold colour of its kind on the card*, and "of
its kind" is a loophole: M16 came back with teal water and a blue robe on a card
whose accent is cinnabar vermilion. Measured against M1, the two plates agreed
on grain (0.0247 vs 0.0242), ink coverage (0.504 vs 0.517) and contour density
to within a sixth. The only real difference was that one of them stayed inside
its palette. `scripts/check-art-style.mjs` measures it: share of chroma-bearing
pixels outside the card's own bands, tolerance 2%. Area is deliberately ignored,
because 3.7% of teal is a rounding error by mass and a different deck by eye.

## Typography

**Display Font:** Bodoni Moda (self-hosted variable, weights 400–700, with Georgia fallback)
**Body Font:** EB Garamond (self-hosted variable, weights 400–800, with Georgia fallback)

Both faces ship from `assets/fonts/` as woff2, one file per unicode subset, so a
reading never waits on a network and the installed app carries its own
lettering. There is no monospace face.

**Lazy S** (`assets/fonts/lazy-s.woff2`, 692 bytes) is not a third typeface. It
is one glyph — U+223E, the inverted lazy S that parts the keywords on every
card — subset out of Noto Sans Math and declared with `unicode-range: U+223E`,
so it is fetched for that character and nothing else. It exists because the
mark is in neither Bodoni Moda nor EB Garamond. Bodoni publishes a math subset
whose declared range covers U+223E, but the file carries 131 codepoints and
U+223E is not among them; this was read out of the font, not taken from the
CSS. Treat it as punctuation that happens to arrive in its own file.

**Character:** A didone against an old-style garamond — the letterpress title
plate above the atlas's running text. Bodoni's high contrast and flat serifs
behave like struck metal; EB Garamond's warmth keeps a long card meaning
readable. The pairing is a book, not an interface.

### Hierarchy
- **Display** (Bodoni Moda 700, `clamp(2.3rem, 5.4vw, 4rem)`, line-height 0.98):
  The page's one title. Tight to the point of touching, as a title page is set.
- **Headline** (Bodoni Moda 700, 1.4rem, line-height 1.2): The card name in the
  Codex dialog.
- **Title** (Bodoni Moda 400, 1.25rem, letter-spacing 0.05em): Section headings
  and the report heading.
- **Body** (EB Garamond 400, 1.0625rem, line-height 1.55): All running copy. The
  lede is held to 62ch and section notes to 70ch; on phones body copy rises to
  1rem/1.7 so nothing flavour-bearing falls below 16px.
- **Label** (EB Garamond 400, 0.69rem, letter-spacing 0.16em, uppercase): Field
  labels, tabs, chips, buttons, group labels. Letter-spacing does the work that a
  second weight would do elsewhere.
- **Measure** (EB Garamond, 0.69rem, letter-spacing 0.13em, uppercase, tabular
  numerals): Lot numbers, passage codes, strain lines, gallery labels and report
  positions. These are measurements and are lined up like an atlas.

### Plate typography (inside the SVG card)
- **Plate title** (Bodoni Moda 700, 22 units — 18 when the name wraps to two
  lines, letter-spacing 1.1, uppercase): The card name, centred on the sheet
  below the plate.
- **Plate number** (Bodoni Moda 700, 17 units, letter-spacing 1.5): Top left.
  Majors carry their arcanum numeral; a minor is still a numbered plate in the
  same atlas and gets a roman numeral in the same hand.
- **Series** (EB Garamond, 11 units, letter-spacing 2.6, uppercase, 0.72
  opacity): Top right — `ARCANUM` or the suit name.
- **Plate key** (EB Garamond, 11 units, centred): The card's three keywords on
  one line below the title, parted by U+223E set at 7.5 units in `a2`. The
  keywords were once lettered A / B / C with matching discs on the artwork; the
  discs covered the thing they pointed at and both are gone.

### Named Rules

**The 6pt Floor Rule.** Nothing below **10 SVG units** is ever set as type on a
card. At 70mm card width across a 320-unit viewBox, one unit is 0.219mm, so 10
units is 2.19mm — the 6pt minimum a printed card needs. Nothing on the card now
sits at the floor: the lot number and print-run name, which did, have been taken
off the face.

**The Two-Faces Rule.** Bodoni Moda titles, EB Garamond everything else. No
system display face and no monospace. If something needs to look like data, it
gets tabular numerals and letter-spacing, not a different family. The one file
beyond the two faces, `Lazy S`, carries a single punctuation mark and no
letters at all, so it does not break the rule — nothing in the deck is *set*
in it.

## Layout

A centred reading column on an uninterrupted sheet: `.wrap` is 1220px maximum
with a 1.25rem gutter, and the hero sits in a two-column grid of
`minmax(260px,330px)` for the plate against `minmax(0,1fr)` for the copy,
collapsing to a single centred column below 860px. The plate leads the first
viewport at plate scale, because the deck is the thing and not the copy.

The spread table is a `repeat(auto-fit, minmax(150px, 190px))` centred grid by
default. Above 900px a spread marked `.laid` switches to its real geometry —
`repeat(var(--cols), minmax(0,1fr))` with each slot placed at `var(--c)` /
`var(--r)` — so a Celtic Cross or a horseshoe keeps its shape; below that
breakpoint it falls back to the flowing grid, because a horseshoe at phone width
is only a mess. The Codex gallery is `repeat(auto-fill, minmax(132px, 1fr))`.

Every card box holds `aspect-ratio: 320/549`, the card's real proportion,
everywhere it appears.

Spacing runs on a small rem rhythm — 0.4 / 0.55 / 0.9 / 1.1 / 1.4 / 1.6 /
2.4rem — tight enough to read as set type rather than as a dashboard. Breakpoints
are 600px (mobile type and 44px targets), 620px (nav density), 640px (console to
two columns), 720px (dialog to two columns), 860px (hero collapse) and 900px
(laid spreads). Notched phones get `env(safe-area-inset-*)` padding on the nav
and wrap. An `?embed` query string hides everything but the reading bench and
makes the body transparent. Print rules strip every control and lay the gallery
out four across on white.

## Elevation & Depth

**This system has no ambient elevation and no glow.** Depth comes from three
physical facts: a card is a sheet of paper lying on another sheet of paper, the
plate mark is pressed into that sheet, and the figure window is a different
paper from the ground around it.

Drop shadows exist only where a physical card casts one, and they are warm — all
of them are transparencies of `rgba(74,55,38,…)`, the colour of a shadow on rag
paper, never a neutral black. A card face carries `0 14px 34px / 0.30`; the hero
plate carries a two-stop `0 10px 26px / 0.26` plus `0 2px 5px / 0.16`; a gallery
card lifts from `0 10px 24px / 0.26` to `0 18px 34px / 0.38` and `translateY(-5px)`
on hover; the dialog's art sits on `0 18px 40px / 0.34`.

Inside a card, depth is engraved rather than cast. Two concentric plate-mark
rectangles (1.1 units at 0.30 opacity, then 0.5 units at 0.15) mark where the
copper bit the paper. The figure window is filled with the run's `paper` colour,
distinct from the `bg2` plate ground, and is closed with a 0.9-unit ink stroke at
0.55 opacity. Tone over the whole window is a 5×5 hatch pattern rotated 38°,
0.4-unit ink lines at 0.13 opacity — tone by hatching, never by flat fill.

### Shadow Vocabulary
- **Laid card** (`box-shadow: 0 14px 34px rgba(74,55,38,.30)`): A card face in a spread.
- **Hero plate** (`box-shadow: 0 10px 26px rgba(74,55,38,.26), 0 2px 5px rgba(74,55,38,.16)`): The lead plate, with a contact shadow.
- **Gallery rest** (`box-shadow: 0 10px 24px rgba(74,55,38,.26)`): A Codex thumbnail at rest.
- **Gallery lift** (`box-shadow: 0 18px 34px rgba(74,55,38,.38)`): The same thumbnail on hover, with `translateY(-5px)`.
- **Dialog art** (`box-shadow: 0 18px 40px rgba(74,55,38,.34)`): The enlarged plate in the Codex dialog.

### Named Rules

**The Warm Shadow Rule.** Every shadow in this system is
`rgba(74,55,38,…)`. A neutral or black shadow reads as a screen UI; a warm brown
one reads as paper on paper. There is no `rgba(0,0,0,…)` shadow anywhere.

**The No-Emitted-Light Rule.** No `box-shadow` is used as a glow, no
`filter: drop-shadow` tints an element, no element is brighter than its
substrate. If an effect would vanish in CMYK, it cannot carry structure or
meaning. This rule outranks every visual preference in the system.

## Shapes

Corners are nearly square. The sheet and every card face take a 3px radius —
enough to read as a trimmed card, not enough to read as a UI chip. Buttons,
tabs, inputs and card faces are all 3px; the console and report panels are 6px;
the dialog is 10px. Only chips and the modal's keyword tags are fully round
(99px), where the pill shape marks them as removable labels rather than
structure.

The system's real form language is the **rule and the plate mark**, not the box.
Separation is almost always a 1px `{colors.rule-ink}` hairline or, inside a
card, an ink line at 0.7 units and 0.45 opacity. The report's list items are
marked with a 2px left rule rather than a card. Nested plate marks — a heavier
outer rectangle and a lighter inner one, both inset from the trim — give every
card its depth without a single border radius change.

Inside the art window the geometry is engraved: strokes carry form, hatch
patterns carry tone, and a flat fill under a thin outline is the failure state.
One constant, `INK = 1.55`, multiplies every stroke width in every motif
helper (`S`, `S1`, `S2`, `line`), so the whole deck keeps one hand. These motifs
were originally drawn as thin neon on black, where a hairline reads because it
emits; printed as ink on paper a hairline disappears and the plate looks like
clip art, so every stroke is bitten deeper at a single point of control.

### Named Rules

**The Single-Hand Rule.** Line weight is set once. Change `INK` and the whole
deck changes together; set a stroke width directly and that motif leaves the
atlas.

**The Rule-Not-Box Rule.** Prefer a hairline rule to a container. If a group
needs separating, draw a line; reach for a bordered panel only when it holds a
form.

## Components

### Buttons
- **Shape:** Nearly square (3px radius), uppercase label type at 0.7rem with 0.1em tracking.
- **Primary** (`button-primary`): Solid deep ink gold (`{colors.ink-solid}`) with
  paper-relief type, 0.62rem × 1.15rem. Hover bites deeper
  (`{colors.ink-solid-deep}`). This is the draw action, sitting directly under
  the console as a letterpress rule-and-caps control.
- **Ghost** (`button-ghost`): Transparent on the sheet, struck-gold type, 1px
  ink border at 0.4 alpha. Hover fills with an 8% ink wash and the border goes
  gold. The default control; most buttons in the surface are this.
- **Install** (`button-install`): Oxblood fill, field-paper type. The one place
  oxblood is used as a surface. A three-cycle scale pulse draws the eye once,
  suppressed entirely under `prefers-reduced-motion`.
- **Disabled:** 0.4 opacity, `not-allowed`.
- **Mobile:** 44px minimum height, 0.95rem type, 0.75rem gaps.

### Chips
- **Style:** Fully round (99px), transparent, 1px rule-ink border, 0.69rem
  uppercase label in printed-lighter ink. A `small` child drops a lowercase
  second line at 0.8rem and 55% opacity for the spread's traditional name.
- **State:** `aria-pressed="true"` fills with a 12% ink wash and turns both
  border and type struck gold. Hover only deepens the border.
- Used for spread selection (which reads as a plate index, not a dropdown) and
  Codex filters.

### Cards / Containers
- **The console:** 6px radius, a 1px rule-ink border, and a vertical
  `linear-gradient(180deg, #f0e8d9, #e9dfcc)` ground — the sheet catching light
  across a panel. One column, two above 640px, with the button row spanning.
- **The report:** 6px radius, 1px rule-ink border, a 3.5% ink wash ground
  (`{colors.wash-ink}`), 1.4rem padding. Entries are separated by a 2px left
  rule, not by sub-cards.
- **The dialog:** 10px radius, plate-ground fill, a warm backdrop
  (`rgba(60,44,30,.55)`), `min(920px, 94vw)` wide, two columns above 720px.
- **Card faces:** 3px radius, `overflow: hidden`, `backface-visibility: hidden`.

### Inputs / Fields
- **Style:** Field-paper ground, 1px ink border at 28% alpha, 3px radius,
  0.6rem × 0.7rem, EB Garamond at 0.85rem. Labels are struck-gold uppercase
  labels above.
- **Focus:** The border turns struck gold and the native outline is removed —
  the only focus treatment that does not use the global oxblood ring.
- **Mobile:** 16px type and 44px minimum height, so iOS does not zoom on focus.

### Navigation
- Sticky, plate-ground at 94% opacity with a 1px rule-ink bottom border.
  The logo is Bodoni Moda 700 at 1rem in struck gold with 0.08em tracking; links
  are 0.72rem uppercase EB Garamond in printed-lighter ink, going struck gold on
  hover. Optional links are dropped below 620px.
- **Tabs** are the in-page navigation: 0.7rem uppercase with 0.14em tracking, 3px
  radius, transparent with a rule-ink border; the selected tab fills solid deep
  ink gold with paper-relief type at weight 700.

### The Card Plate (signature)

A 320 × 549 SVG — 7:12, the proportion of a 70 × 120mm card — assembled in a fixed order, every
element a printable mark:

1. **The sheet.** `bg2` fill with a 3px radius, edged with a 1.2-unit `bg` stroke.
2. **The plate mark.** Two inset rectangles, 1.1 units at 0.30 opacity and 0.5
   units at 0.15, where the copper bit the paper.
3. **The head.** Plate number left (Bodoni 17, tracked 1.5), series right (EB
   Garamond 11, tracked 2.6, uppercase, 0.72 opacity), closed by a 0.7-unit rule
   at 0.45 opacity.
4. **The figure window.** 276 × 345 at (22, 56), filled with the run's `paper`.
   That is exactly 4:5, which is both what the image generators return when
   asked for this shape and what `scripts/import-art.mjs` crops to, so imported
   art loses nothing.
   Inside it, clipped: the struck gold halo (a radial band, zero-opacity at
   centre and edge, 0.30 at 0.74 radius) behind two thin gold rings at radius 57
   and 61.5; then the motif art; then the 38° hatch tone. Closed with a 0.9-unit
   ink stroke at 0.55 opacity. On a mutated plate the off-register note sits
   inside the window at its foot, because it is a note about the plate.
5. **The caption block.** A rule, then the card name in letterpress Bodoni caps
   (22 units, 18 and two lines when it wraps), then the three keywords on one
   centred line parted by U+223E. Nothing else. The Rider–Waite original, the
   lot number and the print-run name were all printed here once and have all
   been taken off: a concordance belongs beside a deck rather than on it, and
   press bookkeeping does not belong on the face of a reading card.

**The mutation treatment.** A mutation is a press fault, never a screen glitch:
the whole head-and-window group is re-struck 1.6–3.2 units right and 0.8–2.2
units up in `a2` at 0.34 opacity, so the plate ghosts, and the words
`off register` are set in italic 10-unit type at the top right.

### The Card Verso

The back of an atlas sheet: horizontal laid lines every 9 units at 5–10%
opacity, nested plate marks, binder's rules at y=190 and y=332, `WETWARE` and
`ARCANA` in Bodoni 700 at 17 units tracked 5, and an empty struck nimbus at the
centre — two rings plus 36 rays in `a1`, every third ray longer — waiting for
whoever is drawn into it. The passage code and run name are set in italic below.

### The Browser's Own Surfaces

The surfaces a browser draws for you ship with defaults that belong to no design
system, and on a sheet of paper a blue selection is the giveaway. All of them are
set in ink: `::selection` is a 34% gold-ornament wash keeping bistre type;
`accent-color` is struck gold; `caret-color` is oxblood; the scrollbar is an ink
thumb at 38% on a sheet-in-shadow track, 11px, square, with a 3px track-coloured
border; `:focus-visible` is a 2px oxblood outline at 3px offset; link underlines
are 1px at 0.18em offset in oxblood at 50%; and measurement type carries
`font-variant-numeric: tabular-nums`.

### Motion

One clock, and a card telegraphs its change before it commits. The deal runs
**inoculate → bloom → grow**: a droplet falls into the empty slot over 0.52s on
`cubic-bezier(.6,0,.9,.5)`, a colony blooms where it lands over 0.8s on
`cubic-bezier(.1,.7,.3,1)` starting 0.4s in, and the card grows out of the bloom
over 0.74s on `cubic-bezier(.16,.9,.3,1.06)`. A `--d` custom property staggers
each slot across the spread. On reveal the card turns through its own real depth
— `rotateY(180deg)` over 0.7s on `cubic-bezier(.2,.8,.25,1)` with
`transform-style: preserve-3d` — never a cross-fade in opacity. A
gel-electrophoresis scan line then runs down the face over 0.95s. Under
`prefers-reduced-motion: reduce` the flip transition is removed, the droplet,
bloom and scan are set to `display: none`, and the deal degrades to a 0.3s fade.

## Do's and Don'ts

### Do:
- **Do** read the custom property's *value*, never its name. `--cyan` is struck
  gold, `--pink` is vermilion, `--purple` is verdigris, `--dark*` are papers.
- **Do** name the pigment before adding a colour. If it cannot be mixed by a
  press and printed CMYK, it is not a token here.
- **Do** change line weight through the single `INK = 1.55` constant, so the
  whole deck keeps one hand.
- **Do** keep every mark of type on a card at 10 SVG units or larger — the 6pt
  print floor at 70mm card width.
- **Do** carry tone with clipped hatch patterns and form with strokes. A flat
  fill under a thin outline is the failure state.
- **Do** use a hairline rule or a plate mark where another system would use a
  box or a border radius.
- **Do** keep shadows warm (`rgba(74,55,38,…)`) and only where a physical card
  would cast one.
- **Do** build the halo as a band that is zero-opacity at its centre and its
  edge, so it reads as struck into the plate.
- **Do** give every card box `aspect-ratio: 320/549`, the card's real proportion.
- **Do** theme the browser's own surfaces — selection, caret, accent, scrollbar,
  focus ring, underline offset, tabular numerals — in ink.
- **Do** let a seed change palette, mutation and defect only. The archetypes and
  their meanings are fixed.

### Don't:
- **Don't** introduce anything that depends on emitted light: no glow, no
  luminosity, no screen or lighten blending, no neon. This outranks every other
  visual preference.
- **Don't** use a neutral or black shadow. There is no `rgba(0,0,0,…)` shadow in
  this system.
- **Don't** add a third type family, a monospace face, or a system display face.
  Bodoni Moda titles, EB Garamond everything else.
- **Don't** load type over the network. Both faces are self-hosted in
  `assets/fonts/` so a reading never waits and the installed app carries its own
  lettering.
- **Don't** set a stroke width directly in a motif; multiply through `INK`.
- **Don't** let card identity rest on colour alone — the same card appears across
  eight seeded print runs and will be printed. The plate number, the title, and
  the lettered key carry identity.
- **Don't** add a new `--`-prefixed colour under one of the inherited terminal
  names. Add an honestly-named property instead.
- **Don't** render a defect as a digital artifact. A mutation is a second strike
  off register, with ghosting and a printed notice.
- **Don't** add a kicker, eyebrow, or small uppercase label above a heading as a
  system pattern. Two survive in the Codex dialog as a carried defect, not as
  house style.
- **Don't** reintroduce a glowing border, a neon accent, or a monospace barcode
  footer. The cyan-on-near-black terminal world was replaced wholesale.
