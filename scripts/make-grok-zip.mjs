#!/usr/bin/env node
/* Build an upload-ready bundle of the Grok prompts.
 *
 *   node scripts/make-grok-zip.mjs [--out dist]
 *
 * Grok takes a file upload, so this ships the 78 prompts as one archive:
 * a README with the workflow, the style spec on its own, every prompt as its
 * own text file named after its card id, the whole pack in one markdown file,
 * and a csv index.
 *
 * The per-card files are named <ID>-<slug>.txt on purpose. Save each image
 * beside its prompt file name and scripts/import-art.mjs matches it back to
 * the card by the id, with no renaming step.
 *
 * The archive is a build artifact: derived from tarot.html and
 * docs/tarot-art-prompts.md, never edited by hand, and not committed.
 */
import { buildRecords } from './lib/deck.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const oi = argv.indexOf('--out');
const OUTDIR = join(ROOT, oi >= 0 ? String(argv[oi + 1]) : 'dist');
const NAME = 'wetware-arcana-grok';
const STAGE = join(OUTDIR, NAME);
const ZIP = join(OUTDIR, `${NAME}.zip`);

const STYLE = [
  'Biopunk tarot card interior artwork, portrait, full bleed.',
  'No card border, no title plate, no caption, no lettering of any kind.',
  'Three values only: a dark field, one mid-tone mass, one bright accent —',
  'shapes read before detail.',
  'Fill the shapes and carry a heavy contour; do not render it as outline sketching.',
  'Two inks over a paper tone, like a risograph print, in the colours named below.',
  'Visible print texture: paper tooth, slight ink spread, a little registration drift.',
  'Where the card has a figure, the body and its gesture carry the meaning.',
  'Stylised anatomy and clinical restraint — illustrated, never gore, never photographic.'
].join(' ');

const scene = r => r.prompt
  .replace(/\s*--ar[\s\S]*$/, '')
  .replace(/^Biopunk tarot card\.\s*/i, '')
  .replace(/,?\s*ornate thin-line border\.?\s*$/i, '.')
  .trim();

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pad = r => r.id.replace(/^([MPCNO])(\d+)$/, (_, a, b) => a + String(b).padStart(2, '0'));

const { records } = buildRecords();

rmSync(STAGE, { recursive: true, force: true });
mkdirSync(join(STAGE, 'prompts'), { recursive: true });

// one file per card, id first so the saved image name matches back
for (const r of records) {
  writeFileSync(join(STAGE, 'prompts', `${pad(r)}-${slug(r.name)}.txt`),
    `${STYLE} ${scene(r)}\n`);
}

writeFileSync(join(STAGE, 'STYLE.txt'), STYLE + '\n');

writeFileSync(join(STAGE, 'all-prompts.md'),
  `# Wetware Arcana — all 78 prompts\n\n` +
  records.map(r => `## ${r.id} · ${r.name}\n*${r.trad}* — save as \`${r.id}.png\`\n\n` +
    '```\n' + STYLE + ' ' + scene(r) + '\n```\n').join('\n'));

writeFileSync(join(STAGE, 'cards.csv'),
  'id,name,traditional,arcana,suit,element,rank,prompt_file\n' +
  records.map(r => [r.id, r.name, r.trad, r.arcana, r.suit || '', r.element || '', r.rank || '',
    `prompts/${pad(r)}-${slug(r.name)}.txt`]
    .map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n') + '\n');

writeFileSync(join(STAGE, 'README.md'), `# Wetware Arcana — Grok prompt bundle

78 prompts for illustrating a biopunk tarot deck. Upload this archive to Grok,
or open \`prompts/\` and send one file at a time.

## What is in here

| Path | What it is |
|------|-----------|
| \`prompts/\` | one prompt per card, 78 files, named \`<ID>-<name>.txt\` |
| \`all-prompts.md\` | every prompt in one file |
| \`STYLE.txt\` | the style spec on its own |
| \`cards.csv\` | id, name, traditional name, suit, element, prompt file |

## How to use it

Send **one prompt per message** and ask for **one image at a time**. A grid of
four is harder to crop and harder to replace singly.

Every prompt already carries the full style spec, so nothing has to be pasted
first and no prompt depends on what came before. Any card can be made on its
own, in any order, and still match the rest.

Save each image under its card id: \`M13.png\`, \`P7.png\`, \`O13.png\`. The
prompt file names start with that id, so saving the image beside the prompt
file name works too.

## Getting the images back into the deck

From the aileron-games checkout:

    node scripts/import-art.mjs ~/cards
    node scripts/gen-art.mjs sync

The importer crops each image to the card's 17:20 art window and updates the
deck's art manifest. Cards with no art keep their generated artwork, so the
deck works part-painted.

## If the results drift

- **Too clean** — add \`wet, contaminated, condensation on the glass, biofilm at the edges\`.
- **Outline-y** — repeat \`fill the shapes, heavy contour, three values only\`.
- **Lettering appears** — repeat \`no lettering anywhere in the image\`. The card's
  name and numeral are drawn by the page, not by the illustration.
- **Too gory** — add \`clinical restraint, stylised anatomy, illustrated not photographic\`.

## Card ids

\`M0\`–\`M21\` are the major arcana. The suits are \`P\` Plasmids, \`C\` Cultures,
\`N\` Nucleases and \`O\` Organs, each \`0\`–\`13\` for Ace through Architect.
`);

execFileSync('zip', ['-qr', ZIP, NAME], { cwd: OUTDIR });
const size = execFileSync('du', ['-h', ZIP]).toString().split('\t')[0];
console.log(`${ZIP} — ${records.length} prompts, ${size}`);
