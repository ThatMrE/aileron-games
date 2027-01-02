/* Art direction and major-arcana scenes for the Wetware Arcana deck.
 *
 * Rewritten against reports/Apotheosis imagery and tarot grammar.md. The
 * short version of what that research changed:
 *
 *   - Apotheosis was never carried by light. Five of the six devices that
 *     make an image read as rising are pure drawing. Radiance only ever
 *     marked status. So no card relies on glow, and every card names one
 *     ascent device explicitly.
 *   - A near-black ground costs too much ink to be a house background.
 *     Dark areas want 150-250% total coverage and presses run darker than
 *     the file. The deepest build in the deck is reserved for the mandorla
 *     cores of three cards; everything else sits on metal leaf or paper.
 *   - The halo is a typed device, not decoration. Its grade says what the
 *     figure is, and the cruciform nimbus is withheld from the whole deck
 *     because no figure here is entitled to the name of God.
 *   - Grounds encode class, after Visconti-Sforza: metal means a person,
 *     paper means a count of objects.
 *
 * Keyed by the deck's own card ids, which scripts/lib/deck.mjs reads out of
 * tarot.html. A key here that is not a real card fails the build.
 */

/** The contract every one of the 78 inherits, verbatim. */
export const STYLE = [
  /* Rewritten against ASD-STE100 (strict): short imperative sentences, active
     voice, one instruction per sentence, no semicolons. The rationale that used
     to sit in this text - why black costs on press, what default the deck is
     avoiding - was written for whoever maintains this file, and a generator
     cannot act on it, so it moved into these comments where it belongs.
     Every hex value, count, budget and check procedure is preserved verbatim. */

  // The window is 4:5. An earlier 2:3 assumption cropped a sixth off the top
  // and bottom and silently ate M1's lemniscate and M16's lightning bolt. The
  // generators return 4:5 for this shape, so the import now crops nothing.
  // If ART_W/ART_H ever change, change this with them.
  'Draw a flat vector illustration. This is the interior art of a tarot card, not the card itself.',
  'Use portrait format, aspect ratio 4:5. The art fills the whole image and bleeds off all four edges.',
  'Keep essential detail away from the top and bottom edges, because trimming removes them.',
  'Draw NO border, NO frame, NO panel, NO outline, NO inner rule, NO corner ornament and NO rounded corner.',
  'THERE IS NO LINE RUNNING ROUND THE EDGE OF THIS PICTURE. Do not draw a contour, rule or band inset from the edges.',
  'The scene runs off all four sides and is cut by them.',
  'The edge of the image cuts the scene. Nothing contains it.',
  'Draw no title plate, no caption, no lettering and no numeral.',

  'Use Byzantine icon logic in modern vector. Space is flat and hierarchical.',
  'Use no perspective and no vanishing point. Scale shows importance, not distance.',
  'Draw an important figure larger. Draw a carrier larger than what it carries.',

  'NO EMITTED LIGHT. Draw no glow, no bloom, no rim light and no backlight.',
  'Draw no haze, no soft focus, no lens flare, no gradient background and no cast shadow.',
  'Draw every effect as a flat shape or as a line. THE SKY AND THE EMPTY GROUND BEHIND ARE ONE FLAT TONE. Where the card shows open sky, open air or an empty field behind the figure, fill it with a SINGLE flat colour that is the same value at the top of the card as at the bottom. Do not darken it toward the top. Do not lighten it toward the horizon. Do not let it fade, soften or graduate anywhere. If that emptiness needs interest, put a drawn motif on it, not a change of tone. THIS IS NOT A LICENCE TO LEAVE THE BACKGROUND EMPTY OR TO PULL THE PICTURE IN. That flat tone still carries its drawn motif, and it still runs off all four edges of the image with no margin and no band of bare paper round it. Flat means one even tone, not blank, and not smaller.',
  'To show shine, draw one of these three: a burst of hard-edged wedges, an area of bare ground',
  'colour, or hatching that thins toward the subject.',

  /* This used to say the ground was the lightest value on the card. That held
     while every ground was a pale ivory, and stopped holding the moment the
     trumps moved onto a mid-tone bole, where flesh and linen are lighter than
     the field. The rule that was always meant is simply: nothing is pure white. */
  'NO PART OF ANY CARD IS PURE WHITE. For a light value, use a TINTED off-white: warm ivory, cream',
  'or pale grey. Never use #FFFFFF. Never use a value near #FFFFFF.',
  'This applies to every highlight, and to linen, glass, paper, water, sky and the white of an eye.',
  'To reserve an area, leave the card\'s own GROUND COLOUR bare. Do not leave blank white.',
  'Draw white parallel-line highlights as thin lines over colour, not as open fields of white.',
  'Where the ground is darker than the highlights, still tint the lights. Draw them as flat steps.',

  'FLESH. Start from an olive green-earth underlayer. Build the highlights in flat steps toward the',
  'centre of each form. Leave the edges dark. Finish with fine white parallel lines.',
  'Add light. Do not subtract it. The face has no external light source.',

  'GOLD IS A HIGHLIGHT, NOT A FIELD. Gold leaf is exactly #C8A64B. Use it sparingly.',
  'Use gold only on worked and raised passages: rays and bursts, crowns and diadems, incised diapering,',
  'burnish marks, vessel rims, hems and braid, lettering on a book, throne tooling, small instruments.',
  'Gold is never the background. Gold is never a whole garment, a whole sky, or a flat sheet behind the figure.',
  'About a tenth of a trump carries gold. A fifth is the ceiling. On the four suits, use less. KEEP GOLD TO A FEW SEPARATE PASSAGES. Use four or fewer gold areas on one card. A card whose architecture, drapery and ornament are all gold is over the limit. When in doubt, paint the passage in the pigments of the card itself. Keep the gold for the smaller ornament.',
  'Gold is never reflective. Draw it flat. Show the red-brown bole at its worn edges and abrasion points.',
  'Add incised lines, diapering and circular burnish marks as line.',
  'Where you model gold, step through four flat tones inside a small shape. Never use a soft ramp.',

  'COLOUR AND CONTOUR. Colour is flat and saturated under a heavy dark contour.',
  'Draw fine lines, hairlines and contours in solid black. Build large dark areas separately and deeper.',
  'Never draw a black line on a black field.',
  'On a dark passage, take the contour from the gold or from the bare ground colour.',

  // The press cost is the reason for this rule, but a generator cannot act on
  // a reason. Flat black over a large area is expensive ink and it drowns the
  // colour the deck is built on. Naming objects to fill with black overshot
  // once already and put the trumps at a 20.6% mean, so name the budget only.
  'BLACK IS SPARING. Black belongs to the contour and to small accents: a hem band, a shoe, a vessel',
  'mouth, a mass of hair. Black is the card\'s punctuation, not its substance.',
  'Do not fill large areas with solid black. Do not lay a whole robe, a whole sky, a whole floor or a',
  'whole throne in flat black.',
  'Aim for about a twentieth of the picture in true black. Treat a tenth as the ceiling. BLACK ALSO HAS A FLOOR. A card with black only in its hairlines is wrong. Put at least one definite painted shape of true black on every card. TRUE BLACK IS EXACTLY #000000. It is not a dark brown, a deep grey or a near-black. IT CARRIES NO WARMTH AT ALL: its red, its green and its blue are equal, and all three are at zero. This ground is a warm red-brown and it will pull every dark on the card toward brown, so the black has to be placed against that pull rather than mixed from it. A very dark brown is not black however dark it looks. The black shape is the coldest and the darkest thing on the card. Every other colour here is given a hex value and this one is no different. Use a mass of hair, a boot, a glove, a vessel mouth or a hem band. Keep a fiftieth of the picture as the minimum. MAKE THAT SHAPE AT LEAST AS LARGE AS THE HEAD OF THE FIGURE ON THE CARD. A fraction is hard to judge, so use that size instead. Where the card shows no person at all, make it at least a fifth of the whole picture wide instead. If no black shape on the card is that large, paint one before you finish.',
  'To go dark, first use the deep end of the card\'s own pigments: a deep bole red, a deep azurite, a',
  'deep green earth. Keep true black for the line work and the accents.',

  'The silhouette must read at thumbnail size, before any detail resolves.',
  'The card is emphatically one way up, so that turning it over reads as a reversal.',
  'Draw stylised anatomy with clinical restraint. Keep it reverent and iconic.',
  'Never draw gore. Never draw photographically. All figures are clothed.',

  // The failure mode is one handsome young face reused across 78 cards.
  'THE PEOPLE ARE VARIED. Across this deck the figures differ as real people do.',
  'They differ in age, from the young to the genuinely old. They differ in build, from slight to broad.',
  'They differ in skin tone across the full human range.',
  'They differ in hair, from tightly coiled to straight, and from black through to white.',
  'They differ in face shape, nose, brow and jaw.',
  'Men, women and androgynous figures all appear.',
  'Beards, spectacles, lined faces, stooped shoulders and grey hair are all welcome.',
  'Within one card, do not draw the figures as copies of one another.',
  'TEST THE FACES LIKE THIS. Cover everything but the heads and compare them in pairs.',
  'Any two figures on one card must differ in at least THREE of these five:',
  'hair colour, hair texture or cut, face shape, nose, and apparent age.',
  'Two heads that differ only in the direction they are turned are ONE PERSON DRAWN TWICE,',
  'and that card is wrong however well it is drawn.',
  'A retinue, an honour guard, a crowd or a row of attendants is where this fails most often.',
  'Matching CLOTHES are correct there. Matching FACES are not.',
  'The one exception is a card that asks for a rank of identical figures.',
  'Give each card\'s people their own faces. Do not reuse one face across the deck.',

  /* Stated abstractly, this rule did not land: the Splicer's helix came back
     with its front ribbon running the wrong way, and the Justice balance drew
     its helices as stacked lens shapes with no over-and-under at all, which
     leaves handedness undefined rather than merely wrong. So it now says what
     to DRAW and how to CHECK it, instead of only naming the property. */
  'DNA HANDEDNESS. Every double helix, coil, supercoil, plasmid loop and nucleic-acid strand in this',
  'deck is RIGHT-HANDED B-form DNA. Draw this. Do not imply it.',
  'FIRST, EVERY CROSSING HAS A FRONT AND A BACK.',
  'Where the two backbones cross, draw one ribbon unbroken and continuous in front.',
  'Interrupt the other ribbon behind it with a clean gap, and close its contour on each side.',
  'Do not draw a helix as a row of stacked lens or almond shapes.',
  'Do not draw two ribbons that meet at a pinch with neither one passing over the other.',
  'Those carry no handedness at all. Draw the over-and-under at every single crossing.',
  'SECOND, THE FRONT RIBBON ALWAYS LEANS THE SAME WAY.',
  'Held upright, the ribbon in front rises from LOWER-LEFT to UPPER-RIGHT.',
  'It lies along the stroke of a forward slash "/". The ribbon behind it lies along "\\".',
  'To check a crossing: follow the unbroken ribbon upward from the point where it covers the other.',
  'It must travel toward the RIGHT edge of the card.',
  'If it travels toward the LEFT edge, the helix is left-handed. That is a factual error. Mirror it.',
  'This holds at every crossing and on every card. The strand colours do not change it.',
  'The lean of the helix as a whole does not change it.',
  'WHERE A HELIX LIES ACROSS THE CARD rather than standing upright, turn the card in your mind until its axis runs up and down, and then apply this same test.',
  'A helix on its side that is drawn correctly shows its front ribbon along the backslash instead, because turning it upright swings that stroke round to the forward slash. PUT PLAINLY, WITH NO TURNING NEEDED: on a helix whose axis runs left to right across the card, the unbroken front ribbon at every crossing runs DOWNHILL from left to right. Follow it from the crossing toward the RIGHT edge of the card and it must DESCEND. If it climbs toward the right edge, the helix is left-handed and is wrong, and you mirror it.',
  'Where a loop closes into a ring, twist its supercoiling the same right-handed way.',
  'Apply the same over-and-under rule where the ring crosses itself. PUT THE RING PLAINLY TOO: look at the LEFT-HAND SIDE of the ring, where its two strands run up and down the card. The unbroken front ribbon there runs from LOWER-LEFT to UPPER-RIGHT, on the forward slash, exactly as on an upright helix. If the front ribbon on the left of the ring runs from upper-left to lower-right instead, the whole ring is left-handed and is wrong, however carefully the over-and-under is drawn. A ring built by repeating one motif round a circle will come out left-handed on one side, so check the left side and redraw from there. SYMMETRY DOES NOT MIRROR A HELIX. Where the same ornament appears on both sides of the card - two panels of a throne, two columns, two borders, two robes, two facing figures - draw the helix on each side RIGHT-HANDED on its own terms. NEVER MIRROR ONE SIDE TO MAKE THE OTHER. Mirroring reverses handedness, so a card that is otherwise perfectly symmetrical comes back with one correct helix and one left-handed one, and the wrong one is always the reflected copy. Both sides carry the front ribbon on the forward slash, even though that makes the two sides not quite mirror images of each other. CHECK THIS BEFORE YOU FINISH: find every helix on the card, left side and right side alike, and test each one on its own. THE TWO COPIES MUST LOOK IDENTICAL TO EACH OTHER, NOT REVERSED - the helix on the left of the card and the helix on the right of the card both lean the same way, both with the front ribbon on the forward slash. If laying one over the other would need a flip to make them match, one of them is wrong. Redraw it so that sliding one across the card lands it exactly on the other.',

  'ORNAMENT IS BIOLOGY. An icon decorates every surface. Here the decoration is living material.',
  'Gold diapering is a hexagonal membrane lattice.',
  'A robe hem is a bacterial colony border with a scalloped edge.',
  'A throne is grown, not carved, in bone, chitin and cartilage.',
  'A column is a stack of vertebrae or a bundle of fibres.',
  'Where an icon would use a vine scroll, draw branching vasculature or fungal hyphae.',

  'MATERIALS. Use no stone, no timber and no masonry.',
  'Surfaces are membrane, chitin, cartilage, bone, set agar, hydrogel, culture medium and glass.',
  'Architecture is grown, not built. Domes are culture vessels. Towers are bioreactor columns.',
  'Walls are membranes with visible pores.',

  'WETNESS, DRAWN FLAT. Liquid is everywhere. Never draw gloss or highlight on it.',
  'Draw liquid as a hard-edged meniscus line, as a row of beaded droplets with a dark contour, as a',
  'flat spill with a scalloped edge, or as a turbid field of small colony dots.',
  'A wet surface is a shape, not a shine.',

  'THE BODY IS OPEN. Figures show their biology plainly and without distress.',
  'Draw fine branching vasculature over the skin as line, a cannula in the forearm, a transparent port',
  'in the chest, or a colony growing at the shoulder.',
  'Gloves, sterile masks and aprons are ordinary dress here, not costume.'
].join(' ');

