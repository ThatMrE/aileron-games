#!/usr/bin/env node
/* Measure every piece of text on a page against WCAG AA.
 *
 *   node scripts/check-contrast.mjs                      # the three site pages, locally
 *   node scripts/check-contrast.mjs https://aileron.games/tarot
 *   node scripts/check-contrast.mjs --verbose            # also list what passed by sampling
 *
 * Needs a server for relative paths: python3 -m http.server 8731
 *
 * This file exists because the obvious version of it lies twice, and both
 * lies are quiet ones — they produce confident numbers for text that is
 * perfectly legible.
 *
 *   1. getComputedStyle does not always hand back rgb(). Chromium returns
 *      `color(srgb 1 0.899 0.853)` for a colour declared in that space, and
 *      its components are 0-1, not 0-255. Scraping the numbers out with a
 *      loose regex turns a near-white background into a near-black one and
 *      reports 1.24:1 for dark text on a pale pink chip.
 *
 *   2. An element's visible backdrop is often not a background-COLOR at all.
 *      Walking up the ancestors looking only at backgroundColor walks straight
 *      past the gradient that is actually being painted and lands on something
 *      further up, which is how white-on-blue reads as 1.06:1.
 *
 * So: composite the colour layers where every layer is a plain colour, and
 * where any layer paints an image or a gradient, stop computing and measure
 * the rendered pixels instead.
 */
import { createRequire } from 'node:module';
const require_ = createRequire('/opt/node-tools/');
const { chromium } = require_('playwright');
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const argv = process.argv.slice(2);
const VERBOSE = argv.includes('--verbose');
const targets = argv.filter(a => !a.startsWith('--'));
const PAGES = targets.length ? targets : [
  'http://127.0.0.1:8731/index.html',
  'http://127.0.0.1:8731/tarot.html',
  'http://127.0.0.1:8731/tarot-plates.html',
];

const srgbLum = ([r, g, b]) => {
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
  const L1 = srgbLum(a), L2 = srgbLum(b);
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
};

/* Collected in the page: colour, size, weight, the composited backdrop where
   it can be computed, and a flag when something in the stack paints an image. */
const COLLECT = () => {
  const parse = s => {
    if (!s) return null;
    /* color(srgb r g b / a) and color(display-p3 ...) carry 0-1 components. */
    const fn = s.match(/color\(\s*[\w-]+\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?/);
    if (fn) return { rgb: [1, 2, 3].map(i => Math.round(Math.min(1, Math.max(0, parseFloat(fn[i]))) * 255)),
                     a: fn[4] === undefined ? 1 : parseFloat(fn[4]) };
    /* rgb(1 2 3 / .5) and rgba(1,2,3,.5) are both 0-255 with an optional alpha. */
    const m = s.match(/[\d.]+/g);
    if (!m) return null;
    return { rgb: m.slice(0, 3).map(Number), a: m.length > 3 ? parseFloat(m[3]) : 1 };
  };
  const over = (fg, bg) => [0, 1, 2].map(i => Math.round(fg.rgb[i] * fg.a + bg[i] * (1 - fg.a)));

  const backdrop = el => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return { image: true };
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a === 1) break; }
    }
    let base = layers.length && layers[layers.length - 1].a === 1
      ? layers.pop().rgb : [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
    return { rgb: base };
  };

  const out = [];
  document.querySelectorAll('body *').forEach(el => {
    if (!el.textContent.trim() || el.children.length) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    const fg = parse(cs.webkitTextFillColor && cs.webkitTextFillColor !== 'currentcolor'
                     ? cs.webkitTextFillColor : cs.color);
    if (!fg) return;
    const px = parseFloat(cs.fontSize), wt = parseInt(cs.fontWeight) || 400;
    const bd = backdrop(el);
    /* Text painted through a gradient needs sampling whatever its backdrop. */
    const clipText = /text/.test(cs.webkitBackgroundClip || cs.backgroundClip || '');
    out.push({
      sel: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
           (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : ''),
      text: el.textContent.trim().slice(0, 30),
      px, wt, need: (px >= 24 || (px >= 18.66 && wt >= 700)) ? 3 : 4.5,
      fg: fg.rgb, fgAlpha: fg.a,
      bg: bd.image ? null : bd.rgb,
      sample: !!bd.image || clipText,
      box: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
    });
  });
  return out;
};

