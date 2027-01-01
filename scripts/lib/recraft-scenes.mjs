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
  // Frame. 4:5 is the plate's art window (1024x1280 in scripts/import-art.mjs),
  // NOT the card. A finished card is 7:12; the caption below the window takes
  // the difference. Asking for 7:12 here was a real bug: import-art.mjs
  // resizes to fill and crops from the centre, so a 7:12 image lost 33.8% of
  // its height - a sixth off the top and a sixth off the bottom. That silently
  // ate M1's lemniscate and M16's lightning bolt. 4:5 is also what the
  // generators actually return when asked for this shape, so the import now
  // crops nothing at all. If ART_W/ART_H ever change, change this with them.
  'Flat vector illustration for a tarot card interior. Portrait, aspect ratio 4:5 (1:1.25) —',
  'taller than square but not by much. This is the shape of the window the art sits in, not',
  'of the finished card, which is longer and carries its name below the window.',
  'The composition fills the whole image. Keep nothing essential so close to the top or bottom edge',
  'that trimming would lose it, but the picture itself still runs right out to all four edges.',
  'The illustration bleeds off all four edges. There is NO border, NO frame, NO panel, NO outline',
  'around the picture, NO inner rule, NO corner ornaments and NO rounded corners: the scene is cut off',
  'by the edge of the image rather than contained inside anything. Do not draw a tarot card; draw only',
  'the picture that would go on one. No title plate, no caption, no lettering and no numerals anywhere.',
  // space
  'Byzantine icon logic drawn as modern vector: flat hierarchical space, no perspective, no vanishing point.',
  'Scale is spiritual rather than optical — an important figure is drawn larger, and any carrier is drawn',
  'larger than what it carries.',
  // the hard rule
  'Nothing in the image may depend on emitted light. No glow, no bloom, no rim light, no backlight, no haze,',
  'no soft focus, no lens flare, no gradient background, and no cast shadows of any kind.',
  'Every effect is a flat shape or a drawn line. Where something is meant to shine, it is drawn as a burst of',
  'discrete hard-edged wedges, as a reserved area of the card\'s own ground colour, or as hatching that thins',
  'toward the subject.',
  // never white
  'NO PART OF ANY CARD IS PURE WHITE. The lightest value on the card is its own ground colour, which is',
  'always a tinted ivory, cream, pale grey or gold and never #FFFFFF or anything within a hair of it.',
  'Reserving an area means leaving the GROUND COLOUR bare, not leaving blank white. Highlights, skies,',
  'water, glass, linen and the whites of the eyes all sit on that tinted ground, and white parallel-line',
  'highlights are thin drawn lines over colour rather than open fields of white.',
  // flesh
  'Flesh is modelled the icon way, by adding light rather than subtracting it: an olive green-earth underlayer',
  'with highlights built up in successive flat steps toward the centre of each form, the edges left dark,',
  'finishing in fine white parallel-line highlights. The face is lit from inside, so there is no light source.',
  // gold
  'Gold is never reflective. It is a flat ochre field with a warm red-brown showing at its worn edges and',
  'abrasion points — the red bole beneath the leaf — together with incised lines, diapering and circular',
  'burnishing marks drawn as line. Where gold is modelled it steps through four flat tones inside a small',
  'shape, never a long soft ramp.',
  // ink discipline
  'Colour is flat and saturated with a heavy dark contour. Fine lines, hairlines and contours are solid black;',
  'large dark areas are a separate deeper build. Never a black line on a black field — contour on any dark',
  'passage comes from the gold or from the bare ground colour.',
  // how much black, which is a press cost as much as a style
  'BLACK IS SPARING. Black belongs to the CONTOUR and to small deliberate accents — a hem band, a shoe, a',
  'vessel mouth, a mass of hair — and it is the card\'s punctuation rather than its substance. Do not fill',
  'large areas of the card with solid black: a figure\'s whole robe, a whole sky, a whole floor or a whole',
  'throne laid in flat black is too much ink, costs too much on press and drowns the colour the deck is',
  'built on. Aim for roughly a twentieth of the picture in true black and treat a tenth as the ceiling.',
  'Where a passage needs to go dark, reach first for the deep end of the card\'s own pigments — a deep bole',
  'red, a deep azurite, a deep green earth — and keep true black for the line work and the accents.',
  // reading
  'The silhouette must read at thumbnail size before any detail resolves, and the card is emphatically one way',
  'up, so that turning it over reads as a reversal.',
  'Stylised anatomy and clinical restraint — reverent and iconic, never gore, never photographic.',
  'All figures are clothed.',
  // who the people are
  'THE PEOPLE ARE VARIED. Across this deck the figures differ from one another as real people do: in age',
  'from the young to the genuinely old, in build from slight to broad, in skin tone across the full human',
  'range, in hair from tightly coiled to straight and from black through to white, and in face shape,',
  'nose, brow and jaw. Men, women and androgynous figures all appear. Beards, spectacles, lined faces,',
  'stooped shoulders and grey hair are all welcome. Within a single card, figures shown together should',
  'not be copies of one another except where the card explicitly calls for a rank of identical figures.',
  'Give each card\'s people their own faces rather than reusing one handsome young face everywhere, which',
  'is the default this deck is trying to avoid.',
  // ---- wetware: the rule that makes this deck itself ----
  'DNA HANDEDNESS. Every double helix, coil, supercoil, plasmid loop and nucleic-acid strand in this deck',
  'is RIGHT-HANDED B-form DNA. Drawn upright, the strand nearest the viewer always runs from LOWER-LEFT up',
  'to UPPER-RIGHT across the face of the helix, and the two backbones cross in that direction every time,',
  'at every crossing, on every card. A left-handed helix — front strand running from lower-right to',
  'upper-left — is a factual error and is always wrong. Where a loop closes into a ring, its supercoiling',
  'twists the same right-handed way.',
  'ORNAMENT IS BIOLOGY. An icon decorates every surface, and in this world the decoration is living',
  'material. Gold diapering is a hexagonal membrane lattice. A robe hem is a bacterial colony border with',
  'its scalloped edge. A throne is grown rather than carved, in bone, chitin and cartilage. A column is a',
  'stack of vertebrae or a bundle of fibres. Wherever an icon would put a vine scroll, put branching',
  'vasculature or fungal hyphae instead.',
  'MATERIALS. Nothing here is stone, timber or masonry. Surfaces are membrane, chitin, cartilage, bone,',
  'set agar, hydrogel, culture medium and glass. Architecture is grown, not built: domes are culture vessels,',
  'towers are bioreactor columns, walls are membranes with visible pores.',
  'WETNESS, DRAWN FLAT. Liquid is everywhere and never rendered with gloss or highlight. It is drawn as a',
  'hard-edged meniscus line, a row of beaded droplets with a dark contour, a flat spill with a scalloped',
  'edge, or a turbid field of small colony dots. A wet surface is a shape, not a shine.',
  'THE BODY IS OPEN. Figures show their biology as a matter of course and without distress: fine branching',
  'vasculature drawn over the skin as line, a cannula in the forearm, a transparent port in the chest, a',
  'colony growing at the shoulder. Gloves, sterile masks and aprons are ordinary dress here, not costume.'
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
  gold: 'Tooled gold ground: flat ochre leaf at exactly #C8A64B filling the field edge to edge, with warm ' +
        'red-brown bole at #8B4A2B showing through at the worn edges and abrasion points, and incised ' +
        'lines and diapering drawn across it. This exact pair of values is the gold on every trump: no ' +
        'gradient, no vignette, no second ground colour, and no lightening toward the centre.',
  silver: 'Silver ground: flat pale grey leaf at exactly #C9CBC6 filling the field edge to edge, with a cool ' +
          'brown bole at #6E6A62 showing at the worn edges and fine incised lines across it. Lower in rank ' +
          'than the gold of the trumps. This exact pair is the silver on every court card, with no gradient ' +
          'and no second ground colour. It is NEVER white and never near-white: #C9CBC6 is a definite pale ' +
          'grey and must stay visibly darker than the paper it is printed on.',
  paper: 'Paper ground: a flat even field of __TINT__ at exactly __HEX__, filling the picture edge to edge, ' +
         'carrying a small repeating motif — a colony lattice of linked cells — drawn in one flat tone a ' +
         'little darker than the ground itself. This exact ground colour is identical on every numbered ' +
         'card of this suit: no gradient, no vignette, no lightening toward the sky or the centre, and no ' +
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
  chromatic: 'Ascent device: chromatic altitude — the field is stacked into horizontal colour registers, each band meaning a stage, the highest the lightest.'
};

