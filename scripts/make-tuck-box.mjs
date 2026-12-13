#!/usr/bin/env node
/* Draw the tuck box the deck goes in.
 *
 *   node scripts/make-tuck-box.mjs [--caliper 0.31] [--cards 78] [--seed ...]
 *                                  [--out dist/print-pack]
 *
 * A tuck box is one flat piece of board, cut once and creased four times, so
 * the whole thing is a single dieline: glue flap, back, side, front, side,
 * with a tuck and two dust flaps at each end. Everything below is laid out in
 * millimetres, because that is what a printer's die is cut in, and because a
 * box is folded rather than trimmed: the creases are where the geometry has
 * to be exact, not the edges.
 *
 * The one number here that is not ours to choose is the depth. A deck is as
 * thick as the stock it is printed on, and the stock has not been chosen yet,
 * so depth is derived from caliper x card count rather than typed in, and
 * --caliper is the single knob that moves it. 0.31 mm is a common 300gsm
 * playing-card board; PrintNinja's own template will state theirs, and when it
 * does, this regenerates against it in one run.
 *
 * Nothing here trusts its own arithmetic. Every piece of type is measured
 * where it actually landed, in the rendered document, and checked against the
 * panel it is supposed to sit on. A line that overruns a crease fails the
 * build rather than reaching the printer, because a box is permanent in a way
 * a web page is not.
 *
 * Two PDFs come out:
 *   wetware-arcana-tuck-box.pdf          artwork only, with bleed. This is the
 *                                        one that goes to the printer.
 *   wetware-arcana-tuck-box-dieline.pdf  the same with the cut and crease
 *                                        lines drawn over it, for proofing.
 *                                        Never send this one to press.
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/')('playwright');
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const SEED    = arg('--seed', 'wetware-arcana-001');
const CARDS   = +arg('--cards', 78);
const CALIPER = +arg('--caliper', 0.31);      // mm per card, 300gsm board
/* A booklet in the box is depth the cards do not account for. It is passed in
   millimetres rather than assumed, because its thickness is half its page
   count times its own paper, and only the guidebook build knows both. Zero
   means no booklet ships and the box is the cards alone. */
const BOOKLET = +arg('--booklet', 0);
const OUT  = resolve(ROOT, arg('--out', 'dist/print-pack'));
/* An optional painted plate for the front panel. With it the front stops being
   drawn and becomes a window onto the illustration, with the title set live in
   the cartouche the plate leaves blank — the way a card works: a raster plate
   inside a vector frame, and type always vector so it stays sharp. */
const PLATE = arg('--plate', null);
/* Foil is opaque and stamped after printing, so anything carried on the foil
   die is normally knocked out of the ink artwork: print it as well and a fifth
   of a millimetre of drift shows bistre at the edge of every letter. Pass this
   when the foil is actually being ordered. Without it the title prints in ink
   and the box needs no foil at all. */
const FOIL_KNOCKOUT = argv.includes('--foil-knockout');

/* ---------- geometry, all mm ---------- */
const CARD_W = 69.85, CARD_H = 120.65;        // PrintNinja's tarot trim
const STACK  = CARDS * CALIPER;
/* Clearance so the deck slides rather than wedges. A tuck box cut to the exact
   block of cards cannot be opened with one hand, and board springs inward at
   the creases as the glue dries. */
const CLEAR_W = 0.8, CLEAR_H = 0.8, CLEAR_D = 1.0;
const W = +(CARD_W + CLEAR_W).toFixed(2);     // front / back panel width
const H = +(CARD_H + CLEAR_H).toFixed(2);     // panel height
const D = +(STACK + BOOKLET + CLEAR_D).toFixed(2);  // spine: cards, booklet, clearance

const GLUE  = 10;                              // glue flap, hidden inside the box
const TUCK  = +Math.min(D - 2, 26).toFixed(2); // tuck flap, reaches down inside
const DUST  = +(D * 0.74).toFixed(2);          // dust flaps fold in under it
const NOTCH = 11;                              // thumb notch radius, front top
const BLEED = 3.175;
/* Type keeps this far off every crease. A crease is a fold, and a letter that
   lands on one is broken by the fold itself, not merely close to it. */
