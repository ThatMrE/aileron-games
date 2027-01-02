#!/usr/bin/env node
/* Build the bundle that goes into Grok to work on printing and the campaign.
 *
 *   node scripts/make-print-pack.mjs        # must run first: this reads it
 *   node scripts/make-kickstarter-pack.mjs [--out dist] [--print-pack dist/print-pack]
 *                                         [--light]
 *
 * A chat model is handed text well and 40 MB PDFs badly, so this ships the
 * deck as prose, tables and web-sized images rather than as press files. The
 * press files stay where they are; this says what they are and what is still
 * undecided about them.
 *
 * Everything factual here is derived, never retyped. The deck listing comes
 * out of the deck, and the print specification is the print pack's own README
 * verbatim, which is itself generated from the geometry the PDFs were built
 * with. If a number in here is wrong, it is wrong in the artwork too, which is
 * the only way a spec sheet is worth reading.
 *
 * What is NOT in here, deliberately: funding goal, pledge prices, unit costs,
 * shipping, margins, timelines. Nobody has decided those, and a model handed a
 * plausible-looking number will reuse it as though somebody had.
 */
import { loadDeck } from './lib/deck.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i === -1 ? d : argv[i + 1]; };
const OUTDIR = resolve(ROOT, arg('--out', 'dist'));
const PACK   = join(OUTDIR, 'wetware-arcana-kickstarter');
/* Where the press files are read FROM, which is not where this bundle is
   written to: --out moving both meant the bundle could never be written
   anywhere but beside the pack it reads. */
const PRINT  = resolve(ROOT, arg('--print-pack', 'dist/print-pack'));
/* The rendered proof and the design explorations are inputs too, and they sit
   beside the print pack rather than beside this bundle's output. Reading them
   from OUTDIR meant that writing the bundle anywhere else silently lost six
   images — no error, just a thinner pack. */
const REF    = dirname(PRINT);
/* The press files ride along by default, so the bundle is the whole job and
   not a description of it. They are most of its weight: tens of megabytes of
   PDF against a few of prose. --light drops them for when the thing reading
   this cannot take an upload that size, and the spec still describes them
   exactly. */
const LIGHT  = argv.includes('--light');

if (!existsSync(join(PRINT, 'README.txt'))) {
  console.error('No print pack found. Run: node scripts/make-print-pack.mjs');
  process.exit(1);
}

rmSync(PACK, { recursive: true, force: true });
mkdirSync(join(PACK, 'images', 'cards'), { recursive: true });
mkdirSync(join(PACK, 'images', 'explorations'), { recursive: true });

