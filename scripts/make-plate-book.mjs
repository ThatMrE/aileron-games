#!/usr/bin/env node
/* Writes a plate book: all 78 cards as they actually render, each beside its
 * own description, in one page you can scroll end to end.
 *
 *   node scripts/render-deck.mjs <out.json>      (renders the faces)
 *   node scripts/make-plate-book.mjs <in.json> <out.html>
 *   node scripts/make-plate-book.mjs <in.json> --site <dir>
 *
 * By default each plate is inlined in the page as a base64 data URI, which
 * makes one self-contained 6MB file. --plates <dir> --plate-url <base> writes
 * the plates out as .webp files instead and points the page at them, which is
 * what a page served from a real site wants: the HTML drops to about 2MB of
 * SVG that gzips well, and each plate is then a separately cacheable file the
 * browser can skip while it is off screen. --home <url> adds a back link.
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
const flag = n => { const i = rest.indexOf(n); return i === -1 ? null : rest[i + 1] || null; };
const SITE = flag('--site');
const PLATES = flag('--plates');
const PLATE_URL = flag('--plate-url');
const HOME = flag('--home');
const OUT = SITE ? null : (rest[0] && !rest[0].startsWith('--') ? rest[0] : null);
if (!IN || (!OUT && !SITE)) {
  console.error('usage: make-plate-book.mjs <in.json> <out.html>\n' +
                '       make-plate-book.mjs <in.json> --site <dir>\n' +
                '       ... [--plates <dir> --plate-url <base>] [--home <url>]');
  process.exit(1);
}
/* Writing the plates out without saying where the page should look for them
   would silently produce a page with 78 broken images, so require both. */
if (!!PLATES !== !!PLATE_URL) {
  console.error('--plates and --plate-url go together: one names the directory to\n' +
                'write the .webp files into, the other the URL base the page uses.');
  process.exit(1);
}
const { cards, meta, painted } = JSON.parse(readFileSync(IN, 'utf8'));
const PAINTED = new Set(painted);

const esc = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYSEP = ' <span class="sep">∾</span> ';

/* The painted plate arrives inside the card's SVG as a data URI, because the
   browser that rendered the face could not fetch file:// . With --plates we
   decode it back to a file and point the SVG at that instead. A card with no
   painted plate has no data URI and passes through untouched. */
const PLATE_RE = /href="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/;
const plateBase = PLATE_URL ? PLATE_URL.replace(/\/+$/, '') : null;
const plateFiles = [];
let plateBytes = 0;
if (PLATES) mkdirSync(PLATES, { recursive: true });

/* An SVG <image> has no loading="lazy", and content-visibility does not hold
   its fetch back either - measured: all 78 plates were requested on load. So
   the ones past the first screen carry the URL in data-href and a small
   observer promotes it as they come into view. The first EAGER cards keep a
   real href so the page is complete the moment it paints, and so that a reader
   with no JavaScript still sees plates rather than an empty grid. */
const EAGER = 12;
let seen = 0;
function plateOf(c) {
  if (!PLATES) return c.svg;
  const m = c.svg.match(PLATE_RE);
  if (!m) return c.svg;
  const buf = Buffer.from(m[1], 'base64');
  const file = `${c.id}.webp`;
  writeFileSync(join(PLATES, file), buf);
  plateFiles.push(file);
  plateBytes += buf.length;
  const url = `${plateBase}/${file}`;
  const attr = seen++ < EAGER ? `href="${url}"` : `data-href="${url}"`;
  return c.svg.replace(PLATE_RE, attr);
}

