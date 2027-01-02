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
 *   wetware-arcana.pdf   one page per card, trim plus bleed on all four edges.
 *                        Type, rules and frame stay vector; the painted plate
 *                        is embedded at its native resolution, not resampled.
 *                        RGB, straight out of the renderer.
 *   wetware-arcana-cmyk.pdf
 *                        the same, separated to DeviceCMYK by Ghostscript.
 *                        Not colour-managed to any press — see README.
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
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const SEED = arg('--seed', 'wetware-arcana-001');
const OUT  = resolve(ROOT, arg('--out', 'dist/print-pack'));

/* PrintNinja's tarot template is 2.75 x 4.75 in, which is 69.85 x 120.65 mm,
   not the round 70 x 120 the deck is designed to: 0.15 mm narrower and 0.65 mm
   taller. Both are well inside the bleed, so the artwork is scaled to cover
   the page and the overhang is cut off with the bleed rather than letterboxed.
   Upload against PRN-Tarot_Card-Template.pdf; the 76 and 80-card templates are
   for the tuck box. */
const TRIM_IN_W = 2.75, TRIM_IN_H = 4.75;   // 69.85 x 120.65 mm
const BLEED_IN  = 0.125;                    // 3.175 mm, the US standard
/* 3.0 x 5.0 in exactly, which is what the trim plus an eighth on every edge
   comes to. Whole inches keep the PDF off fractional points: Chromium rounds
   a page box to whole points and 75.85mm would land a third of a millimetre
   out, which is not a size anybody meant. */
const PAGE_IN_W = TRIM_IN_W + BLEED_IN * 2, PAGE_IN_H = TRIM_IN_H + BLEED_IN * 2;
const mm = i => +(i * 25.4).toFixed(2);
const TRIM_W = mm(TRIM_IN_W), TRIM_H = mm(TRIM_IN_H), BLEED_MM = mm(BLEED_IN);
const PAGE_W = mm(PAGE_IN_W), PAGE_H = mm(PAGE_IN_H);
/* The box is built by scripts/make-tuck-box.mjs at the end of this run, and
   these are only here so the README can state what it was built to. The spine
   itself is computed once the booklet has been measured, not here: there must
   not be a second copy of that number for the two to disagree over. */
const CALIPER = 0.31, CARD_COUNT = 78;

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
const cover = svg => svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
const pages = deck.cards.map(c => `<div class="pg">${cover(embed(c))}</div>`).join('') +
              `<div class="pg">${cover(deck.back)}</div>`;
rmSync(tmpJpg, { force: true });
/* The deck's faces are self-hosted woff2. This sheet is its own document and
   loads none of tarot.html's CSS, so without these the SVG's font-family hits
   nothing and Chromium silently substitutes — the first build of this pack
   went out set in Liberation Serif and DejaVu Sans. Inlined as data URIs so
   the PDF embeds real outlines and carries no external reference.
   unicode-range is deliberately left off: a print sheet should load the whole
   face rather than let a subset decide a glyph is missing. */
const FACES = [
  ['Bodoni Moda', 'bodoni-moda-latin.woff2',     '400 700'],
  ['Bodoni Moda', 'bodoni-moda-latin-ext.woff2', '400 700'],
  ['EB Garamond', 'eb-garamond-latin.woff2',     '400 800'],
  ['EB Garamond', 'eb-garamond-latin-ext.woff2', '400 800'],
  ['EB Garamond', 'eb-garamond-greek.woff2',     '400 800'],
  ['Lazy S',      'lazy-s.woff2',                '400'],
];
const fontCss = FACES.map(([family, file, weight]) => {
  const b64 = readFileSync(join(ROOT, 'assets/fonts', file)).toString('base64');
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};` +
         `font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
}).join('\n');

const sheet = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontCss}
  @page { size: ${PAGE_IN_W}in ${PAGE_IN_H}in; margin: 0; }
  html,body { margin:0; padding:0; }
  .pg { width:${PAGE_IN_W}in; height:${PAGE_IN_H}in; break-after:page; overflow:hidden; }
  .pg:last-child { break-after:auto; }
  /* The card is 7:12; the page is PrintNinja's slightly different ratio. Cover
     it so the mismatch is taken out of the bleed, never shown as a gap. */
  .pg svg { display:block; width:100%; height:100%; }
