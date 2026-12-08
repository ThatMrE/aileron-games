#!/usr/bin/env node
/* Writes a plate book: all 78 cards as they actually render, each beside its
 * own description, in one page you can scroll end to end.
 *
 *   node scripts/render-deck.mjs <out.json>      (renders the faces)
 *   node scripts/make-plate-book.mjs <in.json> <out.html>
 *   node scripts/make-plate-book.mjs <in.json> --site <dir>
 *
 * --site writes a complete standalone Netlify site into <dir>: the page as
 * index.html plus its netlify.toml. It lives here rather than in the tree
 * because dist/ is gitignored, so a hand-made config beside the output would
 * be lost the first time the directory is cleaned - and then the next deploy
 * would quietly serve the whole repository instead of one page.
 *
 * To publish it, ask the Netlify MCP for a deploy command and run that command
 * from inside <dir>: it uploads the working directory, so the directory you
 * run it in is the site you get.
 *
 * Nothing about the deck is retyped. The faces come out of tarot.html through
 * a real browser, so what you see here is what the page draws, painted plates
 * included; the words come off the same card objects the guidebook reads.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [, , IN, ...rest] = process.argv;
const siteIdx = rest.indexOf('--site');
const SITE = siteIdx === -1 ? null : rest[siteIdx + 1];
const OUT = SITE ? null : rest[0];
if (!IN || (!OUT && !SITE)) {
  console.error('usage: make-plate-book.mjs <in.json> <out.html>\n' +
                '       make-plate-book.mjs <in.json> --site <dir>');
  process.exit(1);
}
const { cards, meta, painted } = JSON.parse(readFileSync(IN, 'utf8'));
const PAINTED = new Set(painted);

const esc = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYSEP = ' <span class="sep">∾</span> ';

/* One card: the plate, then everything the deck says about it. */
const entry = c => `
<article class="card" id="${c.id}">
  <figure class="plate${PAINTED.has(c.id) ? ' is-painted' : ''}">
    ${c.svg}
    <figcaption>${PAINTED.has(c.id) ? 'painted plate' : 'drawn'}</figcaption>
  </figure>
  <div class="text">
    <header>
      <p class="eyebrow">${c.arcana === 'major' ? esc(c.rn || '0') : esc(c.suit.name)}<span class="dot">·</span>${esc(c.trad)}</p>
      <h3>${c.name}</h3>
      <p class="keys">${c.keys.map(k => esc(k)).join(KEYSEP)}</p>
    </header>
    <dl>
      <dt>Upright</dt><dd>${c.up}</dd>
      <dt>Reversed</dt><dd>${c.rev}</dd>
    </dl>
  </div>
</article>`;

const majors = cards.filter(c => c.arcana === 'major');
const bySuit = meta.suits.map(s => ({ suit: s, cards: cards.filter(c => c.suit && c.suit.id === s.id) }));

const section = (id, kicker, title, blurb, list) => `
<section class="run" id="${id}">
  <div class="run-head">
    <p class="kicker">${esc(kicker)}</p>
    <h2>${esc(title)}</h2>
    <p class="blurb">${esc(blurb)}</p>
  </div>
  <div class="grid">${list.map(entry).join('')}</div>
</section>`;