/* One card: the plate, then everything the deck says about it. */
const entry = c => `
<article class="card" id="${c.id}">
  <figure class="plate${PAINTED.has(c.id) ? ' is-painted' : ''}">
    ${plateOf(c)}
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

const DESC = `All ${cards.length} cards of the Wetware Arcana biopunk tarot deck, `
  + `each plate beside its own upright and reversed meanings.`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Wetware Arcana Plate Book</title>
<meta name="description" content="${esc(DESC)}">
<meta property="og:type" content="website">
<meta property="og:title" content="Wetware Arcana Plate Book">
<meta property="og:description" content="${esc(DESC)}">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<style>
/* Layout: a printer's plate book. One long run per arcana, each card a plate
   with its description set beside it. The deck's own two faces and inks. */
:root{
  --paper:#EFE7D7; --ink:#33241A; --gold:#744B1A; --ox:#7A2222; --wash:#4A6B5C;
  /* .62 composited to 3.75:1 on the board, under AA for body text, and the
     reversed meaning on every card is set in it. .72 clears 4.5 and still
     reads as the quieter of the two voices. Dark mode's .60 already
     measures 5.97:1 on #0E0B08 and is left alone. */
  --board:#E2D6BE; --rule:rgba(51,36,26,.22); --muted:rgba(51,36,26,.72);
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
.facts dt{font-family:var(--display);font-size:.72rem;letter-spacing:.14em;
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
  scroll-margin-top:5rem;
  /* 78 plates on one page: skip laying out and painting the ones off screen.
     The placeholder height keeps the scrollbar honest while they are skipped. */
  content-visibility:auto;contain-intrinsic-size:auto 230px}
.plate{margin:0;min-width:0}
.plate svg{display:block;width:100%;height:auto;border:1px solid var(--rule);
  border-radius:1px;background:var(--paper)}
.plate figcaption{font-family:var(--display);font-size:.72rem;letter-spacing:.13em;
  text-transform:uppercase;color:var(--muted);margin-top:.45rem;text-align:center}
.plate.is-painted figcaption{color:var(--ox)}
.plate.is-painted svg{outline:1px solid var(--gold);outline-offset:2px}
.text{min-width:0}
.eyebrow{font-family:var(--display);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;
  color:var(--muted);margin:0}
.dot{margin:0 .45em}
.text h3{font-size:1.5rem;line-height:1.1;margin:.18rem 0 .3rem}
.keys{margin:0 0 .7rem;color:var(--wash);font-style:italic;font-size:.97rem}
.sep{font-style:normal;color:var(--gold)}
dl{margin:0;display:grid;gap:.15rem}
dt{font-family:var(--display);font-size:.72rem;letter-spacing:.15em;text-transform:uppercase;
  color:var(--gold);margin-top:.5rem}
dt:first-child{margin-top:0}
dd{margin:0;font-size:.99rem;line-height:1.5}
dd:last-of-type{color:var(--muted)}

.nojs{border:1px solid var(--rule);padding:.85rem 1.05rem;margin:1.3rem 0 0;
  color:var(--muted);font-size:.95rem;max-width:62ch}
.home{margin:0 0 1.1rem}
.home a{color:var(--muted);text-decoration:none;font-family:var(--display);
  font-size:.72rem;letter-spacing:.14em;text-transform:uppercase}
.home a:hover,.home a:focus-visible{color:var(--ink)}

footer{border-top:1px solid var(--rule);padding-block:2.4rem 3.4rem;color:var(--muted);font-size:.95rem}
footer p{max-width:62ch;margin:0 0 .7rem}
@media (max-width:640px){
  /* Phones: one card per row, a slightly larger plate (the text column no
     longer has to share the width), and thumb-sized targets in the index. */
  .grid{grid-template-columns:1fr;gap:2.2rem}
  .card{grid-template-columns:104px 1fr;gap:1rem}
  .mast{padding-block:2.2rem 1.4rem}
  nav .wrap{padding-block:0}
  nav a{min-height:44px;display:inline-flex;align-items:center;font-size:.76rem}
  .home a{min-height:44px;display:inline-flex;align-items:center;font-size:.76rem}
  .text h3{font-size:1.4rem}
  dd{font-size:1rem;line-height:1.55}
  .keys{font-size:1rem}
}
@media (max-width:380px){
  .card{grid-template-columns:88px 1fr;gap:.85rem}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<header class="mast"><div class="wrap">
  ${HOME ? `<p class="home"><a href="${HOME}">&larr; Aileron Games</a></p>` : ''}
  <h1>Wetware Arcana</h1>
  <p class="sub">All seventy-eight plates, and what each one says</p>
  ${PLATES ? `<noscript><p class="nojs">The first ${EAGER} plates are in the page. The rest
  load as you scroll, which needs JavaScript &mdash; without it every card still
  carries its full description, but only these ${EAGER} show their artwork.</p></noscript>` : ''}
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
</div></footer>
${PLATES ? `
<script>
/* Promote data-href to href a screen ahead of the reader. One observer for the
   whole page; each plate is unobserved once it has been given its URL. */
(function () {
  var lazy = document.querySelectorAll('.plate svg image[data-href]');
  if (!lazy.length) return;
  var show = function (img) {
    var u = img.getAttribute('data-href');
    if (!u) return;
    img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', u);
    img.setAttribute('href', u);
    img.removeAttribute('data-href');
  };
  if (!('IntersectionObserver' in window)) {
    /* No observer: show everything rather than nothing. */
    Array.prototype.forEach.call(lazy, show);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      show(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: '1200px 0px' });
  Array.prototype.forEach.call(lazy, function (img) { io.observe(img); });
}());
</script>` : ''}

</body>
</html>`;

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

const size = `${cards.length} plates, ${(html.length / 1048576).toFixed(2)} MB`
  + (PLATES ? ` + ${plateFiles.length} webp (${(plateBytes / 1048576).toFixed(2)} MB) in ${PLATES}/` : '');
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