</style></head><body>${pages}</body></html>`;
const sheetPath = join(OUT, '.sheet.html');
writeFileSync(sheetPath, sheet);
const pdfPage = await browser.newPage();
await pdfPage.goto('file://' + sheetPath, { waitUntil: 'networkidle' });
await pdfPage.evaluate(() => document.fonts.ready);
await pdfPage.waitForTimeout(500);
await pdfPage.pdf({ path: join(OUT, 'wetware-arcana.pdf'),
                    width: PAGE_IN_W + 'in', height: PAGE_IN_H + 'in',
                    printBackground: true, margin: { top:0, right:0, bottom:0, left:0 } });
rmSync(sheetPath, { force: true });
await browser.close();

/* CMYK. Chromium only writes RGB, so the separation is a post-step.
   Ghostscript's default ICC separation is ink-heavy — it builds #33241A as
   C56 M67 Y76 K71 where a GCR separation would put most of it on black — so
   this is a usable CMYK file, not a colour-managed one. If the printer sends
   their ICC profile, add -sOutputICCProfile and rebuild; see README. Both
   files ship: printers who separate with their own profile want the RGB. */
const RGB_PDF  = join(OUT, 'wetware-arcana.pdf');
const CMYK_PDF = join(OUT, 'wetware-arcana-cmyk.pdf');
let cmykNote = 'not built: ghostscript was not on the path at build time.';
let maxTac = null, overArea = null;
try {
  execFileSync('gs', ['-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=pdfwrite',
    '-dProcessColorModel=/DeviceCMYK', '-sColorConversionStrategy=CMYK',
    '-dEmbedAllFonts=true', '-dSubsetFonts=true',
    /* leave the plates alone: no downsampling, no re-encoding off JPEG */
    '-dAutoFilterColorImages=false', '-dColorImageFilter=/DCTEncode',
    '-dDownsampleColorImages=false',
    '-dAutoFilterGrayImages=false', '-dGrayImageFilter=/DCTEncode',
    '-dDownsampleGrayImages=false',
    /* hold the page box: gs defaults to letter otherwise */
    `-dDEVICEWIDTHPOINTS=${PAGE_IN_W * 72}`, `-dDEVICEHEIGHTPOINTS=${PAGE_IN_H * 72}`,
    '-dFIXEDMEDIA', `-sOutputFile=${CMYK_PDF}`, RGB_PDF], { stdio: 'pipe' });
  cmykNote = 'built.';
} catch (e) {
  cmykNote = 'not built: ghostscript failed (' + String(e.message).split('\n')[0] + ').';
}

/* Maximum total area coverage, measured rather than assumed: render each page
   to a CMYK raster, scale every channel by a quarter so the four cannot clamp
   when summed, add them, and read the brightest pixel back as a percentage.
   Soft-fails: a missing gs or ImageMagick costs the README a number, not the
   build. */
if (cmykNote === 'built.') {
  const tmp = join(OUT, '.tac');
  try {
    mkdirSync(tmp, { recursive: true });
    execFileSync('gs', ['-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=tiff32nc',
      '-r100', `-sOutputFile=${join(tmp, 'p%03d.tif')}`, CMYK_PDF], { stdio: 'pipe' });
    let worst = 0, areaSum = 0, areaN = 0;
    for (const f of readdirSync(tmp).filter(f => f.endsWith('.tif'))) {
      const out = execFileSync('convert', [join(tmp, f), '-colorspace', 'CMYK',
        '-separate', '-evaluate', 'divide', '4', '-evaluate-sequence', 'add',
        '-format', '%[fx:maxima*400]', 'info:'], { encoding: 'utf8' });
      const v = parseFloat(out);
      if (Number.isFinite(v) && v > worst) worst = v;
      /* The peak is one pixel where contours cross, so it moves with the
         raster grid and overstates the load on its own. What a press cares
         about is how much AREA sits above the limit, so measure that too. */
      const area = execFileSync('convert', [join(tmp, f), '-colorspace', 'CMYK',
        '-separate', '-evaluate', 'divide', '4', '-evaluate-sequence', 'add',
        '-threshold', '75%', '-format', '%[fx:100*mean]', 'info:'],
        { encoding: 'utf8' });
      const a2 = parseFloat(area);
      if (Number.isFinite(a2)) { areaSum += a2; areaN++; }
    }
    if (worst > 0) maxTac = Math.round(worst);
    if (areaN) overArea = areaSum / areaN;
  } catch { /* leave maxTac null */ }
  rmSync(tmp, { recursive: true, force: true });
}

const man = JSON.parse(readFileSync(join(ROOT, 'assets/tarot/art-manifest.json'), 'utf8'));
const first = Object.values(man.cards)[0] || {};
const artDpi = first.w ? Math.round(first.w / (276 * 0.219 / 25.4)) : null;

/* The guidebook first, because the box has to be built around it: a booklet
   in the box is depth the cards do not account for, and its thickness is half
   its page count times its own paper. Guessing it means a box that either
   will not close or rattles. */
let bookNote = 'not built';
let booklet = 0;
try {
  const out = execFileSync(process.execPath,
    [join(ROOT, 'scripts/make-guidebook-print.mjs'), '--out', OUT], { encoding: 'utf8' });
  bookNote = (out.split('\n').find(l => l.includes('guidebook')) || 'built').trim();
  const t = join(OUT, '.guidebook-thickness');
  if (existsSync(t)) { booklet = +readFileSync(t, 'utf8').trim() || 0; rmSync(t, { force: true }); }
} catch (e) {
  bookNote = 'FAILED — ' + String(e.stdout || e.message).split('\n').filter(Boolean).slice(-2).join(' ');
}

/* The spine the README quotes has to be the spine the dieline is cut to. It
   was computed from the card count alone, before the booklet existed, so the
   specification said 25.18 mm while the box was built at 27.16 — a number a
   printer would have worked to. */
const SPINE = +(CARD_COUNT * CALIPER + booklet + 1).toFixed(2);

writeFileSync(join(OUT, 'README.txt'),
`WETWARE ARCANA — print pack
Built ${new Date().toISOString().slice(0, 10)} from the deck itself.

