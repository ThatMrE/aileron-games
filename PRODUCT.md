# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who actually read tarot, and who want a deck whose world is biotechnology
rather than medieval European symbolism. They use the real spreads, read
reversals, and come back to the deck repeatedly.

The job is a reading, not a demo. Success is the deck surviving repeat use as a
reading tool — the cards have to stay legible, distinguishable at a glance, and
worth sitting with.

Aileron Games' site visitors meet the deck too, since it ships alongside eight
other games at aileron.games, but they are not who it is designed for.

## Product Purpose

Wetware Arcana is a biopunk tarot deck. It keeps the whole Rider–Waite skeleton
— 22 major arcana, four suits of fourteen — and re-cultures every card in a wet
lab. The Magician splices. Death is Apoptosis. The suits are Plasmids, Flasks,
Pipettes and Colonies.

The archetypes are fixed and are not randomised. The deck has one palette.
A seed string changes the *print run*: its strain name, its lot and its
passage number, and the procedural art on any card without a painted plate.

## Positioning

The substitution is argued, not decorative: each biotech referent is chosen
because it genuinely carries the card's meaning. Apoptosis is a better Death
card than Death — the organism chooses it, executes it tidily, and recycles the
parts. A deck that merely painted lab equipment over Rider–Waite could not
truthfully claim this.

## Operating Context

- Read in a browser, and as an installed PWA used offline.
- 14 spreads are implemented, from single-card draws to the Celtic Cross.
- Cards are drawn, flipped, and read upright or reversed; a Codex lists the
  full deck with both meanings.
- A spread can also be built by hand: choose the card and the orientation for
  each position rather than dealing one.
- A seed string is shareable, so two people can draw from the same print run.
  A link now carries the bench as well — the spread, the card in each
  position and which way up — so a particular reading can be sent to someone,
  dealt or built.
- `tarot-plates.html` is the whole deck on one page, each plate beside its own
  upright and reversed meanings.

## Capabilities and Constraints

**Destination: a physical printed deck is the goal.** This is a binding design
constraint, not an aspiration:

- Colour must survive CMYK. Effects that exist only in emitted light — glow,
  luminosity, screen blending, neon — cannot carry structure or meaning.
- Cards must stay legible at roughly 70×120mm.
- Layouts need bleed and safe margins.

**Binding technical constraints:**

- Works fully offline once installed. Anything a card needs is precached.
- No build step. `netlify.toml` is `publish = "."`; files ship as authored.

**Explicitly no longer binding** (confirmed with the user, previously promised
in `docs/tarot-design.md`):

- The procedural seed-only fallback is not required to survive. All 78 cards
  render procedurally today and 2 are painted; the deck may become fully
  painted.
- `tarot.html` is not required to remain a single self-contained file. It
  already depends on `tarot-sw.js` and `assets/tarot/`.

**Terminology** (deck-specific, must be preserved): arcana, strain, print run,
passage, lot. Suits are Plasmids (Wands), Flasks (Cups),
Pipettes (Swords), Colonies (Coins). Court ranks are Aliquot, Kinesis,
Quorum, Ferment.

## Brand Commitments

- The deck is named Wetware Arcana and ships under Aileron Games, "a small,
  unapologetically nerdy studio making scientific games and novel interfaces."
- Every Aileron game turns a scientific concept into a mechanic, so the player
  learns it by playing rather than by studying.
- The biotech names for all 78 cards are fixed and documented in
  `docs/tarot-design.md`.

## Evidence on Hand

- `tarot.html` — the working deck: 78 cards, 14 spreads, a hand-built spread
  mode, shareable spread links, Codex, seeded generation, export.
- `docs/tarot-design.md` — the full card list and the reasoning behind each
  substitution.
- `docs/tarot-art-prompts.md` — 78 written art briefs, one per card.
- `assets/tarot/` — all 78 painted plates, stored at 1024x1280 for 431 DPI
  across the 60mm art window. The art direction is settled: one closed palette
  per card, checked by `scripts/check-art-style.mjs`.
- `assets/tarot/book/` — the same plates downsampled for the web page.
- A 97-pin reference board supplied by the user, "Halos — Deification of
  Humans."

There is no print quote, no manufacturer, no launch date, and no audience data.
Future work must not invent them.

## Product Principles

1. **The reading is the product.** Anything that helps someone sit with a card
   and read it beats anything that merely impresses on first sight.
2. **The biology has to earn the card.** Every substitution is argued from the
   archetype's meaning, never decorated onto it.
3. **Design for ink, show in light.** Screen is where the deck lives today and
   print is where it is going; nothing structural may depend on emitted light.
4. **The seed changes the print run, never the meaning.** Randomness touches
   the strain's paperwork and the procedural art — never which card means what.
5. **Offline is not a feature, it is the baseline.** A reading must not require
   a network.

## Accessibility & Inclusion

No product-specific standard has been established with the user. The deck is
read as a visual artifact; card identity must not rest on colour alone, since
the same card appears across multiple seeded palettes and will also be printed.
