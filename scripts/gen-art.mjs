#!/usr/bin/env node
/* Wetware Arcana — card art generator.
 *
 *   node scripts/gen-art.mjs models              list image-capable models
 *   node scripts/gen-art.mjs status              what is generated vs missing
 *   node scripts/gen-art.mjs one M13 [opts]      generate a single card
 *   node scripts/gen-art.mjs all [opts]          generate every missing card
 *   node scripts/gen-art.mjs sync                fold the art into the service worker
 *
 * Options:
 *   --model <id>     override the model (default: $GEMINI_MODEL or the built-in)
 *   --ref <file>     style-key image sent as a reference with every request,
 *                    so all 78 cards read as one deck (Midjourney's --sref)
 *   --only <prefix>  limit to ids starting with this, e.g. --only M
 *   --force          regenerate even if the card already has art
 *   --dry            print what would be requested, call nothing
 *
 * The key is read from GEMINI_API_KEY, or injected by the session proxy.
 * Nothing here runs in the browser: this is a build-time step that writes
 * assets/tarot/<id>.webp + art-manifest.json, which tarot.html picks up.
 *
 * To make the deck read as one hand:
 *
 *   node scripts/gen-art.mjs all --ref assets/tarot/M1.webp
 *   node scripts/check-art-style.mjs
 *
 * --ref is the deck's style key: an existing plate the deck already agrees
 * with, sent alongside every prompt. M1 is the current key because it measures
 * 0.0% off-palette. The second command is not optional — it measures every
 * plate against the palette its own card specifies and exits non-zero on
 * drift, which is how M16 was caught after two people looked at it and could
 * only say it felt different.
 *
 * Prompts come from scripts/lib/prompt.mjs, which builds them from the one
 * contract. This script used to generate from docs/tarot-art-prompts.md
 * instead, which is why the deck had two hands.
 */
import { buildRecords } from './lib/deck.mjs';
import { promptFor, assertScenesCover } from './lib/prompt.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT  = join(ROOT, 'assets', 'tarot');
const MANIFEST = join(OUT, 'art-manifest.json');
const HOST = 'https://generativelanguage.googleapis.com/v1beta';
const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-3-pro-image';

// The art window in tarot.html is 272x320. Generate larger, then fit to 17:20.
const ART_W = 816, ART_H = 960;

const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (name, fallback = null) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 ? (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true) : fallback;
};
const has = (name) => argv.includes('--' + name);

function apiKey() {
  const k = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!k) {
    console.error('No GEMINI_API_KEY in the environment.');
    console.error('Either export it, or save it on this environment as a network secret');
    console.error('for generativelanguage.googleapis.com under header x-goog-api-key.');
    console.error('(A proxy-injected key works too — rerun and this check is skipped if set.)');
  }
  return k;
}

async function api(path, init = {}) {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const headers = { 'content-type': 'application/json', ...(init.headers || {}) };
  if (key) headers['x-goog-api-key'] = key;      // proxy injects it when unset
  const res = await fetch(HOST + path, { ...init, headers });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* keep raw */ }
  if (!res.ok) {
    const msg = json?.error?.message || text.slice(0, 400);
    throw new Error(`HTTP ${res.status} from Gemini — ${msg}`);
  }
  return json;
}

function loadManifest() {
  if (!existsSync(MANIFEST)) return { model: null, styleRef: null, cards: {} };
  return JSON.parse(readFileSync(MANIFEST, 'utf8'));
}
function saveManifest(m) {
  mkdirSync(OUT, { recursive: true });
  m.updated = new Date().toISOString();
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n');
}
const promptHash = (p) => 'sha256:' + createHash('sha256').update(p).digest('hex').slice(0, 16);

/* ---------- commands ---------- */

async function cmdModels() {
  const j = await api('/models');
  const all = j.models || [];
  const img = all.filter(m =>
    /image/i.test(m.name) ||
    (m.supportedGenerationMethods || []).some(s => /image/i.test(s)));
  console.log(`${all.length} models visible to this key; image-capable candidates:\n`);
  for (const m of (img.length ? img : all)) {
    console.log(`  ${m.name.replace('models/', '').padEnd(40)} ${(m.description || '').slice(0, 70)}`);
  }
  if (!img.length) console.log('\n(no model advertised an image method — check the full list above)');
}

