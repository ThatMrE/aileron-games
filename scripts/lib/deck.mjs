/* Single source of truth for the 78 cards.
   Pulls the deck definition straight out of tarot.html (so card names, suits
   and ids can never drift from the app) and joins it to the hand-written
   prompts in docs/tarot-art-prompts.md. */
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

/** Parse docs/tarot-art-prompts.md into { cardName -> prompt }. */
export function loadPrompts() {
  const md = readFileSync(join(ROOT, 'docs', 'tarot-art-prompts.md'), 'utf8');
  const out = new Map();
  // **0 · The Unsequenced** *(The Fool)*   /   **Ace of Plasmids**
  const re = /^\*\*(.+?)\*\*[^\n]*\n```\n(Biopunk[\s\S]*?)\n```/gm;
  let m;
  while ((m = re.exec(md)) !== null) {
    let label = m[1].replace(/^[IVXLC\d]+\s*·\s*/, '').trim();  // drop "XII · "
    out.set(label, m[2].trim());
  }
  return out;
}

/** The 78 records the generator works from. */
export function buildRecords() {
  const { DECK } = loadDeck();
  const prompts = loadPrompts();
  const unmatched = [];
  const records = DECK.map(c => {
    const name = String(c.name).replace(/&#8209;/g, '-').replace(/&amp;/g, '&');
    const prompt = prompts.get(name);
    if (!prompt) unmatched.push(name);
    return {
      id: c.id,
      name,
      trad: String(c.trad),
      arcana: c.arcana,
      suit: c.suit ? c.suit.name : null,
      element: c.suit ? c.suit.element : null,
      rank: c.rank || null,
      rn: c.rn || null,
      prompt: prompt || null
    };
  });
  return { records, unmatched, promptCount: prompts.size };
}
