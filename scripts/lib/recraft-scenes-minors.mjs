/* The 56 minor arcana.
 *
 * The research found a documented reason the Rider-Waite-Smith minors are
 * thinner than its majors, and it is a brief asymmetry rather than a talent
 * one: Waite gave Pamela Colman Smith a prescribed symbolic inventory for the
 * majors and, apparently, only lists of divinatory meanings for the minors.
 * Dense majors and spare minors is the predictable output of that brief. The
 * first version of this file repeated the mistake exactly - written scenes for
 * the 22, a formula for the 56.
 *
 * So every numbered minor below names the same six things and nothing else:
 *   1. the paper ground and its repeating motif (set by the generator)
 *   2. the counted suit prop in its parity arrangement
 *   3. the parity itself - even closes the interlace, odd lays one more
 *      prop upright through the centre
 *   4. one action verb from a closed list
 *   5. one or two props naming the social world
 *   6. staging: shallow playing area, low hard horizon, plain sky above
 *
 * The parity device is from the Tarot de Marseille and it is what makes a
 * seven countable at a glance without reading the title.
 *
 * Courts are a separate grammar and must not be written as minors with a
 * crown. They take the four-tier posture scheme, the silver ground, and a
 * halo grade that agrees with the tier.
 */

/* How each suit's prop arranges itself when counted. */
/* What each suit prop actually IS. Without this the model falls straight back
 * to the Rider-Waite ancestor: a nuclease becomes a sword, a plasmid becomes a
 * baton, a culture becomes a cup and an organ becomes a coin. Named every time
 * the prop is drawn. */
export const SUIT_PROP = {
  plasmids:  'A PLASMID ROD is a straight shaft of pale bone ending in a closed circular loop of double-stranded ' +
             'DNA, the loop drawn large enough that its rungs of base pairs are countable, with two or three ' +
             'smaller daughter loops budding along the shaft. The closed ring is the suit sign and must always ' +
             'read as a ring. It is never a plain baton, club or staff.',
  cultures:  'A CULTURE FLASK is a conical glass vessel of culture medium with a hard-edged meniscus line across ' +
             'it, a scatter of round colony dots growing on the surface of the medium, and a cotton or foil plug ' +
             'at the neck. It is never a plain cup, chalice or goblet.',
  nucleases: 'A NUCLEASE BLADE is a restriction enzyme drawn as a weapon: the grip is a folded protein rendered ' +
             'as a coiled ribbon, and the cutting edge is a strip of double-stranded DNA whose base pairs read ' +
             'as fine teeth, interrupted at a staggered cut leaving two sticky ends. It is never a plain sword ' +
             'or knife.',
  organs:    'An ORGAN CASE is a flat glass disc holding a single perfused organ, its branching vasculature drawn ' +
             'as fine line, fed by two cannulae entering at the rim, with a five-pointed arrangement of ports ' +
             'incised around the edge. It is never a plain coin, disc or pentacle.'
};

/* The ground motif, different per suit, and biological in each case. */
export const SUIT_MOTIF = {
  plasmids:  'small closed DNA rings in a regular repeat, like a damask of circles',
  cultures:  'a lawn of round bacterial colonies in a regular repeat, each with a scalloped edge',
  nucleases: 'a repeat of short double-helix segments laid in a herringbone',
  organs:    'a repeat of branching vascular trees, each closing into a hexagonal cell of the lattice'
};

export const SUIT_ARRANGEMENT = {
  plasmids:  'Plasmid rods are straight objects that cross into a woven lattice.',
  cultures:  'Culture flasks are discrete objects tiled in a symmetrical grid, the ground motif filling the gaps between them.',
  nucleases: 'Nuclease blades are curved objects whose arcs interlace into a mandorla shape.',
  organs:    'Organ cases are discrete objects tiled in a symmetrical grid, the ground motif filling the gaps between them.'
};

