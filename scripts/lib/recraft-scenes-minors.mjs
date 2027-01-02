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
 * crown. They take the four-tier posture scheme, their suit's paper ground, and a
 * halo grade that agrees with the tier.
 */

/* How each suit's prop arranges itself when counted. */
/* What each suit prop actually IS. Without this the model falls straight back
 * to the Rider-Waite ancestor: a pipette becomes a sword, a plasmid becomes a
 * baton, a flask becomes a cup and a colony becomes a coin. Named every time
 * the prop is drawn. */
export const SUIT_PROP = {
  plasmids:  'A PLASMID ROD is a straight shaft of pale bone ending in a closed circular loop of double-stranded ' +
             'DNA, the loop drawn large enough that its rungs of base pairs are countable. ONE rod carries ONE ' +
             'ring, and that ring sits at the TOP of the shaft: do not bud smaller daughter loops along the ' +
             'shaft, because a viewer counting the card cannot tell a daughter loop from another rod and will ' +
             'miscount. One shaft, one ring at its head, nothing else ringed. The closed ring is the suit sign ' +
             'and must always read as a ring. It is never a plain baton, club or staff. THE RING IS MADE OF THE DNA ITSELF: its rim is the two backbones winding round the circle with the base pairs as rungs between them, and nothing else. Do not draw a plain hoop, frame, wheel or bone circle and then set a separate piece of DNA inside it. There is no second ring. The two backbones ARE the ring.',
  flasks:    'A FLASK is a conical glass vessel of culture medium with a hard-edged meniscus line across it, a ' +
             'scatter of round colony dots growing on the surface of the medium, and a cotton or foil plug at ' +
             'the neck. It is never a plain cup, chalice or goblet.',
  pipettes:  'A PIPETTE is an air-displacement PIPETTOR, the handheld laboratory instrument, and NEVER a ' +
             'hypodermic syringe. IT IS THIS DECK\'S SWORD AND IS WIELDED AS ONE: it pierces, it stands ' +
             'planted upright in the ground, it is crossed with its fellows, it is carried in a bundle like ' +
             'a sheaf of blades, it is brandished and it is driven through what it cuts. Orient it however ' +
             'the action demands - point up when it is raised or brandished, point down when it is driven ' +
             'in - and let the long tapered tip read as the business end that does the work. From the ' +
             'plunger end it has exactly four parts: (1) a small flat plunger ' +
             'button standing clear ABOVE the body on a thin exposed stem; (2) a straight slim barrel with ' +
             'graduation marks ruled down ONE side only; (3) a hard shoulder where the barrel ends and the ' +
             'disposable tip seats, and this shoulder steps INWARD, so the tip begins NARROWER than the ' +
             'barrel, never flaring outward; (4) a long smooth tip tapering to a fine point, the tip ' +
             'visibly LONGER than the barrel — about four parts tip to three parts barrel — with a single ' +
             'bead of liquid hanging at the point. It has NO needle, NO hollow cannula, NO finger flange or ' +
             'finger grips at the barrel, NO thumb ring, and NO cylinder of graduated fluid inside the ' +
             'barrel. Drawing it as a hypodermic syringe is the single most common way to get this object ' +
             'wrong and is always wrong. Its violence is selection — it takes one and leaves the rest. ' +
             'It is never a staff, wand or dart; its SHAPE is always the pipettor described above, even ' +
             'though what it DOES on the card is the work of a sword.',
  colonies:  'A COLONY is a round growth on set agar: a lobed disc with a scalloped edge, concentric growth ' +
             'rings stepping inward to a dense centre, and three or four small satellite colonies around it. ' +
             'It is never a plain coin, disc, pentacle or star.'
};

/* The ground motif, different per suit, and biological in each case. */
export const SUIT_MOTIF = {
  plasmids:  'small closed DNA rings in a regular repeat, like a damask of circles',
  flasks:    'a repeat of concentric ripple rings, as of single drops falling into still medium',
  pipettes:  'a repeat of fine tapered pipette tips laid in a herringbone, points all one way',
  colonies:  'a lawn of round colonies in a regular repeat, each with a scalloped edge and a dense centre'
};

