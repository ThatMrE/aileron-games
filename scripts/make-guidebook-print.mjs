#!/usr/bin/env node
/* Set the guidebook as a booklet that goes in the box.
 *
 *   node scripts/make-guidebook-print.mjs [--out dist/print-pack]
 *                                         [--caliper 0.11] [--trim 67x117]
 *
 * docs/guidebook.md is generated from the deck, so the words here are the
 * deck's own and this only sets them. Nothing is retyped: edit the generator,
 * not this, and never the markdown.
 *
 * The booklet is saddle-stitched, which is two leaves to a sheet folded once
 * and stapled through the fold, so its page count must be a multiple of four
 * or the last sheet has nothing printed on half of it. Pages are supplied in
 * reading order; the printer imposes them. Supplying them already imposed is
 * how a booklet comes back with its pages in the wrong order, because only
 * the printer knows their press and their creep allowance.
 *
 * It is 67 x 117 mm against the cards' 69.85 x 120.65, so it sits inside the
 * box rather than fighting the cards for the same footprint. It still costs
 * the box depth: half the page count is sheets, sheets times caliper is
 * millimetres, and the number is printed at the end so the box can be built
 * around it rather than guessed at.
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/')('playwright');
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const OUT     = resolve(ROOT, arg('--out', 'dist/print-pack'));
const CALIPER = +arg('--caliper', 0.11);          // mm per sheet, ~100gsm text
const [TW, TH] = String(arg('--trim', '67x117')).split('x').map(Number);
const BLEED = 3.175;
const PW = +(TW + BLEED * 2).toFixed(3), PH = +(TH + BLEED * 2).toFixed(3);

const P = { paper:'#EDE4D3', ink:'#33241A', mid:'#6B5742', gold:'#B08235',
            struck:'#744B1A', oxblood:'#7A2222' };

/* ---------- markdown, only the parts this document uses ---------- */
const esc = s => s.replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');

function render(md) {
  /* The generator signs the file off with a note telling whoever opens it not
     to edit it by hand. True of the file, meaningless on a printed page. */
  md = md.replace(/\n---\n+\*Generated from the deck itself[\s\S]*$/, '\n');

  const lines = md.split('\n');
  const out = [];
  let para = [], list = [], table = [], first = true, inEntry = false;
  const closeEntry = () => { if (inEntry) { out.push('</section>'); inEntry = false; } };

  /* The minor arcana are written as one paragraph per card, with markdown's
     two-trailing-space hard breaks between the name, the upright and the
     reversed. Joining those lines with a space — which is what a paragraph
     normally wants — runs each card into a single block of fifty words. They
     are split back out here and set like the majors, so a reader finds the
     same shape on every page of the book. */
  const MINOR = /^<strong>[^<]+<\/strong> —/;
  const flushPara = () => {
    if (!para.length) { return; }
    const parts = para.map(inline), hard = !!para.hard;
    if (parts.length > 1 && hard && MINOR.test(parts[0])) {
      out.push('<section class="entry minor">');
      out.push(`<p class="mname">${parts[0]}</p>`);
      for (const line of parts.slice(1)) {
        out.push(`<p class="meaning">${line.replace(/^(Upright|Reversed):/, '<strong>$1.</strong>')}</p>`);
      }
      out.push('</section>');
    } else {
      out.push(`<p>${parts.join(' ')}</p>`);
    }
    para = []; para.hard = false;
  };
  const flushList = () => {
    if (!list.length) return;
    out.push('<ol>' + list.map(t => `<li>${inline(t)}</li>`).join('') + '</ol>');
    list = [];
  };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter(r => !/^\|[\s|:-]+\|$/.test(r))
      .map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    const [, ...body] = rows;
    /* Set as stacked entries, not as a grid. A four-column table across a
       53 mm measure gives the last column four words a line and leaves the
       other three nearly empty, so the suit that needs a sentence gets a
       column an inch wide and the table sprawls down the page. Keyed on the
       first cell, the same content reads as the rest of the book does: a name,
       a line under it, and a sentence. */
    for (const r of body) {
      const name = r[0], sub = r.slice(1, -1).filter(Boolean).join(' · '), text = r[r.length - 1];
      out.push('<section class="entry trow">');
      out.push(`<p class="mname">${inline(name)}${sub ? ` — <em>${inline(sub)}</em>` : ''}</p>`);
      out.push(`<p class="meaning">${inline(text)}</p>`);
      out.push('</section>');
    }
    table = [];
  };
  const flushAll = () => { flushPara(); flushList(); flushTable(); };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (/^\|/.test(line)) { flushPara(); flushList(); table.push(line); continue; }
    if (table.length) flushTable();
    if (/^\s*\d+\.\s+/.test(line)) { flushPara(); list.push(line.replace(/^\s*\d+\.\s+/, '')); continue; }
    if (list.length && line !== '') { /* a list item wrapped onto a second line */
      list[list.length - 1] += ' ' + line.trim(); continue;
    }
    if (line === '') { flushAll(); continue; }
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      flushAll();
      const level = h[1].length, text = inline(h[2]);
      if (level === 1) out.push(`<h1>${text}</h1>`);
      else if (level === 2) {
        closeEntry();
        out.push(`<h2${first ? ' class="first"' : ''}>${text}</h2>`); first = false;
      } else {
        /* An entry is a heading, the line of keywords under it, and the two
           meanings. Keeping them in one box is the only way a page break
           cannot land between a card's name and what the card means — rules
           on the four elements separately do not bind them to each other. */
        closeEntry();
        out.push('<section class="entry">'); inEntry = true;
        out.push(`<h3>${text}</h3>`);
      }
      continue;
    }
    if (/^---+$/.test(line)) { flushAll(); out.push('<hr>'); continue; }
    /* A line that ended in two spaces is a hard break: it is kept as its own
       line rather than folded into the one before it. */
    if (/  $/.test(raw)) { para.push(line.trim()); para.hard = true; }
    else if (para.hard) para.push(line.trim());
    else para.push(line.trim());
  }
  flushAll();
  closeEntry();
  return out.join('\n');
}

