---
version: 1
slug: "tarot-html"
primary_target: "tarot.html"
related_targets: []
---

Scope: `tarot.html` — the Wetware Arcana deck surface: the card itself, the
spread table, the draw interaction, and the Codex. Visitor mode: Experience.

Audience: people who actually read tarot and want a deck whose world is
biotechnology. The job is a reading, not a demo — real spreads, reversals,
repeat use. Constraint that outranks every visual preference: **a physical
printed deck is the goal**, so nothing structural may depend on emitted light,
colour must survive CMYK, and a card must hold at ~70×120mm. Offline and
no-build-step are binding; the procedural fallback and the single-file rule are
not.

Unresolved: whether the 78 cards end up fully painted or keep procedural art;
the clothing and framing clauses for generated figures; no print quote,
manufacturer, or launch date exists and none may be invented.

## Direction contract

THESIS: The anatomical atlas plate already does what this deck needs — it draws
the opened body as revelation, stands it in a landscape like a saint, and
letters a key beside it. Every card is one plate. The halo is the atlas's own
engraved burst marking the thing being revealed, never an ornament laid on top.
This refuses the near-black lab terminal with a neon accent that it replaces,
and refuses the cream-parchment occult revival sitting on the other side of it.

OWN-WORLD: Warm laid rag paper (#EDE4D3) with visible tooth and deckle as the
real substrate, never a background colour. Bistre engraving ink (#3A2A1E) as the
only line. Burnished gold (#B08235) struck, not glowing. Oxblood (#7A2222) and
verdigris (#4A6B5C) as translucent washes sitting inside the lines. Strokes
carry form, SVG hatch patterns clipped per shape carry tone; a flat fill under a
thin outline is the failure state. Letterpress roman caps for titles, vermilion
key letters set on the figure where the biology is named. Rules and plate marks
rather than glowing borders.

STORY: The reader sees a plate, not a UI. They understand immediately that the
biology is the argument, not decoration — the key letters name real structures
on a body posed as a saint. They lay a spread, sit with one card, turn it for
its reversal, and come back to the deck because the cards reward looking.

FIRST VIEWPORT: One card at plate scale, centred, filling the height, on the
paper ground. Engraved figure in contrapposto; struck gold ring behind the head;
vermilion key letters on the body. Below the image, on the paper itself:
letterpress title, Roman numeral and the Rider–Waite original set small. The
draw action sits directly under the plate as a letterpress rule-and-caps
control, unmistakable and in the world's own vocabulary. Spread selection reads
as a plate index, not a dropdown.

FORM: The Anatomical Atlas Plate — candidate 3 of seven grounded directions
(Byzantine icon panel, Mucha panel, atlas plate, apothecary label, Haeckel
chromolithograph, reliquary metalwork, illuminated herbal), assigned by the
roll. seed:93429084105bc02d

Raises, each named for the hand it beat:
- from Soundsystem Dance Poster: ink laid heavy enough to bleed into the stock;
  the substrate is visible and the ink behaves physically.
- from Fletcher Wit Poster: one unmistakable idea per plate, readable at
  thumbnail before any detail resolves.
- from Nixie Laboratory Counter: a card turns through its own real depth, recto
  to verso, never a cross-fade in opacity.
- from Algorave Source Floor: the whole spread runs on one clock, and a card
  telegraphs its change before it commits.

FINISH: unreviewed and undocumented is unfinished; this build ends with the
finish review, the verdict, DESIGN.md, and every shipping raster carrying its
provenance
