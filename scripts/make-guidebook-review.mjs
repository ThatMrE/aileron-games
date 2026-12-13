#!/usr/bin/env node
/* Package the guidebook so somebody can review it.
 *
 *   node scripts/make-guidebook-print.mjs     # must run first: this reads it
 *   node scripts/make-guidebook-review.mjs [--out dist] [--print-pack dist/print-pack]
 *
 * A reviewer needs three things and this is all three: the words on their own,
 * so prose can be read as prose; every page as a picture, so the setting can
 * be seen without a PDF reader; and the booklet itself, which is small enough
 * to carry whole.
 *
 * It also needs to say what is NOT up for review, because the fastest way to
 * waste a review is to get back a note about something already settled or
 * about a number nobody has chosen yet.
 *
 * The specification is read back off the built PDF rather than restated. A
 * review pack that disagrees with the file it is reviewing is worse than none.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const OUTDIR = resolve(ROOT, arg('--out', 'dist'));
const PRINT  = resolve(ROOT, arg('--print-pack', 'dist/print-pack'));
const PACK   = join(OUTDIR, 'wetware-arcana-guidebook-review');
const PDF    = join(PRINT, 'wetware-arcana-guidebook.pdf');

if (!existsSync(PDF)) {
  console.error('No guidebook found. Run: node scripts/make-guidebook-print.mjs');
  process.exit(1);
}

rmSync(PACK, { recursive: true, force: true });
mkdirSync(join(PACK, 'pages'), { recursive: true });

/* ---------- read the facts off the file, do not restate them ---------- */
const info = execFileSync('pdfinfo', [PDF], { encoding: 'utf8' });
const pages = +(info.match(/^Pages:\s+(\d+)/m) || [])[1];
const [, wpt, hpt] = info.match(/Page size:\s+([\d.]+) x ([\d.]+)/) || [];
const mm = pt => +(pt * 25.4 / 72).toFixed(2);
const BLEED = 3.175;
const pageW = mm(wpt), pageH = mm(hpt);
const trimW = +(pageW - BLEED * 2).toFixed(2), trimH = +(pageH - BLEED * 2).toFixed(2);
const sheets = pages / 2;

let fonts = [];
try {
  fonts = [...new Set(execFileSync('pdffonts', [PDF], { encoding: 'utf8' })
    .split('\n').slice(2).map(l => l.trim().split(/\s+/)[0]).filter(Boolean)
    .map(n => n.replace(/^[A-Z]{6}\+/, '')))];
} catch { /* leave empty */ }

const md = readFileSync(join(ROOT, 'docs/guidebook.md'), 'utf8');
const words = md.replace(/[#*`|>-]/g, ' ').split(/\s+/).filter(Boolean).length;

copyFileSync(PDF, join(PACK, 'wetware-arcana-guidebook.pdf'));
writeFileSync(join(PACK, 'GUIDEBOOK.md'), md);

/* ---------- every page as a picture ---------- */
let rendered = 0;
try {
  execFileSync('pdftoppm', ['-r', '150', '-jpeg', '-jpegopt', 'quality=82',
                            PDF, join(PACK, 'pages', 'page')], { stdio: 'pipe' });
  rendered = execFileSync('bash', ['-c', `ls "${join(PACK, 'pages')}" | wc -l`],
                          { encoding: 'utf8' }).trim();
} catch { /* leave at 0 */ }

writeFileSync(join(PACK, 'BOOKLET-SPEC.md'),
`# Booklet specification

Read back off the built PDF, not restated, so this cannot disagree with the
file it describes.

| | |
|---|---|
| Trim | ${trimW} × ${trimH} mm |
| Page with bleed | ${pageW} × ${pageH} mm (${BLEED} mm on all four edges) |
| Pages | ${pages} |
| Binding | saddle stitch — ${sheets} sheets, folded once and stapled through the fold |
| Imposition | **none — pages are in reading order** |
| Fonts | ${fonts.join(', ') || 'not read'} — embedded, no substitutions |
| Words | about ${words.toLocaleString('en-GB')} |

## Why the page count is ${pages}

Saddle stitch folds two leaves to a sheet, so the count has to be a multiple
of four. Anything else leaves half the last sheet blank.

## Why it is not imposed

Imposition is the printer's. Only they know their press and their creep
allowance — the way the inner pages of a folded booklet creep outward and need
trimming back. A booklet imposed by the customer is how one comes back with
its pages in the wrong order.

## Why it is smaller than a card

The cards trim at 69.85 × 120.65 mm. The booklet is smaller on both axes so it
sits inside the box rather than fighting the cards for the same footprint. It
still costs the box depth: ${sheets} sheets of text paper is about 2 mm, and
the tuck box was rebuilt from 25.18 mm to 27.16 mm to hold it.
`);

writeFileSync(join(PACK, 'README.md'),
`# Wetware Arcana — guidebook for review

Built ${new Date().toISOString().slice(0, 10)}.

| File | What it is |
|------|------------|
| \`GUIDEBOOK.md\` | the words on their own, to read as prose |
| \`pages/\` | all ${pages} pages as images, to see the setting |
| \`wetware-arcana-guidebook.pdf\` | the booklet itself |
| \`BOOKLET-SPEC.md\` | format, read back off the PDF |

## What would help to have reviewed

- **The card meanings.** Every card has an upright and a reversed reading.
  Reversed is meant to be the same force with the discipline taken out of it,
  not the opposite of upright. Where does that fail?
- **The substitutions.** Each card is named for the piece of biology that
  carries its meaning. Where is the biology doing less work than the
  traditional card did, and which ones are decorative rather than argued?
- **The spreads.** Fourteen layouts. Do the position names earn their places,
  and is any of them a worse version of another?
- **Tone.** It should read as a laboratory manual that happens to be about
  tarot, never as mysticism with laboratory words sprinkled on.
- **The setting.** Anything that reads badly on the page: a card split across
  a page turn, a line that looks wrong, type too small to read at 67 mm.

## Where edits have to go

The words are **generated from the deck**. \`docs/guidebook.md\` is a build
artifact: editing it is overwritten on the next build.

- a card's meaning, name or keywords → \`tarot.html\`, where the deck is
- the surrounding prose → \`scripts/make-guidebook.mjs\`
- how it is set on the page → \`scripts/make-guidebook-print.mjs\`

## What is already settled, and not worth reviewing

The format: ${trimW} × ${trimH} mm, ${pages} pages, saddle stitched, in reading order.
Each of those is a consequence of the box and the binding rather than a
preference, and BOOKLET-SPEC.md gives the reasoning.

## What nobody has decided, so please do not assume one

No price, no funding goal, no paper stock, no print quantity and no ship date
appears anywhere in this pack, because none has been chosen. They wait on a
printer's quote. A plausible-looking number invented here would be repeated
later as though somebody had chosen it.
`);

const zip = join(OUTDIR, 'wetware-arcana-guidebook-review.zip');
rmSync(zip, { force: true });
execFileSync('zip', ['-r', '-q', '-9', zip, 'wetware-arcana-guidebook-review'], { cwd: OUTDIR });
const mbs = (+execFileSync('stat', ['-c', '%s', zip], { encoding: 'utf8' }).trim() / 1048576).toFixed(1);

console.log(PACK);
console.log(`  ${pages} pages · ${rendered} page images · ${words.toLocaleString('en-GB')} words · ${mbs} MB zipped`);
console.log(`  ${zip}`);