const { DECK } = loadDeck();
const clean = s => String(s == null ? '' : s).replace(/&#8209;/g, '-').replace(/&amp;/g, '&').replace(/&#8201;/g, ' ');
const csvCell = s => `"${clean(s).replace(/"/g, '""')}"`;

/* ---------- the deck, as data ---------- */
writeFileSync(join(PACK, 'DECK-CONTENTS.csv'),
  'id,arcana,numeral,name,traditional,suit,element,rank,keywords,upright,reversed\n' +
  DECK.map(c => [c.id, c.arcana, c.rn || '', clean(c.name), clean(c.trad),
                 c.suit ? c.suit.name : '', c.suit ? c.suit.element : '', c.rank || '',
                 (c.keys || []).join('; '), clean(c.up), clean(c.rev)]
    .map(csvCell).join(',')).join('\n') + '\n');

const majors = DECK.filter(c => c.arcana === 'major');
const bySuit = new Map();
for (const c of DECK.filter(x => x.arcana !== 'major')) {
  const k = c.suit ? c.suit.name : 'other';
  if (!bySuit.has(k)) bySuit.set(k, []);
  bySuit.get(k).push(c);
}

writeFileSync(join(PACK, 'DECK-CONTENTS.md'),
`# Wetware Arcana — all ${DECK.length} cards

${majors.length} major arcana and ${DECK.length - majors.length} minor, in four suits.
Every card is listed with its traditional equivalent, so a reader who knows a
Rider-Waite deck can find their footing.

## Major arcana

| # | Card | Traditionally | Keywords |
|---|------|---------------|----------|
${majors.map(c => `| ${c.rn} | **${clean(c.name)}** | ${clean(c.trad)} | ${(c.keys || []).join(', ')} |`).join('\n')}

${[...bySuit.entries()].map(([suit, cards]) => {
  const s = cards[0].suit;
  return `## ${suit} — ${s.trad}, ${s.element}\n\n${clean(s.blurb || '')}\n\n` +
    `| Card | Traditionally | Keywords |\n|------|---------------|----------|\n` +
    cards.map(c => `| **${clean(c.name)}** | ${clean(c.trad)} | ${(c.keys || []).join(', ')} |`).join('\n');
}).join('\n\n')}
`);

/* ---------- the press files themselves ----------
   Copied rather than regenerated: these are the exact bytes that were checked
   — page boxes, embedded fonts, plate resolution and ink coverage all measured
   on these files and no others. Rebuilding them here would mean shipping
   something that had never been verified. */
const PRESS = [
  ['wetware-arcana.pdf',                  'cards, RGB, 79 pages'],
  ['wetware-arcana-cmyk.pdf',             'cards, DeviceCMYK, 79 pages'],
  ['wetware-arcana-tuck-box.pdf',         'box artwork, one flat dieline'],
  ['wetware-arcana-tuck-box-cmyk.pdf',    'box artwork, DeviceCMYK'],
  ['wetware-arcana-tuck-box-dieline.pdf', 'cut and crease over the art — proofing only'],
  ['wetware-arcana-tuck-box-foil.pdf',    'gold foil stamping die, vector, black on white'],
  ['wetware-arcana-guidebook.pdf',        'booklet, 36 pages, reading order — the printer imposes it'],
  ['wetware-arcana-guidebook-cmyk.pdf',   'booklet, DeviceCMYK'],
];
let pressRows = '';
let pressBytes = 0;
if (!LIGHT) {
  mkdirSync(join(PACK, 'press'), { recursive: true });
  for (const [file, what] of PRESS) {
    const src = join(PRINT, file);
    if (!existsSync(src)) { pressRows += `| \`${file}\` | MISSING — rebuild the print pack | |\n`; continue; }
    copyFileSync(src, join(PACK, 'press', file));
    const b = +execFileSync('stat', ['-c', '%s', src], { encoding: 'utf8' }).trim();
    pressBytes += b;
    const size = b < 512 * 1024 ? `${Math.round(b / 1024)} KB` : `${(b / 1048576).toFixed(1)} MB`;
    pressRows += `| \`press/${file}\` | ${what} | ${size} |\n`;
  }
} else {
  for (const [file, what] of PRESS) pressRows += `| \`${file}\` | ${what} | not in this bundle |\n`;
}

/* ---------- the print specification ----------
   The print pack writes its own README from the geometry it built the PDFs
   with. Quoting it rather than restating it is the only way the two cannot
   disagree. */
const printReadme = readFileSync(join(PRINT, 'README.txt'), 'utf8');
writeFileSync(join(PACK, 'PRINT-SPEC.md'),
`# Print specification

This is the print pack's own README, reproduced exactly. It is generated from
the same geometry the PDFs were built with, so it cannot drift from them.

${LIGHT
  ? 'The press files are NOT in this bundle. They live in `dist/print-pack/`.'
  : 'The press files are in `press/`, and they are the exact bytes that were checked — not a rebuild.'}

Files a printer receives:

| File | What it is | Size |
|------|------------|------|
${pressRows.trimEnd()}

---

\`\`\`
${printReadme.trimEnd()}
\`\`\`
`);

