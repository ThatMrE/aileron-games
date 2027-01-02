#!/usr/bin/env node
/* Print the art contract in two pieces instead of one.
 *
 * 73% of every card's prompt is byte-identical to every other card's: the
 * house style, the light rule, the palette discipline, the DNA handedness
 * procedure. Only the tail differs - this card's ground, halo and scene.
 * Pasting the shared 7k by hand 43 times is most of the work of a re-cut and
 * all of the risk, because a hand-pasted block is a block that can be pasted
 * wrong, or pasted stale after the contract changes underneath it.
 *
 * The split is computed, not hardcoded: it is the longest common prefix of all
 * 78 assembled prompts, so it cannot drift out of step with the contract. If a
 * future edit moves a clause out of the shared region the prefix simply gets
 * shorter, and --shared prints less, which is correct rather than wrong.
 *
 *   node scripts/contract.mjs --shared      the house block, once
 *   node scripts/contract.mjs M4            just M4's own part
 *   node scripts/contract.mjs --full M4     both, as the generator sees it
 *   node scripts/contract.mjs --sizes       what the split saves
 *
 * Whether the generator REMEMBERS the shared block between calls is a separate
 * question and depends on the endpoint: an image model is usually stateless per
 * prompt, in which case --shared is a clipboard convenience rather than a way
 * to send less. Check before relying on it to cut tokens.
 */
import { buildRecords } from './lib/deck.mjs';
import { promptFor } from './lib/prompt.mjs';

const { records } = buildRecords();
const prompts = new Map(records.map(r => [r.id, promptFor(r)]));

const lcp = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return a.slice(0, i); };
let shared = [...prompts.values()][0];
for (const p of prompts.values()) shared = lcp(shared, p);
/* Cut back to a sentence end, so the shared block never stops mid-clause. */
const cut = Math.max(shared.lastIndexOf('. '), shared.lastIndexOf('.'));
if (cut > 0) shared = shared.slice(0, cut + 1);

const args = process.argv.slice(2);
const want = args.filter(a => !a.startsWith('--'));
const tail = id => prompts.get(id).slice(shared.length).trim();

if (args.includes('--sizes')) {
  const lens = [...prompts.values()].map(p => p.length);
  const avg = Math.round(lens.reduce((a, b) => a + b, 0) / lens.length);
  console.log(`cards              ${prompts.size}`);
  console.log(`average prompt     ${avg} chars`);
  console.log(`shared block       ${shared.length} chars  (${(100 * shared.length / avg).toFixed(0)}% of a prompt)`);
  console.log(`per-card tail      ${avg - shared.length} chars average, ` +
    `longest ${Math.max(...[...prompts.keys()].map(id => tail(id).length))}`);
  console.log(`\npasting 43 cards whole:  ${(43 * avg / 1000).toFixed(0)}k chars`);
  console.log(`pasting shared once:     ${((shared.length + 43 * (avg - shared.length)) / 1000).toFixed(0)}k chars`);
  process.exit(0);
}
if (args.includes('--shared')) { console.log(shared); process.exit(0); }
if (!want.length) {
  console.error('usage: contract.mjs --shared | <id> | --full <id> | --sizes');
  process.exit(2);
}
for (const id of want) {
  if (!prompts.has(id)) { console.error(`no card "${id}"`); process.exit(2); }
  console.log(args.includes('--full') ? prompts.get(id) : tail(id));
}
