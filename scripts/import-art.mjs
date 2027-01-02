#!/usr/bin/env node
/* Import hand-made card art (from the Gemini app, AI Studio, or anywhere else)
 * into the deck, so the manual path ends up with exactly what the API path
 * produces: cropped webp in assets/tarot/ plus an updated art-manifest.json.
 *
 *   node scripts/import-art.mjs <folder> [--dry] [--force]
 *
 * Files are matched to cards by a card id in the file name (M13.png,
 * card-P7-final.jpg), and failing that by the card's name (apoptosis.png).
 * Anything it cannot place is reported rather than guessed at.
 */
import { buildRecords } from './lib/deck.mjs';
import { snapToBands } from './lib/huesnap.mjs';
import { bandsFor } from './lib/palette.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readdirSync, mkdirSync, writeFileSync, readFileSync, existsSync, statSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename, extname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets', 'tarot');
const MASTERS = join(OUT, 'masters');
const MANIFEST = join(OUT, 'art-manifest.json');
/* The card's 4:5 art window, in pixels, and this is a PRINT number.
 *
 * The window is 276 x 345 units; at 70mm across the card one unit is 0.2188mm,
 * so the window is 60.4 x 75.5mm on paper. A printer wants 300 DPI for raster
 * art, which is 713 x 891 px, and tarot.html's EXPORT_DPI of 600 would want
 * 1426 x 1783.
 *
 * This was 816 x 1020, which is 343 DPI: over the 300 floor, but the plates
 * arrive from the generator at 1024 x 1280, so the importer was throwing away
 * a fifth of the linear resolution on the way in, for nothing. 1024 x 1280 is
 * 431 DPI and is what the source actually holds. It is not 600, and nothing
 * here will make it 600 - the model returns 1024 on the long edge whatever
 * size is asked for - so the vector furniture exports at 600 and the painted
 * art is resampled up into it, which is ordinary for mixed vector and raster
 * work and comfortably clears the floor that matters.
 *
 * Do not raise this past what the source holds: that invents pixels and makes
 * the file look like it carries detail it does not.
 */
const ART_W = 1024, ART_H = 1280;
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);

const src = process.argv[2];
const dry = process.argv.includes('--dry');
const force = process.argv.includes('--force');
if (!src || src.startsWith('--')) {
  console.error('usage: node scripts/import-art.mjs <folder> [--dry] [--force]');
  process.exit(1);
}
if (!existsSync(src) || !statSync(src).isDirectory()) {
  console.error(`not a folder: ${src}`);
  process.exit(1);
}