export const SUIT_ARRANGEMENT = {
  plasmids:  'Plasmid rods are straight objects that cross into a woven lattice.',
  flasks:    'Flasks are discrete objects tiled in a symmetrical grid, the ground motif filling the gaps between them.',
  pipettes:  'Pipettes are slender tapered objects laid so their shafts cross into a mandorla of intersecting lines, tips outward. EVERY pipette is drawn COMPLETE and UNBROKEN along its whole length — plunger button, stem, barrel, shoulder and full tapered tip all present on each one. Where two shafts cross, the nearer one passes unbroken over the farther one; a pipette is never cut short, never fades out, never ends at another object, and no part of one is ever left off the card. Count the complete instruments, not the visible fragments.',
  colonies:  'Colonies are discrete round objects tiled in a symmetrical grid, the ground motif filling the gaps between them.'
};

/* The four court tiers: posture, ground and nimbus grade all agree. */
export const COURT_TIER = {
  Aliquot: { halo:'round', posture:'Standing alone in an open landscape, holding the suit prop up in both hands and looking at it. Young, light, entirely absorbed. A measured portion drawn off something larger, not yet committed to any use.' },
  /* Kinesis is the knight, and a knight is mounted. Walking the rank across
     the card made it read as a traveller rather than a cavalier, so it now
     rides, and the mount is grown from the suit's own material like the
     thrones above it rather than being a borrowed horse.
     Saying "not a horse" was not enough: T11 drew a plain horse with a
     bitted bridle and C11 drew an equine with hooves, while P11 and F11
     got it right from the same words. So the clause now names the animal
     to DRAW and gives the four tells to CHECK, the way Ferment does. */
  Kinesis: { halo:'round', posture:'MOUNTED and riding across the frame in profile, carrying the suit prop FORWARD LIKE A LANCE, levelled ahead of the rider rather than raised overhead. This rank is always astride a mount and never on foot. Rider and mount both face the direction of travel and lean into it. THE MOUNT IS DRAWN LIKE THIS: a long-bodied amphibian creature grown of the same material as the suit, in flat heraldic silhouette. It has a BROAD BLUNT HEAD and a WIDE SHALLOW MOUTH. It carries FEATHERY EXTERNAL GILL-FRILLS standing out in a fan behind the skull, in the place where a horse would carry its ears and the crest of its mane. It has a THICK TAPERING TAIL held clear of the ground. ITS FEET ARE SOFT SPREADING TOES AND IT HAS NO HOOVES. Its harness is MEMBRANE - plain strapping with no metal bit and no buckled bridle - and its caparison hem is a scalloped colony border. CHECK THE MOUNT LIKE THIS, because this is the clause the deck gets wrong most often: a horse gives itself away in four places, and they are the MUZZLE, the MANE, the HOOVES and the BIT. Look for each of the four in turn. If the animal on the card has any one of them, a horse has been drawn and the card is wrong. The only court tier in motion, and the motion is a response to something off the card: this rank does not choose its direction so much as it is set going.' },
  /* The retinue used to be left open, and the plates answered three different
     ways: P12 and F12 drew about fourteen attendants sharing ONE face, T12
     hid the problem behind masks, C12 drew four people who are plainly
     different. Four is now the count, because four faces can be told apart
     and fourteen cannot, and the rule says what to DRAW and how to CHECK it
     rather than naming the abstraction and hoping. C12 is the reference. */
  Quorum:  { halo:'round', posture:'Seated frontal on a throne grown from the suit material, holding the suit prop. The figure is not alone, so the card reads as a population that has reached the threshold where it acts as one body. DRAW EXACTLY FOUR ATTENDANTS AND NO MORE, two standing to each side of the throne, all facing forward. FOUR IS THE COUNT BECAUSE FOUR FACES CAN BE TOLD APART AND FOURTEEN CANNOT. The four wear the SAME dress, hold the SAME prop and stand in the SAME posture, and that uniformity is what makes them one body. BUT THEY ARE FOUR DIFFERENT PEOPLE AND NOT ONE FACE REPEATED. Test it the same way as the rest of the deck: cover everything but the four heads and compare them in pairs, and every pair must differ in at least THREE of hair colour, hair texture or cut, face shape, nose, and apparent age. Vary their ages and their descent across the four. An attendant may be old, and an attendant may be bearded.' },
  Ferment: { halo:'round', posture:'Seated frontal and filling the width of the frame on a throne grown from the suit material, the most upright figure in the suit. The vessel beneath and around the throne is visibly working - rising, clouding, throwing off bubbles in flat drawn rows - a long reaction already well under way and in no hurry. Mastery as something slow that cannot be rushed.' }
};

/* Six cards carry no figure at all, matching the count RWS arrived at.
   On the Aces the Hand of God enters from the edge of the picture rather than
   from a cloud, because in a non-narrative context that is where it comes
   from, and because a permeable frame is exactly the Ace's meaning. */
