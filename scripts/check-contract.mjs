#!/usr/bin/env node
/* Does every card's prompt still say everything it must?
 *
 * This exists because of a silent failure that nothing else could see. The
 * trump ground key was renamed from "gold" to "bole" in one file, and a single
 * call site in prompt.mjs kept asking for GROUND.gold. That returned undefined
 * and the segment simply vanished, so all 22 trump prompts lost their entire
 * ground clause - the bole, the #A8603E, the instruction that the field is not
 * gold - while every other check in the repo stayed green. check-art-style
 * reads plates, not prompts, and the plates were the old ones. The contract
 * was the most-edited text in the repo and the only one with no test.
 *
 * So this reads the assembled prompt for all 78 cards and asserts that the
 * load-bearing clauses are present. It is deliberately literal: it matches
 * strings rather than judging meaning, because a missing clause is the failure
 * it is built to catch, and a missing clause is exactly what a string match
 * finds. Run it after any edit to recraft-scenes.mjs, palette.mjs or prompt.mjs.
 */
import { buildRecords } from './lib/deck.mjs';
import { promptFor } from './lib/prompt.mjs';
import { isCourt, idxOf } from './lib/palette.mjs';

/* Clauses every card carries, whatever it is. Each was added to the contract
   after a specific plate came back wrong, so each one losing its place is a
   regression with a history behind it. */
const UNIVERSAL = [
  ['aspect 4:5',            /aspect ratio 4:5/],
  ['bleeds four edges',     /bleeds off all four edges/],
  ['no border or frame',    /NO border, NO frame/],
  ['no lettering',          /no lettering and no numeral/],
  ['no perspective',        /no perspective and no vanishing point/],
  ['no emitted light',      /NO EMITTED LIGHT/],
  ['no cast shadow',        /no cast shadow/],
  ['no gradient ground',    /no gradient background/],
  ['never pure white',      /NO PART OF ANY CARD IS PURE WHITE/],
  ['never #FFFFFF',         /Never use #FFFFFF/],
  ['reserve means ground',  /leave the card's own GROUND COLOUR bare/],
  ['gold is a highlight',   /GOLD IS A HIGHLIGHT, NOT A FIELD/],
  ['gold hex',              /#C8A64B/],
  ['gold budget',           /tenth of a trump carries gold[\s\S]{0,40}fifth is the ceiling/],
  ['black is sparing',      /BLACK IS SPARING/],
  ['black budget',          /twentieth of the picture in true black[\s\S]{0,40}tenth as the ceiling/],
  ['no black on black',     /Never draw a black line on a black field/],
  ['thumbnail silhouette',  /read at thumbnail size/],
  ['one way up',            /turning it over reads as a reversal/],
  ['figures clothed',       /All figures are clothed/],
  ['people are varied',     /THE PEOPLE ARE VARIED/],
  ['no copies in one card', /do not draw the figures as copies of one another/],
  ['DNA right-handed',      /RIGHT-HANDED B-form DNA/],
  ['crossing has a front',  /EVERY CROSSING HAS A FRONT AND A BACK/],
  ['no lens-shape helix',   /stacked lens or almond shapes/],
  ['front ribbon leans "/"',/forward slash/],
  ['handedness check',      /travel toward the RIGHT edge/],
  ['ring supercoils same',  /twist its supercoiling the same right-handed way/],
  ['ornament is biology',   /ORNAMENT IS BIOLOGY/],
  ['no stone or timber',    /no stone, no timber and no masonry/],
  ['wetness drawn flat',    /WETNESS, DRAWN FLAT/],
  ['the body is open',      /THE BODY IS OPEN/],
];

/* Clauses that depend on what the card is. A ground is the likeliest thing to
   go missing, because it is chosen by a lookup that can quietly return nothing. */
function expectedFor(r) {
  const out = [['palette clause', /Palette:|Accent pigment:/]];
  if (r.arcana === 'major') {
    out.push(['bole ground',      /Bole ground:/],
             ['bole hex',         /#A8603E/],
             ['deep bole hex',    /#8B4A2B/],
             ['ground is not gold', /THE GROUND IS NOT GOLD/],
             ['no nimbus',        /No nimbus at all/]);
  } else if (isCourt(r)) {
    out.push(['silver ground',    /Silver ground:/],
             ['silver hex',       /#C9CBC6/],
             ['round gold disc',  /disc|DISC/]);
  } else {
    out.push(['paper ground',     /Paper ground:/],
             ['suit ground hex',  /#[0-9A-F]{6}/i]);
  }
  return out;
}

const { records } = buildRecords();
let failed = 0, checked = 0;
const lens = [];

for (const r of records) {
  const p = promptFor(r);
  lens.push(p.length);
  const missing = [];
  for (const [name, re] of [...UNIVERSAL, ...expectedFor(r)]) {
    checked++;
    if (!re.test(p)) missing.push(name);
  }
  /* A vanished lookup shows up as the literal word or as a prompt that is
     suddenly much shorter than its neighbours. Catch both. */
  if (/\bundefined\b/.test(p)) missing.push('contains the word "undefined"');
  if (p.length < 6000) missing.push(`prompt only ${p.length} chars — a segment is probably missing`);
  if (missing.length) {
    failed++;
    console.log(`FAIL ${r.id.padEnd(4)} ${r.name.padEnd(22)} missing: ${missing.join(', ')}`);
  }
}

const avg = Math.round(lens.reduce((a, b) => a + b, 0) / lens.length);
console.log(`\n${records.length - failed}/${records.length} prompts carry every clause ` +
  `(${checked} assertions, ${avg} chars average, longest ${Math.max(...lens)})`);
process.exit(failed ? 1 : 0);