/* ---- ground classes. Metal means a person, paper means a count. ---- */
/* One exact ground per suit and per arcana. Pinned because P5, F1 and T5 came
 * back on pure white while their suits sat on cream, and on press a white card
 * next to a cream one reads as a different stock. All four suit grounds stay
 * under 18% saturation, so check-art-style.mjs treats them as neutral and the
 * hue bands are unaffected. */
export const SUIT_GROUND = {
  plasmids: { tint: 'warm ivory with a faint red-earth cast', hex: '#F3E6D2' },
  flasks:   { tint: 'cool pale ivory with a faint blue-grey cast', hex: '#E7EBEA' },
  pipettes: { tint: 'pale green-earth ivory', hex: '#E6E8DA' },
  colonies: { tint: 'soft green-cream', hex: '#EDEEDA' }
};

export const GROUND = {
  /* The trumps used to sit on a full-bleed gold field, and it measured 67% of
     the plate on average across the 22 - M9 reached 86%. Gold that covers two
     thirds of a card is no longer a highlight, it is the paper. So the ground
     is now the BOLE, the red-brown that was always underneath the leaf, and
     the gold survives where real worn gilding survives: in the ornament and
     the raised work. The material story is unchanged, only which layer shows. */
  bole: 'Bole ground: a flat pale warm sand field at exactly #D1B78F filling the picture edge to edge, ' +
        'with a deeper sand at #8F7A66 showing at the worn edges, the abrasion points and the rubbed ' +
        'hollows, and incised lines and diapering drawn across it. This exact pair of values is the ' +
        'ground on every trump: no gradient, no vignette, no second ground colour, and no lightening ' +
        'toward the centre. THE GROUND IS NOT GOLD. This card is NOT a gold-ground icon and the field ' +
        'behind the figure is NOT gold, ochre, yellow or brass: it is the pale sand ground, and gold ' +
        'appears only as the leaf described below, in ornament and small raised passages. A trump whose ' +
        'background reads as a sheet of gold is wrong however well it is drawn.',
  paper: 'Paper ground: a flat even field of __TINT__ at exactly __HEX__, filling the picture edge to edge, ' +
         'carrying a small repeating motif — a colony lattice of linked cells — drawn in one flat tone a ' +
         'little darker than the ground itself. This exact ground colour is identical on every ' +
         'card of this suit, numbered and court alike: no gradient, no vignette, no lightening toward the sky or the centre, and no ' +
         'second background colour anywhere. It is NEVER white, never near-white, never pure grey, and ' +
         'never left as blank unprinted paper.'
};