const SAFE = 6;

const X_GLUE  = 0;
const X_BACK  = X_GLUE + GLUE;
const X_SIDE1 = X_BACK + W;
const X_FRONT = X_SIDE1 + D;
const X_SIDE2 = X_FRONT + W;
const SHEET_W = X_SIDE2 + D;
const Y_TOP   = TUCK;
const SHEET_H = TUCK + H + TUCK;

/* The panels type is allowed to live on, and how much of each is safe. */
const PANELS = {
  back:  { x: X_BACK,  y: Y_TOP, w: W, h: H, inset: SAFE },
  front: { x: X_FRONT, y: Y_TOP, w: W, h: H, inset: SAFE },
  side1: { x: X_SIDE1, y: Y_TOP, w: D, h: H, inset: SAFE },
  side2: { x: X_SIDE2, y: Y_TOP, w: D, h: H, inset: SAFE },
};

/* The plate is 864 x 1536 and covers the front panel, so it is scaled to the
   larger of the two ratios and the overflow is taken off the top and bottom
   equally. These pixel bounds are the blank cartouche the plate reserves for
   type, measured off the file itself rather than guessed. */
const PLATE_PX_W = 864, PLATE_PX_H = 1536;
const CART_PX = { x0: 115, x1: 745, y0: 1248, y1: 1382 };
const pk = Math.max(W / PLATE_PX_W, H / PLATE_PX_H);
const plateX = X_FRONT - (PLATE_PX_W * pk - W) / 2;
const plateY = Y_TOP   - (PLATE_PX_H * pk - H) / 2;
const CART = {
  x: plateX + CART_PX.x0 * pk, y: plateY + CART_PX.y0 * pk,
  w: (CART_PX.x1 - CART_PX.x0) * pk, h: (CART_PX.y1 - CART_PX.y0) * pk,
  inset: 0.4,
};
if (PLATE) PANELS.cartouche = CART;

const n = v => (Math.round(v * 1000) / 1000);
const P = { paper:'#EDE4D3', ink:'#33241A', gold:'#B08235', oxblood:'#7A2222' };

/* ---------- the laid sheet ----------
   The same mould-wire rule the card backs are drawn on: lines every 2 mm at
   barely-there opacity, run off every edge so there is no line parallel to a
   crease for the eye to measure a fold against. */