export const FIGURELESS = new Set(['P0', 'F0', 'T0', 'C0', 'P7', 'T2']);

export const SCENE_MINORS = {

/* ---------------- Plasmids · Wands · Fire ---------------- */

P0:  `No figure. The Hand of God enters from the left edge of the picture, open and ungloved, grasping one plasmid rod upright so the rod fills the vertical centre. Small new loops bud along the shaft. A far hillside with a sealed culture keep sits on the low horizon.`,
P1:  `Two plasmid rods cross into a lattice, one clamped to a parapet and one in hand. A figure stands behind the parapet and SURVEYS, looking out over a fermentation park that recedes as flat horizontal bands. A globe-shaped culture vessel rests on the parapet. Low hard horizon in the lower third, plain sky above.`,
P2:  `Three plasmid rods: two cross into a lattice and the third stands fully rendered upright through the centre, breaking the symmetry. A figure in profile at the right GUARDS the ground before a wide estuary of culture tanks. A perfusion channel wall runs along the bottom. Shallow playing area, plain sky.`,
P3:  `Four plasmid rods cross into a closed symmetrical lattice forming an arch across the upper half, hung with a swag of small flat flowers. Two small figures beneath OFFER bouquets upward. A membrane wall and a grown gate behind. Low horizon, plain sky.`,
P4:  `Five plasmid rods: four cross into a lattice and the fifth stands fully rendered upright through the centre. Five figures BLOCK one another in a loose scrimmage across the middle, each with a hand on a rod, none dominant. A specimen stall at the edge, flasks racked on it. Shallow playing area, flat ground.`,
P5:  `Six plasmid rods cross into a closed lattice. One mounted figure CARRIES a laurel of flat leaves through the centre at larger scale, five walking figures beneath. A membrane gate behind, its pores visible on the low horizon, plain sky above. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 6 plasmid rods on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 6 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
P6:  `Seven plasmid rods: six cross into a lattice below and the seventh stands fully rendered upright through the centre, held by a single figure above who BLOCKS from high ground. A rough bank of set agar and bone beneath. Low hard horizon, plain sky.`,
P7:  `No figure. Eight plasmid rods cross into a closed symmetrical lattice, all eight hanging in the air at a steep angle as if thrown, their loops at eight heights. The flat horizon of a fermentation field below. Plain sky. The one numbered Plasmid with nobody in it.`,
P8:  `Nine plasmid rods: eight cross into a lattice forming a close palisade and the ninth stands fully rendered upright through the centre, held by a bandaged figure who GUARDS from in front of it. A membrane wall behind, its pores visible. Low horizon, plain sky.`,
P9:  `Ten plasmid rods cross into a closed lattice, gathered into one heavy bundle. A single bowed figure CARRIES the whole bundle against the chest, the rods splaying above the head so the mass reads before the person does. A row of bioreactor columns on the far horizon. Plain sky. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 10 plasmid rods on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 10 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
P10: `A young figure stands alone in a flat open field of low colony mounds, holding a single plasmid rod upright in both hands and looking up at its closed loop. The rod is twice their height. A salamander motif is worked small on the tunic. Behind, three low incubators on the horizon.`,
P11: `A figure rides in profile across the frame, armoured in flat overlapping plates worked with salamanders, one plasmid rod planted at the side like a standard, the body leaning hard forward. The mount is drawn as one solid mass. Behind, a flat band of dried medium and a single incubator.`,
P12: `A figure sits frontal on a throne whose back is carved with a salamander biting its own tail, holding a plasmid rod upright in the right hand and a single flat sunflower — the living attribute — in the left. A small cat sits frontal at the foot of the throne. Behind, a walled culture garden of flat shapes. GROUND: the paper ground named above runs continuously to all four edges of the picture. There are NO white or pale vertical strips, bands, borders or margins down the left or right side, and no part of the field is left a different colour from the rest.`,
P13: `A figure sits frontal and square on a high throne, filling the width of the frame, crowned, holding one plasmid rod upright. The throne is carved with salamanders at both arms and the robe is worked with them in repeat. Behind, a flat range of incubator towers under a plain sky.`,

/* ---------------- Flasks · Cups · Water ---------------- */

F0:  `No figure. The Hand of God enters from the left edge of the picture, open, bearing one flask that dominates the frame. From its mouth five streams pour down as flat ribbons into a still pool below where lilies float. A dove descends into the mouth bearing a disc. Low horizon, plain sky.`,
F1:  `Two flasks tiled in a symmetrical grid, the ground motif filling the gap between them. Two figures face one another in profile and OFFER, each holding one flask forward so the two almost touch at the card's midpoint. A caduceus rises between them. Shallow playing area, plain sky.`,
F2:  `Three flasks: two tiled symmetrically and the third fully rendered upright through the centre. Three figures in a close ring OFFER them upward so the three meet at the top. Fruit and vine along the lower edge, a low agar wall behind, set and scored like a poured plate. Low horizon.`,
F3:  `Four flasks tiled in a symmetrical grid. A single seated figure MOURNS, arms folded, knees drawn up, looking down and away from three standing at the feet while a fourth is held out at eye level, unregarded. A tree and a membrane wall behind, its pores visible. Low horizon, plain sky.`,
F4:  `Five flasks: four tiled symmetrically and the fifth fully rendered upright through the centre, standing behind an unseeing cloaked figure who MOURNS in profile, head bowed. Three lie overturned with their contents spilled flat across the ground. A bridge of cartilage and a perfusion channel behind. Low horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 5 flasks on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 5 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
F5:  `Six flasks tiled in a symmetrical grid, each holding a single flower of warm cream, which is a TINTED off-white and never pure white. A small child figure OFFERS one forward in a walled culture garden. A low agar wall and a culture-dome doorway behind. Shallow playing area, plain sky. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 6 flasks on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 6 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
F6:  `Seven flasks: six tiled symmetrically and the seventh fully rendered upright through the centre. A single figure in silhouette at the right COUNTS them, facing a bank of cloud in which they float, each holding a different vision — a face, a veiled shape, a serpent, a tower, jewels, a laurel, a dragon. Low horizon.`,
F7:  `Eight flasks tiled in a symmetrical grid with one gap left in the top row. A single robed figure CARRIES a single plasmid rod away from them into the distance, back turned. A waning moon above, a shore of set agar and a perfusion channel behind. Low horizon.`,
F8:  `Nine flasks: eight tiled symmetrically in a long arc on a draped table and the ninth fully rendered upright through the centre. A single broad seated figure GUARDS them, frontal, arms folded, satisfied. A banqueting bench and a hung curtain behind. Shallow playing area.`,
F9:  `Ten flasks tiled in a symmetrical arc across the upper half. Two adult figures beneath OFFER with arms raised while two small figures dance. A low culture dome and a membrane gate on the horizon, plain sky above.`,
F10: `A young figure stands alone on a shore of set agar, holding a single flask up in both hands at eye level, a small fish rising inside it to look back. The tunic is worked with flat flowers. Behind, a band of calm sea and nothing else. ANATOMY: this figure has exactly TWO feet, both the same colour as each other and both belonging to the same body. There is no third foot, no spare foot and no extra foot of any colour showing at the hem or base of the robe.`,
F11: `A figure rides in profile across the frame, winged at the heels and at the helm, holding one flask forward in both hands, the whole silhouette narrow and vertical. The mount moves at a walk. Behind, a flat stream crosses the lower third.`,
F12: `A figure sits frontal on a throne carved with fish and shells at the water's edge, gazing down into an ornate covered flask cradled in both hands at the lap, a single lily of warm cream, a TINTED off-white and never pure white — the living attribute — resting against the arm of the throne. The flask is the most elaborate object in the suit.`,
F13: `A figure sits frontal and square on a throne that floats on a flat sea, filling the width of the frame, holding one flask in the right hand and a short sceptre in the left. The throne's base is a single block with the water banded around it. A fish breaks the surface at the lower right.`,

/* ---------------- Pipettes · Swords · Air ---------------- */

T0:  `No figure. The Hand of God enters from the top edge of the picture, grasping one pipette and holding it ALOFT in triumph, filling the vertical centre, exactly as the Ace of Swords raises its blade: the hand grips the barrel and the long tapered TIP POINTS UP toward the top of the card. A crown rings the shaft below the hand, hung with a palm and an olive branch. A flat range of jagged peaks below. Plain sky.`,
T1:  `Two pipettes whose shafts cross into a mandorla shape above the head. A blindfolded figure seated on a low block BLOCKS, arms crossed hard across the chest, one pipette in each hand. A flat medium sea with scattered colony islands behind and a crescent moon. Low horizon.`,
T2:  `No figure. Three pipettes driven clean THROUGH a single large heart that fills the frame — entering on one side and emerging on the other, the way the Three of Swords pierces its heart. THE HEART IS AN ANATOMICALLY CORRECT HUMAN HEART, not a symmetrical valentine heart and not a rounded cartoon heart: draw the real organ, asymmetric, with the two ventricles and the two atria, the great vessels rising from the top — aorta arching over, pulmonary artery, the venae cavae and pulmonary veins — and the coronary arteries branching down the front wall. It sits slightly tilted with its apex pointing down and to one side, as a real heart does. Render it flat and heraldic in the deck's manner, with a heavy contour and flat internal areas, but the ANATOMY must be right. Flat bands of rain behind. The one numbered Pipette with nobody in it.`,
T3:  `Four pipettes whose shafts cross into a mandorla above. A single recumbent figure MOURNS, lying full length on a flat tomb along the bottom edge, hands folded. A panel of stained membrane and a wall of stacked vertebrae behind. Shallow playing area.`,
T4:  `Five pipettes in all, and they are SPLIT between two places rather than arranged together in one group: TWO of them are held by a figure in the foreground who STEALS them, looking back over the shoulder, and the remaining THREE are left behind, planted in the ground or lying where they fell, while two further figures depart bowed. Two plus three is five. The two in the hand ARE two of the five and are not extra ones, so do not ALSO draw a mandorla, a fan or a crossed group of five behind the figure. A ragged shoreline behind. Low horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 5 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 5 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T5:  `Six pipettes whose shafts cross into a mandorla, stood upright in the hull of a shallow flat boat. A ferryman CARRIES a hooded figure and a child across the full width of the frame, poling from the stern. Flat water ahead, broken water behind. Low horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 6 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 6 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T6:  `Seven pipettes in all, and they are SPLIT between two places rather than arranged together in one group: FIVE of them are bundled awkwardly against the body of a single figure who STEALS them, points trailing, striding away, and the remaining TWO stand planted upright in the ground behind, left where they were. Five plus two is seven. The five in the arms ARE five of the seven and are not extra ones, so do not ALSO draw a mandorla, a fan, a crossed group or a row of seven behind the figure: a card with seven behind and five in the arms has twelve on it and is wrong. A row of flat culture domes on the far horizon. THE BACKGROUND IS A FLAT FIELD OF ONE SOLID COLOUR CARRYING A REPEATING DRAWN PATTERN, and nothing else: an earlier version gave this card a smoky brown haze that graded from dark at the top to pale at the bottom, which belongs to no card in this deck. There is NO gradient, NO haze, NO smoke, NO mist, NO cloud and NO darkening anywhere in the field. Lay the ground as one even colour from edge to edge and draw a small repeating motif across it in a single flat tone slightly darker than the ground, the same way every other numbered card of this suit is grounded. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 7 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 7 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T7:  `Eight pipettes whose shafts cross into a closed mandorla around a single bound and blindfolded figure, centred and filling the height, who BLOCKS nothing — the tips do not touch. Flat marshland and a distant sealed culture keep behind. Low horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 8 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 8 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T8:  `Nine pipettes: eight interlacing into a mandorla and the ninth fully rendered upright through the centre, the whole stacked as a horizontal ladder filling the upper two-thirds. A figure sits up in a perfusion cot below and MOURNS, face covered by both hands. A bedcover worked with colony rosettes. Shallow playing area. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 9 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 9 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T9:  `Ten pipettes whose shafts cross into a closed mandorla, set in a row down the length of a single prone figure who lies face down along the bottom edge beneath a flat cloak. A black sky gives way to one clear hard-edged band at the horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 10 pipettes on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 10 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
T10: `A young figure stands alone on high flat ground, alert, holding a single pipette upright in both hands, hair and clothing blown to one side. Birds cross the plain sky behind in a scatter. The pose is poised rather than committed.`,
T11: `A figure charges in profile across the frame, mounted, pipette raised high, cloak streaming, the silhouette leaning hard forward — the most kinetic figure in the deck. Flat hyphal trees bend behind in the same direction. THE LEFT HAND: the rider holds the reins in the left hand with the hand correctly oriented for that side of the body — the thumb on the inboard side, the back of the hand outward, the wrist continuing naturally from the forearm with no twist or reversal. It is a left hand, not a mirrored right hand, and it is not rotated the wrong way round.`,
T12: `A figure sits frontal on a high throne above a flat cloud line, carved with butterflies and a sylph, one pipette held upright in the right hand, the left hand extended open, palm up, holding a single butterfly — the living attribute. The expression is direct.`,
T13: `A figure sits frontal and absolutely square on a throne carved with butterflies and a crescent, filling the width of the frame, one pipette held upright and slightly tilted, both feet planted. The most symmetrical figure in the deck. Flat cloud behind.`,

/* ---------------- Colonies · Coins · Earth ---------------- */

C0:  `No figure. The Hand of God enters from the left edge of the picture, open palm upward, bearing a single colony — a lobed disc of growth with concentric rings and a dense centre, five satellite colonies set around it — that fills a quarter of the frame. A walled garden with an arch of lilies and a path leading out below. Low horizon.`,
C1:  `Two colonies tiled in a symmetrical grid, bound by a flat lemniscate ribbon looping across the body of a single figure who COUNTS them, one in each hand at different heights. A flat medium sea with two culture barges behind, riding high and low. Low horizon.`,
C2:  `Three colonies: two tiled symmetrically and the third fully rendered upright through the centre, set into a flat arch of grown bone and cartilage filling the upper two-thirds. Below, a figure in a workshop apron BUILDS with two others who hold a plan. A wet bench and a grown doorway behind.`,
C3:  `Four colonies tiled in a symmetrical grid, forming a vertical column through a single crowned figure who GUARDS, clutching one hard against the chest, standing on two, a fourth balanced above the crown. A flat stand of bioreactor columns on the horizon. Shallow playing area.`,
C4:  `Five colonies: four tiled symmetrically and the fifth fully rendered upright through the centre, set in a lit window filling the upper half. Two figures beneath CARRY themselves through flat snow, one on a crutch, both bowed, passing the window without looking. Low horizon.`,
C5:  `Six colonies tiled in a symmetrical grid in a descending diagonal. A standing merchant figure OFFERS them from one hand into the hands of two kneeling figures, a balance in the other hand. A specimen stall behind, flasks racked on it. Shallow playing area. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 6 colonies on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 6 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
C6:  `Seven colonies: six tiled symmetrically among flat leaves and the seventh fully rendered upright through the centre. A single figure in profile at the right COUNTS them, leaning both hands on a tool, looking down at the bank of growth. A low agar wall behind, set and scored like a poured plate. Low horizon.`,
C7:  `Eight colonies tiled in a symmetrical grid, stacked as a vertical column at the left. A seated craftsman figure BUILDS, bent over a bench cutting a fresh case. A flat stand of bioreactor columns on the far horizon, a bioreactor column behind. Shallow playing area. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 8 colonies on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 8 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
C8:  `Nine colonies: eight tiled symmetrically among flat vines and the ninth fully rendered upright through the centre. A single figure GUARDS a vineyard, one hand resting on a hooded falcon at the wrist, the other on a vine. A hyphal wall behind, matted and fibrous. Low horizon. COUNT, AND THIS IS THE POINT OF THE CARD: there are EXACTLY 9 colonies on this card, no more and no fewer. Count them once the drawing is complete and correct the number if it is wrong. Each of the 9 is drawn whole and entire, and a part-hidden or cropped one still counts as one. Do not add a decorative extra, and do not drop one to balance the composition.`,
C9:  `Ten colonies tiled in a symmetrical lattice laid across the whole composition. Beneath a flat archway an old figure sits at the right with two hounds and COUNTS, a couple stands at the left, a child looks on. A membrane gate behind, its pores visible. Shallow playing area.`,
C10: `A young figure stands alone in a flat green field, holding a single colony up in both hands at eye level, entirely absorbed in it. Nothing else occupies the frame but the horizon band and one branching hyphal tree.`,
C11: `A figure sits in profile on a heavy standing mount that does not move, holding one colony out flat on the open palm. The mount is one solid mass — the stillest figure in the deck. Behind, flat culture-bed furrows run to the horizon.`,
C12: `A figure sits frontal on a throne carved with goats and fruit in a flat bower of colony rosettes, looking down at one colony cradled in both hands at the lap, a small rabbit — the living attribute — sitting at the lower right. A low agar wall behind, set and scored like a poured plate.`,
C13: `A figure sits frontal and square on a throne carved with bulls' heads at the end of a cultivated field, filling the width of the frame, armoured beneath a robe worked with vines, one colony resting on the right knee and a short sceptre in the left hand.`

};

export default { SCENE_MINORS, SUIT_ARRANGEMENT, COURT_TIER, FIGURELESS };
