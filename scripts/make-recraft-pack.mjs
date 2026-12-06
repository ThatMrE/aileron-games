#!/usr/bin/env node
/* Build the Recraft prompt pack for the Wetware Arcana deck.
 *
 *   node scripts/make-recraft-pack.mjs [--zip]
 *
 * The deck itself is read out of tarot.html by scripts/lib/deck.mjs, so card
 * ids, names, suits and traditional names can never drift from the game. The
 * art direction lives in scripts/lib/recraft-scenes*.mjs. If the two disagree
 * -- a scene for a card that does not exist, or a card with no scene -- this
 * exits non-zero rather than shipping a pack with holes in it.
 *
 * Writes:
 *   docs/tarot-recraft-pack.md              the whole pack, readable
 *   dist/wetware-arcana-recraft/            one .txt per card, plus CSV + README
 *   dist/wetware-arcana-recraft.zip         with --zip
 */
import { buildRecords } from './lib/deck.mjs';
import { STYLE, PALETTE, MAJOR_ACCENT, SCENE } from './lib/recraft-scenes.mjs';
import { SCENE_MINORS } from './lib/recraft-scenes-minors.mjs';
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'dist', 'wetware-arcana-recraft');
const DOC = join(ROOT, 'docs', 'tarot-recraft-pack.md');
const zip = process.argv.includes('--zip');

const SCENES = { ...SCENE, ...SCENE_MINORS };
const { records } = buildRecords();

/* ---- the two halves must agree, or we stop ---- */
const ids = new Set(records.map(r => r.id));
const missing = records.filter(r => !SCENES[r.id]).map(r => r.id);
const orphan = Object.keys(SCENES).filter(k => !ids.has(k));
if (missing.length || orphan.length) {
  if (missing.length) console.error(`no scene written for: ${missing.join(', ')}`);
  if (orphan.length) console.error(`scene for a card that is not in the deck: ${orphan.join(', ')}`);
  process.exit(1);
}

const tidy = s => s.replace(/\s+/g, ' ').trim();
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pad = n => String(n).padStart(2, '0');

function suitKey(r) {
  if (r.arcana === 'major') return 'major';
  return slug(r.suit);
}
function accentFor(r) {
  return r.arcana === 'major' ? MAJOR_ACCENT[r.id] : PALETTE[suitKey(r)].accent;
}
function groundFor(r) {
  return PALETTE[suitKey(r)].ground;
}

/** One finished prompt: contract, then ground and accent, then the scene. */
function promptFor(r) {
  return tidy([
    STYLE,
    `Ground: ${groundFor(r)}.`,
    `Accent colour: ${accentFor(r)} — the only colour in the image that is not gold.`,
    tidy(SCENES[r.id])
  ].join(' '));
}

/** Stable file name: plate order, then a readable slug. */
function fileFor(r, i) {
  return `${r.arcana === 'major' ? 'M' : suitKey(r)[0].toUpperCase()}${pad(r.arcana === 'major' ? Number(r.id.slice(1)) : Number(r.id.slice(1)) + 1)}-${slug(r.name)}.txt`;
}

/* ---- write the per-card files ---- */
if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true });
mkdirSync(join(OUT_DIR, 'prompts'), { recursive: true });

const rows = [['id', 'name', 'traditional', 'arcana', 'suit', 'ground', 'accent', 'file']];
records.forEach((r, i) => {
  const f = fileFor(r, i);
  writeFileSync(join(OUT_DIR, 'prompts', f), promptFor(r) + '\n');
  rows.push([r.id, r.name, r.trad, r.arcana, r.suit || '', groundFor(r), accentFor(r), 'prompts/' + f]);
});