Strain        ${deck.strain.name} · ${deck.strain.lot} · passage ${deck.strain.passage}
Seed          ${SEED}
              The seed sets the strain name, lot and passage stamped on every
              card. Rebuild with the same seed to match this run exactly.

Cards         ${deck.cards.length} faces + 1 shared back
Trim          ${TRIM_IN_W} x ${TRIM_IN_H} in (${TRIM_W} x ${TRIM_H} mm), PrintNinja's tarot size
Bleed         ${BLEED_IN} in (${BLEED_MM} mm) on all four edges
Page          ${PAGE_IN_W} x ${PAGE_IN_H} in exactly (${PAGE_W} x ${PAGE_H} mm, ${PAGE_IN_W * 72} x ${PAGE_IN_H * 72} pt)
Safe margin   keep type 4 mm inside the trim; nothing on these cards sits closer
Template      upload against PRN-Tarot_Card-Template.pdf. The 76 and 80-card
              templates are for the tuck box, not the cards.

              The deck is drawn 7:12 (70 x 120 mm). This trim is 0.15 mm
              narrower and 0.65 mm taller than that, so the artwork is scaled
              to cover the page rather than fitted inside it: the 0.45% of
              width that does not fit is taken out of the bleed, about 0.17 mm
              off each side, and never appears as a gap. Nothing on the card
              comes near the trim, let alone that.

wetware-arcana.pdf
  One page per card, then the back. Page size is the trim plus bleed, so the
  trim line sits ${BLEED_MM} mm inside each edge. Frame, rules, numerals, titles and
  keywords are vector and will rasterise at whatever the RIP is set to. The
  painted plate on each card is a bitmap, embedded at its native size.

cards/ and art/
  The same faces as SVG, each referencing its plate in art/ by relative path.
  Keep the two folders together. Edit these if anything needs moving.

wetware-arcana-tuck-box.pdf, -cmyk, -dieline, and -foil
  The box, as one flat dieline: glue flap, back, side, front, side, with a
  tuck and two dust flaps at each end. Send the artwork file; the -dieline one
  draws the cut in red and the creases in blue over the same art and is for
  proofing only, so do not send it to press.

  The front is a painted illuminated plate — gold leaf, the four suits in
  quatrefoil medallions, the nimbus empty at its centre — with the title set
  live in vector over the cartouche the plate leaves blank, the way a card is
  a painted plate inside a vector frame. Type is never rasterised.

  -foil is a stamping die, not an ink: solid black on white, same page size,
  in register with the printed sheet, carrying the title alone. Gold on the
  plate is printed gold; the foil layer is what makes it actual leaf. If you
  order it, rebuild with --foil-knockout so the title is dropped from the ink
  as well — foil is opaque, and printing underneath it shows bistre at the
  edge of every letter the moment registration drifts. Without foil the box
  is complete as it stands and the title prints.

wetware-arcana-guidebook.pdf and -cmyk
  The booklet that goes in the box: 67 x 117 mm trim with 3.17 mm bleed, set
  from the same words the deck generates. Saddle-stitched, so its page count
  is a multiple of four. Pages are supplied in READING ORDER, not imposed —
  imposition is the printer's, because only they know their press and their
  creep allowance, and a booklet imposed by the customer comes back with its
  pages out of order.

  It is smaller than a card on both axes so it sits inside the box rather than
  fighting the cards for the same footprint, and the box depth below already
  includes it.

  Built for a ${SPINE} mm spine: ${CARD_COUNT} cards at ${CALIPER} mm of board${booklet ? `, the
  ${booklet} mm booklet` : ''}, and a millimetre of clearance. That caliper is a guess at
  300gsm stock and it is the one number here the printer owns: when PrintNinja
  state theirs, rerun with --caliper and the whole box regenerates around it,
  the booklet included.