function cmdStatus() {
  const { records } = buildRecords();
  assertScenesCover(records);
  const man = loadManifest();
  const done = records.filter(r => man.cards[r.id]);
  console.log(`art generated: ${done.length}/78    model: ${man.model || '—'}    styleRef: ${man.styleRef || '—'}`);
  const missing = records.filter(r => !man.cards[r.id]).map(r => r.id);
  if (missing.length) console.log(`missing (${missing.length}): ${missing.join(' ')}`);
}

/** Ask Gemini for one image; returns a Buffer of the raw bytes. */
async function generate(record, { model, refB64 }) {
  const parts = [{
    text:
      promptFor(record) +
      '\n\nComposition: this is the interior artwork of a tarot card, not the whole card. ' +
      'Fill the frame edge to edge, portrait orientation. Do not draw a card border, ' +
      'title plate, caption or any lettering.'
  }];
  if (refB64) {
    parts.push({ inline_data: { mime_type: 'image/png', data: refB64 } });
    parts.push({ text:
      'The second image is the style key for this deck. Match its palette, line weight, ' +
      'contour weight, surface texture, flatness and rendering exactly, so the two plates ' +
      'read as painted by one hand on the same day. Take NOTHING else from it: the ' +
      'composition, the figures, the objects and the scene come only from the text above. ' +
      'Same deck, same hand, a different card.' });
  }
  const body = {
    contents: [{ role: 'user', parts }],
    generationConfig: { responseModalities: ['IMAGE'] }
  };
  const j = await api(`/models/${model}:generateContent`, { method: 'POST', body: JSON.stringify(body) });
  const cand = j.candidates?.[0];
  const inline = cand?.content?.parts?.find(p => p.inline_data || p.inlineData);
  const data = inline?.inline_data?.data || inline?.inlineData?.data;
  if (!data) {
    const why = cand?.finishReason || JSON.stringify(j).slice(0, 300);
    throw new Error(`no image in response (finishReason: ${why})`);
  }
  return Buffer.from(data, 'base64');
}

/** Fit to the card's 17:20 art window and write webp. */
function fit(buf, outPath) {
  const tmp = outPath + '.src';
  writeFileSync(tmp, buf);
  execFileSync('convert', [
    tmp,
    '-resize', `${ART_W}x${ART_H}^`,
    '-gravity', 'center',
    '-extent', `${ART_W}x${ART_H}`,
    '-quality', '88',
    outPath
  ]);
  rmSync(tmp, { force: true });
}

/** Fold the generated art into the service worker so installed/offline
 *  copies get the painted deck too, and bump the cache version. */
function cmdSync() {
  const man = loadManifest();
  const files = Object.values(man.cards).map(c => `  '/assets/tarot/${c.file}'`);
  const swPath = join(ROOT, 'tarot-sw.js');
  let sw = readFileSync(swPath, 'utf8');

  const list = [
    "  '/tarot.html'", "  '/tarot.webmanifest'",
    "  '/icons/tarot-192.png'", "  '/icons/tarot-512.png'",
    "  '/icons/tarot-192-maskable.png'", "  '/icons/tarot-512-maskable.png'",
    "  '/icons/tarot-apple-touch.png'", "  '/icons/tarot-favicon-32.png'",
    // The deck's lettering is self-hosted, so it is part of the app shell.
    // Left out, an offline reading falls back to Georgia and the plates stop
    // being plates.
    "  '/assets/fonts/bodoni-moda-latin.woff2'", "  '/assets/fonts/bodoni-moda-latin-ext.woff2'",
    "  '/assets/fonts/eb-garamond-latin.woff2'", "  '/assets/fonts/eb-garamond-latin-ext.woff2'",
    // Greek for the lot codes; lazy-s is one glyph, the U+223E that parts
    // every card's keywords. Left out, an offline reading loses them.
    "  '/assets/fonts/eb-garamond-greek.woff2'", "  '/assets/fonts/lazy-s.woff2'"
  ];
  /* The manifest goes in the shell - it is a few hundred bytes and the page
     needs it to know which cards are painted. The plates themselves do NOT.
     They are stored at print resolution now, 431 DPI, and precaching all of
     them meant every first visit pulled 12MB before the page would work.
     addAll is atomic too, so one failed plate out of sixty and the worker
     never installs at all. The fetch handler already caches same-origin
     responses first-hit, so a plate is cached the first time it is actually
     looked at, which is a handful per reading rather than all 78. */
  if (files.length) list.push("  '/assets/tarot/art-manifest.json'");
  const artBytes = Object.values(man.cards).reduce((n, c) => {
    const f = join(OUT, c.file);
    return n + (existsSync(f) ? statSync(f).size : 0);
  }, 0);

  sw = sw.replace(/const PRECACHE = \[[\s\S]*?\n\];/,
    'const PRECACHE = [\n' + list.join(',\n') + '\n];');

  const v = sw.match(/const CACHE_VERSION = 'tarot-v(\d+)'/);
  const next = v ? Number(v[1]) + 1 : 1;
  sw = sw.replace(/const CACHE_VERSION = 'tarot-v\d+'/, `const CACHE_VERSION = 'tarot-v${next}'`);

  writeFileSync(swPath, sw);
  console.log(`tarot-sw.js: ${list.length} precache entries, cache bumped to tarot-v${next}`);
  console.log(`  ${files.length} plates (${(artBytes / 1048576).toFixed(1)}MB) cache on first view, not on install`);
}