/* ---- the nimbus grades. The grade is the claim the card makes. ---- */
const GOLD_SQUARE =
  'Nimbus: a GOLD LEAF SQUARE behind the head. A flat square panel of tooled gold leaf, set square to the ' +
  'card with its sides parallel to the edges of the picture, large enough that the whole head sits well ' +
  'inside it. It is real leaf: a flat ochre field with warm red-brown bole showing through at its worn ' +
  'edges and abrasion points, incised with fine lines, diapered, and burnished in small circles so the ' +
  'tooling radiates across the panel. THE SQUARE MUST READ AGAINST THE GROUND: a gold square on a gold ' +
  'field disappears, so the panel is bounded by a hard black contour on all four sides and its interior ' +
  'diapering runs at a different scale and angle from the field around it, so the eye sees a distinct ' +
  'square panel and not merely more ground. It is NEVER a disc, never a circle, never a ring or open arc, never ' +
  'rayed, never an unfilled outline, never a mandorla and never dark. Every haloed figure in this deck ' +
  'carries this same gold leaf square, at the same grade, with no variation between cards.';

const GOLD_ROUND =
  'Nimbus: a ROUND disc of filled GOLD behind the head. A plain circular panel of tooled gold leaf, FILLED ' +
  'solid gold rather than left as an outline, incised with fine lines, diapered, and burnished in circles so ' +
  'the tooling radiates from the centre. Warm red-brown bole shows at its worn edge. It is a CIRCLE and never ' +
  'a square, never a rectangle, never a panel with corners, never an unfilled ring or open arc, and never dark.';

export const HALO = {
  none:     'No nimbus at all. This figure makes no claim and carries nothing behind the head.',
  round:    GOLD_ROUND,
  unclosed: GOLD_SQUARE, square:   GOLD_SQUARE, outlined: GOLD_SQUARE, plain: GOLD_SQUARE,
  rayed:    GOLD_SQUARE, mandorla: GOLD_SQUARE, black:    GOLD_SQUARE
};

/* The six ascent devices. A major takes exactly one, never two. */
export const ASCENT = {
  carrier:   'Ascent device: a carrier lifts the figure, drawn larger than what it carries.',
  platform:  'Ascent device: a platform beneath the feet — a plinth, an altar, a ledge — that the figure stands clear of the ground on.',
  undersides:'Ascent device: the undersides and soles of the figure are visible, which reads as rising with no light required.',
  abandoned: 'Ascent device: an abandoned base register along the bottom edge — small witnesses or spent matter left behind below.',
  punctured: 'Ascent device: the frame is punctured, and the figure sits in or beyond the opening.',
  chromatic: 'Ascent device: chromatic altitude — flat horizontal bands in the deck palette are laid OVER the bole ground behind the figure, each band one stage, the highest the lightest. Each band is a single flat colour with a hard edge against the next. They are drawn elements and not the ground itself, they are never a graded wash, and the bole still shows at the margins and between them.'
};

/** Accent pigment per major, from the gold-ground painting palette. */
export const MAJOR_ACCENT = {
  M0:'azurite blue, slightly green-leaning and granular',  M1:'cinnabar vermilion',
  M2:'azurite blue, slightly green-leaning and granular',  M3:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong',
  M4:'azurite blue',                                       M5:'cinnabar vermilion',
  M6:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong',                                    M7:'azurite blue',
  M8:'cinnabar vermilion',                                 M9:'azurite blue',
  M10:'orpiment yellow',                                   M11:'bole red',
  M12:'azurite blue',                                      M13:'orpiment yellow',
  M14:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong',                                   M15:'cinnabar vermilion',
  M16:'cinnabar vermilion',                                M17:'azurite blue',
  M18:'green earth, sickly and desaturated',               M19:'orpiment yellow',
  M20:'orpiment yellow',                                   M21:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong'
};