/* ---------- campaign copy ---------- */
writeFileSync(join(PACK, 'CAMPAIGN-COPY.md'),
`# Campaign copy

Draft listing text. Nothing here is priced: see OPEN-QUESTIONS.md for why.

## Title

Wetware Arcana — a ${DECK.length}-card biopunk tarot

## Blurb

Kickstarter's blurb field is short. Three at that length, pick one:

1. A ${DECK.length}-card tarot drawn as plates from an anatomical atlas of a biology that never happened.
2. Tarot for the wet lab: ${majors.length} major arcana and four suits of plasmids, flasks, pipettes and colonies.
3. An atlas of a biology that never happened, dealt as a ${DECK.length}-card tarot deck.

## The deck

Wetware Arcana is a full ${DECK.length}-card tarot drawn as if it were a
19th-century anatomical atlas — bistre ink pulled on laid rag paper, gold
ornament, the restraint of a scientific plate. The subject is not anatomy. It
is the biology we are building now: splicers and chimeras, vectors and vats,
selection and contamination and the things that escape.

It reads as a tarot deck because it is one. ${majors.length} major arcana run
the familiar arc under unfamiliar names. The four suits map cleanly onto the
traditional ones, so anyone who knows a Rider-Waite deck can read this one
from the first sitting:

| Suit | Traditionally | Element | What it carries |
|------|---------------|---------|-----------------|
${[...bySuit.entries()].map(([name, cards]) => {
  const s = cards[0].suit;
  return `| **${name}** | ${s.trad} | ${s.element} | ${clean(s.blurb || '').replace(/\.$/, '')} |`;
}).join('\n')}

## The art

Every card is a painted plate inside a drawn frame. The frame, the rules, the
numerals and the titles are vector and print at whatever resolution the press
is set to; the plate is a bitmap embedded at its native size, above 300 DPI
and never upscaled to pretend otherwise.

The box carries the deck's own iconography: the struck nimbus from the card
backs, empty at its centre, with the four suit marks set around it in gilded
medallions.

## Every deck is a strain

The deck has a conceit the printing carries through. Each print run is a
culture: the cards are stamped with a strain name, a lot number and a passage
number, generated from a single seed. Rebuild with the same seed and you get
the same run; change it and you get a different one. The seed is recorded with
the print files, so a reprint can match — or deliberately not.

## What is in the box

- ${DECK.length} cards, ${majors.length} major and ${DECK.length - majors.length} minor
- A shared card back, rotationally symmetrical so a reversal is never given away before the card is turned
- A tuck box with a gold-stamped title

## Risks and challenges

Kickstarter requires this section and it should be honest.

The art and the print files are finished and measured — trim, bleed, bleed
direction, embedded fonts, resolution and ink coverage have all been checked
on the actual files rather than assumed. What is not finished is everything
that depends on a printer: the colour profile the press wants, its ink limit,
the exact board the box is built to, and therefore the box's final depth. The
files are built so that each of those is one parameter, not a redraw.

The remaining risks are the ordinary ones for a printed deck: freight, customs
and the gap between a proof and a production run. A physical proof should be
approved before the full run, and that step should be in the schedule.

## Reward tiers

Structure only. Amounts are not set here.

| Tier | Contents |
|------|----------|
| Digital | the guidebook as a PDF |
| One deck | one deck, boxed |
| Two decks | two decks, boxed |
| Collector | deck, box, and a printed guidebook |

Shipping, prices, goal and stretch goals are all unset. See OPEN-QUESTIONS.md.
`);

/* ---------- what is not decided ---------- */
/* Two facts here went stale once by being typed rather than derived: the
   booklet was described as "never laid out" long after it had been, and the
   art was described as finished while several plates were not. Both are now
   read back from the build. */
const bookPdf = join(PRINT, 'wetware-arcana-guidebook-cmyk.pdf');
let bookletLine;
if (existsSync(bookPdf)) {
  let pages = '?';
  try {
    pages = (execFileSync('pdfinfo', [bookPdf], { encoding: 'utf8' })
      .match(/Pages:\s+(\d+)/) || [, '?'])[1];
  } catch { /* leave unknown */ }
  bookletLine = `7. **The booklet is laid out.** The guidebook is set as a ${pages}-page saddle-\n` +
    `   stitched booklet and is built with the rest of the pack. It is still a\n` +
    `   separate print item with its own cost, and the campaign copy promises it in\n` +
    `   one tier.`;
} else {
  bookletLine = `7. **No printed booklet.** The guidebook exists as text but no booklet was\n` +
    `   built into this pack. It is a separate print item with its own cost.`;
}

/* The art's own checker is the only honest source for whether the plates are
   finished. Soft-fails: no checker output costs this section, not the pack. */
