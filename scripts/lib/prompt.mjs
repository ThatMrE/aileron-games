/* The one place a card's prompt is built.
 *
 * Before this module there were two art directions living in the repo at once.
 * docs/tarot-art-prompts.md held hand-written Midjourney prompts from November,
 * still asking for --ar 2:3 and --ar 17:20 — the aspect bug that was supposedly
 * fixed everywhere — and scripts/lib/deck.mjs read that file, so buildRecords()
 * carried those prompts, so gen-art.mjs generated from them. Meanwhile the real
 * art direction, the icon-logic contract in recraft-scenes.mjs, reached a card
 * only through docs/tarot-recraft-pack.md, which a person had to copy by hand.
 *
 * So the deck had two hands because it had two scripts. Whichever pack you
 * happened to open decided what the card looked like. Everything that builds a
 * prompt now comes through here.
 */
import { STYLE, GROUND, SUIT_GROUND, HALO, ASCENT, MAJOR_SPEC, SCENE } from './recraft-scenes.mjs';
import { SCENE_MINORS, SUIT_ARRANGEMENT, SUIT_PROP, SUIT_MOTIF, COURT_TIER, FIGURELESS }
  from './recraft-scenes-minors.mjs';
import { suitKey, idxOf, isCourt, paletteClause } from './palette.mjs';

export const tidy = s => s.replace(/\s+/g, ' ').trim();
export const SCENES = { ...SCENE, ...SCENE_MINORS };

/** Ground class: metal means a person, paper means a count of objects. */
function groundFor(r) {
  if (r.arcana === 'major') return GROUND.bole;
  const g = SUIT_GROUND[suitKey(r)];
  return GROUND.paper
    .replace('a colony lattice of linked cells', SUIT_MOTIF[suitKey(r)])
    .replace('__TINT__', g.tint)
    .replace('__HEX__', g.hex);
}

/** Nimbus grade. Numbered minors carry none: labour makes no claim. */
function haloFor(r) {
  /* The trumps carry no nimbus at all: the gold leaf square that briefly stood
     on every one of them is gone, and nothing replaces it. The four court
     ranks keep a nimbus, but it is a filled gold DISC, never a square. */
  if (r.arcana === 'major') return HALO.none;
  if (isCourt(r)) return HALO.round;
  return HALO.none;
}

/** The parity clause that keeps a count readable at a glance. */
function parityFor(r) {
  if (r.arcana !== 'minor' || isCourt(r)) return '';
  const n = idxOf(r) + 1;                    // Ace is 1
  const arrangement = SUIT_ARRANGEMENT[suitKey(r)];
  if (n === 1) return arrangement;
  const hard = ` EXACTLY ${n}, no more and no fewer. The number IS the card: ${n + 1} or ${n - 1} of them ` +
    `makes this a different card and is a defect, so count the finished objects and correct the number ` +
    `before the drawing is done.` +
    ` THE GROUPING ABOVE COUNTS EVERY ONE OF THEM, INCLUDING ANY THAT A FIGURE HOLDS. Where a figure `+
    `on this card holds, carries, offers, steals or plants one or more of them, those come OUT of the `+
    `groups behind and are NOT extra ones: what is held plus what is left standing is exactly ${n}. `+
    `Drawing ${n} of them arranged behind and more again in a figure's hands puts more than ${n} on `+
    `the card and is the commonest way to get this number wrong.`;
  /* The layout is spelled out as two mirrored groups because "close into a
     symmetrical arrangement" is not countable: asked for nine pipettes that
     way, the generator returned an eleven-point star. A reader counts in
     groups, and so does the thing drawing it. */
  const half = n % 2 === 0 ? n / 2 : (n - 1) / 2;
  const layout = n % 2 === 0
    ? `There are ${n} of them and the count is even, so they divide into TWO EQUAL GROUPS OF ${half}: ` +
      `${half} on the left of the card and ${half} on the right, mirroring each other. ` +
      `${half} plus ${half} is ${n}.`
    : `There are ${n} of them and the count is odd, so ${n - 1} divide into TWO EQUAL GROUPS OF ${half} — ` +
      `${half} on the left of the card and ${half} on the right, mirroring each other — and exactly ONE more ` +
      `stands fully rendered upright through the centre between the two groups, breaking the symmetry so the ` +
      `count stays readable at a glance. ${half} plus ${half} plus 1 is ${n}. ` +
      /* P6 put a figure at the centre and this upright rod straight through its
         face, hiding the nose and the mouth and leaving two half-faces either
         side of the shaft. The art did what it was told: the parity layout asks
         for an upright through the centre, the scene asks for a figure there,
         and nothing said to keep them apart. The other three sevens avoided it
         only by placing their figure off-centre, which is luck, not a rule. */
      `THE UPRIGHT ONE IN THE CENTRE MUST NOT CROSS A FACE. Where a figure ` +
      `stands near the centre, move the figure clear of the upright object, or ` +
      `move the upright object clear of the head. A shaft drawn across a ` +
      `figure's eyes, nose or mouth hides the face and is wrong however well ` +
      `the count reads.`;
  return `${arrangement} ${layout}` + hard;
}

