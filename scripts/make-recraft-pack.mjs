#!/usr/bin/env node
/* Build the Recraft prompt pack for the Wetware Arcana deck.
 *
 *   node scripts/make-recraft-pack.mjs [--zip]
 *
 * The deck is read out of tarot.html by scripts/lib/deck.mjs, so card ids,
 * names, suits and traditional names can never drift from the game. The art
 * direction lives in scripts/lib/recraft-scenes*.mjs and follows
 * reports/Apotheosis imagery and tarot grammar.md.
 *
 * A prompt is assembled, never hand-written twice:
 *   style contract -> ground class -> nimbus grade -> ascent device (majors)
 *   or suit arrangement and parity (numbered minors) or posture tier (courts)
 *   -> accent pigment -> the card's own scene.
 *
 * If the scene table and the real deck disagree, this exits non-zero rather
 * than shipping a pack with holes in it.
 *
 * Writes docs/tarot-recraft-pack.md, dist/wetware-arcana-recraft/, and with
 * --zip, dist/wetware-arcana-recraft.zip.
 */
import { buildRecords } from './lib/deck.mjs';
import { STYLE } from './lib/recraft-scenes.mjs';
import { isCourt, accentFor, groundKey } from './lib/palette.mjs';
import { promptFor, tailFor, nimbusName, tidy, assertScenesCover } from './lib/prompt.mjs';
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'dist', 'wetware-arcana-recraft');
const DOC = join(ROOT, 'docs', 'tarot-recraft-pack.md');
const zip = process.argv.includes('--zip');

const { records } = buildRecords();

/* ---- the halves must agree, or we stop ---- */
try { assertScenesCover(records); }
catch (e) { console.error(e.message); process.exit(1); }

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pad = n => String(n).padStart(2, '0');










function fileFor(r) {
  const n = r.arcana === 'major' ? Number(r.id.slice(1)) : Number(r.id.slice(1)) + 1;
  const prefix = r.id[0].toUpperCase();   // the suit's own code: P F T C, M for majors
  return `${prefix}${pad(n)}-${slug(r.name)}.txt`;
}

/* ---- per-card files ---- */
if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true });
mkdirSync(join(OUT_DIR, 'prompts'), { recursive: true });
mkdirSync(join(OUT_DIR, 'prompts-style-saved'), { recursive: true });

const rows = [['id', 'name', 'traditional', 'arcana', 'suit', 'rank', 'ground', 'nimbus', 'accent', 'file']];

for (const r of records) {
  const f = fileFor(r);
  writeFileSync(join(OUT_DIR, 'prompts', f), promptFor(r) + '\n');
  writeFileSync(join(OUT_DIR, 'prompts-style-saved', f), tailFor(r) + '\n');
  rows.push([r.id, r.name, r.trad, r.arcana, r.suit || '', r.rank || '',
    r.arcana === 'major' ? 'gold' : isCourt(r) ? 'silver' : 'paper',
    nimbusName(r), accentFor(r), 'prompts/' + f]);
}