/* The four court tiers: posture, ground and nimbus grade all agree. */
export const COURT_TIER = {
  Spore:     { halo:'square',   posture:'Standing alone in an open landscape, holding the suit prop up in both hands and looking at it. Young, light, entirely absorbed.' },
  Vector:    { halo:'square',   posture:'Mounted and in profile, moving across the frame. The only court tier in motion.' },
  Matrix:    { halo:'outlined', posture:'Seated frontal on a throne carved with the suit beast, holding the suit prop in one hand and one living attribute in the other.' },
  Architect: { halo:'outlined', posture:'Seated frontal and filling the width of the frame on a throne carved with the suit beast. The most upright figure in the suit.' }
};

/* Six cards carry no figure at all, matching the count RWS arrived at.
   On the Aces the Hand of God springs from the border itself rather than
   from a cloud, because in a non-narrative context that is where it comes
   from, and because a permeable frame is exactly the Ace's meaning. */
export const FIGURELESS = new Set(['P0', 'C0', 'N0', 'O0', 'P7', 'N2']);

export const SCENE_MINORS = {

/* ---------------- Plasmids · Wands · Fire ---------------- */

P0:  `No figure. The Hand of God springs from the border itself at the left, open and ungloved, grasping one plasmid rod upright so the rod fills the vertical centre. Small new loops bud along the shaft. A far hillside with a sealed culture keep sits on the low horizon.`,
P1:  `Two plasmid rods cross into a lattice, one clamped to a parapet and one in hand. A figure stands behind the parapet and SURVEYS, looking out over a fermentation park that recedes as flat horizontal bands. A globe-shaped culture vessel rests on the parapet. Low hard horizon in the lower third, plain sky above.`,
P2:  `Three plasmid rods: two cross into a lattice and the third stands fully rendered upright through the centre, breaking the symmetry. A figure in profile at the right GUARDS the ground before a wide estuary of culture tanks. A perfusion channel wall runs along the bottom. Shallow playing area, plain sky.`,
P3:  `Four plasmid rods cross into a closed symmetrical lattice forming an arch across the upper half, hung with a swag of small flat flowers. Two small figures beneath OFFER bouquets upward. A membrane wall and a grown gate behind. Low horizon, plain sky.`,
P4:  `Five plasmid rods: four cross into a lattice and the fifth stands fully rendered upright through the centre. Five figures BLOCK one another in a loose scrimmage across the middle, each with a hand on a rod, none dominant. A specimen stall at the edge, flasks racked on it. Shallow playing area, flat ground.`,
P5:  `Six plasmid rods cross into a closed lattice. One mounted figure CARRIES a laurel of flat leaves through the centre at larger scale, five walking figures beneath. A membrane gate behind, its pores visible on the low horizon, plain sky above.`,
P6:  `Seven plasmid rods: six cross into a lattice below and the seventh stands fully rendered upright through the centre, held by a single figure above who BLOCKS from high ground. A rough stone bank beneath. Low hard horizon, plain sky.`,
P7:  `No figure. Eight plasmid rods cross into a closed symmetrical lattice, all eight hanging in the air at a steep angle as if thrown, their loops at eight heights. The flat horizon of a fermentation field below. Plain sky. The one numbered Plasmid with nobody in it.`,
P8:  `Nine plasmid rods: eight cross into a lattice forming a close palisade and the ninth stands fully rendered upright through the centre, held by a bandaged figure who GUARDS from in front of it. A membrane wall behind, its pores visible. Low horizon, plain sky.`,
P9:  `Ten plasmid rods cross into a closed lattice, gathered into one heavy bundle. A single bowed figure CARRIES the whole bundle against the chest, the rods splaying above the head so the mass reads before the person does. A row of bioreactor columns on the far horizon. Plain sky.`,
P10: `A young figure stands alone in a flat open field of low colony mounds, holding a single plasmid rod upright in both hands and looking up at its closed loop. The rod is twice their height. A salamander motif is worked small on the tunic. Behind, three low incubators on the horizon.`,
P11: `A figure rides in profile across the frame, armoured in flat overlapping plates worked with salamanders, one plasmid rod planted at the side like a standard, the body leaning hard forward. The horse is drawn as one solid mass. Behind, a flat band of dried medium and a single incubator.`,
P12: `A figure sits frontal on a throne whose back is carved with a salamander biting its own tail, holding a plasmid rod upright in the right hand and a single flat sunflower — the living attribute — in the left. A small cat sits frontal at the foot of the throne. Behind, a walled culture garden of flat shapes.`,
P13: `A figure sits frontal and square on a high throne, filling the width of the frame, crowned, holding one plasmid rod upright. The throne is carved with salamanders at both arms and the robe is worked with them in repeat. Behind, a flat range of incubator towers under a plain sky.`,

/* ---------------- Cultures · Cups · Water ---------------- */

C0:  `No figure. The Hand of God springs from the border itself at the left, open, bearing one culture flask that dominates the frame. From its mouth five streams pour down as flat ribbons into a still pool below where lilies float. A dove descends into the mouth bearing a disc. Low horizon, plain sky.`,
C1:  `Two culture flasks tiled in a symmetrical grid, the ground motif filling the gap between them. Two figures face one another in profile and OFFER, each holding one flask forward so the two almost touch at the card's midpoint. A caduceus rises between them. Shallow playing area, plain sky.`,
C2:  `Three culture flasks: two tiled symmetrically and the third fully rendered upright through the centre. Three figures in a close ring OFFER them upward so the three meet at the top. Fruit and vine along the lower edge, a low agar wall behind, set and scored like a poured plate. Low horizon.`,
C3:  `Four culture flasks tiled in a symmetrical grid. A single seated figure MOURNS, arms folded, knees drawn up, looking down and away from three standing at the feet while a fourth is held out at eye level, unregarded. A tree and a membrane wall behind, its pores visible. Low horizon, plain sky.`,
C4:  `Five culture flasks: four tiled symmetrically and the fifth fully rendered upright through the centre, standing behind an unseeing cloaked figure who MOURNS in profile, head bowed. Three lie overturned with their contents spilled flat across the ground. A bridge of cartilage and a perfusion channel behind. Low horizon.`,
C5:  `Six culture flasks tiled in a symmetrical grid, each holding a single white flower. A small child figure OFFERS one forward in a walled culture garden. A low agar wall and a culture-dome doorway behind. Shallow playing area, plain sky.`,
C6:  `Seven culture flasks: six tiled symmetrically and the seventh fully rendered upright through the centre. A single figure in silhouette at the right COUNTS them, facing a bank of cloud in which they float, each holding a different vision — a face, a veiled shape, a serpent, a tower, jewels, a laurel, a dragon. Low horizon.`,
C7:  `Eight culture flasks tiled in a symmetrical grid with one gap left in the top row. A single robed figure CARRIES a single plasmid rod away from them into the distance, back turned. A waning moon above, a shore of set agar and a perfusion channel behind. Low horizon.`,
C8:  `Nine culture flasks: eight tiled symmetrically in a long arc on a draped table and the ninth fully rendered upright through the centre. A single broad seated figure GUARDS them, frontal, arms folded, satisfied. A banqueting bench and a hung curtain behind. Shallow playing area.`,
C9:  `Ten culture flasks tiled in a symmetrical arc across the upper half. Two adult figures beneath OFFER with arms raised while two small figures dance. A low culture dome and a membrane gate on the horizon, plain sky above.`,
C10: `A young figure stands alone on a shore of set agar, holding a single culture flask up in both hands at eye level, a small fish rising inside it to look back. The tunic is worked with flat flowers. Behind, a band of calm sea and nothing else.`,
C11: `A figure rides in profile across the frame, winged at the heels and at the helm, holding one culture flask forward in both hands, the whole silhouette narrow and vertical. The horse moves at a walk. Behind, a flat stream crosses the lower third.`,
C12: `A figure sits frontal on a throne carved with fish and shells at the water's edge, gazing down into an ornate covered culture flask cradled in both hands at the lap, a single white lily — the living attribute — resting against the arm of the throne. The flask is the most elaborate object in the suit.`,
C13: `A figure sits frontal and square on a throne that floats on a flat sea, filling the width of the frame, holding one culture flask in the right hand and a short sceptre in the left. The throne's base is a single block with the water banded around it. A fish breaks the surface at the lower right.`,

/* ---------------- Nucleases · Swords · Air ---------------- */

N0:  `No figure. The Hand of God springs from the border itself at the top, grasping one nuclease blade upright, point to the sky, filling the vertical centre. A crown rings the point, hung with a palm and an olive branch. A flat range of jagged peaks below. Plain sky.`,
N1:  `Two nuclease blades whose arcs interlace into a mandorla shape above the head. A blindfolded figure seated on a low block BLOCKS, arms crossed hard across the chest, one blade in each hand. A flat medium sea with scattered colony islands behind and a crescent moon. Low horizon.`,
N2:  `No figure. Three nuclease blades: two interlacing into a mandorla and the third fully rendered upright through the centre, all three piercing a single large stylised heart that fills the frame. Flat bands of rain behind. The one numbered Nuclease with nobody in it.`,
N3:  `Four nuclease blades whose arcs interlace into a mandorla above. A single recumbent figure MOURNS, lying full length on a flat tomb along the bottom edge, hands folded. A panel of stained membrane and a wall of stacked vertebrae behind. Shallow playing area.`,
N4:  `Five nuclease blades: four interlacing into a mandorla and the fifth fully rendered upright through the centre. A figure in the foreground STEALS them, holding two and looking back over the shoulder while two further figures depart bowed. A ragged shoreline behind. Low horizon.`,
N5:  `Six nuclease blades whose arcs interlace into a mandorla, stood upright in the hull of a shallow flat boat. A ferryman CARRIES a hooded figure and a child across the full width of the frame, poling from the stern. Flat water ahead, broken water behind. Low horizon.`,
N6:  `Seven nuclease blades: six interlacing into a mandorla and the seventh fully rendered upright through the centre. A single figure STEALS five of them, bundled awkwardly against the body, points trailing, striding away. A row of flat culture domes on the far horizon.`,
N7:  `Eight nuclease blades whose arcs interlace into a closed mandorla around a single bound and blindfolded figure, centred and filling the height, who BLOCKS nothing — the blades do not touch. Flat marshland and a distant sealed culture keep behind. Low horizon.`,
N8:  `Nine nuclease blades: eight interlacing into a mandorla and the ninth fully rendered upright through the centre, the whole stacked as a horizontal ladder filling the upper two-thirds. A figure sits up in a perfusion cot below and MOURNS, face covered by both hands. A bedcover worked with colony rosettes. Shallow playing area.`,
N9:  `Ten nuclease blades whose arcs interlace into a closed mandorla, set in a row down the length of a single prone figure who lies face down along the bottom edge beneath a flat cloak. A black sky gives way to one clear hard-edged band at the horizon.`,
N10: `A young figure stands alone on high flat ground, alert, holding a single nuclease blade upright in both hands, hair and clothing blown to one side. Birds cross the plain sky behind in a scatter. The pose is poised rather than committed.`,
N11: `A figure charges in profile across the frame, mounted, blade raised high, cloak streaming, the silhouette leaning hard forward — the most kinetic figure in the deck. Flat hyphal trees bend behind in the same direction.`,
N12: `A figure sits frontal on a high throne above a flat cloud line, carved with butterflies and a sylph, one nuclease blade held upright in the right hand, the left hand extended open, palm up, holding a single butterfly — the living attribute. The expression is direct.`,
N13: `A figure sits frontal and absolutely square on a throne carved with butterflies and a crescent, filling the width of the frame, one nuclease blade held upright and slightly tilted, both feet planted. The most symmetrical figure in the deck. Flat cloud behind.`,

/* ---------------- Organs · Pentacles · Earth ---------------- */

O0:  `No figure. The Hand of God springs from the border itself at the left, open palm upward, bearing a single organ case — a flat disc containing a perfused organ, incised with a five-pointed figure — that fills a quarter of the frame. A walled garden with an arch of lilies and a path leading out below. Low horizon.`,
O1:  `Two organ cases tiled in a symmetrical grid, bound by a flat lemniscate ribbon looping across the body of a single figure who COUNTS them, one in each hand at different heights. A flat medium sea with two culture barges behind, riding high and low. Low horizon.`,
O2:  `Three organ cases: two tiled symmetrically and the third fully rendered upright through the centre, set into a flat stone arch filling the upper two-thirds. Below, a figure in a workshop apron BUILDS with two others who hold a plan. A wet bench and a grown doorway behind.`,
O3:  `Four organ cases tiled in a symmetrical grid, forming a vertical column through a single crowned figure who GUARDS, clutching one hard against the chest, standing on two, a fourth balanced above the crown. A flat stand of bioreactor columns on the horizon. Shallow playing area.`,
O4:  `Five organ cases: four tiled symmetrically and the fifth fully rendered upright through the centre, set in a lit window filling the upper half. Two figures beneath CARRY themselves through flat snow, one on a crutch, both bowed, passing the window without looking. Low horizon.`,
O5:  `Six organ cases tiled in a symmetrical grid in a descending diagonal. A standing merchant figure OFFERS them from one hand into the hands of two kneeling figures, a balance in the other hand. A specimen stall behind, flasks racked on it. Shallow playing area.`,
O6:  `Seven organ cases: six tiled symmetrically among flat leaves and the seventh fully rendered upright through the centre. A single figure in profile at the right COUNTS them, leaning both hands on a tool, looking down at the bank of growth. A low agar wall behind, set and scored like a poured plate. Low horizon.`,
O7:  `Eight organ cases tiled in a symmetrical grid, stacked as a vertical column at the left. A seated craftsman figure BUILDS, bent over a bench cutting a fresh case. A flat stand of bioreactor columns on the far horizon, a bioreactor column behind. Shallow playing area.`,
O8:  `Nine organ cases: eight tiled symmetrically among flat vines and the ninth fully rendered upright through the centre. A single figure GUARDS a vineyard, one hand resting on a hooded falcon at the wrist, the other on a vine. A hyphal wall behind, matted and fibrous. Low horizon.`,
O9:  `Ten organ cases tiled in a symmetrical lattice laid across the whole composition. Beneath a flat archway an old figure sits at the right with two hounds and COUNTS, a couple stands at the left, a child looks on. A membrane gate behind, its pores visible. Shallow playing area.`,
O10: `A young figure stands alone in a flat green field, holding a single organ case up in both hands at eye level, entirely absorbed in it. Nothing else occupies the frame but the horizon band and one branching hyphal tree.`,
O11: `A figure sits in profile on a heavy standing horse that does not move, holding one organ case out flat on the open palm. The horse is one solid mass — the stillest figure in the deck. Behind, flat culture-bed furrows run to the horizon.`,
O12: `A figure sits frontal on a throne carved with goats and fruit in a flat bower of colony rosettes, looking down at one organ case cradled in both hands at the lap, a small rabbit — the living attribute — sitting at the lower right. A low agar wall behind, set and scored like a poured plate.`,
O13: `A figure sits frontal and square on a throne carved with bulls' heads at the end of a cultivated field, filling the width of the frame, armoured beneath a robe worked with vines, one organ case resting on the right knee and a short sceptre in the left hand.`

};

export default { SCENE_MINORS, SUIT_ARRANGEMENT, COURT_TIER, FIGURELESS };
