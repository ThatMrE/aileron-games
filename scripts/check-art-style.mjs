/* Measure every painted plate against the palette its own card specifies.
 *
 *   node scripts/check-art-style.mjs            check every imported plate
 *   node scripts/check-art-style.mjs M1 M16     check named cards
 *   node scripts/check-art-style.mjs --verbose  show the hue breakdown
 *   node scripts/check-art-style.mjs M16 --file out.png
 *                                               vet a candidate before importing it
 *
 * Why this exists. Two plates were painted and they did not look like one
 * deck, and nobody could say what the difference was. Measured, they agree on
 * grain (0.0247 vs 0.0242), ink coverage (0.504 vs 0.517) and contour density
 * to within a sixth. The mass-weighted palette distance between them was
 * 0.045, which reads as "identical" and is useless, because both plates are
 * roughly two thirds gold ground and the ground drowns everything else.
 *
 * The thing that actually differed was presence, not mass: M1 sits inside four
 * contiguous hue bins, and M16 reached into the cyan-greens for its water and
 * a robe, on a card whose accent is cinnabar vermilion. So this measures the
 * share of chroma-bearing pixels landing outside the bands that card is
 * allowed, and ignores area entirely. Three and a half percent of teal is a
 * rounding error by mass and a different deck by eye.
 *
 * Neutrals are excluded: contour black, reserved paper and the silver ground
 * carry no hue to judge.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRecords } from './lib/deck.mjs';
import { bandsFor, accentFor, groundKey, forbiddenFor } from './lib/palette.mjs';
import { inBand } from './lib/recraft-scenes.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ART = join(ROOT, 'assets', 'tarot');
const MANIFEST = join(ART, 'art-manifest.json');

/* ---- what counts as a violation ----
 *
 * Measured per pixel, every malachite card in the deck failed, and the art was
 * not the reason. Where a flat ochre ground meets a flat green accent the
 * rasteriser has to put something in between, and halfway from 40deg to 140deg
 * is 90deg: chartreuse, which both pigments forbid. The seam is one or two
 * pixels wide, invisible at any size, and unavoidable in any image with two
 * adjacent flat colours.
 *
 * Two checks separate a seam from a field. 63-87% of the offending pixels on
 * those cards had almost no neighbours of their own hue, which a painted area
 * always has. And measuring only pixels sitting INSIDE a region of their own
 * kind splits the cases apart cleanly: the original M16, whose teal water is a
 * real field, scores 4.4%, while M6, M14, M3 and C0 drop to between 0.0% and
 * 0.5%. Per pixel all five read 5-8% and look alike.
 *
 * A 5x5 median was the first thing tried and it is worthless here: taking the
 * median of ochre and green neighbours MANUFACTURES chartreuse, so M6's tail
 * rose from 3.9% to 5.2% under the filter that was supposed to remove it. The
 * test was generating its own evidence.
 *
 * test/fixtures holds both controls, and --self-test measures them, so this
 * threshold cannot be loosened later without the known-bad plate passing.
 */
const HUE_W = 320, HUE_H = 400;

/** Hue per pixel, or -1 where there is no hue worth judging. */
function hueMap(file) {
  const raw = execFileSync('convert',
    [file, '-resize', `${HUE_W}x${HUE_H}!`, '-depth', '8', 'RGB:-'], { maxBuffer: 1 << 28 });
  const h = new Float32Array(HUE_W * HUE_H).fill(-1);
  for (let p = 0; p < HUE_W * HUE_H; p++) {
    const r = raw[p*3] / 255, g = raw[p*3+1] / 255, b = raw[p*3+2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!mx || d / mx < 0.18 || mx < 0.12) continue;   // neutral: no hue to judge
    h[p] = (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  }
  return h;
}

const NEIGHBOURS = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]];

/** Share of chroma-bearing pixels per 15deg hue bin. */
function binsFrom(h) {
  const bins = new Array(24).fill(0);
  let n = 0;
  for (let p = 0; p < h.length; p++) {
    if (h[p] < 0) continue;
    bins[Math.floor(h[p] / 15) % 24]++; n++;
  }
  return n ? bins.map(x => x / n) : bins;
}

/* ---- a plate that is not a plate ----
 *
 * One generation came back a blank white canvas, and every check here passed
 * it: no chroma means nothing off-palette, no contour means no frame, and the
 * ornament figure is advisory. It would have gone to the printer as a blank
 * card. Flatness across the whole image catches it - a real plate's greyscale
 * standard deviation runs around 0.15 to 0.25, the blank measured 0.002.
 */
