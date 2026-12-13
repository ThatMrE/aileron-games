#!/usr/bin/env node
/* Package the finished deck for a printer.
 *
 *   node scripts/make-print-pack.mjs [--seed <strain-seed>] [--out dist/print-pack]
 *
 * Everything here comes out of tarot.html's own renderer, so the package
 * cannot drift from the deck: renderCard(card, strain, {bleed:true}) is the
 * same call the page's own PNG export makes.
 *
 * What a card printer is handed:
 *   wetware-arcana.pdf   one page per card, 76 x 126 mm, which is the 70 x 120
 *                        trim plus 3mm bleed on all four edges. Type, rules and
 *                        frame stay vector; the painted plate is embedded at
 *                        its native resolution rather than resampled.
 *   cards/*.svg          the same faces as editable SVG, art referenced from
 *                        art/ beside them so the files stay small.
 *   art/*.webp           the painted plates, 1024 x 1280.
 *   back.svg             the shared card back.
 *   README.txt           trim, bleed, resolution and what is vector.
 *
 * A deck is one print run, so the whole pack is built from a single strain
 * seed: that seed sets the lot and passage number stamped on every card, and
 * it is written into the README so a reprint can match.
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/')('playwright');
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const SEED = arg('--seed', 'wetware-arcana-001');
const OUT  = join(ROOT, arg('--out', 'dist/print-pack'));

/* 70 x 120 mm trim, 3mm bleed on every edge. These are the only numbers in
   this file that are not read back out of the page. */
