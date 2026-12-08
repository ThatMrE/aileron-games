/* Does everything in this repo still describe the deck that is actually here?
 *
 * Written because the answer kept being no. tarot.html is the deck; every
 * other file is a description of it, and descriptions rot. Already found this
 * way: PRODUCT.md carrying suits through two renames and courts through two
 * more; the page's own opening paragraph naming suits replaced months earlier;
 * DESIGN.md's card-plate token saying height 520 twelve lines above its own
 * rule saying 549; DESIGN.md documenting eight print runs under the rule that
 * deleted them; four prompt packs with four different art directions.
 *
 * So: read the facts out of tarot.html, then check every claim about them.
 *
 * What it does not catch, tested by injecting known drift into PRODUCT.md and
 * seeing what came back. It found the retired ratio, the old plate size and all
 * three dead suit names. It missed "the court runs Aliquot, Kinesis and Quorum"
 * - a list of three where there are four - because the list check is per file,
 * and the file named Ferment elsewhere. Going per paragraph would flag every
 * passage that legitimately discusses one suit, so the gap stands and is
 * written down here instead. A partial list is still how a rename half-lands.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { buildRecords, loadDeck } from './lib/deck.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => existsSync(join(ROOT, f)) ? readFileSync(join(ROOT, f), 'utf8') : null;
const html = read('tarot.html');

/* ---- the facts, taken from the deck itself ---- */
const num = (re, what) => {
  const m = html.match(re);
  if (!m) throw new Error(`could not read ${what} out of tarot.html`);
  return m[1];
};
const FACT = {
  CW: num(/const CW = (\d+)/, 'CW'),
  CH: num(/CH = (\d+)/, 'CH'),
  paper: num(/paper:\s*'(#[0-9A-Fa-f]{6})'/, 'paper'),
  ink: num(/ink:\s*'(#[0-9A-Fa-f]{6})'/, 'ink'),
};
const { records } = buildRecords();
const { SUITS, MAJORS } = loadDeck();
const suitNames = SUITS.map(s => s.name);
const ranks = [...new Set(records.filter(r => r.rank).map(r => r.rank))];
const courts = ranks.slice(-4);

/* ---- claims that must not appear anywhere ---- */
/* index.html is in here because it is the page that describes the deck to
   people who have not opened it yet: it had been naming three suits the deck
   does not have, and nothing was checking it. */
const DOCS = ['DESIGN.md', 'PRODUCT.md', 'README.md', 'docs/guidebook.md',
  'docs/tarot-design.md', 'docs/tarot-recraft-pack.md', 'docs/tarot-gemini-pack.md',
  'docs/tarot-grok-pack.md', 'tarot.html', 'index.html'].filter(f => read(f));

const RETIRED = [
  ['17:20',            'the old art-window ratio; it is 4:5'],
  ['--ar 2:3',         'the old Midjourney card ratio'],
  ['Pentacles',        'this deck uses Coins'],
  ['risograph',        'the screenprint direction the contract replaced'],
  ['registration drift','ditto'],
  ['height: "520"',    'the pre-7:12 plate height'],
  ['320 × 520',        'ditto'],
  ['320x520',          'ditto'],
];
/* Suits and court ranks the deck used to have and no longer does. Unsequenced
   is NOT here: it is the current M0, and listing it was this audit's own first
   false positive. The rule is that a name earns a place here by being gone. */
const OLD_NAMES = ['Cultures', 'Organs', 'Nucleases', 'Vectors', 'Specimens', 'Kit '];


/* ---- assertion vs narration ----
 *
 * This repository explains its own changes, on purpose, so the retired facts
 * are quoted all over it: DESIGN.md's One Hand Rule names the risograph
 * direction it replaced, and tarot.html's comments say the plate was 320 x 520
 * for a long time. Those are the opposite of drift - they are the record of
 * fixing it. A fact is only a problem when a file still asserts it, so look at
 * the sentence around the match and let a past-tense marker clear it.
 */
const PAST = /\b(used to|was|were|had been|no longer|until|previously|the old|old\b|replaced|retired|historical|ditto|instead of|rather than|before this|that is why|which is why|former|once|forbids|forbade|removed|deleted|dropped|withdrawn|gone)\b/i;
/* "the plate is 320 x 549, not 320 x 520" is a correction, not a claim. */
const CORRECTED = /\bnot\s*$/i;
const asserts = (text, needle) => {
  let i = text.indexOf(needle), live = false;
  while (i !== -1) {
    const around = text.slice(Math.max(0, i - 260), i + needle.length + 160);
    const just = text.slice(Math.max(0, i - 24), i);
    if (!PAST.test(around) && !CORRECTED.test(just)) live = true;
    i = text.indexOf(needle, i + 1);
  }
  return live;
};