writeFileSync(join(OUT_DIR, 'STYLE.txt'), tidy(STYLE) + '\n');
writeFileSync(join(OUT_DIR, 'cards.csv'),
  rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n') + '\n');

writeFileSync(join(OUT_DIR, 'README.md'), `# Wetware Arcana — Recraft prompt pack

78 card prompts for a biopunk tarot deck, written for Recraft and for a deck
that will be printed at roughly 70×120mm.

## What is in here

- \`prompts/\` — one .txt per card, in plate order. Each is complete and
  self-contained: the style contract, the card's ground class, its nimbus
  grade, its ascent device or parity arrangement, its accent pigment, then
  the scene.
- \`STYLE.txt\` — the style contract alone, for a Recraft custom style.
- \`prompts-style-saved/\` — the same cards without the shared contract, for
  once the style is saved in Recraft. Much shorter, and what you want for
  the other 77 after the first.
- \`cards.csv\` — every card with its ground, nimbus grade and accent.

## How to run it

The deck only works if all 78 share one style, so set it once and keep it:

1. In Recraft, create a custom style from \`STYLE.txt\`, or generate one card
   and save its style.
2. Generate every other card with that style applied. Do not vary it per card.
3. Output as **vector**, at **4:5** (1:1.25) — the shape of the plate's art
   window, not of the finished card. The card is 7:12; its caption takes the
   rest. \`scripts/import-art.mjs\` resizes to fill the 816×1020 window and
   crops from the centre, so art supplied at 7:12 loses a third of its height
   and the top of the composition goes with it. The deck prints at about
   70×120mm, and vector means no resolution ceiling and clean CMYK.

## The rules behind the prompts

Derived in \`reports/Apotheosis imagery and tarot grammar.md\`.

**Nothing depends on light.** Of the six devices that make an image read as
rising, five are pure drawing — a carrier, a platform underfoot, visible
undersides, an abandoned base register, a punctured frame, stacked colour
registers. Radiance only ever marked status. Printed ink emits nothing, so
every major names one of the five and no prompt contains the word glow.

**The ground encodes class**, after Visconti-Sforza, where trumps and courts
take a metal ground and pips a plain or patterned one. Here: gold for the 22
majors, silver for the 16 courts, paper with a repeating motif for the 40
numbered minors. Precious metal means a person.

**The nimbus is typed, and its grade is the claim the card makes.**

| Grade | Means | Where |
|---|---|---|
| none | labour, no claim | all 40 numbered minors |
| unclosed ring | not yet earned | 0 Unsequenced |
| square | alive, honoured, explicitly not sainted | I, IX, XII · Aliquot and Kinesis courts |
| outlined only | rank without sanctity | IV, V, VII, XI · Quorum and Ferment courts |
| plain round | an achieved state | II, III, VIII, XIV, XIX |
| rayed | honoured but not arrived | VI, X, XVII |
| mandorla | a transcendent event, not a person | XIII, XX, XXI |
| black | the condemned | XV, XVIII |
| cruciform | the name of God | **never** — no figure here is entitled to it |

**The count stays readable by parity**, from the Tarot de Marseille: an even
count closes into a symmetrical arrangement; an odd count closes n−1 and lays
one more prop fully rendered upright through the centre.

**Gold is never reflective.** It is flat ochre with the red bole showing at
worn edges, plus incised lines and diapering drawn as line. The published CMYK
gold system occupies about a third of the ink ceiling.

**The deep black is rationed.** Dark areas want 150–250% total ink and presses
run darker than the file, so the deepest build in the deck appears only in the
inward-darkening mandorla cores of three cards.

**The minors are 72% of the deck** and were written with the same specified
inventory the majors got — the documented reason the Rider-Waite-Smith minors
are thinner than its majors is that Waite gave Pamela Colman Smith a symbolic
inventory for the 22 and only meaning-lists for the 56.

## Putting the art back in the deck

\`\`\`
node scripts/import-art.mjs <folder-of-images>
node scripts/gen-art.mjs sync
\`\`\`
`);

/* ---- the readable pack ---- */
const bySection = [
  ['Major arcana', records.filter(r => r.arcana === 'major')],
  ...['Plasmids', 'Flasks', 'Pipettes', 'Colonies'].map(s => [s, records.filter(r => r.suit === s)])
];
let md = `# Wetware Arcana — Recraft prompt pack\n\n` +
  `78 prompts, generated by \`scripts/make-recraft-pack.mjs\` from the rules in ` +
  `\`reports/Apotheosis imagery and tarot grammar.md\`. The deck is read out of ` +
  `\`tarot.html\`, so the card list cannot drift from the game.\n\n` +
  `## The style contract\n\nEvery card below is prefixed with this, verbatim:\n\n` +
  '```\n' + tidy(STYLE) + '\n```\n\n';
for (const [title, list] of bySection) {
  md += `## ${title}\n\n`;
  for (const r of list) {
    md += `### ${r.id} · ${r.name}\n\n*Traditionally ${r.trad}. ` +
      `${r.arcana === 'major' ? 'Gold' : isCourt(r) ? 'Silver' : 'Paper'} ground, ` +
      `${nimbusName(r)} nimbus, accent ${accentFor(r)}.*\n\n` +
      '```\n' + promptFor(r) + '\n```\n\n';
  }
}
writeFileSync(DOC, md);

if (zip) {
  const zipPath = join(ROOT, 'dist', 'wetware-arcana-recraft.zip');
  if (existsSync(zipPath)) rmSync(zipPath);
  execFileSync('zip', ['-rq', zipPath, 'wetware-arcana-recraft'], { cwd: join(ROOT, 'dist') });
  console.log('dist/wetware-arcana-recraft.zip');
}

console.log(`${records.length} prompts`);
console.log('docs/tarot-recraft-pack.md');
console.log(`dist/wetware-arcana-recraft/ (${records.length} files in prompts/)`);