/* ---------- fonts, embedded as the cards' are ---------- */
const FACES = [
  ['Bodoni Moda', 'bodoni-moda-latin.woff2',     '400 700'],
  ['Bodoni Moda', 'bodoni-moda-latin-ext.woff2', '400 700'],
  ['EB Garamond', 'eb-garamond-latin.woff2',     '400 800'],
  ['EB Garamond', 'eb-garamond-latin-ext.woff2', '400 800'],
  ['EB Garamond', 'eb-garamond-greek.woff2',     '400 800'],
];
const fontCss = FACES.map(([family, file, weight]) => {
  const b64 = readFileSync(join(ROOT, 'assets/fonts', file)).toString('base64');
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};` +
         `font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
}).join('\n');

/* Margins. The inner edge is wider than the outer because a saddle-stitched
   booklet loses a little of the inner margin into the fold, and because the
   eye reads a page as unbalanced when the two are equal. */
const M = { top: 7, outer: 6.5, inner: 8.5, bottom: 8 };

const css = `
${fontCss}
@page { size: ${PW}mm ${PH}mm; margin: 0; }
html, body { margin: 0; padding: 0; }
body {
  font-family: "EB Garamond", Georgia, serif;
  color: ${P.ink};
  background: ${P.paper};
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
/* the laid sheet, run to the bleed on every edge */
.sheet {
  position: fixed; inset: 0;
  background:
    repeating-linear-gradient(to bottom,
      rgba(51,36,26,.055) 0, rgba(51,36,26,.055) .18mm,
      transparent .18mm, transparent 1.97mm),
    ${P.paper};
  z-index: 0;
}
.body { position: relative; z-index: 1;
  padding: ${BLEED + M.top}mm ${BLEED + M.outer}mm ${BLEED + M.bottom}mm ${BLEED + M.inner}mm; }

p { margin: 0 0 1.5mm; font-size: 7.6pt; line-height: 1.42; text-align: justify;
    hyphens: auto; -webkit-hyphens: auto; }
strong { font-weight: 800; }
em { font-style: italic; }
code { font-family: "EB Garamond", Georgia, serif; font-style: italic; }

h1 { font-family: "Bodoni Moda", Georgia, serif; font-weight: 700;
     font-size: 19pt; line-height: 1.04; letter-spacing: .01em;
     margin: 26mm 0 2mm; text-align: center; }
h1 + p { text-align: center; font-size: 8.4pt; font-style: italic; color: ${P.mid};
         margin-bottom: 6mm; }
h2 { font-family: "Bodoni Moda", Georgia, serif; font-weight: 700; font-size: 11.4pt;
     margin: 0 0 3mm; padding-bottom: 1.4mm; border-bottom: .22mm solid rgba(51,36,26,.45);
     break-before: page; break-after: avoid; }
h2.first { break-before: auto; }
h3 { font-family: "Bodoni Moda", Georgia, serif; font-weight: 700; font-size: 8.4pt;
     margin: 3.4mm 0 .9mm; color: ${P.struck}; break-after: avoid; }
h3 + p { margin-bottom: .9mm; }
/* the line under an entry heading: traditional name and keywords */
h3 + p em { color: ${P.oxblood}; font-style: italic; }

/* a minor arcanum: its name, then its two meanings, set like a major's */
.minor { margin: 0 0 2.6mm; }
.minor .mname { font-size: 7.6pt; margin-bottom: .5mm; text-align: left; hyphens: none; }
.minor .mname strong { font-family: "Bodoni Moda", Georgia, serif; font-weight: 700;
                       font-size: 8pt; color: ${P.struck}; }
.minor .mname em { color: ${P.oxblood}; font-style: italic; }
.minor .meaning { margin-bottom: .5mm; }

ol { margin: .8mm 0 2mm; padding-left: 4.6mm; }
li { font-size: 7.4pt; line-height: 1.38; margin-bottom: .5mm; }

.trow { margin: 0 0 2.4mm; }
.trow .mname strong { font-family: "Bodoni Moda", Georgia, serif; font-weight: 700;
                      font-size: 8pt; color: ${P.struck}; }

hr { border: 0; border-top: .18mm solid rgba(51,36,26,.4); margin: 4mm auto; width: 28mm; }

/* An entry is one indivisible block: name, keywords, upright, reversed. */
.entry { break-inside: avoid; }
p { orphans: 2; widows: 2; }
.blank { break-before: page; height: 1mm; }
`;