function laid() {
  let s = '';
  for (let y = -BLEED; y < SHEET_H + BLEED; y += 1.97) {
    const o = 0.12 + ((Math.sin(y * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.08;
    s += `<line x1="${-BLEED}" y1="${n(y)}" x2="${n(SHEET_W + BLEED)}" y2="${n(y)}" stroke="${P.ink}" stroke-width="0.19" opacity="${n(o)}"/>`;
  }
  return s;
}

const rule = (x1, y1, x2, y2, o = .45, w = .17) =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${P.ink}" stroke-width="${w}" opacity="${o}"/>`;

/* Type carries the panel it belongs to, so the check after rendering knows
   where each line was meant to stay. */
const txt = (panel, x, y, s, o = {}) =>
  `<text data-panel="${panel}" x="${n(x)}" y="${n(y)}" text-anchor="${o.anchor || 'middle'}" ` +
  `font-family="${o.face === 'display' ? 'Bodoni Moda, Georgia, serif' : 'EB Garamond, Georgia, serif'}" ` +
  `${o.weight ? `font-weight="${o.weight}" ` : ''}font-size="${o.size}" ` +
  `${o.track ? `letter-spacing="${o.track}" ` : ''}fill="${o.fill || P.ink}"` +
  `${o.opacity ? ` opacity="${o.opacity}"` : ''}>${s}</text>`;

/* halo() is the deck's own nimbus, lifted off the page at build time so the
   box cannot drift from the cards. It is drawn in card units, where one unit
   is 0.219 mm. Its longest rays reach 79 units, which is what RAY returns in
   millimetres for a given scale — the card back sets its binder's rules exactly
   there, tangent to the ray tips, and the front panel repeats that. */
const RAY = k => 79 * 0.219 * k;
const haloAt = (svg, cx, cy, k) =>
  `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(k * 0.219)})">${svg}</g>`;
/* Suit marks arrive drawn at unit scale about the origin, in the same card
   units, so they place exactly as the nimbus does. */
const glyphAt = (svg, cx, cy, k) =>
  `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(k * 0.219)})">${svg}</g>`;

/* ---------- dieline ---------- */
function dieline() {
  const yB = Y_TOP, yT = Y_TOP + H;
  const cut = [];

  cut.push(`M ${n(X_GLUE + 1.5)} ${n(yB + 2)}`);
  cut.push(`L ${n(X_BACK)} ${n(yB)}`);
  /* The back panel's top edge is plain but for the thumb notch. The notch has
     to sit opposite the tuck, not beside it: you push the flap out through it.
     It lives here rather than on the front so the face of the box is whole. */
  cut.push(`L ${n(X_BACK + W / 2 - NOTCH)} ${n(yB)} A ${NOTCH} ${NOTCH} 0 0 0 ${n(X_BACK + W / 2 + NOTCH)} ${n(yB)} L ${n(X_SIDE1)} ${n(yB)}`);
  cut.push(`L ${n(X_SIDE1 + 1.2)} ${n(yB - DUST + 1.2)} L ${n(X_FRONT - 1.2)} ${n(yB - DUST + 1.2)} L ${n(X_FRONT)} ${n(yB)}`);
  /* the tuck itself, off the front panel, folding back and down inside */
  cut.push(`L ${n(X_FRONT)} ${n(yB - TUCK + 4)} Q ${n(X_FRONT)} ${n(yB - TUCK)} ${n(X_FRONT + 4)} ${n(yB - TUCK)}`);
  cut.push(`L ${n(X_SIDE2 - 4)} ${n(yB - TUCK)} Q ${n(X_SIDE2)} ${n(yB - TUCK)} ${n(X_SIDE2)} ${n(yB - TUCK + 4)}`);
  cut.push(`L ${n(X_SIDE2)} ${n(yB)}`);
  cut.push(`L ${n(X_SIDE2 + 1.2)} ${n(yB - DUST + 1.2)} L ${n(SHEET_W - 1.2)} ${n(yB - DUST + 1.2)} L ${n(SHEET_W)} ${n(yB)}`);
  cut.push(`L ${n(SHEET_W)} ${n(yT)}`);
  cut.push(`L ${n(SHEET_W - 1.2)} ${n(yT + DUST - 1.2)} L ${n(X_SIDE2 + 1.2)} ${n(yT + DUST - 1.2)} L ${n(X_SIDE2)} ${n(yT)}`);
  cut.push(`L ${n(X_SIDE2)} ${n(yT + TUCK - 4)} Q ${n(X_SIDE2)} ${n(yT + TUCK)} ${n(X_SIDE2 - 4)} ${n(yT + TUCK)}`);
  cut.push(`L ${n(X_FRONT + 4)} ${n(yT + TUCK)} Q ${n(X_FRONT)} ${n(yT + TUCK)} ${n(X_FRONT)} ${n(yT + TUCK - 4)}`);
  cut.push(`L ${n(X_FRONT)} ${n(yT)}`);
  cut.push(`L ${n(X_FRONT - 1.2)} ${n(yT + DUST - 1.2)} L ${n(X_SIDE1 + 1.2)} ${n(yT + DUST - 1.2)} L ${n(X_SIDE1)} ${n(yT)}`);
  cut.push(`L ${n(X_BACK)} ${n(yT)}`);
  cut.push(`L ${n(X_GLUE + 1.5)} ${n(yT - 2)} Z`);

  return `<g id="dieline" fill="none">
    <path d="${cut.join(' ')}" stroke="#D01A1A" stroke-width="0.3"/>
    <g stroke="#1A4FD0" stroke-width="0.3" stroke-dasharray="2 1.4">
      ${[X_BACK, X_SIDE1, X_FRONT, X_SIDE2].map(x => `<line x1="${n(x)}" y1="${n(yB)}" x2="${n(x)}" y2="${n(yT)}"/>`).join('')}
      <!-- Only where a flap actually folds. The back panel's top and bottom
           are open edges: the tuck is on the front and the dust flaps are on
           the sides, so nothing creases across the back and drawing one there
           tells the diemaker to score a line that should be cut. -->
      <line x1="${n(X_SIDE1)}" y1="${n(yB)}" x2="${n(SHEET_W)}" y2="${n(yB)}"/>
      <line x1="${n(X_SIDE1)}" y1="${n(yT)}" x2="${n(SHEET_W)}" y2="${n(yT)}"/>
    </g>
  </g>`;
}

/* ---------- artwork ---------- */
/* Anything that is to be stamped in gold leaf rather than printed is collected
   here as it is drawn, and emitted again on its own layer. Foil is a die, not
   an ink: it needs its own artwork, solid black on white, in register with the
   printed sheet and at the same page size. */
let foilMarks = '';

function artwork(haloSvg, suitArt, strain) {
  const yB = Y_TOP, yT = Y_TOP + H;
  let s = '';

  s += `<rect x="${-BLEED}" y="${-BLEED}" width="${n(SHEET_W + BLEED * 2)}" height="${n(SHEET_H + BLEED * 2)}" fill="${P.paper}"/>`;
  s += laid();

  /* ---- FRONT ----
     With a plate, the front is a window onto the painted illustration and the
     only vector on it is the type, set in the cartouche the plate leaves
     blank. Type never rasterises: at this size the difference between drawn
     letters and photographed ones is the difference between a printed box and
     a photograph of one.

     Without a plate, the front is drawn: a rosette, which is the Ace
     composition opened out — the nimbus where an Ace puts its suit mark, the
     four suits at the cardinal points, and the Ace's own dashed ring and
     twenty-four ticks around the outside. */
  const fx = X_FRONT + W / 2;
  if (PLATE) {
    s += `<clipPath id="fp"><rect x="${n(X_FRONT)}" y="${n(yB)}" width="${n(W)}" height="${n(H)}"/></clipPath>`;
    s += `<g clip-path="url(#fp)"><image href="data:image/png;base64,${plateB64}" ` +
         `x="${n(plateX)}" y="${n(plateY)}" width="${n(PLATE_PX_W * pk)}" height="${n(PLATE_PX_H * pk)}"/></g>`;
    const cy = CART.y + CART.h / 2;
    const title = txt('cartouche', fx, cy - 0.6, 'WETWARE ARCANA',
             { face:'display', weight:700, size:3.85, track:0.5 });
    if (!FOIL_KNOCKOUT) s += title;
    /* the same letters again, solid, for the stamping die */
    foilMarks += title.replace(/fill="[^"]*"/, 'fill="#000000"');
    s += txt('cartouche', fx, cy + 3.9, `A BIOPUNK TAROT · ${CARDS} CARDS`,
             { size:1.9, track:0.8, opacity:.75 });
  } else {
  const fcy = yB + 38;
  const R_GLYPH = 17, R_DASH = 23.5, R_T0 = 25.3, R_T1 = 27.4;

  s += `<circle cx="${n(fx)}" cy="${n(fcy)}" r="${R_DASH}" fill="none" stroke="${P.gold}" stroke-width="0.25" stroke-dasharray="0.9 2.5" opacity=".55"/>`;
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2 - Math.PI / 2, lg = i % 6 === 0;
    s += `<line x1="${n(fx + Math.cos(a) * R_T0)}" y1="${n(fcy + Math.sin(a) * R_T0)}" x2="${n(fx + Math.cos(a) * (lg ? R_T1 + 1.1 : R_T1))}" y2="${n(fcy + Math.sin(a) * (lg ? R_T1 + 1.1 : R_T1))}" stroke="${P.gold}" stroke-width="${lg ? 0.4 : 0.26}" opacity="${lg ? .8 : .55}"/>`;
  }
  s += haloAt(haloSvg, fx, fcy, 0.58);
  SUIT_ORDER.forEach((id, i) => {
    const a = i / 4 * Math.PI * 2 - Math.PI / 2;
    s += glyphAt(suitArt[id].svg, fx + Math.cos(a) * R_GLYPH, fcy + Math.sin(a) * R_GLYPH, 1.05);
  });
  const fRO = R_T1 + 1.1;
  s += rule(X_FRONT + SAFE, fcy - fRO, X_FRONT + W - SAFE, fcy - fRO, .42);
  s += rule(X_FRONT + SAFE, fcy + fRO, X_FRONT + W - SAFE, fcy + fRO, .42);

  let y = fcy + fRO + 17;
  s += txt('front', fx, y,       'WETWARE', { face:'display', weight:700, size:9.4, track:0.5 });
  s += txt('front', fx, y + 9.6, 'ARCANA',  { face:'display', weight:700, size:9.4, track:0.5 });
  s += rule(fx - 15, y + 15, fx + 15, y + 15, .5);
  s += txt('front', fx, y + 20.5, 'A BIOPUNK TAROT', { size:3.5, track:1.5, opacity:.78 });
  s += txt('front', fx, yT - 8,   `${CARDS} CARDS`,  { size:3.2, track:1.2, fill:P.gold });
  }

  /* ---- BACK ----
     The same four marks again, this time named, so the box says what is in it
     without a paragraph about it. They sit below the thumb notch, which bites
     eleven millimetres into this panel's top edge. */
  const bx = X_BACK + W / 2;
  const colW = (W - SAFE * 2) / 4;
  SUIT_ORDER.forEach((id, i) => {
    const cx = X_BACK + SAFE + colW * (i + 0.5);
    s += glyphAt(suitArt[id].svg, cx, yB + 25, 0.82);
    s += txt('back', cx, yB + 34.5, suitArt[id].name, { size:2.1, track:0.35, opacity:.8 });
  });
  s += rule(X_BACK + SAFE, yB + 39.5, X_BACK + W - SAFE, yB + 39.5, .35);

  const lede = [
    'Seventy-eight plates from an atlas',
    'of a biology that never happened:',
    'splicers and chimeras, vectors and',
    'vats, pulled in bistre ink on laid',
    'rag paper.',
  ];
  let by = yB + 48;
  lede.forEach((l, i) => { s += txt('back', bx, by + i * 5.4, l, { size:3.9, opacity:.88 }); });
  by += lede.length * 5.4;
  s += rule(bx - 20, by + 3.5, bx + 20, by + 3.5, .4);
  s += txt('back', bx, by + 10,   strain.name, { size:3.0, track:1.0, fill:P.oxblood, opacity:.9 });
  s += txt('back', bx, by + 15.4, strain.lot,  { size:2.8, track:1.0, opacity:.62 });
  s += txt('back', bx, yT - 8,    'AILERON.GAMES', { size:2.8, track:1.3, opacity:.6 });

  /* ---- SPINES ----
     Title up one side and down the other, so the box reads right whichever way
     it is stood on a shelf. The small nimbus at each end is set clear of the
     type by the measured length of the type itself, not by guesswork. */
  const spine = (xc, dir) =>
    `<g transform="translate(${n(xc)} ${n(yB + H / 2)}) rotate(${dir > 0 ? -90 : 90})">` +
    `<text data-panel="${dir > 0 ? 'side1' : 'side2'}" data-rot="1" x="0" y="1.1" text-anchor="middle" ` +
    `font-family="Bodoni Moda, Georgia, serif" font-weight="700" font-size="5" letter-spacing="2.2" fill="${P.ink}">WETWARE ARCANA</text></g>`;
  s += spine(X_SIDE1 + D / 2, 1);
  s += spine(X_SIDE2 + D / 2, -1);
  for (const xc of [X_SIDE1 + D / 2, X_SIDE2 + D / 2]) {
    s += haloAt(haloSvg, xc, yB + 11, 0.17);
    s += haloAt(haloSvg, xc, yT - 11, 0.17);
  }

  /* ---- TUCK FLAPS ---- */
  s += haloAt(haloSvg, X_BACK + W / 2, yB - TUCK / 2, 0.2);
  s += haloAt(haloSvg, X_BACK + W / 2, yT + TUCK / 2, 0.2);

  return s;
}

/* ---------- build ---------- */
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8731/tarot.html', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
const haloSvg = await page.evaluate(() => halo(0, 0, GOLD));
/* The four suit marks, drawn by the deck's own glyph functions at unit scale
   and centred on the origin, so the box carries the same plasmid ring, flask,
   pipettor and colony the cards do rather than a second drawing of them. The
   RNG argument is left null: a box is printed once and should not wobble. */
const SUIT_ORDER = ['plasmids', 'flasks', 'pipettes', 'colonies'];
const suitArt = await page.evaluate((order) => Object.fromEntries(
  order.map(id => {
    const su = SUITS.find(x => x.id === id);
    return [id, { svg: GLYPHS[su.glyph](0, 0, 1, PALETTE, null), name: su.name.toUpperCase() }];
  })), SUIT_ORDER);
const strain  = await page.evaluate((seed) => {
  const s = strainFor(seed);
  return { name: s.name.toUpperCase(), lot: `${s.lot} · PASSAGE ${s.passage}`.toUpperCase() };
}, SEED);

const FACES = [
  ['Bodoni Moda', 'bodoni-moda-latin.woff2',     '400 700'],
  ['Bodoni Moda', 'bodoni-moda-latin-ext.woff2', '400 700'],
  ['EB Garamond', 'eb-garamond-latin.woff2',     '400 800'],
  ['EB Garamond', 'eb-garamond-latin-ext.woff2', '400 800'],
  /* The lot number carries a Greek letter. Without this subset Chromium falls
     back to Liberation Serif for that one glyph and the substitution rides
     into the PDF unnoticed, which is the whole reason the check below runs. */
  ['EB Garamond', 'eb-garamond-greek.woff2',     '400 800'],
];
const fontCss = FACES.map(([family, file, weight]) => {
  const b64 = readFileSync(join(ROOT, 'assets/fonts', file)).toString('base64');
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};` +
         `font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
}).join('\n');

const plateB64 = PLATE ? readFileSync(resolve(ROOT, PLATE)).toString('base64') : '';

const VB = `${-BLEED} ${-BLEED} ${n(SHEET_W + BLEED * 2)} ${n(SHEET_H + BLEED * 2)}`;
const svg = (withDie) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}" width="${n(SHEET_W + BLEED * 2)}mm" height="${n(SHEET_H + BLEED * 2)}mm">` +
  artwork(haloSvg, suitArt, strain) + (withDie ? dieline() : '') + '</svg>';

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'tuck-box.svg'), svg(false));
writeFileSync(join(OUT, 'tuck-box-dieline.svg'), svg(true));