/** Nimbus grade and ascent device per major. */
export const MAJOR_SPEC = {
  M0:  { halo:'unclosed', ascent:'punctured'  },
  M1:  { halo:'square',   ascent:'platform'   },
  M2:  { halo:'plain',    ascent:'platform'   },
  M3:  { halo:'plain',    ascent:'chromatic'  },
  M4:  { halo:'outlined', ascent:'platform'   },
  M5:  { halo:'outlined', ascent:'abandoned'  },
  M6:  { halo:'rayed',    ascent:'carrier'    },
  M7:  { halo:'outlined', ascent:'carrier'    },
  M8:  { halo:'plain',    ascent:'abandoned'  },
  M9:  { halo:'square',   ascent:'abandoned'  },
  M10: { halo:'rayed',    ascent:'chromatic'  },
  M11: { halo:'outlined', ascent:'platform'   },
  M12: { halo:'square',   ascent:'undersides' },
  M13: { halo:'mandorla', ascent:'abandoned'  },
  M14: { halo:'plain',    ascent:'chromatic'  },
  M15: { halo:'black',    ascent:'platform'   },
  M16: { halo:'none',     ascent:'undersides' },
  M17: { halo:'rayed',    ascent:'chromatic'  },
  M18: { halo:'black',    ascent:'abandoned'  },
  M19: { halo:'plain',    ascent:'chromatic'  },
  M20: { halo:'mandorla', ascent:'carrier'    },
  M21: { halo:'mandorla', ascent:'punctured'  }
};

