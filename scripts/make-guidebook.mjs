#!/usr/bin/env node
/* Writes docs/guidebook.md — the booklet that ships in the box.
 *
 * Every card name, meaning, keyword, suit, rank, spread and colour is read
 * out of tarot.html at generation time. Nothing about the deck is retyped
 * here, because everything in this repository that retyped the deck went
 * stale: the product notes carried three renames of out-of-date suits, and
 * the page's own opening paragraph named suits that had not existed for two
 * commits. A guidebook is the worst possible place for that to happen, so
 * this file holds the prose and the deck holds the facts.
 *
 *   node scripts/make-guidebook.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* Evaluate the deck-defining script as far as the UI, which is everything
   that is pure data or pure string-building. */
function loadAll() {
  const html = readFileSync(join(ROOT, 'tarot.html'), 'utf8');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const script = blocks.find(b => b.includes('const MAJORS') && b.includes('function buildDeck'));
  if (!script) throw new Error('tarot.html: deck-defining <script> not found');
  const marker = '/* ============================================================\n   STATE + UI';
  const idx = script.indexOf(marker);
  if (idx < 0) throw new Error('tarot.html: STATE + UI marker not found — extraction needs updating');
  const fn = new Function(script.slice(0, idx) +
    '\n return { DECK, SUITS, MAJORS, RANKS, TRAD_RANKS, SPREADS, SPREAD_GROUPS, PALETTE, CW, CH, MUT_PHRASES };');
  return fn();
}

const D = loadAll();
const plain = s => String(s)
  .replace(/&#8209;/g, '-').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#183;/g, '·');

const out = [];
const w = (...l) => out.push(...l);

/* ---------- front matter ---------- */
w('# Wetware Arcana', '', '*A biopunk tarot, and how to read it*', '',
  'Seventy-eight cards of the old arcana, re-cultured in a wet lab. The deck',
  'keeps the Rider–Waite skeleton exactly — twenty-two major arcana, four suits',
  'of fourteen — and changes what every card is made of.', '',
  'The substitution is argued, not decorated. Each card is named for the piece',
  'of biology that genuinely carries its meaning, and where the biology would',
  'not carry it, the card kept the older name. Apoptosis is a better Death than',
  'Death: the organism chooses it, performs it tidily, and recycles the parts.', '');

w('## Reading the deck', '',
  'Every card has an upright and a reversed meaning, and both are printed in',
  'this book. Reversed is not the opposite of upright. It is usually the same',
  'force with the discipline taken out of it, or applied where it does no good.', '',
  'The card faces carry a name and three keywords and nothing else — no',
  'traditional name, no lot number, no chapter and verse. The concordance to',
  'Rider–Waite is here in the book instead, where it belongs: a card should not',
  'have to explain itself to you while you are reading it.', '',
  'The backs are the same whichever way up they are, so a face-down card tells',
  'you nothing about which way it will land.', '');

/* ---------- majors ---------- */
w('## The Major Arcana', '',
  'Twenty-two cards. They are the weather, not the forecast: each one names a',
  'condition you are in rather than an event that is going to happen.', '');
for (const m of D.MAJORS) {
  w(`### ${m.rn} · ${plain(m.name)}`, '',
    `*${plain(m.trad)}* — ${m.keys.map(plain).join(' · ')}`, '',
    `**Upright.** ${plain(m.up)}`, '',
    `**Reversed.** ${plain(m.rev)}`, '');
}

/* ---------- suits ---------- */
w('## The Four Suits', '',
  'Fourteen cards each. Every suit is a thing that exists on a bench, and the',
  'elemental argument is the traditional one.', '');
w('| Suit | Traditional | Element | What it governs |', '|---|---|---|---|');
for (const s of D.SUITS)
  w(`| **${plain(s.name)}** | ${plain(s.trad)} | ${s.element} | ${plain(s.blurb)} |`);
w('');

/* ---------- courts ---------- */
const courtNotes = {
  Aliquot: 'A measured portion drawn off something larger. The rank of not yet being committed to any use — a beginner, a sample, a first approach.',
  Kinesis: 'Movement set off by a stimulus. The only rank that travels, and it does not altogether choose its direction: something outside the card set it going.',
  Quorum:  'A population that has reached the threshold where it stops behaving as individuals and acts as one body. The rank of holding others in condition.',
  Ferment: 'A long conversion held at temperature for as long as it takes. Mastery as something slow, that transforms the whole vessel and will not be hurried.'
};
w('## The Court', '',
  'Four ranks in each suit, in place of Page, Knight, Queen and King. They are',
  'people, or faces you are wearing.', '');
D.RANKS.slice(10).forEach((r, i) => {
  w(`### ${plain(r)}`, '', `*${D.TRAD_RANKS[10 + i]}*`, '', courtNotes[r] || '', '');
});

/* ---------- minors ---------- */
w('## The Minor Arcana', '');
for (const s of D.SUITS) {
  w(`### ${plain(s.name)}`, '', `*${plain(s.trad)} · ${s.element}*`, '');
  for (const c of D.DECK.filter(c => c.suit && c.suit.id === s.id)) {
    w(`**${plain(c.name)}** — *${plain(c.trad)}* — ${c.keys.map(plain).join(' · ')}  `,
      `Upright: ${plain(c.up)}  `, `Reversed: ${plain(c.rev)}`, '');
  }
}

/* ---------- spreads ---------- */
w('## Spreads', '',
  `${D.SPREADS.length} layouts, grouped by how much of a question you are asking.`, '');
for (const g of D.SPREAD_GROUPS) {
  w(`### ${g}`, '');
  for (const sp of D.SPREADS.filter(x => x.group === g)) {
    w(`**${plain(sp.name)}** — *${plain(sp.trad)}*`, '');
    sp.pos.forEach((p, i) => w(`${i + 1}. **${plain(p.t)}** — ${plain(p.d)}`));
    w('');
  }
}

/* ---------- colophon ---------- */
w('## Colophon', '',
  `The cards are ${D.CW} × ${D.CH} units, which is 7:12 — a 70 × 120mm card, the`,
  'proportion of a real tarot deck — printed with 3mm of bleed on every edge.', '',
  `One ink on one paper: **${D.PALETTE.ink}** bistre on **${D.PALETTE.paper}** laid rag,`,
  `with **${D.PALETTE.a1}** struck gold and **${D.PALETTE.a2}** vermilion as the only`,
  'accents. Nothing in the deck depends on emitted light: every effect is a flat',
  'shape or a drawn line, because printed ink emits nothing.', '',
  'Set in Bodoni Moda and EB Garamond.', '',
  'Each seed grows a *print run* — a strain name, a lot, a passage number, and',
  `between three and eight cards that came off the press off register. The`,
  'archetypes never move. The seed changes the paperwork and the faults, never',
  'what a card means.', '',
  '---', '',
  '*Generated from the deck itself by `scripts/make-guidebook.mjs`. Do not edit',
  'this file by hand: card facts live in `tarot.html`, the prose lives in the',
  'generator.*', '');

writeFileSync(join(ROOT, 'docs', 'guidebook.md'), out.join('\n'));
const words = out.join(' ').split(/\s+/).filter(Boolean).length;
console.log(`docs/guidebook.md — ${D.DECK.length} cards, ${D.SPREADS.length} spreads, ~${words} words`);