function emptiness(file) {
  return parseFloat(execFileSync('convert',
    [file, '-colorspace', 'Gray', '-format', '%[fx:standard_deviation]', 'info:'],
    { maxBuffer: 1 << 28 }).toString());
}
const BLANK_MAX = 0.02;

/* ---- the frame the contract forbids ----
 *
 * "No border, no title plate" is in the contract, and a generator breaks it
 * constantly: asked for a tarot card it draws the card, furniture and all.
 * The palette check cannot see this, because a drawn frame is usually in the
 * deck's own colours. A real frame is a line running the full length of all
 * four edges at the same inset, so walk the insets and take the weakest side.
 * Measured: M1 0.350, M16 0.274, a plate that did draw a frame 0.968.
 *
 * DARKNESS ALONE IS NOT ENOUGH, and the move to the bole ground proved it.
 * The old bole #A8603E was grey 113.7 and its deeper tone #8B4A2B 89.9, so the
 * threshold below sits INSIDE the trump ground's own range: a plate that
 * correctly wears its edges darker reads as dark all round, and the first
 * re-cut trump was failed for a frame it did not draw. The threshold had been
 * calibrated when trumps had a bright gold ground, where no such band existed.
 *
 * So darkness says only that the ring COULD be a line. What makes it a frame
 * is that it is a LINE rather than a REGION: dark at one inset and lighter on
 * both sides of it. Worn ground is a plateau, falling away slowly from the
 * edge. test/fixtures holds the pair that fixes this - one real plate, and the
 * same plate with a border drawn on it. They differ in nothing else, and they
 * score 0.07 and 0.36 on that contrast.
 *
 * The limitation this leaves: a frame drawn hard against the image edge, with
 * no margin outside it, has no lighter side to show and will not be caught.
 * That is a dark edge, not the card furniture the rule is aimed at.
 */
const GRID_W = 400, GRID_H = 500;
function borderScore(file) {
  const g = execFileSync('convert', [file, '-resize', `${GRID_W}x${GRID_H}!`,
    '-colorspace', 'Gray', '-depth', '8', 'GRAY:-'], { maxBuffer: 1 << 28 });
  const dark = (x, y) => g[y * GRID_W + x] < 110;
  const share = (n, f) => { let c = 0; for (let i = 0; i < n; i++) if (f(i)) c++; return c / n; };
  // a frame shows on all four sides at once, so take the weakest side
  const ring = d => Math.min(
    share(GRID_W, x => dark(x, d)),
    share(GRID_W, x => dark(x, GRID_H - 1 - d)),
    share(GRID_H, y => dark(d, y)),
    share(GRID_H, y => dark(GRID_W - 1 - d, y)));

  const LAST = Math.round(GRID_W * 0.09), K = 5;
  const r = []; for (let d = 0; d <= LAST + K; d++) r.push(ring(d));

  let best = 0, at = null, contrast = 0;
  for (let d = 2; d <= LAST; d++) {
    if (r[d] > best) { best = r[d]; at = d; }
    if (r[d] <= BORDER_MAX) continue;        // not dark enough to be a drawn line
    // a line stands above BOTH its neighbourhoods; a worn edge is a plateau
    const con = r[d] - Math.max(r[d + K], r[Math.max(0, d - K)]);
    if (con > contrast) { contrast = con; at = d; }
  }
  return { score: best, inset: at, contrast };
}
const BORDER_MAX = 0.75;
const FRAME_CONTRAST = 0.20;

/* Ornament density, reported not enforced. The contract asks for an icon's
 * worked surface, and a model that answers with clean line art scores about
 * twice the style key: M1 0.237, a line-art plate 0.490. It is advisory
 * because "too plain" is a judgement and off-palette is not. */
function flatness(file) {
  return parseFloat(execFileSync('convert', [file, '-resize', '512x640!', '-colorspace', 'Gray',
    '-statistic', 'StandardDeviation', '5x5', '-threshold', '4%', '-negate',
    '-format', '%[fx:mean]', 'info:'], { maxBuffer: 1 << 28 }).toString());
}
const STYLE_KEY_FLATNESS = 0.237;   // M1