export const SCENE = {

M0: `A single standing figure, centred and frontal, filling most of the height, in a plain technician's coat
with the collar open. Both arms hang loose and the hands are empty, palms turned forward in the open orans
gesture of someone not yet given anything to hold. At the feet the ground opens into a shallow culture plate
seen flat from above, a perfect circle, entirely empty. The ground runs unbroken to both side edges: there is NO vertical strip, column, ruler, measuring scale,
ladder or band of ticks down the left or right edge of the picture, and nothing stands apart from the scene
along an edge. A small accent-coloured moth rests on the shoulder. The BOLE GROUND is broken open LOW DOWN, at the level of the figure's knees and below, and the figure stands in that opening. The ground behind the head stays whole and unbroken, and nothing at all sits behind the head. THE BLACK OF THIS CARD IS THE BOOTS AND THE BAG: both boots and the open mouth of the sample bag slung at the hip are TRUE BLACK, laid in as flat filled areas with no shading, and together they make one definite black mass rather than a scatter of small marks.`,

M1: `A masked technician stands frontal and still behind a flat bench that runs the full width of the frame,
seen straight on. The right hand is raised holding a single filament of double helix upright like a taper; the
left points down at an open culture plate. Laid out symmetrically on the bench, as a saint's attributes: a
plasmid rod, a flask, a pipette, a colony on set agar. Above the head a lemniscate of double helix is drawn in gold leaf against the bole ground. The bench is a raised plinth, lifting the figure clear of the base of the
card. Two small gold-leaf burnish marks flank the head at head height, struck into the bole ground. They carry no letters, digits or glyphs of any kind. The technician's gloves are TRUE BLACK, and a true black band runs along the front edge of the bench.`,

M2: `A seated figure, frontal and exactly symmetrical, low in the frame, robed with the fabric falling in flat vertical folds. Across the lap, held in both hands, an unrolled strip of messenger RNA drawn as a ribbon of regular ticks, and the strip is CUT: a clean gap opens in the middle of the ribbon where a length has been taken out, and the two remaining ends are drawn back together so the join shows. In the right hand, raised and clearly legible, a pair of SCISSORS — flat, heraldic, two blades crossed at a pivot with two finger loops below — the instrument that made the cut. THERE IS NO CRESCENT MOON ANYWHERE ON THIS CARD: no crescent at her feet, none on her breast, none in her crown, none in the field. The High Priestess convention puts one there and this card refuses it; the excised length of sequence is what sits at her feet instead, coiled and set aside. Behind, two columns, one filled and one in outline, with a veil strung between them patterned with a repeating motif of three stacked base-pair bars, drawn as flat abstract marks. No letters, digits or glyphs appear anywhere on the veil. THE TWO COLUMNS STAND WELL INSIDE THE PICTURE: they do not touch the left and right edges and do not run along them, and a clear width of bole ground shows between each column and the edge it is nearest, so the pair read as objects standing behind the figure and never as a border round the card. The eyes are lowered and the mouth closed. The seat is a stepped plinth that raises her above the bottom edge. THE BLACK OF THIS CARD IS HER HAIR: a heavy mass of TRUE BLACK hair falls from beneath the headdress past both shoulders, painted as one flat filled area with no shading and no highlight, large enough to read as a shape on its own.`,
M3: `A crowned figure reclines in a broad vessel filling the lower half, one arm along the rim, the other on the
swell of the abdomen. The vessel is a bioreactor drawn as a flat shape, its surface crowded with small rising
circles. Behind, a dense field of wheat drawn as repeated strokes. Behind the figure, flat hard-edged bands in the deck palette are laid over the bole ground, darkest at the foot and lightest at the head, so the card reads as rising through them. Each band is one flat colour and never a graded wash, and the bole shows at the margins. A single heavy cable runs from the vessel's base out of the bottom of the frame. THE BLACK OF THIS CARD IS THE CABLE AND THE HAIR: the heavy cable is TRUE BLACK and drawn thick enough to read as a band rather than a line, and the hair falling either side of the crown is the same flat true black, both laid in as filled areas with no shading. ANATOMY: this figure has exactly TWO arms and exactly TWO hands, one hand at the end of each arm, and no third hand, spare hand, extra arm or disembodied hand appears anywhere on the card.`,

M4: `A figure seated square and rigid on a heavy block throne, frontal, knees apart, filling the centre. Both hands grip the arms of the throne. THE CARD IS BUILT ON BLUEPRINTS: the whole field behind and beneath the throne is covered in technical drawing — plan elevations, sectioned views, dimension lines with arrowheads at both ends, leader lines, hatched cut surfaces, an EMPTY ruled title block in the lower corner, and a grid of EMPTY claim boxes, all ruled as lines only with no letters, digits or writing anywhere on the sheets — all drawn as fine pale lines standing on DEEP AZURITE BLUE SHEETS, the way a cyanotype prints a pale line on blue. The blueprints are large blue panels and hanging sheets laid OVER the card's bole ground, which still shows at the margins and between them: the blue belongs to the drawings, not to the ground, and the bole ground is never replaced by a field of gold. The throne's own face carries the same drawing. Flat armour plate drawn as overlapping rectangles, and a square crown. Pinned across the chest is a single stamped document. The throne stands on a stepped dais clear of the ground. Flanking him at smaller scale stand two symmetrical personified virtues, deliberately and uncomfortably arranged — this is the one card in the deck where cult of personality is the actual subject. Behind, a barren range of angular peaks drawn as blueprint line.`,
M5: `Three figures in strict hierarchy: one large central figure seated and frontal above, two much smaller
figures kneeling in profile below, one in each lower corner. The central figure raises two fingers of the right
hand in benediction and holds a stamped approval form in the left. Two crossed keys hang behind the throne. The two kneeling figures are drawn much smaller than the seated figure and are pinned to the bottom edge as the register being left behind. THE BLACK OF THIS CARD IS THE MANTLE BANDS: the broad orphrey band running down the front of the outer mantle and the deep band at its hem are TRUE BLACK, flat and filled with no shading, while the rest of the mantle stays a deep bole red so the black reads as one definite shape without taking the card over.`,

M6: `A SINGLE merged figure stands frontal and centred, robed - two lovers spliced into one body, never two people standing side by side. Between and above them, filling
the top third, a single large winged figure with arms outstretched over it, wings drawn as rows of flat
feathers, drawn markedly larger than the merged figure it presides over and visibly lifting it. Behind it on the left a
tree of flat leaves; behind it on the right, a tree whose fruit are cells in mid-division. Both heads are drawn with equal weight, equal size and equal detail, so neither lover is subordinate to the other. THE TWO LOVERS ARE TWO DIFFERENT PEOPLE, NOT TWINS AND NOT ONE FACE REPEATED. Draw them as two plainly distinct individuals who happen to be merged: different face shapes, different noses, different mouths, different brows, different skin tones, and different ages if that helps tell them apart. Their hair differs in texture and cut - one coiled and one straight, or one long and one cropped - even though BOTH masses stay TRUE BLACK as required below. A viewer must be able to say at a glance that TWO DIFFERENT PEOPLE have been spliced, not that one person has been mirrored down the centre line. Drawing one face twice, or mirroring a single face across the axis, is the single most common way to get this card wrong, and a card whose two heads could be the same person is wrong however well it is drawn. Their sameness is NOT the subject: the card is two distinct lives made one body, and the difference between them is what makes the merge mean anything. The accent colour appears only in the dividing cells. THE TWO LOVERS ARE ONE BODY. They are not standing side by side: they are grafted and spliced together into a single merged figure, two heads and two faces on one shared torso, their ribcages opened and interleaved, their vasculature and nerve trees running continuously out of one and into the other so no seam can be found. Limbs pass through each other and resolve as shared limbs. Both faces are lifted in open-mouthed ECSTASY, eyes closed, heads tipped back — rapture rather than distress. The splice is the subject of the card, and the merge is total: nowhere can the viewer say where one lover ends and the other begins. THE BLACK OF THIS CARD IS THE TWO HEADS OF HAIR: both heads carry a heavy mass of TRUE BLACK hair, painted flat and filled with no shading, and the two together make the black mass the card needs.`,

M7: `A figure stands rigid and frontal in a chariot that fills the LOWER HALF of the card and is the largest single object on it. THE CHARIOT IS A VIRUS CAPSID AND MUST READ AS ONE AT A GLANCE: a great icosahedron seen face on, its twenty triangular faces drawn as flat facets with a hard contour on every edge, each facet tiled with the repeating protein subunits of the coat — small identical hexagonal and pentagonal units packed across the surface like a geodesic shell, with a pentagon marking each of the twelve vertices. From the underside of the capsid descend jointed TAIL FIBRES that reach the ground like legs, and a straight tail sheath runs down its centre. Smaller capsids of the same construction repeat across the field behind as a motif, some whole, some in cutaway showing the coiled genome packed inside. Drawing the chariot are two couchant beasts, one filled and one in outline, facing outward in opposite directions. Above the shoulders, a canopy of small stars.`,
M8: `A standing figure, frontal and calm, filling the centre, both hands on a large amoeboid cell that rises to the waist. THE CELL IS CAUGHT IN THE ACT OF EATING: it has thrown out two arms of cytoplasm on either side of a PATHOGEN and closed them most of the way around it, so the prey sits in a deep cup of membrane with only its far end still outside, about to be sealed in. The pathogen is plainly a pathogen — a rod-shaped bacterium with a heavy contour, a few stiff flagella trailing from one end, drawn in the accent colour so it reads against the pale cell. Inside the cell, three earlier meals are already enclosed in round vesicles at different stages of being broken down, the nearest still recognisably rod-shaped, the furthest reduced to flat fragments. The figure's hands guide the closing membrane rather than forcing it. A simple belted robe and a chain of small flat flowers. Along the bottom edge, a thin register of spent husks left behind.`,
M9: `A solitary hooded figure stands in profile at the right edge, head bowed, the body almost entirely one flat shape. In the raised right hand a lantern containing a single six-pointed star, drawn as hard wedges rather than as light. In the left, a long staff reaching the bottom edge. Behind stands a positive-pressure suit, and IT IS FULLY PAINTED rather than left as an empty outline: a complete figure of a suit in flat colour, its helmet dome, visor, shoulder yoke, ribbed arms, gauntlets, boots and air hose all filled in solid, hanging slack and empty on its hook with the arms dangling. THE ROOM HAS GONE TO RUIN, and the decay is the subject: the floor tiles are lifted, cracked and missing in patches with dark gaps between them, the wall membranes are split and sagging open, mould blooms across them in flat lobed patches, the suit is stained and torn at one knee with its hose perished and hanging in two pieces, a bank of culture vessels has fallen and lies in flat shards, and fungal growth climbs the wall and runs along the hanging hose. Along the bottom edge, the abandoned register: discarded gloves and spent plates the figure has walked away from, furred over with growth. THE RUIN IS DARK BUT NOT BLACK: the gaps between the lifted tiles, the open splits in the membranes and the hollows behind the fallen vessels are painted in the deep end of this card's own pigments, a deep bole red and a deep azurite, not in true black. Keep true black for the contour and for one or two small accents.`,
M10: `NO HUMAN FIGURE ANYWHERE ON THIS CARD. A great wheel fills the picture, centred — a centrifuge rotor seen face on, with EXACTLY EIGHT sample tubes set radially into it, evenly spaced around the disc like the spokes of a wheel. Count them: eight, no more and no fewer. Around the rim runs a band of plain ticks. The contents of the eight tubes stand at eight different levels, so the tubes are unequally filled. At the FOUR CORNERS sit four winged creatures, one per corner, each reading from a blank book: an eagle, a bull, a lion, and — in the place where the fourth would be a winged man — AN INSECT ANGEL. The insect angel is not a human: it has the head of an insect with large compound eyes and a pair of clear jointed antennae, a segmented thorax and abdomen, and two pairs of flat chitinous wings veined like a lacewing's, and it holds its book in jointed forelimbs. It is drawn as a flat heraldic figure at the same scale and with the same solemnity as the other three, and it matches the insect angel on the Biosphere so the two cards agree. THE FOUR CORNERS ARE FIXED, AND THEY ARE THE SAME ON BOTH CARDS. The INSECT ANGEL sits in the UPPER LEFT corner. The EAGLE sits in the UPPER RIGHT corner. The BULL sits in the LOWER LEFT corner. The LION sits in the LOWER RIGHT corner. That is the traditional arrangement and it does NOT change between the Centrifuge and the Biosphere: laying the two cards side by side, a reader must find each creature in the same corner on both. Drawing the right four creatures in the wrong corners is wrong however well they are drawn. None of the four has a halo. THE BLACK OF THIS CARD IS THE RIM BAND AND THE HUB: the narrow band around the outer edge of the rotor, the one carrying the ticks, and the small round hub at the very centre are TRUE BLACK, flat and filled. THE BROAD FACE OF THE DISC BETWEEN HUB AND RIM IS NOT BLACK and is MALACHITE GREEN, because a black disc this size would swallow the card. Black belongs to the rim and the hub only.`,
M11: `A seated figure, frontal and upright, centred on the throne, crowned and robed. THE CARD IS ABOUT CUTTING DNA AT AN EXACT PLACE, and it names two instruments. In the RIGHT hand, held upright, a RESTRICTION ENZYME drawn as a flat clamp of two hinged jaws closed around a DNA duplex, with the recognition site marked on the strand as a short palindromic run of base-pair rungs picked out darker than the rest, and the cut drawn as a clean STAGGERED break leaving a short single-stranded overhang on each side — the sticky ends, offset rather than square. In the LEFT hand a balance, its two pans EXACTLY LEVEL, each holding one identical strand of sequence. Behind the throne and filling the field stands the CRISPR apparatus: a large flat lobed protein body clasping a DNA duplex, with a guide RNA drawn as a distinct ribbon running out of the protein and pairing along one strand of the target for a stretch of matched rungs, the unpaired strand displaced and looping away as a clear bubble, and a short motif marked just beyond the match. Arrays of repeated spacer blocks run as a band across the back wall, each repeat identical and each spacer between them different. Both feet visible below the hem. THE BLACK OF THIS CARD IS THE THRONE PANEL: the upright panel of the throne back directly behind the shoulders and head is TRUE BLACK, flat and filled with no shading, while the grown frame and arms of the throne around it stay in the pigments of the card, so the crowned head reads against a black field that stops at the shoulders.`,
M12: `A single figure suspended upside down by one ankle, centred, filling the full height, arms folded behind
the back and the free leg crossed behind the straight one, hanging from a horizontal bar spanning the frame. The
whole body is encased in a vessel of vitrified ice, a flat faceted shape with a heavy contour. The soles of both
feet are turned toward the viewer and fully visible. Fine frost needles radiate from the vessel as hard lines.
Incised ornament cut into the face of the ice vessel, a row of chevrons, points clearly upward and reads the right way up even though the figure does not. The chevrons are plain marks and are not letters. A shallow pool of cryoprotectant has settled in the closed base of the vessel and is MALACHITE GREEN, drawn flat with a hard meniscus line, and the same green picks out the frost-resistant growth banding the bar the figure hangs from. THE BLACK OF THIS CARD IS THE BAR AND THE HAIR: the horizontal bar spanning the frame is TRUE BLACK and drawn as a thick filled band, and the hair hanging down from the inverted head is the same flat true black, filled with no shading.`,

M13: `A skeletal figure in a long coat rides across the picture LEFT TO RIGHT on a pale cell caught mid-division, carrying a standard bearing a single apoptotic body as a flat emblem. BEFORE THE RIDER, PEOPLE ARE DYING, and they are the point of the card: four figures meet it in the four ways the old decks show. A crowned figure has already fallen and lies full length beneath the cell, crown tipped from the head. A robed official stands directly in the rider's path with hands raised palm out in blessing, meeting it standing. A young figure kneels with the face turned up and the hands open. A child stands at the very front, nearest the viewer, holding up a single flat flower and entirely unafraid. All four are clothed, whole and unmarked: there is NO blood, NO wound, NO decay and nothing gruesome anywhere — this is a procession, drawn with the same reverence as the rest of the deck, and what is being shown is that the thing arrives for everyone in turn and that programmed death is orderly rather than cruel. In the cell's wake it dismantles itself into a trail of neat flat fragments. THE STANDARD AND THE TRAIL BOTH LIE BEHIND THE RIDER. The rider travels LEFT TO RIGHT, so the cloth of the standard and every one of its streamers blows BACK toward the LEFT edge of the card, trailing the pole, and NEVER forward to the right ahead of it. In the same way the trail of dismantled fragments lies in the cell's WAKE, which is to the LEFT of the cell and behind it, and NEVER ahead of it to the right. Both read the motion: a banner or a debris trail drawn ahead of a rider who is moving forward is wrong however well it is drawn. Low ground, flat horizon. THE RIDER WEARS THE BLACK OF THIS CARD: the deep folds, the hem, the cuffs and the high collar of the long coat are TRUE BLACK at exactly #000000 and together make one definite black mass, while the body of the coat stays a deep azurite so the black stops short of taking the card over.`,
M14: `A winged figure stands frontal and centred, one foot on dry ground and one in a shallow pool, pouring a
continuous unbroken stream between two vessels held at different heights. The wings are rows of flat feathers. On
the chest, a small square bearing a feedback loop drawn as two opposed arrows. Behind, a path leads to low hills.
Flat hard-edged bands laid over the bole ground rise from dark at the foot to light at the head, each one a single flat colour and never a graded wash, and a hard-edged rainbow of flat bands lies directly beneath the feet. THE BLACK OF THIS CARD IS THE TWO VESSELS: both vessels held in the hands are TRUE BLACK, flat and filled with no shading, so the pale stream pouring between them reads against them.`,

M15: `A large horned figure sits frontal and heavy on a low block filling the bottom third, wings spread to the frame edges, one hand raised palm out. THE SPREAD WINGS ARE AZURITE BLUE, laid in flat and filled, which is where the blue of the deck palette lives on this card. Chained loosely to rings in the block stand two smaller human figures, one
to each side, their chains clearly slack enough to lift off. The two chained figures are drawn whole and undiminished, at full human proportion, unhorned and untransformed, their faces clear and lifted to meet the viewer rather than lowered. Nothing about them is degraded. With the chains already slack enough to lift off, only their own choice keeps them at the block, and that is the whole argument of the card. Feed lines run from block to figures in the accent colour. The block is a raised dais. MALACHITE GREEN LIVES ON THE DAIS: a band of green growth runs along the front face of the block, drawn flat with a scalloped colony edge, and the shallow dishes set at its foot are filled with the same green, so the card carries a definite green passage and not only reds and ochres. THE BLACK OF THIS CARD IS THE HORNS AND THE HAIR: the two great curved horns rising from the head of the seated figure are TRUE BLACK at exactly #000000, flat and filled with no shading, and each one is drawn broad and heavy rather than as a thin crescent. THE HORNS CARRY NO WARMTH AT ALL. They are not a dark brown, a deep umber or a warm near-black, which is what a card this red will pull them toward. Their red, green and blue are equal and all three are at zero, so the horns are colder and darker than anything else on the card. The hair of both chained figures is the same flat true black, and so are the chains and the rings they pass through, which are drawn as thick filled links and not as thin lines. THE WINGS AND THE BLOCK ARE NOT BLACK and stay in the pigments of the card, because either one at that size would swallow the picture.`,

M16: `A tall containment tower fills the centre, struck near its crown by a single hard-edged wedge of lightning entering from the upper right. THE VESSEL HAS BURST AND THE CARD IS A MESS: the lid is blown clear and tumbles away, the membrane is torn wide open down one whole side in a ragged flat gash, and the entire contents are coming out. Culture medium floods down the tower's flank and pools across the ground in broad flat spills with scalloped edges, running off the bottom edge of the card. Flat angular shards of the ruptured wall fly outward in every direction. Loose fittings, broken tubing, torn membrane sheets, spilled plates and a scatter of small debris are flung through the air and strewn over the ground below, some pieces tumbling, some already landed and lying at angles. Ropes of spilled culture hang and drip from the broken rim in beaded strands. THE SPILLED MEDIUM IS MALACHITE GREEN, flat and hard-edged wherever it floods, pools or drips, and the torn sheets of membrane flung loose are AZURITE BLUE, so green and blue both have a definite home on a card that would otherwise be all bole and ochre. TWO figures fall head-first, one on either side of the tower, arms spread, clothed and unharmed. The wreckage reaches the side edges and the card should read as chaotic and strewn rather than tidy. There is no flame. THE BLACK OF THIS CARD IS THE TORN OPENING: the ragged gash down the side of the tower is TRUE BLACK, flat and filled, the dark inside of a vessel that has come open. THE TOWER WALL ITSELF IS NOT BLACK and stays in the pigments of the card.`,
M17: `A kneeling figure at the lower centre, seen in profile, one knee on land and one foot in a pool, pouring from two vessels, both streams drawn as flat unbroken ribbons. Above, ONE LARGE eight-pointed star of hard wedges with SEVEN smaller stars of the same construction set around it. THE ENVIRONMENT IS EXTREME AND MUST READ AS HOSTILE: this is a geothermal field at the edge of what anything can survive. The pool is a boiling hot spring ringed in concentric flat bands of mineral crust — sulphur yellow at the rim stepping inward through rust and ochre to a deep centre — with flat rounded bubbles standing on its surface in drawn rows. Terraced sinter shelves step down around it, salt crusts pale cream at their lips, a tinted off-white and never pure white. Fumaroles vent from cracks in the ground, drawn as hard-edged flat plumes with crisp contours and never as soft steam. Jagged black basalt runs along the horizon under a sky scored with hard rays. Frost rimes the rocks at one side while the spring boils at the other. THE DEEP CENTRE OF THE SPRING IS AZURITE BLUE, flat and bounded by its hard meniscus, and MALACHITE GREEN thermophile mats lie in flat tongues across the sinter shelves where the water has cooled, which is where green and blue live on this card. AND IN THE FOREGROUND, DRAWN LARGE AND UNMISTAKABLE, A TARDIGRADE: a water bear seen from the side, its plump segmented barrel of a body in four or five clear overlapping segments, EIGHT stubby legs — four pairs, the hindmost pair pointing backwards — each ending in a cluster of small curved claws, a blunt rounded head at the front with a circular mouth opening ringed by stylets. It is as large as the kneeling figure's torso, it sits on the sinter beside the pool entirely at ease, and it is the second subject of the card. THE BLACK OF THIS CARD IS THE BASALT: the jagged basalt along the horizon is TRUE BLACK at exactly #000000, flat and filled with no shading, a definite band of rock and not a dark grey.`,
M18: `NO upright human figure. A moon face, MISFOLDED AND VISIBLY WRONG, hangs high and centred on its own disc set slightly out of true with the face inside it. The misfolding is the subject: the face is pulled out of symmetry, one side slumped against the other, the features shifted off their axes, and the disc behind it is eaten through with flat rounded holes so the whole reads as SPONGIFORM — tissue turned to sponge. The same holes pit the towers and the ground. Ribbons of protein run across the field, and along each one the fold CHANGES as it travels: a stretch of neat coiled helix meets a stretch of flat pleated sheet, and past the join every following stretch is pleated too, the wrong fold propagating along the chain and into every ribbon it touches, each converted ribbon then touching the next. Below, a flat path runs from the bottom edge toward the horizon between two membrane towers. On either side of the path a dog and a wolf sit and howl upward, calm and heraldic. AND AT THE CENTRE, BESIDE THE PATH, STANDS A COW: a flat heraldic bovine, side on, unmistakably a cow with horns and a heavy body, standing with its legs splayed and braced wide apart and its head hanging low below the line of its shoulders, unable to hold itself steady — the staggering animal that gave the disease its common name. Its flank is drawn with the same spongiform holes. In the foreground a crayfish emerges from a pool. THE POOL IS AZURITE BLUE, laid in flat with a hard edge, which is where the blue of the deck palette lives on this card. Vivid green vegetation along the bottom and beside the path. THE BLACK OF THIS CARD IS THE WOLF AND THE HOLES: the wolf is TRUE BLACK, painted as one flat filled silhouette with no shading, which sets it against the dog opposite, and the rounded spongiform holes eaten through the disc, the towers and the ground are the same true black.`,
M19: `A great sun fills the upper third, drawn as concentric rings with long and short hard-edged wedges alternating all the way round — the card's own subject and not a halo behind anyone. Below it a small child rides a pale horse frontally toward the viewer, arms open, fully clothed. THE REST OF THE CARD IS PLANTS, GROWN TALL AND DENSE: a standing bank of vegetation fills both sides and the whole lower half and rises well above the child's head — broad flat leaves with their venation drawn as line, tall stems, unfurling fronds, heavy seed heads and open flower discs, layered front to back in flat overlapping shapes and running off the left, right and bottom edges so the growth clearly continues past the card. Every leaf is held face on to the sun. FLAT BANDS OF AZURITE BLUE SHOW BETWEEN THE UPPER LEAVES as hard-edged shapes of open sky, which is where the blue of the deck palette lives on this card. AND THE CARD OPENS ONE LEAF TO SHOW THE MACHINERY: in the foreground, drawn large, a single leaf is cut away in flat section to reveal a chloroplast inside it — a lens-shaped body with a double envelope, and packed within it the THYLAKOIDS, drawn unmistakably as stacks of flat discs piled one on another like coins in a column, several such stacks standing in the stroma and joined between them by long flat sheets running from stack to stack. The discs are clearly countable and their stacking is the detail the card is built on. A low wall of membrane runs behind the growth. THE BLACK OF THIS CARD IS WHAT THE CHILD WEARS: the tunic is TRUE BLACK at exactly #000000, flat and filled with no shading and no pattern, one definite shape at the centre of the card against the pale horse. Nothing stands in front of it. Every other dark thing here is a plant or a seed and every one of those has been painted warm, so the black is put where no warmth belongs: a dyed cloth, whose red, green and blue are equal and all at zero. The black seeds at the flower centres are a second, smaller note of the same true black. THE MEMBRANE WALL BEHIND THE GROWTH IS NOT BLACK and stays a deep green earth, because the plants stand in front of it. THE SUNFLOWER PETALS AND THE LEAVES ARE NOT GOLD LEAF: they are orpiment yellow and the greens of the card. Gold belongs to the wedges of the sun and to nothing else here, because a field of sunflowers painted in leaf puts this card over its gold.`,
M20: `A figure rises frontal and central from an open vessel in the lower half, arms raised, head tilted back. To
either side two further figures rise from their own vessels, smaller, also with arms raised. Above them all a
great winged figure fills the top third, sounding a long horn, drawn markedly larger than the three it summons
and visibly lifting them; from the horn's mouth issues a read-out trace of hard peaks. The three vessels are open culture vessels, not graves. THE ROBES OF THE THREE RISING FIGURES ARE AZURITE BLUE and MALACHITE GREEN colonies grow in flat scalloped patches around the rims of their vessels, so blue and green both have a definite home here. The mandorla's core sits over the central rising figure, darkest at its centre. SCROLLS: open scrolls are central to this card and must be plainly visible. They carry NO letters, digits or writing of any kind. Long unrolled sheets of written sequence, their ends curling into tight rolls, are held, unfurled and draped across the composition — at least three of them, one held open in the hands and read from, the others hanging or spilling down the card — their surfaces ruled with rows of short abstract tick marks drawn flat, standing in for sequence but never readable as letters or digits. THE BLACK OF THIS CARD IS THE OPEN MOUTHS OF THE VESSELS: the opening of each of the three culture vessels is TRUE BLACK, flat and filled, three definite dark shapes that the figures rise out of.`,

M21: `A single figure at the exact centre, frontal, a short veil crossing the body, a short rod held in each hand. Around the figure runs a CLOSED WREATH of small linked cells forming a complete circuit with NO GAP. AND BEHIND IT ALL, FILLING THE CARD, IS THE PLANET EARTH, SEEN WHOLE FROM SPACE: a single great sphere, its circular limb drawn as one hard-edged arc, large enough that it runs off the top and both sides and is plainly a WORLD rather than a decorative disc. Its oceans are laid in as flat deep blue, and on them sit the CONTINENTS as flat landmasses with ragged coastlines, green and ochre, clearly reading as the continents of Earth - a big landmass to one side, another opposite it, islands scattered between - with polar ice as flat caps of pale tinted off-white at top and bottom, never pure white. Meridians and parallels are ruled across it as fine line, curving with the sphere. A thin drawn band of atmosphere follows the limb. Flat cloud bands lie across the oceans in hard-edged swirls. AT THE FOUR CORNERS sit four creatures, one per corner, each a flat heraldic figure: an eagle, a bull, a lion, and - in place of the winged man - AN INSECT ANGEL with an insect head, large compound eyes, clear jointed antennae, a segmented thorax and abdomen and two pairs of flat veined chitinous wings, matching the insect angel on the Centrifuge so the two cards agree. THE FOUR CORNERS ARE FIXED, AND THEY ARE THE SAME ON BOTH CARDS. The INSECT ANGEL sits in the UPPER LEFT corner. The EAGLE sits in the UPPER RIGHT corner. The BULL sits in the LOWER LEFT corner. The LION sits in the LOWER RIGHT corner. That is the traditional arrangement and it does NOT change between the Centrifuge and the Biosphere: laying the two cards side by side, a reader must find each creature in the same corner on both. Drawing the right four creatures in the wrong corners is wrong however well they are drawn. NONE of the four has a halo, nimbus or gold leaf square behind the head. THE BLACK OF THIS CARD IS THE SPACE AND THE HAIR: space beyond the limb of the planet is TRUE BLACK wherever it shows, flat and filled with no stars drawn into it, and the hair of the central figure is the same flat true black.`
};


