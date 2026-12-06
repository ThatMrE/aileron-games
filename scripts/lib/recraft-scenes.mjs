/* Per-card scene descriptions for the gold-on-deep-ground art direction.
 *
 * These are deliberately long. Recraft rewards a brief that names composition,
 * pose, props and where the accent lands, and punishes anything that sounds
 * like a camera. Nothing here mentions lenses, depth of field, bokeh, lighting
 * rigs or photography, because the world is an icon panel, not a photograph.
 *
 * Keyed by the deck's own card ids, which scripts/lib/deck.mjs reads straight
 * out of tarot.html. If a key here is not a real card the build fails loudly
 * rather than shipping a prompt for a card that does not exist.
 */

/** The contract every one of the 78 inherits, verbatim. */
export const STYLE = [
  'Flat vector illustration for a tarot card interior. Portrait, 2:3, full bleed.',
  'No border, no frame, no title plate, no caption, no lettering and no numerals anywhere in the image.',
  'Byzantine icon logic drawn as modern vector: flat hierarchical space, no perspective, no cast shadows,',
  'no photographic lighting, and no camera, lens or film language of any kind.',
  'The ground is a deep saturated near-black field in the colour named below, filling the frame edge to edge.',
  'The figure and everything sacred in the frame are burnished gold, built from flat shapes with hard edges',
  'and a heavier gold contour. Interior modelling uses a few flat tonal steps of gold only — never a gradient,',
  'never a blur, never a glow.',
  'Every figure carries a struck nimbus behind the head: concentric gold rings with radiating rays of',
  'alternating length, drawn as crisp lines bitten into the plate. A halo here is struck metal, not light.',
  'Exactly one accent colour, named per card, is the only non-gold ink. It is flooded flat inside shapes.',
  'High contrast throughout: the gold must separate from the ground instantly, and the silhouette must read',
  'at thumbnail size before any detail resolves.',
  'Stylised anatomy and clinical restraint — reverent and iconic, never gore, never photographic.',
  'All figures are clothed.'
].join(' ');

/** Ground and accent per suit. Majors take their accent per card. */
export const PALETTE = {
  major:     { ground: 'deep oxblood near-black (#140A0C)', accent: null },
  plasmids:  { ground: 'deep oxblood near-black (#1A0A0A)', accent: 'vermilion (#D6451F)' },
  cultures:  { ground: 'deep indigo near-black (#0C1430)',  accent: 'pale aqua (#6FD6C8)' },
  nucleases: { ground: 'cold slate near-black (#0E1216)',   accent: 'steel white (#DCE6F0)' },
  organs:    { ground: 'deep bottle green near-black (#0A1A14)', accent: 'copper (#C9712F)' }
};

/** Accent for each major, chosen from the card's own meaning. */
export const MAJOR_ACCENT = {
  M0:'pale aqua (#6FD6C8)',  M1:'vermilion (#D6451F)',  M2:'pale aqua (#6FD6C8)',
  M3:'copper (#C9712F)',     M4:'steel white (#DCE6F0)',M5:'vermilion (#D6451F)',
  M6:'copper (#C9712F)',     M7:'steel white (#DCE6F0)',M8:'vermilion (#D6451F)',
  M9:'pale aqua (#6FD6C8)',  M10:'copper (#C9712F)',    M11:'steel white (#DCE6F0)',
  M12:'pale aqua (#6FD6C8)', M13:'steel white (#DCE6F0)',M14:'copper (#C9712F)',
  M15:'vermilion (#D6451F)', M16:'vermilion (#D6451F)', M17:'pale aqua (#6FD6C8)',
  M18:'pale aqua (#6FD6C8)', M19:'copper (#C9712F)',    M20:'steel white (#DCE6F0)',
  M21:'copper (#C9712F)'
};