/* ---- the smooth background the contract forbids ----
 *
 * The Seven of Pipettes came back with a smoky brown haze grading from dark at
 * the top to pale at the bottom, and every check here passed it: a haze in the
 * suit's own ochre is not off-palette, it draws no frame, and it is not blank.
 * It was caught by eye, which is not a test.
 *
 * Three measures were tried and thrown away first, and they are worth naming
 * so they are not tried again. Background standard deviation tracks how busy a
 * card is, not how smooth it is, and ranked the densest plates top. The range
 * of a heavily blurred copy does the same. Mean brightness per suit just finds
 * the court cards, whose robes are legitimately dark.
 *
 * What separates a haze from flat paint is scale. A gradient is SMOOTH close
 * up and CHANGING across a distance; a flat shape is smooth close up and
 * unchanging; a contour is not smooth at all. So the image is cut into blocks,
 * each carrying a mean and a roughness, and only smooth blocks may testify. A
 * run of smooth blocks whose means drift steadily one way is a ramp.
 *
 * The evenness test earns its place. A step edge landing on a block boundary
 * leaves every block smooth and the run drifting, and without it a synthetic
 * control of flat hard-edged shapes scored 14.6% - as high as the real hazy
 * plate, on an image with no gradient in it at all. A ramp spreads its change
 * along the run; a step dumps all of it into one interval, so no single step
 * may carry more than 60% of the total.
 *
 * Measured on the deck: 76 of 78 plates score exactly 0.00%. The hazy Seven of
 * Pipettes scores 11.8%, and the Ferment of Plasmids 8.3% - a second bad plate
 * found by the measure rather than by eye, its silver ground replaced by a
 * brown ramp with no motif on it. The synthetic controls in test/fixtures sit
 * at 51% (a ramp) and 0% (flat shapes), and --self-test measures both.
 */
const RAMP_W = 160, RAMP_H = 200;
function rampScore(file) {
  const B = 10, ROUGH_MAX = 0.040, SPAN = 3, DELTA = 0.035, EVEN_MAX = 0.60;
  const raw = execFileSync('convert', [file, '-alpha', 'off', '-resize', `${RAMP_W}x${RAMP_H}!`,
    '-colorspace', 'Gray', '-depth', '8', 'GRAY:-'], { maxBuffer: 1 << 28 });
  const src = Float32Array.from(raw, v => v / 255);
  const BX = Math.floor(RAMP_W / B), BY = Math.floor(RAMP_H / B);
  const mean = new Float32Array(BX * BY), rough = new Float32Array(BX * BY);
  for (let by = 0; by < BY; by++) for (let bx = 0; bx < BX; bx++) {
    let s = 0, mn = 1, mx = 0;
    for (let y = by * B; y < by * B + B; y++) for (let x = bx * B; x < bx * B + B; x++) {
      const v = src[y * RAMP_W + x]; s += v; if (v < mn) mn = v; if (v > mx) mx = v;
    }
    mean[by * BX + bx] = s / (B * B);
    rough[by * BX + bx] = mx - mn;        // any contour crossing the block shows up here
  }
  let ramp = 0, tested = 0;
  const run = idx => {
    if (!idx.every(i => rough[i] < ROUGH_MAX)) return;   // a contour disqualifies the run
    tested++;
    const v = idx.map(i => mean[i]);
    let up = true, dn = true;
    for (let k = 1; k < v.length; k++) {
      if (v[k] < v[k - 1] - 1e-4) up = false;
      if (v[k] > v[k - 1] + 1e-4) dn = false;
    }
    const total = Math.abs(v[v.length - 1] - v[0]);
    if (!(up || dn) || total <= DELTA) return;           // flat paint, or it wanders
    let worst = 0;
    for (let k = 1; k < v.length; k++) worst = Math.max(worst, Math.abs(v[k] - v[k - 1]));
    if (worst > total * EVEN_MAX) return;                // a step, not a ramp
    ramp++;
  };
  for (let by = 0; by < BY; by++) for (let bx = 0; bx + SPAN < BX; bx++)
    run(Array.from({ length: SPAN + 1 }, (_, k) => by * BX + bx + k));
  for (let bx = 0; bx < BX; bx++) for (let by = 0; by + SPAN < BY; by++)
    run(Array.from({ length: SPAN + 1 }, (_, k) => (by + k) * BX + bx));
  return tested ? ramp / tested : 0;
}
/* 76 of 78 plates measure 0.00%, so this has room: it sits an order of
   magnitude under both real failures and far above the clean deck. */