const html = `<title>Wetware Arcana Plate Book</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<style>
/* Layout: a printer's plate book. One long run per arcana, each card a plate
   with its description set beside it. The deck's own two faces and inks. */
:root{
  --paper:#EFE7D7; --ink:#33241A; --gold:#8C5A1F; --ox:#7A2222; --wash:#4A6B5C;
  --board:#E2D6BE; --rule:rgba(51,36,26,.22); --muted:rgba(51,36,26,.62);
  --display:"Bodoni Moda",Didot,"Times New Roman",serif;
  --body:"EB Garamond",Garamond,Georgia,serif;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --paper:#17120E; --ink:#E8DCC6; --gold:#C89B52; --ox:#C96F60; --wash:#7FA896;
  --board:#0E0B08; --rule:rgba(232,220,198,.20); --muted:rgba(232,220,198,.60);
  color-scheme:dark;
}}
:root[data-theme="dark"]{
  --paper:#17120E; --ink:#E8DCC6; --gold:#C89B52; --ox:#C96F60; --wash:#7FA896;
  --board:#0E0B08; --rule:rgba(232,220,198,.20); --muted:rgba(232,220,198,.60);
  color-scheme:dark;
}
*{box-sizing:border-box}
body{background:var(--board);color:var(--ink);font-family:var(--body);
  font-size:17px;line-height:1.55;margin:0}
.wrap{max-width:1180px;margin:0 auto;
  padding-left:max(16px,env(safe-area-inset-left,0px));
  padding-right:max(16px,env(safe-area-inset-right,0px));
  padding-block:0}
h1,h2,h3{font-family:var(--display);font-weight:500;text-wrap:balance;margin:0}

/* masthead */
.mast{border-bottom:1px solid var(--rule);padding-block:3.2rem 2rem}
.mast h1{font-size:clamp(2.4rem,7vw,4.2rem);line-height:1.02;letter-spacing:-.015em}
.mast .sub{font-style:italic;color:var(--muted);font-size:1.15rem;margin:.5rem 0 0}
.facts{display:flex;flex-wrap:wrap;gap:.5rem 2.2rem;margin:1.6rem 0 0;padding:0;list-style:none}
.facts div{display:flex;flex-direction:column;gap:.1rem;min-width:0}
.facts dt{font-family:var(--display);font-size:.68rem;letter-spacing:.14em;
  text-transform:uppercase;color:var(--muted)}
.facts dd{margin:0;font-variant-numeric:tabular-nums;font-size:1.02rem}

/* sticky index */
nav{position:sticky;top:env(safe-area-inset-top,0px);z-index:10;
  background:var(--board);border-bottom:1px solid var(--rule)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);
  z-index:11;background:var(--board)}
nav .wrap{display:flex;gap:.2rem;overflow-x:auto;padding-block:.5rem;scrollbar-width:thin}
nav a{flex:0 0 auto;color:var(--muted);text-decoration:none;padding:.42rem .72rem;
  font-family:var(--display);font-size:.72rem;letter-spacing:.13em;text-transform:uppercase;
  border:1px solid transparent;border-radius:2px;white-space:nowrap}
nav a:hover,nav a:focus-visible{color:var(--ink);border-color:var(--rule)}

/* a run */
.run{padding-block:3.2rem 1rem;border-top:1px solid var(--rule)}
.run:first-of-type{border-top:0}
.run-head{max-width:62ch;margin-bottom:2.2rem}
.kicker{font-family:var(--display);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);margin:0 0 .5rem}
.run-head h2{font-size:clamp(1.7rem,3.6vw,2.5rem)}
.blurb{color:var(--muted);margin:.55rem 0 0;font-size:1.05rem}

.grid{display:grid;gap:2.6rem 2rem;grid-template-columns:repeat(auto-fill,minmax(310px,1fr))}
.card{display:grid;grid-template-columns:118px 1fr;gap:1.1rem;align-items:start;min-width:0;
  scroll-margin-top:5rem}
.plate{margin:0;min-width:0}
.plate svg{display:block;width:100%;height:auto;border:1px solid var(--rule);
  border-radius:1px;background:var(--paper)}
.plate figcaption{font-family:var(--display);font-size:.6rem;letter-spacing:.13em;
  text-transform:uppercase;color:var(--muted);margin-top:.45rem;text-align:center}
.plate.is-painted figcaption{color:var(--ox)}
.plate.is-painted svg{outline:1px solid var(--gold);outline-offset:2px}
.text{min-width:0}
.eyebrow{font-family:var(--display);font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;
  color:var(--muted);margin:0}
.dot{margin:0 .45em}
.text h3{font-size:1.5rem;line-height:1.1;margin:.18rem 0 .3rem}
.keys{margin:0 0 .7rem;color:var(--wash);font-style:italic;font-size:.97rem}
.sep{font-style:normal;color:var(--gold)}
dl{margin:0;display:grid;gap:.15rem}
dt{font-family:var(--display);font-size:.63rem;letter-spacing:.15em;text-transform:uppercase;
  color:var(--gold);margin-top:.5rem}
dt:first-child{margin-top:0}
dd{margin:0;font-size:.99rem;line-height:1.5}
dd:last-of-type{color:var(--muted)}

footer{border-top:1px solid var(--rule);padding-block:2.4rem 3.4rem;color:var(--muted);font-size:.95rem}
footer p{max-width:62ch;margin:0 0 .7rem}
@media (max-width:420px){
  .grid{grid-template-columns:1fr;gap:2.2rem}
  .card{grid-template-columns:96px 1fr;gap:.9rem}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>

<header class="mast"><div class="wrap">
  <h1>Wetware Arcana</h1>
  <p class="sub">All seventy-eight plates, and what each one says</p>
  <dl class="facts">
    <div><dt>Cards</dt><dd>${cards.length}</dd></div>
    <div><dt>Plate</dt><dd>${meta.CW} &times; ${meta.CH}</dd></div>
    <div><dt>Trim</dt><dd>70 &times; 120 mm</dd></div>
    <div><dt>Ink</dt><dd>${meta.palette.ink} on ${meta.palette.paper}</dd></div>
    <div><dt>Painted</dt><dd>${painted.length} of ${cards.length}</dd></div>
  </dl>
</div></header>

<nav><div class="wrap">
  <a href="#majors">Major Arcana</a>
  ${meta.suits.map(s => `<a href="#${s.id}">${esc(s.name)}</a>`).join('\n  ')}
</div></nav>

<main class="wrap">
${section('majors', `${majors.length} trumps`, 'The Major Arcana',
  'The structural cards. These are not about technique; they are about what the organism is for.',
  majors)}
${bySuit.map(({ suit, cards: cs }) => section(
  suit.id,
  `${cs.length} cards · ${suit.trad} · ${suit.element}`,
  suit.name,
  suit.blurb,
  cs)).join('')}
</main>

<footer><div class="wrap">
  <p>Every plate above is rendered by <code>tarot.html</code> itself, so this is
  what the deck actually draws rather than a mock-up of it.${painted.length === cards.length
    ? ' Every card carries painted artwork.'
    : ` ${painted.length} of the ${cards.length} carry painted artwork; the other ` +
      `${cards.length - painted.length} show the procedural art the page generates, ` +
      `and are marked <em>drawn</em>.`}</p>
  <p>Court ranks run ${meta.ranks.slice(10).join(', ')}. Card names, keywords and
  both meanings are read out of the deck at build time, never retyped.</p>
</div></footer>`;

const NETLIFY_TOML = `# Standalone plate book for Wetware Arcana: one page, no build step.
# Generated by scripts/make-plate-book.mjs --site. Do not edit by hand.
[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

# The page is regenerated from the deck, so never serve a stale copy.
[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
`;

const size = `${cards.length} plates, ${(html.length / 1048576).toFixed(2)} MB`;
if (SITE) {
  mkdirSync(SITE, { recursive: true });
  writeFileSync(join(SITE, 'index.html'), html);
  writeFileSync(join(SITE, 'netlify.toml'), NETLIFY_TOML);
  console.log(`${SITE}/ — index.html + netlify.toml — ${size}`);
  console.log('deploy: run the Netlify MCP deploy command from inside that directory');
} else {
  writeFileSync(OUT, html);
  console.log(`${OUT} — ${size}`);
}