writeFileSync(join(OUT_DIR, 'STYLE.txt'), tidy(STYLE) + '\n');
writeFileSync(join(OUT_DIR, 'cards.csv'),
  rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n') + '\n');

const readme = `# Wetware Arcana — Recraft prompt pack

78 card prompts for a biopunk tarot deck, written for Recraft.

## What is in here

- \`prompts/\` — one .txt per card, in plate order. Each file is a complete,
  self-contained prompt: the shared style contract, the card's ground and
  accent colour, then the scene.
- \`STYLE.txt\` — the style contract on its own, for a Recraft custom style.
- \`cards.csv\` — every card with its ground, accent and file, for batching.

## How to run it

The deck only works if all 78 share one style, so set the style once and keep it:

1. In Recraft, create a custom style from \`STYLE.txt\`, or generate one card,
   like **M01 The Splicer**, and save its style.
2. Generate every other card with that style applied. Do not vary it per card.
3. Output as **vector**. The deck is going to print at roughly 70×120mm, and
   vector means no resolution ceiling and clean CMYK.

## The art direction

Gold on a deep ground. Burnished gold figures and struck haloes on a near-black
field, one accent colour per card, flat icon space with no perspective and no
photographic lighting. The halo is struck metal, never light — that rule is what
keeps the deck printable, because emitted light does not survive ink.

Each suit has its own ground and accent:

| Suit | Ground | Accent |
|---|---|---|
| Major arcana | deep oxblood near-black | per card |
| Plasmids (Wands, Fire) | deep oxblood near-black | vermilion |
| Cultures (Cups, Water) | deep indigo near-black | pale aqua |
| Nucleases (Swords, Air) | cold slate near-black | steel white |
| Organs (Pentacles, Earth) | deep bottle green near-black | copper |

## Two rules that hold across the minors

- On a numbered card, the suit prop carries the halo: each gets a small struck
  ring, and the count is the subject.
- On a court card, the figure carries a full rayed nimbus and the props fall
  behind the silhouette.

Both exist so a card reads at thumbnail size before any detail resolves.

## Putting the art back in the deck

\`\`\`
node scripts/import-art.mjs <folder-of-images>
node scripts/gen-art.mjs sync
\`\`\`

The importer matches a file to a card by the card id in its name (\`M01\`, \`C07\`),
and failing that by the card's name. It crops to the card's 816×960 art window,
writes webp plus the manifest, and reports anything it could not place rather
than guessing.
`;
writeFileSync(join(OUT_DIR, 'README.md'), readme);

/* ---- the readable pack ---- */
const bySection = [
  ['Major arcana', records.filter(r => r.arcana === 'major')],
  ...['Plasmids', 'Cultures', 'Nucleases', 'Organs'].map(s =>
    [s, records.filter(r => r.suit === s)])
];
let md = `# Wetware Arcana — Recraft prompt pack\n\n` +
  `78 prompts for the gold-on-deep-ground art direction, generated by ` +
  `\`scripts/make-recraft-pack.mjs\`. The deck is read out of \`tarot.html\`, so ` +
  `the card list here cannot drift from the game.\n\n` +
  `## The style contract\n\nEvery card below is prefixed with this, verbatim:\n\n` +
  '```\n' + tidy(STYLE) + '\n```\n\n';
for (const [title, list] of bySection) {
  md += `## ${title}\n\n`;
  for (const r of list) {
    md += `### ${r.id} · ${r.name}\n\n*Traditionally ${r.trad}. ` +
      `Ground ${groundFor(r)}, accent ${accentFor(r)}.*\n\n` +
      '```\n' + promptFor(r) + '\n```\n\n';
  }
}
writeFileSync(DOC, md);

if (zip) {
  const zipPath = join(ROOT, 'dist', 'wetware-arcana-recraft.zip');
  if (existsSync(zipPath)) rmSync(zipPath);
  execFileSync('zip', ['-rq', zipPath, 'wetware-arcana-recraft'], { cwd: join(ROOT, 'dist') });
  console.log(`dist/wetware-arcana-recraft.zip`);
}

console.log(`${records.length} prompts`);
console.log(`docs/tarot-recraft-pack.md`);
console.log(`dist/wetware-arcana-recraft/ (${records.length} files in prompts/)`);