export const SCENE = {

/* ---------------- major arcana ---------------- */

M0: `A single standing figure centred and frontal, filling most of the height, in a plain gold technician's coat
with the collar open. Both arms hang loose and the hands are empty, palms turned forward in the open gesture of
someone who has not yet been given anything to hold. The head is tilted slightly up. Behind it the struck nimbus
is drawn as an unbroken ring with no rays at all — the one card in the deck whose halo is unfinished. At the
figure's feet the ground opens into a shallow culture plate seen flat from above, a perfect circle, entirely
empty. Along the right edge a vertical column of sequence letters runs from top to bottom, every character
rendered as a plain gold tick rather than a letterform. A small accent-coloured moth rests on the figure's
shoulder.`,

M1: `A masked technician stands frontal and still at a flat gold bench that runs the full width of the frame,
seen straight on with no perspective. The right hand is raised high holding a single filament of double helix
upright like a taper; the left hand points down at an open culture plate on the bench. Laid out symmetrically on
the bench, like a saint's attributes: a plasmid rod, a culture flask, a nuclease blade and a perfused organ in a
glass case. Above the head, instead of a plain nimbus, a lemniscate of double helix drawn as a struck gold
figure-eight, with the rayed ring behind it. The accent colour appears only in the culture plate and in the
glowing contents of the flask.`,

M2: `A seated figure, frontal and absolutely symmetrical, centred low in the frame, robed in gold with the fabric
falling in flat vertical folds. Across the lap, held in both hands, is a long unrolled strip of messenger RNA
drawn as a ribbon of regular gold ticks. Behind the figure stand two tall columns, one solid gold and one in
outline only, with a veil of flat gold strung between them; the veil is patterned with a repeating codon triplet.
The nimbus is a triple concentric ring, denser than any other card. The figure's eyes are lowered and the mouth
is closed. The accent colour is used only for the ribbon's ticks.`,

M3: `A crowned figure reclines in a broad gold vessel that fills the lower half of the frame, one arm along the
rim, the other resting on the swell of the abdomen. The vessel is a bioreactor seen as a flat shape, its surface
crowded with small rising circles. Behind and above, a dense field of wheat drawn as repeated gold strokes fans
out to the frame edges. The nimbus is a ring of twelve rays of equal length. A single heavy cable runs from the
base of the vessel out of the bottom of the frame. The accent colour floods the contents of the vessel only, so
the card has one warm mass at its centre.`,

M4: `A figure seated square and rigid on a heavy block throne, frontal, knees apart, filling the centre of the
frame. Both hands grip the arms of the throne. The throne's face is incised with a patent diagram: a grid of
claim boxes. The figure wears flat armour plate rendered as overlapping gold rectangles and a square crown. The
nimbus is a plain ring with four long rays at the cardinals and nothing between them. Behind, a barren range of
angular gold peaks. Pinned across the figure's chest is a single document rendered in the accent colour, the only
non-gold shape in the card.`,

M5: `Three figures in strict hierarchy: one large central figure seated and frontal above, two smaller figures
kneeling in profile below, one to each side, filling the lower corners. The central figure raises two fingers of
the right hand in benediction and holds a stamped approval form in the left. Behind the throne hang two crossed
keys. The nimbus is a ring with rays only in the upper half, so the light falls forward onto the two kneeling
figures. The two lower figures have no nimbus at all. The accent colour appears only on the stamp mark on the
form and in the two keys' wards.`,

M6: `Two figures standing apart and frontal, one in each half of the frame, both nude only to the shoulders and
otherwise robed in flat gold. Between and above them, filling the top third, a single large winged figure with
arms outstretched over both, its wings drawn as rows of flat gold feathers. Each lower figure has a small ring
nimbus; the winged figure's nimbus is a full rayed sun. Behind the left figure, a tree of flat gold leaves.
Behind the right, a tree whose fruit are small cells in mid-division. The accent colour is used only in the
dividing cells, so the eye is pulled to the chimera the card is about.`,

M7: `A figure stands rigid and frontal in a low chariot that fills the bottom third of the frame, holding no
reins. The chariot is drawn as a flat gold capsid, geometric and faceted. Drawing it are two couchant beasts,
one solid gold and one in outline only, facing outward in opposite directions. Above the figure's shoulders a
canopy of small stars. The nimbus is a ring with eight rays. On the front of the chariot, a square plate bearing
a single injection needle. The accent colour appears only in the beasts' eyes and in the thin line of payload
visible inside the capsid.`,

M8: `A standing figure, frontal and calm, filling the centre, with both hands resting on the jaws of a large
amoeboid cell that rises to the figure's waist. The hands close the cell's membrane gently rather than forcing
it. The figure wears a simple belted robe and a chain of small flat flowers. The nimbus is a ring with the
lemniscate of infinity struck above it. The cell is drawn as a single flat gold shape with a heavy contour and a
ring of engulfed particles inside. The accent colour appears only in the engulfed particles, a line of small
marks curving through the cell's body.`,

M9: `A solitary hooded figure stands in profile at the right edge of the frame, head bowed, the body almost
entirely one flat gold shape. In the raised right hand, a lantern containing a single six-pointed star. In the
left, a long staff reaching the bottom of the frame. The nimbus is a narrow ring, mostly hidden by the hood. The
rest of the frame is empty ground except for a faint outline of a positive-pressure doorway behind the figure and
a line of floor tiles. The accent colour is used only in the lantern's star, which is the sole bright point in a
very dark card.`,

M10: `No human figure. A great wheel fills the frame, centred, drawn as a flat gold rotor seen face on, with
eight sample tubes set radially into it. The wheel's hub is a struck nimbus in its own right, concentric rings
with rays. At the four corners of the frame sit four small winged creatures, each reading from a book, each with
a small ring nimbus. Around the wheel's rim runs a band of plain gold ticks in place of letters. The accent
colour appears only in the contents of the eight tubes, which are at eight different heights, so the wheel reads
as mid-spin.`,

M11: `A seated figure, frontal and upright, centred, holding an upright nuclease blade in the right hand and a
balance in the left. The balance's two pans hang level and each contains a single strand of sequence. The figure
is crowned and robed, with one foot just visible beneath the hem. Behind, two plain columns and a drawn veil. The
nimbus is a ring with rays of exactly equal length all the way round, the only perfectly regular nimbus in the
deck. The accent colour appears only in the two sequence strands in the pans, identical in both, so the eye
checks them against each other.`,

M12: `A single figure suspended upside down by one ankle, centred, filling the full height, arms folded behind
the back and the free leg crossed behind the straight one. The figure hangs from a horizontal bar of flat gold
spanning the frame. The whole body is encased in a vessel of vitrified ice drawn as a flat faceted shape with a
heavy contour. The nimbus is struck around the inverted head and reads correctly even though the figure does not.
Fine frost needles radiate from the vessel's surface. The accent colour is used only in the frost needles, so the
cold is the only thing in the card that is not gold.`,

M13: `A skeletal figure in a long coat rides across the frame on a pale cell caught mid-division, moving left to
right, the only major arcanum with lateral movement. The rider is drawn as flat gold plates over a dark armature,
carrying a standard bearing a single apoptotic body. In the cell's wake, it dismantles itself into a neat line of
membrane-bound vesicles, evenly spaced and deliberately tidy. Three small figures lie in the path: a bishop, a
child and a fallen executive, each with a faint ring nimbus. On the horizon, a sun rising between two incubator
towers. The accent colour appears only in the vesicles and the rising sun.`,

M14: `A winged figure stands frontal and centred, one foot on dry ground and one in a shallow pool, pouring a
continuous stream between two vessels held at different heights. The stream is a single unbroken gold line. The
wings are rows of flat feathers. On the figure's chest, a small square bearing a feedback loop drawn as two
opposed arrows. The nimbus is a ring with rays and a small struck sun at the brow. Behind, a path leads to a low
range of hills with a crown of light above them. The accent colour appears only in the liquid in both vessels and
the line of stream between them.`,

M15: `A large horned figure sits frontal and heavy on a low block that fills the bottom third, wings spread wide
to the frame edges, one hand raised with the palm out. Chained loosely to rings in the block stand two smaller
human figures, one to each side, their chains clearly slack enough to lift off. The large figure's nimbus is
inverted: the rays point inward toward the head instead of outward. Each chained figure has a small intact ring
nimbus of their own. Running from the block to each figure is a feed line. The accent colour appears only in the
feed lines and in the raised palm's mark.`,

M16: `A tall containment tower fills the centre of the frame from bottom to top, struck near its crown by a
single bolt entering from the upper right as a hard-edged gold wedge. The tower's lid is blown clear and tumbles
away. Its membrane ruptures outward in flat angular shards. Two figures fall head-first on either side of the
tower, arms spread, robes streaming upward. Escaping cytoplasm pours from the breach in heavy curling gold
ribbons. Organelles and glass fragments hang suspended in the dark field. Neither falling figure has a nimbus —
the only card where the halo has been knocked off. The accent colour is used only in the bolt.`,

M17: `A kneeling figure at the lower centre, in profile, one knee on land and one foot in a pool, pouring from two
vessels: one into the pool, one onto the ground. The figure is largely unclothed in the traditional way but drawn
as flat gold with no modelling, entirely non-explicit. Above, one large eight-pointed star struck in gold
dominates the upper third, with seven smaller stars arranged around it. Behind, a single extremophile organism
rests on a rock, drawn as a small rounded shape with stubby limbs. The nimbus is replaced by the great star
itself. The accent colour appears only in the water in both vessels and the pool.`,

M18: `No upright human figure. A moon face, subtly misfolded and asymmetric, hangs high and centred, struck with a
ring nimbus that does not quite line up with the face inside it. Below, a path runs from the bottom of the frame
toward the horizon between two tall towers. On either side of the path, a dog and a wolf howl upward, their
outlines beginning to distort and repeat. In the pool at the bottom of the path, a crayfish-like misfolded protein
climbs out, spiral fibrils trailing. The accent colour appears only in the fibrils and the distorted edges of the
two howling animals.`,

M19: `A great sun fills the upper two-thirds of the frame, struck as concentric gold rings with long and short
rays alternating all the way round — the largest nimbus in the deck, belonging to the card rather than to a
person. Beneath it, a single small child figure sits frontal astride a pale horse, arms open, with their own
small ring nimbus. Behind, a low wall with four tall flowers, each drawn as a flat chloroplast disc on a stem.
The ground is rendered as horizontal bands. The accent colour appears only in the four flower-discs, so the eye
travels sun, child, then flowers.`,

M20: `A figure rises frontal and central from an open vessel in the lower half of the frame, arms raised, head
tilted back. To either side, two further figures rise from their own vessels, smaller, also with arms raised.
Above them all, a great winged figure fills the top third, sounding a long horn; from the horn's mouth issues a
read-out trace drawn as a row of gold peaks. Each of the three rising figures has a ring nimbus; the winged
figure's is rayed. The three vessels are open culture vessels, not graves. The accent colour appears only in the
read-out trace, which is the thing doing the summoning.`,

M21: `A single figure at the exact centre, frontal, floating, a short veil crossing the body, holding a short rod
in each hand. Around the figure runs a closed wreath drawn as a continuous ring of small linked cells, forming a
complete circuit with no gap. At the four corners of the frame sit four creatures: a winged human, an eagle, a
bull and a lion, each rendered as a flat gold shape with a small ring nimbus. The central figure's nimbus merges
with the wreath so that ring and halo are one. The accent colour appears only at the junctions where the wreath's
cells link, marking the closure.`

};

export default { STYLE, PALETTE, MAJOR_ACCENT, SCENE };
