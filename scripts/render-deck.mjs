#!/usr/bin/env node
/* Render every card face out of tarot.html through a real browser, with the
 * painted plates in place, and write them with their text as one JSON file.
 *
 *   node scripts/render-deck.mjs dist/deck.json
 *   node scripts/make-plate-book.mjs dist/deck.json dist/plate-book.html
 *
 * The faces come from renderCard() itself rather than a reimplementation, so
 * the plate book cannot drift from the deck the way every hand-written
 * description in this repository already has.
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/')('playwright');
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

/* Wide enough to stay sharp at 2x on the largest size the book shows. */
const VIEW_W = 440;
import { join } from 'node:path';

import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.argv[2];
if (!OUT) { console.error('usage: render-deck.mjs <out.json>'); process.exit(1); }
const man = JSON.parse(readFileSync(join(ROOT, 'assets/tarot/art-manifest.json'), 'utf8'));

// the painted plates, as data URIs, since the page cannot fetch file://
/* ART.cards is the manifest's own object keyed by card id - renderCard does
   ART.cards[card.id] - so pass it through as an object, not a list of ids. */
const art = { cards: {}, base: 'assets/tarot/', data: {} };
for (const [id, rec] of Object.entries(man.cards)) {
  const p = join(ROOT, 'assets/tarot', rec.file);
  if (!existsSync(p)) continue;
  art.cards[id] = rec;
  /* The plates are stored at print resolution, 1024x1280 for 431 DPI across a
     60mm window. The plate book shows them about 120px wide, so embedding them
     whole oversamples by eight and would push the page past the 16MB an
     artifact may carry. Downsample for viewing; assets/ keeps the print file. */
  const small = execFileSync('convert',
    [p, '-resize', `${VIEW_W}x`, '-quality', '80', 'WEBP:-'], { maxBuffer: 1 << 28 });
  art.data[id] = 'data:image/webp;base64,' + small.toString('base64');
}

const b = await chromium.launch();
const pg = await b.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(e.message));
await pg.route('**/assets/fonts/*.woff2', route => {
  const f = route.request().url().split('/').pop();
  const p = join(ROOT, 'assets/fonts', f);
  return existsSync(p)
    ? route.fulfill({ body: readFileSync(p), contentType: 'font/woff2' })
    : route.abort();
});
await pg.setContent(readFileSync(join(ROOT, 'tarot.html'), 'utf8'), { waitUntil: 'networkidle' });
/* ART is a top-level `const`, so it is a lexical binding and NOT a property
   of window: assigning window.ART makes a second object the page never reads.
   Mutate the real one instead. */
const injected = await pg.evaluate(a => {
  Object.assign(ART.cards, a.cards);
  Object.assign(ART.data, a.data);
  return Object.keys(ART.cards).length;
}, art);
if (injected !== Object.keys(art.cards).length) throw new Error('art injection did not take');

const cards = await pg.evaluate(() => DECK.map(c => ({
  id: c.id, arcana: c.arcana, idx: c.idx, rn: c.rn, name: c.name, trad: c.trad,
  keys: c.keys, up: c.up, rev: c.rev,
  suit: c.suit ? { id: c.suit.id, name: c.suit.name, trad: c.suit.trad,
                   element: c.suit.element, blurb: c.suit.blurb } : null,
  rank: c.rank,
  svg: renderCard(c, state.strain)
})));
const meta = await pg.evaluate(() => ({
  suits: SUITS.map(s => ({ id: s.id, name: s.name, trad: s.trad, element: s.element, blurb: s.blurb })),
  ranks: RANKS, CW, CH, palette: PALETTE
}));
await b.close();
if (errs.length) { console.error('page errors:\n ' + errs.join('\n ')); process.exit(1); }
writeFileSync(OUT, JSON.stringify({ cards, meta, painted: Object.keys(art.cards) }));
console.log(`${cards.length} cards rendered | painted: ${Object.keys(art.cards).join(', ') || 'none'} | ${(JSON.stringify(cards).length/1048576).toFixed(2)} MB`);
