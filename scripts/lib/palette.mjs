/* Which colours each card is allowed, and the clause that says so.
 *
 * One module, two readers: scripts/make-recraft-pack.mjs turns this into the
 * sentence the generator sees, and scripts/check-art-style.mjs measures the
 * finished plate against the same bands. They cannot disagree, which is the
 * whole point — the deck's last consistency bug was a hand-written description
 * that had drifted from the thing it described.
 */
import { MAJOR_ACCENT, PIGMENT, GROUND_BAND, inBand } from './recraft-scenes.mjs';

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const suitKey = r => (r.arcana === 'major' ? 'major' : slug(r.suit));
export const idxOf = r => Number(r.id.slice(1));
export const isCourt = r => r.arcana === 'minor' && idxOf(r) >= 10;

/** The accent pigment, from the gold-ground painting palette. One per card. */
export const SUIT_ACCENT = {
  plasmids: 'cinnabar vermilion',
  flasks:   'azurite blue, slightly green-leaning and granular',
  pipettes:
    'orpiment yellow, the dull mineral yellow of the ground arsenic sulphide at about #C9A227: an earthy, ochre-leaning, slightly dirty yellow of the same weight as the deck\'s other pigments, never a bright signal yellow, never lemon, never acid, and never a fluorescent or poster colour',
  colonies:
    'malachite green, the colour of patinated copper at about #3E7A5E: a green with a definite blue cast that is still unmistakably GREEN, never cyan, turquoise or teal on one side and never yellow-green, lime, chartreuse or olive on the other. TO GET IT RIGHT, CHECK THE THREE CHANNELS: green is the highest, and BLUE IS HIGHER THAN RED. A green whose red sits above its blue has gone to yellow-green and is the wrong green, however green it looks on its own. THIS APPLIES TO EVERY LIGHTER STEP OF IT TOO: where the green is lightened for a highlight or a flat step, the lighter tone is still this same green with blue above red. Lighten it toward a pale grey-green, never toward yellow, because a highlight mixed the easy way lands on chartreuse and that is where this card goes wrong'
};
export const accentFor = r =>
  r.arcana === 'major' ? MAJOR_ACCENT[r.id] : SUIT_ACCENT[suitKey(r)];

/** Ground class: metal means a person, paper means a count of objects. */
export const groundKey = r =>
  r.arcana === 'major' ? 'bole' : isCourt(r) ? 'silver' : 'paper';

/** The hue bands this card may occupy: its ground, and its one accent. */
export function bandsFor(r) {
  /* The trumps carry the whole deck palette, so every hue is in-band for them. */
  if (r.arcana === 'major') return [[0, 360]];
  const accent = accentFor(r);
  const pig = PIGMENT[accent];
  if (!pig) throw new Error(`no PIGMENT entry for accent "${accent}" (card ${r.id})`);
  const ground = GROUND_BAND[groundKey(r)];
  if (!ground) throw new Error(`no GROUND_BAND for "${groundKey(r)}" (card ${r.id})`);
  return [ground, pig.band];
}

/* Hue families at 30deg, named the way a person would name them. The prompt
 * lists the ones this card may not use, by name: a generator honours "no teal,
 * no cyan" far more reliably than it honours "only". */
export const FAMILY = [
  [  0, 'red'],         [ 30, 'orange and ochre'], [ 60, 'yellow'],
  [ 90, 'yellow-green'],[120, 'green'],            [150, 'teal and blue-green'],
  [180, 'cyan'],        [210, 'blue'],             [240, 'indigo'],
  [270, 'violet and purple'], [300, 'magenta'],    [330, 'pink and crimson']
];

/** The families this card is forbidden, by name. */
export const forbiddenFor = r => {
  if (r.arcana === 'major') return [];
  const bands = bandsFor(r);
  return FAMILY.filter(([h]) => !bands.some(b => inBand(h, b))).map(([, n]) => n);
};

/* The clause this replaces ended "the only non-gold colour of its kind on the
 * card". That reads as permission to add a colour of some other kind, and M16
 * duly came back with teal water and a blue robe on a card whose accent is
 * cinnabar vermilion. Measured against M1, the two plates agreed on grain, ink
 * coverage and contour density to within a few percent; the only real
 * difference was that one of them stayed inside its palette. */
export function paletteClause(r) {
  const em = '—';
  if (r.arcana === 'major') {
    return `Palette: this card is a trump, and the WHOLE deck palette is open on it ${em} the red-brown bole ` +
      `ground, gold leaf as a highlight, cinnabar vermilion, azurite blue, malachite green, orpiment ` +
      `yellow, green earth and steel grey-white ${em} together with TRUE BLACK, and areas of the card's own ` +
      `bare ground colour. Use all of them somewhere on the card. ${accentFor(r)} leads this card: ` +
      /* The ground used to be excluded from this by accident, because gold was
         not one of the accents. A bole field covers most of the plate, so
         without this the instruction reads as "bole leads" on all 22. */
      `SETTING THE GROUND ASIDE, it holds the largest chromatic area among the figures, their dress and ` +
      `the things they carry, and the other pigments appear as smaller secondary notes so the composition ` +
      `stays organised around its own accent rather than becoming a patchwork. The bole of the ground does ` +
      `not count as this card's accent even where the accent is itself a red. BLACK IS PRESENT BUT BOUNDED here: ` +
      `it is a real printed value and not only a hairline contour, so somewhere on the card black occupies a ` +
      `definite shape rather than nothing at all ${em} but it stays within the deck's black budget of about a ` +
      `twentieth of the picture and never more than a tenth. A whole robe, sky, floor or throne laid in flat ` +
      `black is too much. Every colour is flat and saturated under a heavy dark contour, and no colour ` +
      `is blended, graded or shaded into another.`;
  }
  return `Accent pigment: ${accentFor(r)} ${em} flat and saturated, and the only chromatic ` +
    `colour on the card besides the ${groundKey(r)} ground itself. The palette is closed: ` +
    /* "Reserved unprinted paper" used to end this sentence, and it fought the
       never-white rule: on a press that phrase means bare stock, which is the
       one value the deck forbids. What was always meant is the card's own
       tinted ground left bare, so say that instead. */
    `ground, accent, the black of the contour, and areas of that ground left bare, and nothing else. ` +
    `Every coloured thing on this card ${em} robes, liquid, glassware, growth, sky ${em} is either ` +
    `the ground or the accent, so a garment that would be blue here is the accent instead. ` +
    `Do not use ${forbiddenFor(r).join(', ')} anywhere in the image, not even for a small ` +
    `object, a reflection or a detail of background.`;
}