/* ---- the closed palette ----
 *
 * Every accent string used anywhere in the deck appears here exactly once,
 * with the hue band that pigment actually occupies. Two things read this map:
 * the prompt builder, which names the band so the generator knows what it may
 * not reach for, and scripts/check-art-style.mjs, which measures a finished
 * plate against it.
 *
 * It exists because M16 drifted and nobody could say why. The old accent
 * clause ended "the only non-gold colour of its kind on the card", and "of
 * its kind" is a loophole wide enough to drive a teal through: M16 came back
 * with 5.7% of its chroma in the cyan-greens at 135-195deg, on a card whose
 * accent is cinnabar vermilion. Measured against M1 the two plates agree on
 * grain, ink coverage and contour density to within a few percent. The only
 * real difference was that one of them stayed inside its palette.
 *
 * Bands are in degrees of hue and may wrap past 360.
 */
export const PIGMENT = {
  'cinnabar vermilion':                              { band: [345,  40] },
  'bole red':                                        { band: [340,  35] },
  'orpiment yellow':                                 { band: [ 30,  70] },
  'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong':                                 { band: [110, 170] },
  'azurite blue':                                    { band: [185, 240] },
  'azurite blue, slightly green-leaning and granular':{ band: [175, 235] },
  'green earth, sickly and desaturated':             { band: [ 50, 115] },
  'steel grey-white over green earth':               { band: [ 50, 115] },
  'orpiment yellow, the dull mineral yellow of the ground arsenic sulphide at about #C9A227: an earthy, ochre-leaning, slightly dirty yellow of the same weight as the deck\'s other pigments, never a bright signal yellow, never lemon, never acid, and never a fluorescent or poster colour': { band: [ 30,  70] }
};

/* The ground is a pigment too, and it is on every card. Gold runs from the red
 * bole showing at the worn edges through the ochre leaf itself; the old silver and
 * paper carry almost no chroma of their own beyond a warm or cool bole. */
export const GROUND_BAND = {
  /* Named for the trump ground, which is the bole now that gold has gone back
     to being a highlight. The numbers are unchanged: the bole at #A8603E sits
     near 19 degrees, well inside the band that held the gold leaf. Majors
     never consult this anyway - bandsFor opens the whole circle for them. */
  bole:   [340,  65],
  paper:  [ 20,  65]
};

/** True when a hue in degrees falls inside a possibly-wrapping band. */
export function inBand(hue, [lo, hi]) {
  const h = ((hue % 360) + 360) % 360;
  return lo <= hi ? h >= lo && h <= hi : h >= lo || h <= hi;
}

export default { STYLE, SUIT_GROUND, PIGMENT, GROUND_BAND, inBand, GROUND, HALO, ASCENT, MAJOR_ACCENT, MAJOR_SPEC, SCENE };