let problems = 0;
const flag = (file, msg) => { problems++; console.log(`  ${file}: ${msg}`); };

console.log('facts from tarot.html');
console.log(`  plate ${FACT.CW} x ${FACT.CH}   ink ${FACT.ink} on ${FACT.paper}`);
console.log(`  suits ${suitNames.join(', ')}`);
console.log(`  courts ${courts.join(', ')}`);
console.log(`  ${records.length} cards, ${MAJORS.length} majors\n`);

console.log('retired language');
for (const f of DOCS) {
  const t = read(f);
  const body = f === 'docs/tarot-art-prompts.md' ? '' : t;
  for (const [needle, why] of RETIRED)
    if (asserts(body, needle)) flag(f, `asserts "${needle}" — ${why}`);
}
if (!problems) console.log('  none');

console.log('\nplate size claims');
let sized = 0;
for (const f of DOCS) {
  const t = read(f);
  for (const m of t.matchAll(/(\d{3})\s*[x×]\s*(\d{3})/g)) {
    const [whole, w, h] = m;
    if (w === FACT.CW && h === FACT.CH) { sized++; continue; }
    if (w !== FACT.CW) continue;
    const around = t.slice(Math.max(0, m.index - 260), m.index + whole.length + 160);
    const just = t.slice(Math.max(0, m.index - 24), m.index);
    if (!PAST.test(around) && !CORRECTED.test(just))
      flag(f, `asserts "${whole}" but the plate is ${FACT.CW}x${FACT.CH}`);
  }
}
console.log(`  ${sized} correct mention(s) of ${FACT.CW}x${FACT.CH}`);

console.log('\npalette claims');
for (const f of DOCS) {
  const t = read(f).toUpperCase();
  for (const m of t.matchAll(/#[0-9A-F]{6}/g)) {
    const hex = m[0];
    if (['#EFE7D7', '#33241A'].includes(hex)) continue;
    // a doc may quote other hexes legitimately; only flag ones claiming to be THE pair
  }
}
/* A doc that does not state the palette is not wrong; one that states a
   different palette is. So check only the docs that claim to carry it. */
for (const f of ['DESIGN.md'].filter(read)) {
  const t = read(f).toUpperCase();
  if (!t.includes(FACT.paper.toUpperCase())) flag(f, `never names the paper ${FACT.paper}`);
  if (!t.includes(FACT.ink.toUpperCase())) flag(f, `never names the ink ${FACT.ink}`);
}
console.log('  checked DESIGN.md against ' + FACT.ink + ' on ' + FACT.paper);

console.log('\nnames the deck no longer uses');
for (const f of DOCS) {
  const t = read(f);
  for (const old of OLD_NAMES) {
    if (!asserts(t, old)) continue;
    if (suitNames.some(s => s.includes(old.trim()))) continue;
    if (courts.some(c => c.includes(old.trim()))) continue;
    flag(f, `still says "${old.trim()}"`);
  }
}

/* A doc that lists the suits or the courts must list the right ones. Silence
   is fine; a partial or mixed list is the failure mode that bit PRODUCT.md,
   which named two current suits and two that had been gone for two renames. */
console.log('\nsuit and court lists, where a doc states them');
for (const f of DOCS) {
  const t = read(f);
  const haveSuit = suitNames.filter(x => t.includes(x));
  if (haveSuit.length && haveSuit.length < suitNames.length)
    flag(f, `lists only ${haveSuit.join(', ')} of the four suits — a partial list is how a rename half-lands`);
  const haveCourt = courts.filter(c => t.includes(c));
  if (haveCourt.length && haveCourt.length < courts.length)
    flag(f, `lists only ${haveCourt.join(', ')} of the four court ranks`);
}

console.log('\nevery major, as the guidebook states it');
const gb = read('docs/guidebook.md');
if (gb) {
  const absent = records.filter(r => r.arcana === 'major' && !gb.includes(r.name));
  if (absent.length) flag('docs/guidebook.md', `missing: ${absent.map(r => r.name).join(', ')}`);
  else console.log(`  all ${MAJORS.length} present`);
}

console.log(`\n${problems ? problems + ' inconsistency(ies)' : 'consistent'}`);
process.exit(problems ? 1 : 0);