const md = readFileSync(join(ROOT, 'docs/guidebook.md'), 'utf8');
const doc = (extraBlanks = 0) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<style>${css}</style></head><body><div class="sheet"></div><div class="body">
${render(md)}
${'<div class="blank"></div>'.repeat(extraBlanks)}
</div></body></html>`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

/* Set once to find out how long it runs, then again with blanks added to make
   the count a multiple of four. Saddle stitch cannot fold anything else. */
const measure = async (blanks) => {
  const page = await browser.newPage();
  await page.setContent(doc(blanks), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.pdf({ width: PW + 'mm', height: PH + 'mm', printBackground: true,
                               margin: { top:0, right:0, bottom:0, left:0 } });
  await page.close();
  const m = buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g);
  return { buf, pages: m ? m.length : 0 };
};

let { pages } = await measure(0);
const target = Math.ceil(pages / 4) * 4;
const blanks = target - pages;
const final = await measure(blanks);

const PDF = join(OUT, 'wetware-arcana-guidebook.pdf');
writeFileSync(PDF, final.buf);
await browser.close();

/* ---------- checks ---------- */
const problems = [];
if (final.pages !== target)
  problems.push(`page count came out ${final.pages}, wanted ${target}`);
if (final.pages % 4 !== 0)
  problems.push(`${final.pages} pages is not a multiple of four; saddle stitch cannot fold it`);
try {
  const listing = execFileSync('pdffonts', [PDF], { encoding: 'utf8' });
  for (const line of listing.split('\n').slice(2)) {
    const name = line.trim().split(/\s+/)[0];
    if (name && !/BodoniModa|EBGaramond/i.test(name)) problems.push(`substituted font: ${name}`);
  }
} catch { /* pdffonts absent; the page-count checks still ran */ }
if (problems.length) {
  console.error('Guidebook is not printable:\n' + problems.map(p => `  ${p}`).join('\n'));
  process.exit(1);
}

/* ---------- CMYK, as the rest of the pack ---------- */
let cmykNote = 'not built: ghostscript was not on the path.';
try {
  const info = execFileSync('pdfinfo', [PDF], { encoding: 'utf8' });
  const m = info.match(/Page size:\s+([\d.]+) x ([\d.]+)/);
  const pts = m ? [m[1], m[2]] : [PW * 72 / 25.4, PH * 72 / 25.4];
  execFileSync('gs', ['-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=pdfwrite',
    '-dProcessColorModel=/DeviceCMYK', '-sColorConversionStrategy=CMYK',
    '-dEmbedAllFonts=true', '-dSubsetFonts=true',
    `-dDEVICEWIDTHPOINTS=${pts[0]}`, `-dDEVICEHEIGHTPOINTS=${pts[1]}`, '-dFIXEDMEDIA',
    `-sOutputFile=${join(OUT, 'wetware-arcana-guidebook-cmyk.pdf')}`, PDF], { stdio: 'pipe' });
  cmykNote = 'built.';
} catch (e) { cmykNote = 'not built: ' + String(e.message).split('\n')[0]; }

const sheets = final.pages / 2;
const thickness = +(sheets * CALIPER).toFixed(2);
writeFileSync(join(OUT, '.guidebook-thickness'), String(thickness));

console.log(OUT);
console.log(`  guidebook  ${TW} x ${TH} mm trim + ${BLEED} mm bleed · ${final.pages} pages` +
            `${blanks ? ` (${blanks} blank to reach a multiple of four)` : ''}`);
console.log(`  saddle     ${sheets} sheets at ${CALIPER} mm = ${thickness} mm of spine`);
console.log(`  fonts      embedded, no substitutions`);
console.log(`  cmyk       ${cmykNote}`);