/* Staging. Numbered minors are stage pictures; courts and majors are not. */
const STAGING_EMPTY = 'Staging: a shallow playing area, a low hard horizon in the lower third with plain sky above it, and the middle distance suppressed. The counted props stand clear against the sky.';
const STAGING = 'Staging: a shallow playing area like a stage set, a low hard horizon in the lower third with ' +
  'plain sky above it, the middle distance suppressed, and the counted props held clear of the costume ' +
  'silhouette at chest-to-head height so they read against the sky. Costume, not clothes.';

/* What the card actually carries. The trumps lost the nimbus altogether, so
   MAJOR_SPEC's per-trump halo grade is now dead data and is deliberately not
   consulted here: reporting it would claim a nimbus the plate does not have. */
export const nimbusName = r => r.arcana === 'major' ? 'none'
  : isCourt(r) ? COURT_TIER[r.rank].halo : 'none';

export function partsFor(r) {
  const parts = [STYLE, groundFor(r), haloFor(r)];

  if (r.arcana === 'major') {
    parts.push(ASCENT[MAJOR_SPEC[r.id].ascent]);
  } else if (isCourt(r)) {
    parts.push(`Court card, ${r.rank} rank. ${COURT_TIER[r.rank].posture}`);
  } else {
    parts.push(parityFor(r));
    parts.push(FIGURELESS.has(r.id) ? STAGING_EMPTY : STAGING);
  }

  if (r.arcana === 'minor') parts.push(SUIT_PROP[suitKey(r)]);
  parts.push(paletteClause(r));
  parts.push(tidy(SCENES[r.id]));
  return parts;
}

/** The whole prompt: shared contract first, then this card. */
export const promptFor = r => tidy(partsFor(r).join(' '));

/** Everything but the shared contract, for a saved custom style. */
export const tailFor = r => tidy(partsFor(r).slice(1).join(' '));

/** Both halves must agree or nothing should generate. Throws with the detail. */
export function assertScenesCover(records) {
  const ids = new Set(records.map(r => r.id));
  const missing = records.filter(r => !SCENES[r.id]).map(r => r.id);
  const orphan = Object.keys(SCENES).filter(k => !ids.has(k));
  const noSpec = records.filter(r => r.arcana === 'major' && !MAJOR_SPEC[r.id]).map(r => r.id);
  const bad = [];
  if (missing.length) bad.push(`no scene written for: ${missing.join(', ')}`);
  if (orphan.length) bad.push(`scene for a card not in the deck: ${orphan.join(', ')}`);
  if (noSpec.length) bad.push(`no nimbus/ascent spec for: ${noSpec.join(', ')}`);
  if (bad.length) throw new Error(bad.join('\n'));
}