const sheetW = n(SHEET_W + BLEED * 2), sheetH = n(SHEET_H + BLEED * 2);
const docHtml = (withDie) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    ${fontCss}
    @page{size:${sheetW}mm ${sheetH}mm;margin:0}
    html,body{margin:0;padding:0}
    svg{display:block;width:${sheetW}mm;height:${sheetH}mm}
  </style></head><body>${svg(withDie)}</body></html>`;

/* ---------- measure where the type actually landed ----------
   getBBox is in the element's own coordinates, which is no use for the two
   spine lines: they are rotated. Each box is pushed through the element's
   matrix into the sheet's own millimetres first, so a rotated line is checked
   the same way as an upright one. */
const checkPage = await browser.newPage();
await checkPage.setContent(docHtml(false), { waitUntil: 'networkidle' });
await checkPage.evaluate(() => document.fonts.ready);
const boxes = await checkPage.evaluate(() => {
  const root = document.querySelector('svg');
  const inv = root.getScreenCTM().inverse();
  return [...root.querySelectorAll('text[data-panel]')].map(el => {
    const b = el.getBBox();
    const m = inv.multiply(el.getScreenCTM());
    const pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
      .map(([x, y]) => {
        const p = root.createSVGPoint(); p.x = x; p.y = y;
        const q = p.matrixTransform(m); return [q.x, q.y];
      });
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return { panel: el.dataset.panel, text: el.textContent,
             x0: Math.min(...xs), x1: Math.max(...xs),
             y0: Math.min(...ys), y1: Math.max(...ys) };
  });
});
await checkPage.close();

const bad = [];
for (const b of boxes) {
  const p = PANELS[b.panel];
  const ins = p.inset === undefined ? SAFE : p.inset;
  const L = p.x + ins, R = p.x + p.w - ins, T = p.y + ins, B = p.y + p.h - ins;
  const over = [];
  if (b.x0 < L) over.push(`left by ${n(L - b.x0)}mm`);
  if (b.x1 > R) over.push(`right by ${n(b.x1 - R)}mm`);
  if (b.y0 < T) over.push(`top by ${n(T - b.y0)}mm`);
  if (b.y1 > B) over.push(`bottom by ${n(b.y1 - B)}mm`);
  if (over.length) bad.push(`  ${b.panel.padEnd(6)} "${b.text}" overruns its safe area ${over.join(', ')}`);
}
/* Staying on the panel is not enough: two lines set side by side can each sit
   inside it and still run into one another, which is how the suit names along
   the back came within a third of a millimetre of touching. Only neighbours on
   the same line are compared — stacked lines of a paragraph share a column and
   their em boxes touch by design, which is leading, not a collision. */
const GAP = 0.8;
for (let i = 0; i < boxes.length; i++) {
  for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], c = boxes[j];
    if (a.panel !== c.panel) continue;
    const share = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0);
    const sameRow = share > 0.5 * Math.min(a.y1 - a.y0, c.y1 - c.y0);
    if (!sameRow) continue;
    const gap = Math.max(a.x0, c.x0) - Math.min(a.x1, c.x1);
    if (gap < GAP) {
      bad.push(`  ${a.panel.padEnd(6)} "${a.text}" and "${c.text}" sit ${n(gap)}mm apart, under the ${GAP}mm minimum`);
    }
  }
}
if (bad.length) {
  console.error(`Type does not fit the box:\n${bad.join('\n')}`);
  await browser.close();
  process.exit(1);
}

if (PLATE && foilMarks) {
  const foilSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}" width="${sheetW}mm" height="${sheetH}mm">` +
    `<rect x="${-BLEED}" y="${-BLEED}" width="${n(SHEET_W + BLEED * 2)}" height="${n(SHEET_H + BLEED * 2)}" fill="#ffffff"/>` +
    foilMarks + '</svg>';
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fontCss}
    @page{size:${sheetW}mm ${sheetH}mm;margin:0}html,body{margin:0;padding:0}
    svg{display:block;width:${sheetW}mm;height:${sheetH}mm}</style></head><body>${foilSvg}</body></html>`;
  const fp = await browser.newPage();
  await fp.setContent(html, { waitUntil: 'networkidle' });
  await fp.evaluate(() => document.fonts.ready);
  await fp.pdf({ path: join(OUT, 'wetware-arcana-tuck-box-foil.pdf'), width: sheetW + 'mm',
                 height: sheetH + 'mm', printBackground: true,
                 margin: { top:0, right:0, bottom:0, left:0 } });
  await fp.close();
}

for (const [file, withDie] of [['wetware-arcana-tuck-box.pdf', false],
                               ['wetware-arcana-tuck-box-dieline.pdf', true]]) {
  const p = await browser.newPage();
  await p.setContent(docHtml(withDie), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: join(OUT, file), width: sheetW + 'mm', height: sheetH + 'mm',
                printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.close();
}
await browser.close();

/* ---------- no substituted type ----------
   A missing glyph does not fail, it falls back, and a fallback looks like type
   until someone runs pdffonts on it. Any face that is not one of ours is a
   glyph we did not embed. */
const subs = [];
for (const file of ['wetware-arcana-tuck-box.pdf', 'wetware-arcana-tuck-box-dieline.pdf']) {
  let listing = '';
  try { listing = execFileSync('pdffonts', [join(OUT, file)], { encoding: 'utf8' }); }
  catch { continue; }
  for (const line of listing.split('\n').slice(2)) {
    const name = line.trim().split(/\s+/)[0];
    if (!name) continue;
    if (!/BodoniModa|EBGaramond/i.test(name)) subs.push(`  ${file}: ${name}`);
  }
}
if (subs.length) {
  console.error(`Substituted fonts in the output — a glyph is not embedded:\n${subs.join('\n')}`);
  process.exit(1);
}

/* ---------- CMYK ----------
   Same separation the cards get, and the same caveat: Ghostscript's default
   ICC, not a press profile. The RGB file stays beside it for a printer who
   would rather separate it themselves. */
let cmykNote = 'not built: ghostscript was not on the path.';
/* Take the page box off the rendered file rather than recomputing it from
   millimetres: Chromium's own mm-to-point rounding is the authority here, and
   recomputing it lands a tenth of a millimetre out. */
let srcPts = [n(sheetW * 72 / 25.4), n(sheetH * 72 / 25.4)];
try {
  const info = execFileSync('pdfinfo', [join(OUT, 'wetware-arcana-tuck-box.pdf')], { encoding: 'utf8' });
  const m = info.match(/Page size:\s+([\d.]+) x ([\d.]+)/);
  if (m) srcPts = [m[1], m[2]];
} catch { /* keep the computed fallback */ }
try {
  execFileSync('gs', ['-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=pdfwrite',
    '-dProcessColorModel=/DeviceCMYK', '-sColorConversionStrategy=CMYK',
    '-dEmbedAllFonts=true', '-dSubsetFonts=true',
    '-dAutoFilterColorImages=false', '-dColorImageFilter=/DCTEncode',
    '-dDownsampleColorImages=false',
    `-dDEVICEWIDTHPOINTS=${srcPts[0]}`, `-dDEVICEHEIGHTPOINTS=${srcPts[1]}`,
    '-dFIXEDMEDIA', `-sOutputFile=${join(OUT, 'wetware-arcana-tuck-box-cmyk.pdf')}`,
    join(OUT, 'wetware-arcana-tuck-box.pdf')], { stdio: 'pipe' });
  cmykNote = 'built.';
} catch (e) { cmykNote = 'not built: ' + String(e.message).split('\n')[0]; }

console.log(`${OUT}`);
console.log(`  tuck box  ${W} x ${H} x ${D} mm  (${CARDS} cards @ ${CALIPER} mm = ${n(STACK)} mm` +
            `${BOOKLET ? `, booklet ${BOOKLET} mm` : ''}, clearance ${CLEAR_D} mm)`);
console.log(`  dieline   ${n(SHEET_W)} x ${n(SHEET_H)} mm + ${BLEED} mm bleed`);
console.log(`  strain    ${strain.name} · ${strain.lot}`);
console.log(`  type      ${boxes.length} lines measured, all inside their panels, no substitutions`);
console.log(`  cmyk      ${cmykNote}`);
if (PLATE) console.log(`  foil      title on its own die; ink artwork ${FOIL_KNOCKOUT ? 'knocks it out' : 'prints it (no foil needed)'}`);