/** Accent pigment per major, from the gold-ground painting palette. */
export const MAJOR_ACCENT = {
  M0:'azurite blue, slightly green-leaning and granular',  M1:'cinnabar vermilion',
  M2:'azurite blue, slightly green-leaning and granular',  M3:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other',
  M4:'bole red',                                           M5:'cinnabar vermilion',
  M6:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other',                                    M7:'azurite blue',
  M8:'cinnabar vermilion',                                 M9:'azurite blue',
  M10:'orpiment yellow',                                   M11:'bole red',
  M12:'azurite blue',                                      M13:'orpiment yellow',
  M14:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other',                                   M15:'cinnabar vermilion',
  M16:'cinnabar vermilion',                                M17:'azurite blue',
  M18:'green earth, sickly and desaturated',               M19:'orpiment yellow',
  M20:'orpiment yellow',                                   M21:'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other'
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
along an edge. A small accent-coloured moth rests on the shoulder. The gold ground is broken open LOW DOWN, at the level of the figure's knees and below, and the figure stands in that opening; the ground behind the HEAD stays whole gold so the gold leaf square nimbus reads clearly against it.`,

M1: `A masked technician stands frontal and still behind a flat bench that runs the full width of the frame,
seen straight on. The right hand is raised holding a single filament of double helix upright like a taper; the
left points down at an open culture plate. Laid out symmetrically on the bench, as a saint's attributes: a
plasmid rod, a flask, a pipette, a colony on set agar. Above the head a lemniscate of
double helix is incised into the gold. The bench is a raised plinth, lifting the figure clear of the base of the
card. Two letter-spaced strain characters flank the head at head height, struck into the gold.`,

M2: `A seated figure, frontal and exactly symmetrical, low in the frame, robed with the fabric falling in flat
vertical folds. Across the lap, held in both hands, an unrolled strip of messenger RNA drawn as a ribbon of
regular ticks. Behind, two columns, one filled and one in outline, with a veil strung between them patterned
with a repeating codon triplet. The eyes are lowered and the mouth closed. The seat is a stepped plinth that
raises her above the bottom edge.`,

M3: `A crowned figure reclines in a broad vessel filling the lower half, one arm along the rim, the other on the
swell of the abdomen. The vessel is a bioreactor drawn as a flat shape, its surface crowded with small rising
circles. Behind, a dense field of wheat drawn as repeated strokes. The field behind is stacked into horizontal
registers, darkest at the foot and lightest at the head, so the card reads as rising through them. A single
heavy cable runs from the vessel's base out of the bottom of the frame. ANATOMY: this figure has exactly TWO arms and exactly TWO hands, one hand at the end of each arm, and no third hand, spare hand, extra arm or disembodied hand appears anywhere on the card.`,

M4: `A figure seated square and rigid on a heavy block throne, frontal, knees apart, filling the centre. Both
hands grip the arms of the throne. The throne's face is incised with a patent diagram, a grid of claim boxes.
Flat armour plate drawn as overlapping rectangles, and a square crown. Behind, a barren range of angular peaks.
Pinned across the chest is a single document in the accent colour, the only such passage on the card. The throne
stands on a stepped dais clear of the ground. Flanking him at smaller scale stand two symmetrical personified
virtues, deliberately and uncomfortably arranged — this is the one card in the deck where cult of personality is
the actual subject.`,

M5: `Three figures in strict hierarchy: one large central figure seated and frontal above, two much smaller
figures kneeling in profile below, one in each lower corner. The central figure raises two fingers of the right
hand in benediction and holds a stamped approval form in the left. Two crossed keys hang behind the throne. The
two kneeling figures have no nimbus at all and are pinned to the bottom edge as the register being left behind.`,

M6: `A SINGLE merged figure stands frontal and centred, robed - two lovers spliced into one body, never two people standing side by side. Between and above them, filling
the top third, a single large winged figure with arms outstretched over it, wings drawn as rows of flat
feathers, drawn markedly larger than the merged figure it presides over and visibly lifting it. Behind it on the left a
tree of flat leaves; behind it on the right, a tree whose fruit are cells in mid-division. The merged figure
carries one gold leaf square nimbus behind EACH of its two heads; the accent colour appears only in the
dividing cells. THE TWO LOVERS ARE ONE BODY. They are not standing side by side: they are grafted and spliced together into a single merged figure, two heads and two faces on one shared torso, their ribcages opened and interleaved, their vasculature and nerve trees running continuously out of one and into the other so no seam can be found. Limbs pass through each other and resolve as shared limbs. Both faces are lifted in open-mouthed ECSTASY, eyes closed, heads tipped back — rapture rather than distress. The splice is the subject of the card, and the merge is total: nowhere can the viewer say where one lover ends and the other begins.`,

M7: `A figure stands rigid and frontal in a low chariot filling the bottom third, holding no reins. The chariot
is a flat faceted capsid. Drawing it are two couchant beasts, one filled and one in outline, facing outward in
opposite directions and drawn larger than the rider they carry. Above the shoulders, a canopy of small stars. On
the chariot's front, a square plate bearing a single injection needle.`,

M8: `A standing figure, frontal and calm, filling the centre, both hands resting on the jaws of a large amoeboid
cell that rises to the waist. The hands close the cell's membrane gently rather than forcing it. A simple belted
robe and a chain of small flat flowers. The cell is one flat shape with a heavy contour and a ring of engulfed
particles inside, in the accent colour. Along the bottom edge, a thin register of spent husks left behind.`,

M9: `A solitary hooded figure stands in profile at the right edge, head bowed, the body almost entirely one flat
shape. In the raised right hand a lantern containing a single six-pointed star, drawn as hard wedges rather than
as light. In the left, a long staff reaching the bottom edge. Behind, the faint outline of a positive-pressure
doorway and a line of floor tiles. Along the bottom edge, the abandoned register: a scatter of discarded gloves
and spent plates the figure has walked away from.`,

M10: `No human figure. A great wheel fills the frame, centred, a flat rotor seen face on with eight sample tubes
set radially into it. At the four corners sit four small winged creatures, each reading from a book, each with a
small plain nimbus. Around the rim runs a band of plain ticks. The contents of the eight tubes stand at eight
different heights, so the wheel reads as mid-spin. The field behind is stacked into horizontal colour registers,
each band a stage of the turn.`,

M11: `A seated figure, frontal and upright, centred, an upright pipette in the right hand and a balance in
the left. The balance's two pans hang exactly level and each holds a single strand of sequence, identical, so the
eye checks one against the other. Crowned and robed, one foot just visible beneath the hem. Behind, two plain
columns and a drawn veil. The throne sits on a flat stepped platform. ANATOMY: this figure has exactly TWO legs and exactly TWO feet, both feet fully drawn and both visible, planted on the platform. Neither foot is hidden, cropped, merged into the robe or omitted.`,

M12: `A single figure suspended upside down by one ankle, centred, filling the full height, arms folded behind
the back and the free leg crossed behind the straight one, hanging from a horizontal bar spanning the frame. The
whole body is encased in a vessel of vitrified ice, a flat faceted shape with a heavy contour. The soles of both
feet are turned toward the viewer and fully visible. Fine frost needles radiate from the vessel as hard lines.
The square nimbus reads correctly even though the figure does not.`,

M13: `A skeletal figure in a long coat rides across the frame on a pale cell caught mid-division, moving left to
right — the only major with lateral movement. The rider is flat plates over a dark armature, carrying a standard
bearing a single apoptotic body. In the cell's wake it dismantles itself into a neat line of membrane-bound
vesicles, evenly spaced and deliberately tidy. Three small figures lie along the bottom edge as the abandoned
register: a bishop, a child, a fallen executive, each with a faint ring nimbus. On the horizon a sun rises
between two incubator towers, drawn as hard wedges. The mandorla's core is the deepest value anywhere in the
deck, and it sits over the dividing cell rather than over the rider.`,

M14: `A winged figure stands frontal and centred, one foot on dry ground and one in a shallow pool, pouring a
continuous unbroken stream between two vessels held at different heights. The wings are rows of flat feathers. On
the chest, a small square bearing a feedback loop drawn as two opposed arrows. Behind, a path leads to low hills.
The field is stacked into horizontal registers from dark at the foot to light at the head, and a hard-edged
rainbow of flat bands lies directly beneath the feet.`,

M15: `A large horned figure sits frontal and heavy on a low block filling the bottom third, wings spread to the
frame edges, one hand raised palm out. Chained loosely to rings in the block stand two smaller human figures, one
to each side, their chains clearly slack enough to lift off. The large figure carries the black nimbus; each
chained figure carries an intact square nimbus of their own, which is the whole argument of the card. Feed lines
run from block to figures in the accent colour. The block is a raised dais.`,

M16: `A tall containment tower fills the centre from bottom to top, struck near its crown by a single bolt
entering from the upper right as a hard-edged wedge. The lid is blown clear and tumbles away. The membrane
ruptures outward in flat angular shards. Two figures fall head-first on either side, arms spread, robes streaming
upward, the soles of their feet turned to the viewer and fully visible. Escaping cytoplasm pours from the breach
in heavy curling ribbons. Organelles and glass fragments hang in the field. Neither falling figure has a nimbus —
this is the card where the halo has been knocked off.`,

M17: `A kneeling figure at the lower centre, in profile, one knee on land and one foot in a pool, pouring from
two vessels: one into the pool, one onto the ground. Drawn as flat shapes with no modelling, entirely
non-explicit. Above, one large eight-pointed star of hard wedges dominates the upper third with seven smaller
stars around it. Behind, a single extremophile organism rests on a rock, a small rounded shape with stubby limbs.
The field is stacked into horizontal registers, lightest at the top where the stars sit.`,

M18: `No upright human figure. A moon face, subtly misfolded and asymmetric, hangs high and centred, its nimbus
filled solid dark and set slightly out of true with the face inside it. Below, a path runs from the bottom edge
toward the horizon between two tall towers. On either side a dog and a wolf howl upward, their outlines beginning
to distort and repeat. In the pool at the path's foot a crayfish-like misfolded protein climbs out, spiral
fibrils trailing. Along the bottom edge, the abandoned register: the fibrils and the distorted repeated outlines
left behind in the water.`,

M19: `A great sun fills the upper two-thirds, drawn as concentric rings with long and short hard wedges
alternating all the way round — the largest nimbus in the deck, belonging to the card rather than to any person,
and the one full-frame sunburst permitted, placed here because no identifiable individual sits at its hub.
Beneath it a single small child figure sits frontal astride a pale horse, arms open, with a plain round nimbus of
their own. Behind, a low wall with four tall flowers, each a flat chloroplast disc on a stem. The ground is
rendered as horizontal bands from dark at the foot to light below the sun. ANATOMY: the horse has exactly FOUR legs in total — one front left, one front right, one back left and one back right. There is exactly ONE back left leg. No fifth leg, no doubled or ghosted hind leg, and no spare hoof appears anywhere.`,

M20: `A figure rises frontal and central from an open vessel in the lower half, arms raised, head tilted back. To
either side two further figures rise from their own vessels, smaller, also with arms raised. Above them all a
great winged figure fills the top third, sounding a long horn, drawn markedly larger than the three it summons
and visibly lifting them; from the horn's mouth issues a read-out trace of hard peaks. The three vessels are open
culture vessels, not graves. The mandorla's core sits over the central rising figure, darkest at its centre. SCROLLS: open scrolls are central to this card and must be plainly visible. Long unrolled sheets of written sequence, their ends curling into tight rolls, are held, unfurled and draped across the composition — at least three of them, one held open in the hands and read from, the others hanging or spilling down the card — their surfaces ruled with rows of sequence characters drawn as flat marks.`,

M21: `A single figure at the exact centre, frontal, a short veil crossing the body, a short rod in each hand.
Around the figure runs a closed wreath of small linked cells forming a complete circuit with no gap. At the four
corners sit four creatures — a winged human, an eagle, a bull, a lion — each a flat shape with a small plain
nimbus. The mandorla and the wreath are one: the concentric bands darken inward to the deepest value at the
figure's centre. The gold ground is open behind the wreath and the figure stands within the opening. THE FOUR LIVING CREATURES: the four corners carry the four winged creatures, each with its own gold leaf square behind the head — and the fourth, in place of the man, is an INSECT: a winged insect with clear antennae and compound eyes, haloed exactly like the other three, matching the haloed insect that appears on the Centrifuge card so the two cards agree. BACKGROUND: behind the central figure the field is built as an EARTH motif — the curve of a whole planet seen from outside, its limb drawn as a hard-edged arc across the card, continents laid in as flat shapes of colony growth with a membrane ocean between them, and a thin drawn atmosphere band following the curve. The earth reads as the ground the figure is set against.`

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
  'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other':                                 { band: [110, 170] },
  'azurite blue':                                    { band: [185, 240] },
  'azurite blue, slightly green-leaning and granular':{ band: [175, 235] },
  'green earth, sickly and desaturated':             { band: [ 50, 115] },
  'steel grey-white over green earth':               { band: [ 50, 115] },
  'orpiment yellow, the dull mineral yellow of the ground arsenic sulphide at about #C9A227: an earthy, ochre-leaning, slightly dirty yellow of the same weight as the deck\'s other pigments, never a bright signal yellow, never lemon, never acid, and never a fluorescent or poster colour': { band: [ 30,  70] }
};

/* The ground is a pigment too, and it is on every card. Gold runs from the red
 * bole showing at the worn edges through the ochre leaf itself; silver and
 * paper carry almost no chroma of their own beyond a warm or cool bole. */
export const GROUND_BAND = {
  gold:   [340,  65],
  silver: [  0,  50],
  paper:  [ 20,  65]
};

/** True when a hue in degrees falls inside a possibly-wrapping band. */
export function inBand(hue, [lo, hi]) {
  const h = ((hue % 360) + 360) % 360;
  return lo <= hi ? h >= lo && h <= hi : h >= lo || h <= hi;
}

export default { STYLE, SUIT_GROUND, PIGMENT, GROUND_BAND, inBand, GROUND, HALO, ASCENT, MAJOR_ACCENT, MAJOR_SPEC, SCENE };