const RAMP_MAX = 0.03;

/* ---- gold that has stopped being a highlight ----
 *
 * The trumps were drawn on a full-bleed gold field, and it measured 59% of the
 * plate on average across the 22, reaching 81% on the Hermit. Gold covering
 * three fifths of a card is not a highlight, it is the paper, so the ground
 * moved to the bole underneath and gold went back to the ornament. Nothing
 * here could see that: a gold field is not off-palette, draws no frame, is not
 * blank and holds no gradient.
 *
 * Matching is a FUZZ around the one value the contract names, #C8A64B, and the
 * tolerance is the whole difficulty. The deck's bole ground (#A8603E) sits
 * 17.7% away in RGB and orpiment yellow is nearer still, so at the 18% fuzz
 * this was first measured with, gold, bole and orpiment all collapse into one
 * bucket and the number is meaningless - that first reading of 67% was mostly
 * counting orpiment. Measured on swatches: at 14% and below, #C8A64B matches
 * itself at 100% and bole, deep bole, orpiment and vermilion all at 0%. 12%
 * leaves room either side of that edge.
 */
/* This measured GOLD PLUS BLACK, not gold, and every reading it ever gave on a
   real plate was too high. "-fill white +opaque black" whitens every pixel
   that is not within the fuzz of black - but the plate already HAS black, in
   its contours, its hairlines and any painted black mass, so all of it stayed
   black and was counted as gold. M1 read 24.2% and failed the ceiling twice
   while its true gold was 15.0%; the 9 points between were its line work and
   one black glove. Both gold fixtures were drawn without a single black pixel,
   which is precisely why the self-test never saw it.
   Selecting the gold directly, and reading the selection, cannot pick up a
   colour it did not match. At 12% fuzz gold reads 100% and bole, deeper bole,
   orpiment, malachite, azurite and pure black all read 0%. */
function goldShare(file) {
  return parseFloat(execFileSync('convert',
    [file, '-fuzz', '12%', '-transparent', '#C8A64B',
     '-alpha', 'extract', '-negate',
     '-colorspace', 'Gray', '-format', '%[fx:mean]', 'info:'],
    { maxBuffer: 1 << 28 }).toString()) || 0;
}
/* The contract asks for about a tenth of a trump in gold and calls a fifth the
   ceiling, so that is the ceiling. Enforced on trumps only: the courts carry a
   filled gold disc behind the head, which is a deliberate gold shape of known
   size, and the numbered cards are judged by their own closed palette. */
const GOLD_MAX = 0.20;

const NAME = ['red','red-orange','orange','amber','gold','yellow-green','chartreuse','green',
  'green','spring','emerald','teal','cyan','cyan-blue','azure','blue','blue','indigo',
  'violet','violet','magenta','magenta','pink','crimson'];

/* A bin counts as off-palette only when its whole 15deg span is outside every
 * allowed band, so a pigment sitting on a boundary is not punished for it. */
const binOutside = (i, bands) =>
  !bands.some(b => inBand(i * 15, b) || inBand(i * 15 + 14, b));

export function checkCard(rec, file) {
  const bands = bandsFor(rec);
  const h = hueMap(file);
  const bins = binsFrom(h);

  /* A pixel is off-palette when no allowed band covers its hue. It counts as a
     violation only when it sits inside a region of its own kind - six of its
     eight neighbours off-palette too - which is what tells a painted area from
     the seam between two allowed colours. */
  const isOff = p => h[p] >= 0 && !bands.some(b => inBand(h[p], b));
  let chroma = 0, loose = 0, coherent = 0;
  const offBins = new Array(24).fill(0);
  for (let y = 1; y < HUE_H - 1; y++) for (let x = 1; x < HUE_W - 1; x++) {
    const p = y * HUE_W + x;
    if (h[p] < 0) continue;
    chroma++;
    if (!isOff(p)) continue;
    loose++;
    let same = 0;
    for (const [dx, dy] of NEIGHBOURS) if (isOff(p + dy * HUE_W + dx)) same++;
    if (same >= 6) { coherent++; offBins[Math.floor(h[p] / 15) % 24]++; }
  }
  const off = offBins.map((c, i) => ({ i, v: chroma ? c / chroma : 0 }))
    .filter(x => x.v > 0);
  return { bins, bands, off, h,
           offShare: chroma ? coherent / chroma : 0,
           looseShare: chroma ? loose / chroma : 0 };
}