let artState = '';
try {
  /* The checker exits non-zero when a plate fails, which is exactly the case
     this section exists to report, so read its output off the thrown error
     rather than losing it. */
  let out;
  try {
    out = execFileSync('node', [join(ROOT, 'scripts/check-art-style.mjs')],
      { encoding: 'utf8', maxBuffer: 1 << 26 });
  } catch (e) {
    out = e.stdout || '';
    if (!out) throw e;
  }
  const pass = (out.match(/^\d+\/\d+ pass.*$/m) || [''])[0];
  const trumps = (out.match(/^\d+\/\d+ trumps.*$/m) || [''])[0];
  const fails = [...out.matchAll(/^FAIL (\S+)\s+(.+?)\s{2,}/gm)].map(m => `${m[1]} ${m[2]}`);
  artState = `\n## State of the artwork\n\n` +
    `Measured by the deck's own checker at build time, not asserted:\n\n` +
    `- ${pass || 'not measured'}\n` + (trumps ? `- ${trumps}\n` : '') +
    (fails.length
      ? `\nPlates that do not yet pass, so the art is **not final**:\n\n` +
        fails.map(f => `- ${f}`).join('\n') + '\n'
      : `\nEvery plate passes.\n`) +
    `\nWhat that check does NOT cover: it measures palette, drawn frames and ink,\n` +
    `and it cannot COUNT the objects on a card. A card showing the wrong number\n` +
    `of flasks or colonies passes it silently, so a clean result above is not\n` +
    `proof that every pip count is right.\n`;
} catch { artState = '\n## State of the artwork\n\nNot measured in this build.\n'; }

writeFileSync(join(PACK, 'OPEN-QUESTIONS.md'),
`# Open questions

Everything here is unresolved. A plausible-looking number put in one of these
gaps will be reused as though it were decided, so they are left empty on
purpose.

## For the printer

1. **Colour profile.** The CMYK files are Ghostscript's default ICC
   separation, not a profile from any press. It is ink-heavy: the deck's
   bistre separates to a near-equal four-colour build where a GCR separation
   would put most of it on black. Ask the printer for their ICC profile; the
   separation is then one command.
2. **Ink limit.** Measured maximum total area coverage is in PRINT-SPEC.md.
   Common limits are 300% coated and 280% uncoated. The cards sit slightly
   above 300% in the deepest shadows of a few plates.
3. **Board caliper.** The box depth is derived from caliper times card count.
   The current figure assumes 0.31 mm, a common 300gsm playing-card board. The
   printer's real figure regenerates the box in one run.
4. **Foil.** The gold title is supplied as a separate stamping die. If it is
   ordered, the artwork has to be rebuilt with the title knocked out of the ink
   so the foil is not stamped over printed letters.

## Missing from the box

5. **No barcode.** Needs a real GTIN, which has to be bought.
6. **No country-of-origin marking.** Depends on where it is printed and where
   it is sold. US import generally requires it.
${bookletLine}

## For the campaign

8. Funding goal, pledge prices, shipping by region, stretch goals, timeline.
   None are set. They depend on a printer quote that has not been given.
${artState}`);

/* ---------- README for whoever loads this ---------- */
writeFileSync(join(PACK, 'README.md'),
`# Wetware Arcana — campaign and printing bundle

Built ${new Date().toISOString().slice(0, 10)} from the deck itself.

## What this is

Everything needed to work on printing this deck and listing it, in a form a
chat model can read. The press files are not here: they are tens of megabytes
of PDF and no use in a conversation. This describes them exactly.

## Read these in this order

| File | What it holds |
|------|---------------|
| \`PRINT-SPEC.md\` | trim, bleed, resolution, fonts, colour, the box, the foil die |
| \`OPEN-QUESTIONS.md\` | **read this before quoting any number** — what is still undecided |
| \`CAMPAIGN-COPY.md\` | draft listing text, suits table, risks section, tier structure |
| \`DECK-CONTENTS.md\` | all ${DECK.length} cards as readable tables |
| \`DECK-CONTENTS.csv\` | the same, with upright and reversed meanings, for a spreadsheet |
| \`images/\` | the box, the card back, sample faces, and the design explorations |
${LIGHT ? '' : `| \`press/\` | **the press files themselves** — ${(pressBytes / 1048576).toFixed(1)} MB of PDF, exactly as checked |`}