const { records } = buildRecords();
const byId = new Map(records.map(r => [r.id, r]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const bySlug = new Map(records.map(r => [slug(r.name), r]));

/** card id in the file name, validated against the real deck */
function matchById(name) {
  // the valid prefixes come from the deck, not from a hardcoded list, so a
  // suit rename can never silently stop matching
  const letters = [...new Set(records.map(r => r.id[0].toLowerCase()))].join('');
  const re = new RegExp('(^|[^a-z0-9])([' + letters + '])(\\d{1,2})(?![0-9])', 'gi');
  let m;
  while ((m = re.exec(name)) !== null) {
    const id = m[2].toUpperCase() + Number(m[3]);
    if (byId.has(id)) return byId.get(id);
  }
  return null;
}
/** otherwise the card's name, e.g. apoptosis.png or ace-of-plasmids.webp */
function matchByName(name) {
  const s = slug(name);
  if (bySlug.has(s)) return bySlug.get(s);
  let hit = null;
  for (const [cs, rec] of bySlug) {
    if (cs.length >= 8 && s.includes(cs)) { if (hit) return null; hit = rec; }
  }
  return hit;
}

const files = readdirSync(src).filter(f => IMAGE_EXT.has(extname(f).toLowerCase()));
if (!files.length) { console.error(`no images in ${src}`); process.exit(1); }

const plan = [], unmatched = [], collisions = new Map();
for (const f of files) {
  const stem = basename(f, extname(f));
  const rec = matchById(stem) || matchByName(stem);
  if (!rec) { unmatched.push(f); continue; }
  if (collisions.has(rec.id)) { collisions.get(rec.id).push(f); continue; }
  collisions.set(rec.id, [f]);
  plan.push({ file: f, rec });
}

const man = existsSync(MANIFEST)
  ? JSON.parse(readFileSync(MANIFEST, 'utf8'))
  : { model: null, styleRef: null, cards: {} };

const skipped = [];
const todo = plan.filter(p => {
  if (!force && man.cards[p.rec.id]) { skipped.push(p.rec.id); return false; }
  return true;
});

console.log(`${files.length} image(s) in ${src}`);
for (const p of todo) console.log(`  ${p.file}  ->  ${p.rec.id}  ${p.rec.name}`);
if (skipped.length) console.log(`  skipped (already have art, use --force): ${skipped.join(' ')}`);
for (const [id, fs_] of collisions) if (fs_.length > 1)
  console.log(`  ! ${id} matched by ${fs_.length} files — using ${fs_[0]}, ignoring ${fs_.slice(1).join(', ')}`);
if (unmatched.length) {
  console.log(`\n  could not place ${unmatched.length} file(s): ${unmatched.join(', ')}`);
  console.log('  rename them to a card id (M13.png) or the card name (apoptosis.png).');
}
if (dry) { console.log('\n--dry: nothing written'); process.exit(0); }
if (!todo.length) { console.log('\nnothing to import'); process.exit(0); }

mkdirSync(OUT, { recursive: true });
let ok = 0;
for (const p of todo) {
  const dest = join(OUT, `${p.rec.id}.webp`);
  try {
    /* One lossless intermediate feeds both outputs. The plate in
       assets/tarot/ is the web copy and stays lossy; the one in masters/ is
       the print copy and is encoded lossless from the same pixels. Writing
       both from one intermediate is what keeps them the same image: encoding
       the master from the web plate would bake in the very loss it exists to
       avoid. */
    const tmp = dest.replace(/\.webp$/, '.tmp.png');
    execFileSync('convert', [
      join(src, p.file),
      /* Drop any alpha before anything composites it away. Figma returns
         plates as a translucent layer - alpha runs 186-252 across the whole
         image and never reaches opaque - so -extent flattens them onto white
         and lifts every value by a few percent. That is invisible in the
         midtones and ruinous at the bottom: a plate measuring 13.9% true
         black arrived as 0.9%, because near-black pixels were lifted just
         over the threshold. The colour data is in the RGB channels; the
         alpha is spurious, so discard it rather than blend it. */
      '-alpha', 'off',
      '-resize', `${ART_W}x${ART_H}^`,
      '-gravity', 'center',
      '-extent', `${ART_W}x${ART_H}`,
      tmp
    ]);
    /* The minors get snapped into their closed palette before either encode,
       never after. Snapping a webp and re-encoding it puts the stray hues
       straight back: the second lossy pass smears colour across the band
       edges, and C12 measured 0.9% snapped losslessly against 4.9% snapped
       after the encode. */
    let snapped = 0;
    if (p.rec.arcana === 'minor') {
      snapped = snapToBands(tmp, bandsFor(p.rec));
      if (snapped > 0.5) console.log(
        `  ! ${p.rec.id} needed ${(snapped * 100).toFixed(0)}% of its pixels repainted ` +
        `- that is a plate drawn wrong, not a plate needing a nudge`);
    }
    mkdirSync(MASTERS, { recursive: true });
    execFileSync('convert', [tmp, '-define', 'webp:lossless=true',
      join(MASTERS, `${p.rec.id}.webp`)]);
    /* Sharp YUV costs nothing and keeps flat colour off the band edges.
       webp subsamples chroma, so a hard edge between the green robe and
       the cream ornament is averaged into a hue that belongs to neither:
       on C12 the bleed landed in 90-105 degrees, chartreuse, and measured
       4.4% off-palette on a plate that is 0.9% as drawn. Sharp YUV takes
       that to 3.0% at the same 188K. It does not remove it: raising the
       quality does nothing, so what is left is the format, not the art.
       That residue is why the master above exists. */
    execFileSync('convert', [tmp, '-quality', '88',
      '-define', 'webp:use-sharp-yuv=1', dest]);
    unlinkSync(tmp);
    man.cards[p.rec.id] = {
      file: `${p.rec.id}.webp`,
      name: p.rec.name,
      promptHash: 'sha256:' + createHash('sha256').update(p.rec.prompt || '').digest('hex').slice(0, 16),
      w: ART_W, h: ART_H,
      source: 'imported',
      hueSnapped: snapped ? +(snapped).toFixed(4) : undefined,
      at: new Date().toISOString()
    };
    ok++;
  } catch (e) {
    console.log(`  ✗ ${p.file}: ${e.message.split('\n')[0]}`);
  }
}
man.updated = new Date().toISOString();
if (!man.model) man.model = 'imported';
writeFileSync(MANIFEST, JSON.stringify(man, null, 2) + '\n');

const total = Object.keys(man.cards).length;
console.log(`\nimported ${ok}; deck now has art for ${total}/78 cards`);
console.log('next: node scripts/gen-art.mjs sync');
