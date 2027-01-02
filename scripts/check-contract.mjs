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
import { isCourt, idxOf, suitKey } from './lib/palette.mjs';
import { SCENES } from './lib/prompt.mjs';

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
  const out = [['palette clause', /Palette:|Accent pigment:/],
               /* Deck-wide. 'Within one card, do not draw the figures as copies of one
                  another' was already present and was still violated - P5 drew one face
                  four times for its honour guard. Restated as a test, the way the helix
                  rule was after it failed the same way. */
               ['face difference test', /TEST THE FACES LIKE THIS/]];
  if (r.arcana === 'major') {
    out.push(['bole ground',      /Bole ground:/],
             ['sand hex',         /#D1B78F/],
             ['deep sand hex',    /#8F7A66/],
             ['ground is not gold', /THE GROUND IS NOT GOLD/],
             ['no nimbus',        /No nimbus at all/]);
    /* Two per-card directional rules, both added after the art got them wrong.
       M6 drew one face mirrored down the centre line instead of two different
       people spliced, which made the Lovers read as twins. M13 flew the
       standard and trailed the apoptotic debris AHEAD of a rider the same line
       says travels left to right, so both read as leading rather than
       trailing. Neither is catchable by a deck-wide rule, so they are asserted
       per card. */
    if (r.id === 'M6')  out.push(['lovers are two different people', /TWO DIFFERENT PEOPLE, NOT TWINS/]);
    if (r.id === 'M13') out.push(['standard and trail lie behind',   /LIE BEHIND THE RIDER/]);
    /* The Centrifuge and the Biosphere both carry the tetramorph, and both lines
       already insist the insect angel match "so the two cards agree" - but neither
       said which creature goes in which corner, so the art put three of the four in
       different corners on the two cards. The corners are now named, identically on
       both, in the traditional arrangement. */
    if (r.id === 'M10' || r.id === 'M21')
      out.push(['tetramorph corners fixed', /THE FOUR CORNERS ARE FIXED/]);
  } else if (isCourt(r)) {
    /* The courts used to carry a silver ground of their own, one rank below
       the trumps' gold. They now take the same paper ground as their suit's
       numbered cards, so a suit reads as one family of sixteen rather than
       twelve plus four. The filled gold DISC is what still marks the rank. */
    out.push(['paper ground',     /Paper ground:/],
             ['suit ground hex',  /#[0-9A-F]{6}/i],
             ['round gold disc',  /disc|DISC/]);
    /* Three things the shipped courts got wrong and the re-cut must not. */
    if (r.rank === 'Quorum')
      out.push(['quorum is four distinct attendants', /DRAW EXACTLY FOUR ATTENDANTS AND NO MORE/]);
    if (r.rank === 'Kinesis')
      out.push(['mount is named, not just forbidden',  /THE MOUNT IS DRAWN LIKE THIS/]);
    if (suitKey(r) === 'pipettes')
      out.push(['pipettes court robe goes pale',       /ROBE VALUE ON THIS CARD/]);
  } else {
    out.push(['paper ground',     /Paper ground:/],
             ['suit ground hex',  /#[0-9A-F]{6}/i]);
    /* A numbered minor states its count, and parityFor lays that count out as
       two mirrored groups standing in the background. On its own that reads as
       "all N are behind the figure", so a scene line that then puts one in a
       hand asks for N+1 - and gets it. F5 came back with three flasks left,
       three right and a seventh in the child's arms; T6 with seven pipettes
       arranged behind and five more in the thief's bundle, twelve in all. Both
       drawings were obeying the contract. The sentence asserted here is the
       repair, and it lives in parityFor so it reaches all forty at once. */
    if (idxOf(r) > 0) out.push(['held props count too', /THE GROUPING ABOVE COUNTS EVERY ONE OF THEM/]);
  }
  return out;
}

/* ---- text the contract no longer permits ----
 *
 * The checks above ask whether a clause is PRESENT. This asks the opposite,
 * and it catches a different failure: scene text that still asks for something
 * the contract has since withdrawn. When the trumps lost their nimbus, six
 * scenes went on describing one - the Fool's ground "stays whole gold so the
 * gold leaf square nimbus reads clearly", the Devil's chained figures each
 * carrying "an intact square nimbus of their own, which is the whole argument
 * of the card". Every clause the contract required was present, so nothing
 * complained, and the prompt asked for the ground and its opposite at once.
 *
 * A withdrawn thing may still be NAMED, because refusing it explicitly is
 * often the only way to stop a generator supplying it from convention - the
 * High Priestess and her crescent. So a sentence is only a fault when it
 * mentions the withdrawn thing WITHOUT negating it in the same sentence.
 */
const FORBIDDEN = [
  ['asks for a nimbus on a trump', /\b(nimbus|halo)\b/i,            r => r.arcana === 'major'],
  ['asks for a gold ground',       /gold ground|gold leaf square|whole gold|field of gold/i, () => true],
  ['asks for bare white paper',    /unprinted paper|bare paper|blank white paper/i,          () => true],
  ['asks for black as a mass',     /BLACK IS A REAL MASS|black as a painted mass/i,          () => true],
  /* Two more the bole change and its repairs turned up. "incised into the
     gold" assumes a gold FIELD to incise, which trumps no longer have, and it
     hid from the gold-ground pattern above because it never says "ground".
     And the house block forbids lettering outright, so scene text asking for
     characters, letter-spacing or an inscription fights it - M1 wanted two
     strain characters struck beside the head, and a repair made earlier in
     this same session asked for incised lettering on the Hanged Man's vessel. */
  ['assumes a gold field',         /(?:into|onto|against|across|over) the gold\b|the gold (?:behind|above|around|field)/i, () => true],
  ['asks for lettering',           /\bletter-spaced\b|\blettering\b|\bnumerals?\b|\binscription\b|\bsequence characters\b|\bcodon triplet\b|\btitle block\b/i, () => true],
  /* Three more, found by auditing all 78 scene lines against the house block
     rather than by cutting a plate and seeing what came back wrong. Each one
     is the contract asking for a thing the contract also forbids, which the
     generator resolves by picking a side - and which side it picks is not
     something the checker can see.

     MATERIALS says "use no stone, no timber and no masonry", yet C2 asked for
     a flat stone arch and P6 for a rough stone bank. C2's plate drew the arch
     in bone and quietly ignored its own scene line; that is luck, not a rule
     working, and the next re-cut could as easily have gone the other way.

     NO PART OF ANY CARD IS PURE WHITE, yet F5 asked for "a single white
     flower" and its plate came back 7.7% #FFFFFF - the worst in the deck. The
     checker below reads only the scene text, so a scene that qualifies its
     white ("a TINTED off-white", "never pure white") passes, as does one that
     forbids white outright, through the NEGATED lookback. */
  /* 62fb32b deleted the silver ground and moved the courts onto their suit's
     paper. P12's scene line kept a patch that named "the silver ground", so
     one prompt went on asking for a ground the contract no longer has, on a
     card in the very batch the change was made for. Nothing caught it. This
     does. */
  ['asks for the deleted silver ground', /\bsilver\b/i,           () => true],
  ['asks for a forbidden material', /\b(stone|stonework|masonry|timber|wooden|brick|marble|granite|slate)\b/i, () => true],
  ['asks for an unqualified white', /(?<!off[- ])(?<!tinted )(?<!never pure )(?<!not pure )\bwhite\b/i, () => true],
];
const NEGATED = /\b(no|not|none|never|without|refuse|nothing|neither|nor|empty|blank|unlettered)\b/i;

/* The negation has to GOVERN the term, not merely share a sentence with it.
   Looking anywhere in the sentence was the first attempt and it failed on
   "The square nimbus reads correctly even though the figure does not": the
   trailing "not" negates the figure, not the nimbus, and the stale clause went
   through unflagged. So look only at the words immediately before the term -
   "have no nimbus", "None of the four has a halo", "not a halo behind anyone"
   all put their negation there, and a later "not" cannot reach back. */
const LOOKBACK = 46;

function forbiddenIn(r, own) {
  const out = [];
  const text = own.replace(/\s+/g, ' ');
  for (const [name, re, applies] of FORBIDDEN) {
    if (!applies(r)) continue;
    const rx = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    let m;
    while ((m = rx.exec(text)) !== null) {
      const before = text.slice(Math.max(0, m.index - LOOKBACK), m.index);
      if (NEGATED.test(before)) continue;           // explicitly refused: fine
      const from = text.lastIndexOf('.', m.index) + 1;
      out.push(`${name} — "${text.slice(from, m.index + 40).trim().slice(0, 74)}…"`);
      break;
    }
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
  /* The odd-count layout puts one prop upright through the centre, which is
     where a figure often stands - P6 drew the rod straight through its face.
     The clearance rule is generated inside the same branch as the layout, so
     the two can only part company if someone edits one and not the other.
     Couple them here so that edit fails loudly. */
  if (/the count is odd/.test(p) && !/MUST NOT CROSS A FACE/.test(p))
    missing.push('odd layout without the face-clearance rule');
  missing.push(...forbiddenIn(r, SCENES[r.id] ? String(SCENES[r.id]) : ''));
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