const TRIM_W = 70, TRIM_H = 120, BLEED_MM = 3;
const PAGE_W = TRIM_W + BLEED_MM * 2, PAGE_H = TRIM_H + BLEED_MM * 2;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'cards'), { recursive: true });
mkdirSync(join(OUT, 'art'), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errs = [];
page.on('pageerror', e => errs.push(e.message));
await page.goto('http://127.0.0.1:8731/tarot.html', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

/* Faces with the art left as a relative href (small, editable), and a second
   pass with it inlined (self-contained, for the PDF). */
const deck = await page.evaluate(async (seed) => {
  setSeed(seed);
  const strain = state.strain;
  const out = { strain: { name: strain.name, lot: strain.lot, passage: strain.passage },
                cards: [], back: renderBack(strain, { bleed: true }), missing: [] };
  for (const c of DECK) {
    if (!ART.cards[c.id]) out.missing.push(c.id);
    out.cards.push({ id: c.id, name: c.name,
                     file: ART.cards[c.id] ? ART.cards[c.id].file : null,
                     linked: renderCard(c, strain, { bleed: true }) });
  }
  return out;
}, SEED);

if (errs.length) { console.error('page errors:', errs); process.exit(1); }
if (deck.missing.length) console.warn('no painted plate for:', deck.missing.join(', '));

const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const c of deck.cards) {
  const name = `${c.id}-${slug(c.name.replace(/&[a-z]+;/g, ''))}`;
  /* The SVG beside the art points at art/<file>, so the pair travels together
     and neither carries a megabyte of base64. */
  writeFileSync(join(OUT, 'cards', name + '.svg'),
    c.linked.replace(/href="assets\/tarot\//g, 'href="../art/'));
  if (c.file) {
    const src = join(ROOT, 'assets/tarot', c.file);
    if (existsSync(src)) copyFileSync(src, join(OUT, 'art', c.file));
  }
}
writeFileSync(join(OUT, 'back.svg'), deck.back);

/* One page per card at exactly trim + bleed. Chromium keeps the type and the
   rules as vectors and embeds the plate as it is, so the PDF is a print file
   rather than a screenshot of one.
 *
 * The plate goes in as JPEG, not as the webp the page uses. Chromium decodes
 * a webp and re-encodes it losslessly into the PDF, which turned 16MB of
 * plates into a 173MB file; a JPEG is carried through as it is. Quality 92
 * measured 39.9 dB PSNR against the webp, which is itself already lossy. */
const JPEG_QUALITY = 92;
const tmpJpg = join(OUT, '.plate.jpg');
const embed = c => {
  if (!c.file) return c.linked;
  const src = join(ROOT, 'assets/tarot', c.file);
  if (!existsSync(src)) return c.linked;
  execFileSync('convert', [src, '-quality', String(JPEG_QUALITY), tmpJpg]);
  const uri = 'data:image/jpeg;base64,' + readFileSync(tmpJpg).toString('base64');
  return c.linked.replace(/href="assets\/tarot\/[^"]+"/, `href="${uri}"`);
};
const pages = deck.cards.map(c => `<div class="pg">${embed(c)}</div>`).join('') +
              `<div class="pg">${deck.back}</div>`;
rmSync(tmpJpg, { force: true });
const sheet = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @page { size: ${PAGE_W}mm ${PAGE_H}mm; margin: 0; }
  html,body { margin:0; padding:0; }
  .pg { width:${PAGE_W}mm; height:${PAGE_H}mm; break-after:page; overflow:hidden; }
  .pg:last-child { break-after:auto; }
  .pg svg { display:block; width:100%; height:100%; }
</style></head><body>${pages}</body></html>`;
const sheetPath = join(OUT, '.sheet.html');
writeFileSync(sheetPath, sheet);
const pdfPage = await browser.newPage();
await pdfPage.goto('file://' + sheetPath, { waitUntil: 'networkidle' });
await pdfPage.pdf({ path: join(OUT, 'wetware-arcana.pdf'),
                    width: PAGE_W + 'mm', height: PAGE_H + 'mm',
                    printBackground: true, margin: { top:0, right:0, bottom:0, left:0 } });
rmSync(sheetPath, { force: true });
await browser.close();

const man = JSON.parse(readFileSync(join(ROOT, 'assets/tarot/art-manifest.json'), 'utf8'));
const first = Object.values(man.cards)[0] || {};
const artDpi = first.w ? Math.round(first.w / (276 * 0.219 / 25.4)) : null;

writeFileSync(join(OUT, 'README.txt'),
`WETWARE ARCANA — print pack
Built ${new Date().toISOString().slice(0, 10)} from the deck itself.

Strain        ${deck.strain.name} · ${deck.strain.lot} · passage ${deck.strain.passage}
Seed          ${SEED}
              The seed sets the strain name, lot and passage stamped on every
              card. Rebuild with the same seed to match this run exactly.

Cards         ${deck.cards.length} faces + 1 shared back
Trim          ${TRIM_W} x ${TRIM_H} mm
Bleed         ${BLEED_MM} mm on all four edges (pages are ${PAGE_W} x ${PAGE_H} mm)
Safe margin   keep type 4 mm inside the trim; nothing on these cards sits closer

wetware-arcana.pdf
  One page per card, then the back. Page size is the trim plus bleed, so the
  trim line sits ${BLEED_MM} mm inside each edge. Frame, rules, numerals, titles and
  keywords are vector and will rasterise at whatever the RIP is set to. The
  painted plate on each card is a bitmap, embedded at its native size.

cards/ and art/
  The same faces as SVG, each referencing its plate in art/ by relative path.
  Keep the two folders together. Edit these if anything needs moving.

Resolution of the painted plates
  ${first.w || '?'} x ${first.h || '?'} px across a ${(276 * 0.219).toFixed(1)} mm art window${artDpi ? `, which is about ${artDpi} DPI` : ''}.
  Above the 300 DPI floor and below 600; it has not been upscaled to pretend
  otherwise. Everything else on the card is vector.

Colour
  Supplied RGB. One ink on one paper by design (#33241A on #EFE7D7) and the
  palette was chosen to survive CMYK, but convert and proof before the run.
`);

console.log(`${OUT}`);
console.log(`  ${deck.cards.length} cards + back · strain ${deck.strain.name} · seed ${SEED}`);
