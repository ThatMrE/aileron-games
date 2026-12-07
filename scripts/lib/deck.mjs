/* Single source of truth for the 78 cards.
   Pulls the deck definition straight out of tarot.html (so card names, suits
   and ids can never drift from the app). Prompts are not here: they are built
   from the art contract by scripts/lib/prompt.mjs. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Evaluate the deck-defining prefix of tarot.html's script and return DECK. */
export function loadDeck() {
  const html = readFileSync(join(ROOT, 'tarot.html'), 'utf8');
  // several <script> blocks exist (the head's embed-mode sniffer is first);
  // take the one that actually defines the deck
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const script = blocks.find(b => b.includes('const MAJORS') && b.includes('function buildDeck'));
  if (!script) throw new Error('tarot.html: deck-defining <script> block not found');
  // everything up to the SPREADS section is pure data + pure functions
  const marker = '/* ============================================================\n   SPREADS';
  const idx = script.indexOf(marker);
  if (idx < 0) throw new Error('tarot.html: SPREADS marker not found — deck extraction needs updating');
  const core = script.slice(0, idx);
  const fn = new Function(core + '\n return { DECK, SUITS, MAJORS };');
  return fn();
}

/* loadPrompts() used to live here. It read docs/tarot-art-prompts.md — the
 * hand-written Midjourney prompts from November, still asking for --ar 2:3 and
 * --ar 17:20 — and hung the result on every record as `prompt`. gen-art.mjs
 * then generated the deck from those, while the real art direction sat in
 * recraft-scenes.mjs and could only reach a card if a person copied it by hand.
 * That is why the deck had more than one hand. Prompts are built in
 * scripts/lib/prompt.mjs now, from the contract, for everyone.
 */

/** The 78 records the generator works from. */
export function buildRecords() {
  const { DECK } = loadDeck();
  const records = DECK.map(c => {
    const name = String(c.name).replace(/&#8209;/g, '-').replace(/&amp;/g, '&');
    return {
      id: c.id,
      name,
      trad: String(c.trad),
      arcana: c.arcana,
      suit: c.suit ? c.suit.name : null,
      element: c.suit ? c.suit.element : null,
      rank: c.rank || null,
      rn: c.rn || null
    };
  });
  return { records };
}