/* ---- the trump palette ----
 *
 * Opening the majors to the whole deck palette took away the only check that
 * could catch drift on a trump: with bands [[0,360]] nothing is ever off
 * palette, so the measurement that caught M16's teal no longer applies to the
 * cards it was written for. This is the replacement, and it tests the rule
 * that was actually asked for rather than the one it replaced: a trump must
 * USE the palette, not merely stay inside it, and it must carry real black.
 *
 * Four groups, because the deck's pigments overlap in hue and only four are
 * separable by eye. The gold ground alone supplies warm red and ochre on
 * every trump, so in practice this asks whether green and blue are there too.
 *
 * Black is measured as painted area, not as hue: contour line is black
 * everywhere in the deck and would pass any hue test. Before this change the
 * deck's median plate carried 0.9% true black and most carried almost none,
 * which is what "including black" was asking to fix.
 */
const TRUMP_GROUPS = [
  ['warm red', [330,  40]],
  ['ochre',    [ 40,  75]],
  ['green',    [ 75, 170]],
  ['blue',     [170, 250]]
];
const TRUMP_GROUP_MIN = 0.005;   // each group, as a share of the card's chroma
const TRUMP_BLACK_MIN = 0.01;    // true black, as a share of the whole plate
const TRUMP_BLACK_MAX = 0.10;    // the contract's own ceiling: never more than a tenth

/* Share of the plate painted at luminance below 25 of 255, counting only
   PAINTED SHAPES and not stroke work. The morphological open discards anything
   thinner than the disc, so contour, hatching and hairlines drop out and what
   remains is black laid down as an area.

   This distinction is the whole point of the floor, which exists to say that a
   card with black only in its hairlines is wrong. Measured raw, it did not say
   that at all: M3 read 3.65% raw and 0.00% as mass, M4 6.14% and 0.01%, M12
   2.42% and 0.00%. Every one of those passed a floor meant to catch exactly
   the thing they were doing. Only M8 carried a real mass, at 1.63%.


   THE CUTOFF IS 25 AND NOT 15 because nothing this generator paints reaches
   #000000. A flat fill comes back mottled in the high teens and low twenties:
   M13's rider coat, which is unmistakably black to the eye, samples at
   srgb(18,20,15). At a cutoff of 15 that coat scored 0.00% as mass while
   carrying 6.21% at 25. Below 25 of 255 is black ink on paper by any practical
   reading, and moving the cutoff does not soften the measure: cards that have
   no painted black still read near zero (M3 0.13%, M12 0.13%, M0 0.05%), and
   the controls separate exactly as before at 43.18%, 6.79% and 0.08%.

   Raw share is still reported beside it, because the two differing by a wide
   margin is itself the signal that a card is carried by its line work. */
function blackShare(file) {
  const out = execFileSync('convert',
    [file, '-colorspace', 'Gray', '-threshold', '10%', '-negate',
     '-morphology', 'Open', 'Disk:3', '-format', '%[fx:mean]', 'info:'],
    { encoding: 'utf8' });
  return parseFloat(out) || 0;
}

/** Share below the same luminance with stroke work still counted. */
function blackRawShare(file) {
  const out = execFileSync('convert',
    [file, '-colorspace', 'Gray', '-threshold', '10%', '-negate',
     '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' });
  return parseFloat(out) || 0;
}

function trumpPalette(file, h) {
  let chroma = 0;
  const hits = TRUMP_GROUPS.map(() => 0);
  for (let p = 0; p < h.length; p++) {
    if (h[p] < 0) continue;
    chroma++;
    for (let i = 0; i < TRUMP_GROUPS.length; i++)
      if (inBand(h[p], TRUMP_GROUPS[i][1])) hits[i]++;
  }
  const groups = TRUMP_GROUPS.map(([name], i) =>
    ({ name, v: chroma ? hits[i] / chroma : 0 }));
  return { groups, black: blackShare(file),
           missing: groups.filter(g => g.v < TRUMP_GROUP_MIN).map(g => g.name) };
}

/* 2% of the chroma may stray in coherent regions. The original M16, whose teal
   water is the deck's one real palette failure, measures 4.4% against this. */
