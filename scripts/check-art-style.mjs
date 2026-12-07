/* Measure every painted plate against the palette its own card specifies.
 *
 *   node scripts/check-art-style.mjs            check every imported plate
 *   node scripts/check-art-style.mjs M1 M16     check named cards
 *   node scripts/check-art-style.mjs --verbose  show the hue breakdown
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

/** Share of chroma-bearing pixels per 15deg hue bin. */
function hueBins(file) {
  const raw = execFileSync('convert',
    [file, '-resize', '256x320!', '-depth', '8', 'RGB:-'], { maxBuffer: 1 << 28 });
  const bins = new Array(24).fill(0);
  let n = 0;
  for (let i = 0; i < raw.length; i += 3) {
    const r = raw[i] / 255, g = raw[i + 1] / 255, b = raw[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    const sat = mx ? d / mx : 0;
    if (sat < 0.18 || mx < 0.12) continue;          // neutral: no hue to judge
    let h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    bins[Math.floor((h * 60) / 15) % 24]++; n++;
  }
  return n ? bins.map(x => x / n) : bins;
}

const NAME = ['red','red-orange','orange','amber','gold','yellow-green','chartreuse','green',
  'green','spring','emerald','teal','cyan','cyan-blue','azure','blue','blue','indigo',
  'violet','violet','magenta','magenta','pink','crimson'];

/* A bin counts as off-palette only when its whole 15deg span is outside every
 * allowed band, so a pigment sitting on a boundary is not punished for it. */
const binOutside = (i, bands) =>
  !bands.some(b => inBand(i * 15, b) || inBand(i * 15 + 14, b));

export function checkCard(rec, file) {
  const bands = bandsFor(rec);
  const bins = hueBins(file);
  const off = bins.map((v, i) => ({ i, v, out: binOutside(i, bands) })).filter(x => x.out && x.v > 0);
  return { bins, bands, offShare: off.reduce((s, x) => s + x.v, 0), off };
}

const TOLERANCE = 0.02;   // 2% of chroma may stray; past that it reads as another deck

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const want = args.filter(a => !a.startsWith('--'));

const { records } = buildRecords();
const man = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { cards: {} };
const todo = records.filter(r => man.cards[r.id] && (!want.length || want.includes(r.id)));

if (!todo.length) {
  console.log(want.length ? 'no painted plate for those ids.' : 'no painted plates yet.');
  process.exit(0);
}

let failed = 0;
for (const r of todo) {
  const file = join(ART, man.cards[r.id].file);
  const { offShare, off, bands } = checkCard(r, file);
  const bad = offShare > TOLERANCE;
  if (bad) failed++;
  const band = bands.map(([a, b]) => `${a}-${b}`).join(' u ');
  console.log(`${bad ? 'FAIL' : 'ok  '} ${r.id.padEnd(4)} ${r.name.padEnd(22)} ` +
    `off-palette ${(offShare * 100).toFixed(1).padStart(5)}%   ` +
    `accent ${accentFor(r).slice(0, 22).padEnd(24)} ${groundKey(r)} ${band}`);
  if (bad || verbose) {
    for (const x of off.filter(x => x.v >= 0.004).sort((a, b) => b.v - a.v))
      console.log(`        ${String(x.i * 15).padStart(3)}deg ${NAME[x.i].padEnd(11)} ${(x.v * 100).toFixed(1)}%`);
    if (bad) console.log(`        this card forbids: ${forbiddenFor(r).join(', ')}`);
  }
}
console.log(`\n${todo.length - failed}/${todo.length} within palette (tolerance ${TOLERANCE * 100}%)`);
process.exit(failed ? 1 : 0);