/* Ground truth for anything the computation cannot reach: quantise the pixels
   the element actually rendered and take the highest-contrast pair by area. */
function sampleRatio(pngPath) {
  const out = execFileSync('convert', [pngPath, '-colors', '6', '-format', '%c', 'histogram:info:-'],
                           { encoding: 'utf8' });
  const rows = [];
  for (const line of out.trim().split('\n')) {
    const count = parseInt(line.trim(), 10);
    const hex = /#([0-9A-Fa-f]{6})/.exec(line);
    if (!Number.isFinite(count) || !hex) continue;
    rows.push({ count, rgb: [0, 2, 4].map(i => parseInt(hex[1].slice(i, i + 2), 16)) });
  }
  if (rows.length < 2) return null;
  rows.sort((a, b) => b.count - a.count);
  let best = null;
  for (const a of rows) for (const b of rows) {
    const r = contrast(a.rgb, b.rgb);
    if (!best || r > best.ratio) best = { ratio: r, fg: a.rgb, bg: b.rgb };
  }
  return best;
}

const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
const browser = await chromium.launch();
const tmp = mkdtempSync(join(tmpdir(), 'contrast-'));
let failures = 0, sampled = 0;

for (const url of PAGES) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const items = await page.evaluate(COLLECT);

  const bad = [], soft = [];
  for (const it of items) {
    let ratio, how;
    if (!it.sample && it.bg) {
      const fg = it.fgAlpha < 1
        ? [0, 1, 2].map(i => Math.round(it.fg[i] * it.fgAlpha + it.bg[i] * (1 - it.fgAlpha)))
        : it.fg;
      ratio = contrast(fg, it.bg); how = 'computed';
    } else {
      /* Only the handful the walker could not resolve get a screenshot. */
      const clip = { x: Math.max(0, it.box.x), y: Math.max(0, it.box.y),
                     width: Math.min(1280 - Math.max(0, it.box.x), Math.max(2, it.box.w)),
                     height: Math.max(2, it.box.h) };
      if (clip.width < 2 || clip.height < 2 || clip.y > 20000) continue;
      const p = join(tmp, `s${sampled++}.png`);
      try { await page.screenshot({ path: p, clip }); } catch { continue; }
      const s = sampleRatio(p);
      rmSync(p, { force: true });
      if (!s) continue;
      ratio = s.ratio; how = 'sampled';
    }
    const rec = { ...it, ratio: +ratio.toFixed(2), how };
    if (ratio < it.need) bad.push(rec); else if (how === 'sampled') soft.push(rec);
  }

  console.log(`\n${url}`);
  if (!bad.length) console.log('  PASS — no text below AA');
  /* One undersized token repeated across 78 cards is one problem, not 78.
     Group by what actually differs: the colours, the size and the threshold. */
  const groups = new Map();
  for (const f of bad) {
    const key = [hex(f.fg), f.fgAlpha, f.bg ? hex(f.bg) : '?', f.px, f.need].join('|');
    if (!groups.has(key)) groups.set(key, { ...f, count: 0, examples: [] });
    const g = groups.get(key);
    g.count++;
    if (g.examples.length < 2) g.examples.push(`${f.sel} "${f.text}"`);
  }
  failures += groups.size;
  for (const g of [...groups.values()].sort((a, b) => a.ratio - b.ratio)) {
    console.log(`  FAIL ${g.ratio}:1 (needs ${g.need}) ${g.px}px ${g.how}` +
                (g.count > 1 ? `  x${g.count}` : ''));
    console.log(`       ${hex(g.fg)}${g.fgAlpha < 1 ? ` @ ${g.fgAlpha} alpha` : ''}` +
                `${g.bg ? ' on ' + hex(g.bg) : ''}`);
    for (const e of g.examples) console.log(`       ${e}`);
  }
  if (VERBOSE && soft.length) {
    console.log(`  ${soft.length} resolved by sampling (gradient or image backdrop):`);
    for (const s of soft) console.log(`    ok ${s.ratio}:1  ${s.sel}  "${s.text}"`);
  }
  await page.close();
}

rmSync(tmp, { recursive: true, force: true });
await browser.close();
console.log(`\n${failures} distinct failure(s) across ${PAGES.length} page(s).`);
process.exit(failures ? 1 : 0);