const TOLERANCE = 0.02;

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const noTrumps = args.includes('--no-trumps');
/* --file takes a value, so that value is not a card id. */
const fileIdx = args.indexOf('--file');
const want = args.filter((a, i) =>
  !a.startsWith('--') && !(fileIdx !== -1 && i === fileIdx + 1));

/* --self-test measures the two fixtures in test/fixtures. The known-bad plate
   must fail and the known-good must pass, so the tolerance cannot be loosened
   later without this saying so. */
if (args.includes('--self-test')) {
  const GOLD = [340, 65], VERM = [345, 40];
  const fake = (id, bands) => ({ id, bands });
  let bad = 0;
  for (const [file, label, expect] of [
    ['test/fixtures/off-palette-m16.webp', 'known-bad  (M16 teal water)', 'fail'],
    ['test/fixtures/in-palette-m1.webp',   'known-good (M1 style key)  ', 'pass']
  ]) {
    const h = hueMap(join(ROOT, file));
    const isOff = p => h[p] >= 0 && ![GOLD, VERM].some(b => inBand(h[p], b));
    let chroma = 0, coherent = 0;
    for (let y = 1; y < HUE_H - 1; y++) for (let x = 1; x < HUE_W - 1; x++) {
      const p = y * HUE_W + x;
      if (h[p] < 0) continue;
      chroma++;
      if (!isOff(p)) continue;
      let same = 0;
      for (const [dx, dy] of NEIGHBOURS) if (isOff(p + dy * HUE_W + dx)) same++;
      if (same >= 6) coherent++;
    }
    const share = coherent / chroma;
    const got = share > TOLERANCE ? 'fail' : 'pass';
    const ok = got === expect;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'BAD '} ${label}  ${(share * 100).toFixed(1).padStart(5)}% ` +
      `coherent  expected to ${expect}, did ${got}`);
  }
  /* The gradient controls are synthetic on purpose. A real plate carries paint
     and line work that can hide a weak ramp, so the controls isolate the one
     thing measured: a ramp with nothing else in it, and flat hard-edged shapes
     with no ramp in them. The second is the one that matters - it is the case
     that defeated three earlier attempts at this measure. */
  for (const [file, label, expect] of [
    ['test/fixtures/ramp-subtle.png', 'known-bad  (a soft ramp)   ', 'fail'],
    ['test/fixtures/flat-shapes.png', 'known-good (flat hard edges)', 'pass']
  ]) {
    const v = rampScore(join(ROOT, file));
    const got = v > RAMP_MAX ? 'fail' : 'pass';
    const ok = got === expect;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'BAD '} ${label}  ${(v * 100).toFixed(1).padStart(5)}% ` +
      `gradient  expected to ${expect}, did ${got}`);
  }
  /* The gold controls are a gold field with one bole shape on it, and a bole
     ground carrying a gold disc, a gold band and a blue robe - the second is
     roughly what a re-cut trump should measure. They matter because the fuzz
     tolerance is the whole measurement: widen it and bole and orpiment start
     counting as gold, which is how the first reading of this came out at 67%. */
  for (const [file, label, expect] of [
    ['test/fixtures/gold-field.png',      'known-bad  (gold as the field)', 'fail'],
    ['test/fixtures/bole-ground.png',     'known-good (bole + gold trim) ', 'pass'],
    /* gold AND black together. The other two carry no black at all, so they
       cannot tell a gold measure from a gold-plus-black one. This one can:
       the old measure scored it 54.3% and failed it, for 11.1% of gold. */
    ['test/fixtures/gold-with-black.png', 'known-good (gold beside black)', 'pass']
  ]) {
    const v = goldShare(join(ROOT, file));
    const got = v > GOLD_MAX ? 'fail' : 'pass';
    const ok = got === expect;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'BAD '} ${label}  ${(v * 100).toFixed(1).padStart(5)}% ` +
      `gold      expected to ${expect}, did ${got}`);
  }
  /* The frame controls are ONE REAL PLATE and the same plate with a border
     drawn on it. They are a matched pair on purpose: they differ in nothing
     but the frame, so the measure cannot pass them by reading some other
     property. Both carry the worn darker bole edge the trump ground asks for,
     which is what defeated the previous measure - it read that band as a
     frame and failed the first correctly-drawn re-cut trump. Darkness alone
     scores them 0.86 and 1.00, which does not separate them; as a line
     against its surroundings they score 0.07 and 0.36. */
  for (const [file, label, expect] of [
    ['test/fixtures/framed-bole.webp',        'known-bad  (border drawn on it)', 'fail'],
    ['test/fixtures/worn-bole-noframe.webp',  'known-good (worn bole edge)   ', 'pass']
  ]) {
    const b = borderScore(join(ROOT, file));
    const got = (b.score > BORDER_MAX && b.contrast > FRAME_CONTRAST) ? 'fail' : 'pass';
    const ok = got === expect;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'BAD '} ${label}  dark ${b.score.toFixed(2)} ` +
      `line ${b.contrast.toFixed(2)}  expected to ${expect}, did ${got}`);
  }
  /* The black controls bracket the contract's stated band from both sides.
     The floor control is the real M0 plate, whose black sits under 1%; the
     ceiling control is the gold fixture's large black mass at over 40%. The
     checker carried a floor and no ceiling for most of this deck's life, so
     a card could run as dark as it liked and still read as passing, which is
     how M9 reached 10.3% unflagged. */
  for (const [file, label, expect] of [
    ['test/fixtures/gold-with-black.png',     'known-bad  (black over ceiling)', 'fail'],
    ['test/fixtures/worn-bole-noframe.webp',  'known-bad  (black under floor) ', 'fail'],
    ['test/fixtures/flat-shapes.png',         'known-good (black in band)     ', 'pass']
  ]) {
    const k = blackShare(join(ROOT, file));
    const got = (k < TRUMP_BLACK_MIN || k > TRUMP_BLACK_MAX) ? 'fail' : 'pass';
    const ok = got === expect;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'BAD '} ${label}  black ${(k * 100).toFixed(1).padStart(5)}% ` +
      `expected to ${expect}, did ${got}`);
  }
  console.log(bad ? '\nthe measure no longer separates the controls' :
    `\nall twelve controls behave, with tolerance at ${TOLERANCE * 100}%, ` +
    `the gradient ceiling at ${RAMP_MAX * 100}%, the gold ceiling at ${GOLD_MAX * 100}% ` +
    `a frame needing to read as a line rather than a dark edge, and true black held between ${TRUMP_BLACK_MIN * 100}% and ${TRUMP_BLACK_MAX * 100}%`);
  process.exit(bad ? 1 : 0);
}

const { records } = buildRecords();
const man = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { cards: {} };

/* --file vets a plate that is not in the deck yet, which is the point: a card
   should fail before it is imported, not after it has been looked at twice. */
const candidate = fileIdx === -1 ? null : args[fileIdx + 1];
if (candidate && want.length !== 1) {
  console.error('--file needs exactly one card id, e.g. M16 --file out.png');
  process.exit(2);
}
const fileOf = r => candidate ? candidate : join(ART, man.cards[r.id].file);
const todo = candidate
  ? records.filter(r => r.id === want[0])
  : records.filter(r => man.cards[r.id] && (!want.length || want.includes(r.id)));

if (!todo.length) {
  console.log(want.length ? 'no painted plate for those ids.' : 'no painted plates yet.');
  process.exit(0);
}

let failed = 0, trumpsSeen = 0, trumpsOk = 0;
for (const r of todo) {
  const file = fileOf(r);
  const { offShare, looseShare, off, bands, h } = checkCard(r, file);
  const border = borderScore(file);
  const blank = emptiness(file);
  const flat = flatness(file);
  const ramp = rampScore(file);
  const gold = goldShare(file);
  const framed = border.score > BORDER_MAX && border.contrast > FRAME_CONTRAST;
  const isBlank = blank < BLANK_MAX;
  const ramped = ramp > RAMP_MAX;
  const goldField = r.arcana === 'major' && !noTrumps && gold > GOLD_MAX;
  const trump = (r.arcana === 'major' && !noTrumps) ? trumpPalette(file, h) : null;
  const trumpBad = !!trump && (trump.missing.length > 0 ||
    trump.black < TRUMP_BLACK_MIN || trump.black > TRUMP_BLACK_MAX);
  if (trump) { trumpsSeen++; if (!trumpBad) trumpsOk++; }
  const bad = offShare > TOLERANCE || framed || isBlank || trumpBad || ramped || goldField;
  if (bad) failed++;
  const band = bands.map(([a, b]) => `${a}-${b}`).join(' u ');
  console.log(`${bad ? 'FAIL' : 'ok  '} ${r.id.padEnd(4)} ${r.name.padEnd(22)} ` +
    `off-palette ${(offShare * 100).toFixed(1).padStart(5)}% ` +
    `(${(looseShare * 100).toFixed(1)}% incl. seams)  ` +
    `frame ${border.score.toFixed(2)}  ramp ${(ramp * 100).toFixed(1).padStart(4)}%  ` +
    `gold ${(gold * 100).toFixed(1).padStart(4)}%  ` +
    `ornament ${(flat / STYLE_KEY_FLATNESS).toFixed(2)}x  ` +
    `accent ${accentFor(r).slice(0, 22).padEnd(24)} ${groundKey(r)} ${band}`);
  if (isBlank)
    console.log(`        BLANK PLATE: the whole image is one flat tone (stddev ` +
      `${blank.toFixed(3)}). The generator returned an empty canvas.`);
  if (trump)
    console.log(`        trump palette: ` +
      trump.groups.map(g => `${g.name} ${(g.v * 100).toFixed(1)}%`).join('  ') +
      `  black ${(trump.black * 100).toFixed(1)}%` +
      (trumpBad ? '' : '  — meets the rule'));
  if (trumpBad) {
    if (trump.missing.length)
      console.log(`        TRUMP PALETTE: missing ${trump.missing.join(', ')}. A trump must use the ` +
        `whole deck palette, and each group needs at least ${TRUMP_GROUP_MIN * 100}% of the card's chroma.`);
    if (trump.black < TRUMP_BLACK_MIN)
      console.log(`        TRUMP BLACK: ${(trump.black * 100).toFixed(1)}% of the plate is true black, ` +
        `under the ${TRUMP_BLACK_MIN * 100}% floor. Black must be a painted mass here, not only contour.`);
    if (trump.black > TRUMP_BLACK_MAX)
      console.log(`        TRUMP BLACK: ${(trump.black * 100).toFixed(1)}% of the plate is true black, ` +
        `over the ${TRUMP_BLACK_MAX * 100}% ceiling. Black is this deck's punctuation, not its ` +
        `substance: go dark with the deep end of the card's own pigments instead.`);
  }
  if (goldField)
    console.log(`        GOLD IS THE FIELD: ${(gold * 100).toFixed(1)}% of the plate is gold leaf, over the ` +
                `${GOLD_MAX * 100}% ceiling. Gold is this deck's highlight, not its paper: it belongs to rays, ` +
                `crowns, diapering, burnish, rims and hems. The trump ground is the pale sand #D1B78F.`);
  if (ramped)
    console.log(`        SMOOTH BACKGROUND: ${(ramp * 100).toFixed(1)}% of the card drifts as a gradient ` +
                `rather than sitting as flat paint. The contract forbids a gradient, a vignette and a ` +
                `haze: the ground is one even tone carrying a drawn motif. A clean plate measures 0.0%.`);
  if (framed)
    console.log(`        drew a frame: a contour runs all four edges at inset ${border.inset}. ` +
                `The contract forbids a border; the page draws the card furniture.`);
  if (flat > STYLE_KEY_FLATNESS * 1.6)
    console.log(`        thin on ornament: ${(flat / STYLE_KEY_FLATNESS).toFixed(2)}x the style key's ` +
                `flat area. Reads as line art rather than a worked icon surface. Advisory.`);
  if (bad || verbose) {
    for (const x of off.filter(x => x.v >= 0.004).sort((a, b) => b.v - a.v))
      console.log(`        ${String(x.i * 15).padStart(3)}-${String(x.i * 15 + 15).padEnd(3)}deg ` +
        `${NAME[x.i].padEnd(11)} ${(x.v * 100).toFixed(1)}%`);
    const forbids = forbiddenFor(r);
    if (bad && forbids.length)
      console.log(`        this card forbids: ${forbids.join(', ')}`);
  }
}
console.log(`\n${todo.length - failed}/${todo.length} pass (palette within ${TOLERANCE * 100}%, ` +
  `no drawn frame, no gradient background)`);
if (trumpsSeen)
  console.log(`${trumpsOk}/${trumpsSeen} trumps use the whole palette and carry true black` +
    (trumpsOk < trumpsSeen ? ' — the rest have not been re-cut against the open palette yet' : ''));
process.exit(failed ? 1 : 0);