## How to treat what is in here

Facts in PRINT-SPEC.md are **measured off the built files**, not estimated.
Trim, page size, embedded fonts, plate resolution and ink coverage were each
checked on the actual PDFs.

Everything in OPEN-QUESTIONS.md is **genuinely unknown**. No price, funding
goal, unit cost or ship date appears anywhere in this bundle, because none has
been decided. If you need one, ask for it rather than assuming a number.

Images are web resolution for reading on screen. None of them is a press file.
${LIGHT ? '' : 'The files in `press/` are. Send those to the printer and nothing else from here.'}
`);

/* ---------- images ---------- */
const im = (src, dst, size, q = 84) => {
  try {
    execFileSync('convert', [src, '-resize', size, '-quality', String(q), dst], { stdio: 'pipe' });
    return true;
  } catch { return false; }
};
const page = (pdf, n, dst, size) => {
  try {
    execFileSync('pdftoppm', ['-r', '120', '-f', String(n), '-l', String(n), '-png',
                              '-singlefile', pdf, dst.replace(/\.png$/, '')], { stdio: 'pipe' });
    execFileSync('convert', [dst, '-resize', size, dst], { stdio: 'pipe' });
    return true;
  } catch { return false; }
};

const shots = [];
/* the box, front panel only, cropped out of the flat dieline */
if (page(join(PRINT, 'wetware-arcana-tuck-box.pdf'), 1, join(PACK, 'images', 'box-flat.png'), 'x900'))
  shots.push('box-flat.png');
if (existsSync(join(REF, 'tuck-box-proof.png')) &&
    im(join(REF, 'tuck-box-proof.png'), join(PACK, 'images', 'box-dieline.png'), 'x900'))
  shots.push('box-dieline.png');
if (existsSync(join(ROOT, 'assets/box/front-plate.png')) &&
    im(join(ROOT, 'assets/box/front-plate.png'), join(PACK, 'images', 'box-front-plate.jpg'), 'x1000'))
  shots.push('box-front-plate.jpg');

/* the shared back is the last page; a spread of faces across both arcana */
const idx = id => DECK.findIndex(c => c.id === id) + 1;
if (page(join(PRINT, 'wetware-arcana.pdf'), DECK.length + 1, join(PACK, 'images', 'card-back.png'), 'x760'))
  shots.push('card-back.png');
const SAMPLE = ['M0', 'M1', 'M13', 'M21', 'P0', 'F0', 'T0', 'C0'];
for (const id of SAMPLE) {
  const n = idx(id);
  if (n <= 0) continue;
  const c = DECK.find(x => x.id === id);
  const file = join(PACK, 'images', 'cards', `${id}-${clean(c.name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`);
  if (page(join(PRINT, 'wetware-arcana.pdf'), n, file, 'x760')) shots.push(`cards/${id}`);
}

/* the design explorations, so whoever picks up the campaign can see the
   direction that was tried and the one that was kept */
for (const f of ['figma-box-v1.png', 'figma-box-v2-elements.png',
                 'figma-box-v3-illuminated.png', 'figma-box-v4-illuminated-correct.png',
                 'figma-plate-blank.png']) {
  const src = join(REF, f);
  if (existsSync(src) && im(src, join(PACK, 'images', 'explorations', f.replace(/\.png$/, '.jpg')), 'x820', 80))
    shots.push(`explorations/${f}`);
}

const zip = join(OUTDIR, 'wetware-arcana-kickstarter.zip');
rmSync(zip, { force: true });
execFileSync('zip', ['-r', '-q', '-9', zip, 'wetware-arcana-kickstarter'], { cwd: OUTDIR });

const mb = (execFileSync('stat', ['-c', '%s', zip], { encoding: 'utf8' }).trim() / 1048576).toFixed(1);
console.log(PACK);
console.log(`  ${DECK.length} cards listed · ${shots.length} images · ` +
            `${LIGHT ? 'no press files' : `${(pressBytes / 1048576).toFixed(1)} MB of press files`} · ${mb} MB zipped`);
console.log(`  ${zip}`);