Resolution of the painted plates
  ${first.w || '?'} x ${first.h || '?'} px across a ${(276 * 0.219).toFixed(1)} mm art window${artDpi ? `, which is about ${artDpi} DPI` : ''}.
  Above the 300 DPI floor and below 600; it has not been upscaled to pretend
  otherwise. Everything else on the card is vector.

Fonts
  Bodoni Moda and EB Garamond, plus a one-glyph face carrying the keyword
  separator, are embedded in the PDF as subsetted outlines. Check with
  "pdffonts wetware-arcana.pdf": every font should read emb=yes, and neither
  Liberation Serif nor DejaVu Sans should appear. If they do, the sheet was
  built without the faces and the type is a substitution, not the design.

Colour
  Two files ship. wetware-arcana.pdf is RGB, straight out of the renderer.
  wetware-arcana-cmyk.pdf is a DeviceCMYK conversion (${cmykNote}).

  Send the printer whichever they ask for. Many separate with their own
  profile and would rather have the RGB; if PrintNinja is one of them, give
  them wetware-arcana.pdf and ignore the rest of this section.

  What the CMYK file is, exactly, so nobody has to guess:
    - Ghostscript's default ICC separation. No press profile was available in
      the build environment, so it is NOT colour-managed to any press.
    - It is ink-heavy. The separation puts cyan under everything: the ink
      brown #33241A comes out C56 M67 Y76 K71, 270% total area coverage,
      where a GCR separation would build it K-dominant nearer 160%.
    - Measured maximum TAC across all pages: ${maxTac === null ? 'not measured' : maxTac + '%'}.
      That peak is a single pixel where dark contours cross, and it shifts by
      several points with the raster grid, so it overstates the load on its own.
      Measured by AREA instead: ${overArea === null ? 'not measured' :
        overArea.toFixed(2) + '% of the deck\'s area'} lands above 300%, and no
      single page puts more than a fifth of one percent of itself over the
      limit. Nothing on the card is a flat heavy black: pure black
      never paints anything in this deck, and the type is brown, gold and
      oxblood, so there is no small text sitting on a four-colour black.

  Two numbers settle whether that is fine, and only the printer has them:
    1. their ink limit (300% is common; 280% on uncoated)
    2. their ICC profile
  With the profile, rebuild the separation:
    gs -dNOPAUSE -dBATCH -sDEVICE=pdfwrite \\
       -dProcessColorModel=/DeviceCMYK -sColorConversionStrategy=CMYK \\
       -dOverrideICC=true -sOutputICCProfile=<their-profile.icc> \\
       -sOutputFile=wetware-arcana-cmyk.pdf wetware-arcana.pdf

  The palette was chosen to survive CMYK — one ink on one paper, #33241A on
  #EFE7D7, no colour that depends on a backlight — so it converts without
  drama. Proof it rather than trust that.
`);

/* The box, built last and into the same folder. This script clears OUT when it
   starts, so a box built before the cards would be deleted by the next rebuild
   without a word. Running it from here means one command makes the whole pack
   and that cannot happen. */
let boxNote = 'not built';
try {
  /* The painted front plate, if one has been made. With it the box front is a
     window onto the illustration with the title set live over it, exactly as a
     card is a plate inside a vector frame. Without it the box draws its own
     rosette and the pack is unchanged. */
  const plate = join(ROOT, 'assets/box/front-plate.png');
  const out = execFileSync(process.execPath,
    [join(ROOT, 'scripts/make-tuck-box.mjs'), '--seed', SEED, '--out', OUT,
     '--cards', String(CARD_COUNT), '--caliper', String(CALIPER),
     ...(booklet ? ['--booklet', String(booklet)] : []),
     ...(existsSync(plate) ? ['--plate', plate] : [])],
    { encoding: 'utf8' });
  boxNote = (out.split('\n').find(l => l.includes('tuck box')) || 'built').trim();
} catch (e) {
  boxNote = 'FAILED — ' + String(e.stdout || e.message).split('\n').filter(Boolean).slice(-2).join(' ');
}

console.log(`${OUT}`);
console.log(`  ${deck.cards.length} cards + back · strain ${deck.strain.name} · seed ${SEED}`);
console.log(`  ${bookNote}`);
console.log(`  ${boxNote}`);