async function cmdGenerate(ids) {
  const model = opt('model', DEFAULT_MODEL);
  const refFile = opt('ref');
  const dry = has('dry');
  if (!dry && !apiKey() && !process.env.HTTPS_PROXY) process.exit(1);

  /* The style key is whichever finished plate the deck already agrees with:
     --ref assets/tarot/M1.webp. It is converted to PNG here rather than kept
     as a second copy on disk, so the key cannot drift from the plate it is. */
  let refB64 = null;
  if (refFile && refFile !== true) {
    const src = join(ROOT, refFile);
    if (!existsSync(src)) throw new Error(`style reference not found: ${refFile}`);
    const png = /\.png$/i.test(src)
      ? readFileSync(src)
      : execFileSync('convert', [src, 'PNG:-'], { maxBuffer: 1 << 28 });
    refB64 = png.toString('base64');
    console.log(`style key: ${refFile} (${(refB64.length / 1366).toFixed(0)} KB)`);
  }

  const { records } = buildRecords();
  assertScenesCover(records);
  const man = loadManifest();
  const only = opt('only');
  let todo = records.filter(r => ids ? ids.includes(r.id) : true);
  if (only && only !== true) todo = todo.filter(r => r.id.startsWith(only));
  if (!has('force') && !ids) todo = todo.filter(r => !man.cards[r.id]);

  console.log(`model: ${model}   cards to generate: ${todo.length}\n`);
  mkdirSync(OUT, { recursive: true });

  let ok = 0, failed = [];
  for (const [i, r] of todo.entries()) {
    const tag = `[${i + 1}/${todo.length}] ${r.id.padEnd(4)} ${r.name}`;
    if (dry) { console.log(`${tag}\n      ${promptFor(r).slice(0, 110)}...`); continue; }
    try {
      const buf = await generate(r, { model, refB64 });
      const file = `${r.id}.webp`;
      fit(buf, join(OUT, file));
      man.cards[r.id] = {
        file, name: r.name, promptHash: promptHash(promptFor(r)),
        w: ART_W, h: ART_H, at: new Date().toISOString()
      };
      man.model = model;
      if (refFile && refFile !== true) man.styleRef = refFile;
      saveManifest(man);                      // checkpoint after every card
      ok++;
      console.log(`${tag}  ✓`);
    } catch (e) {
      failed.push(r.id);
      console.log(`${tag}  ✗ ${e.message}`);
    }
  }
  if (!dry) {
    console.log(`\ngenerated ${ok}, failed ${failed.length}${failed.length ? ': ' + failed.join(' ') : ''}`);
    console.log(`manifest: assets/tarot/art-manifest.json`);
  }
}

/* ---------- dispatch ---------- */
try {
  if (cmd === 'models') await cmdModels();
  else if (cmd === 'status') cmdStatus();
  else if (cmd === 'sync') cmdSync();
  else if (cmd === 'one') await cmdGenerate([argv[1]]);
  else if (cmd === 'all') await cmdGenerate(null);
  else {
    console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8')
      .split('\n').filter(l => l.startsWith(' *') || l.startsWith('/*'))
      .join('\n').replace(/^[/ ]\*ic?/gm, '').replace(/^ \*/gm, ''));
  }
} catch (e) {
  console.error('\n' + e.message);
  process.exit(1);
}
