# GODSPLICE — BIBLE FOR GEMINI

This file holds the art style, the rules, the lettering style and the look of every character and item. The volume files refer to it. Follow it for every image.

## 1. GLOBAL STYLE BLOCK (paste at the start of every image prompt)

```
Biopunk mixed-media graphic-novel art set in a flooded San Francisco in December 2049. Pure dark-field blacks (#09070d, #120e18) framing crisp inked characters with flat cel-shaded color fills, Ben-Day halftone shadow textures, and subtle CMYK chromatic offset along high-contrast edges. Cold rain and thick grey nanite fog (#8d8496) drawn with coarse pixel-dithering, wet translucent microscopy textures (backlit cellular membranes, droplets, cilia glints), and scattered single-pixel white and gold sparks. Palette collides backlit bioluminescent lab tones (translucent amber #ff9e2c, cellular magenta #e33f9c, deep violet #7b2cbf, Theogen cyan-teal #3fe3d4) against stark acid-neon accents (acid yellow #e8ff2a, toxic green #72ff47) and rusted wet-metal industrial surfaces (#b5523b). Raw punk-zine Xerox grit and clean industrial hazard striping in the environment. Only Twin gold (#f0bd3e) may glow as a smooth gradient. Clean composition, text-free, no lettering, no speech balloons, no labels, no watermarks.
```

(136 words.) Art direction v3: Biopunk Mixed-Media. Microscopic, cellular, luminous and punk-graphic, never body-horror spectacle.

### 1a. Add-ons for special scenes (append after the global block)

- **Fight panels:** `Battle staging like a 16-bit RPG: heroes on the left facing right, opponents on the right facing left. Kinetic comic action staging: flat cel-shaded figures with trailing multi-colored chromatic motion echoes (acid yellow #e8ff2a, hot pink #e33f9c, electric cyan #3fe3d4), harsh Ben-Day halftone impact bursts, blank dark-blue and dark-red pixel-bordered HUD rectangles reserved at top and bottom with zero text.`
- **Flashback (Berkeley 2044):** `Clinical dark-field laboratory flashback: desaturated cobalt-blue and hospital-white microscopy lighting (#1c3a5e, #e8f4ff), doubled film grain, crisp specimen-slide clarity, no rain, no acid neon.`
- **Above the fog line (Mount Tam, Twin Peaks, bridge towers):** `Above the fog: stark black sky packed with razor-sharp stars; below, a glowing ocean of pixel-dithered nanite fog backlit from underneath by smeared acid-orange, cyan, and magenta city light.`
- **Inside the Twin / Church gold scenes:** `Art deco noir stripped to pure contrast: smooth warm gold (#f0bd3e) sunbursts and chrome reflections, razor-sharp venetian-blind geometry, zero halftone grit, nothing casts a shadow.`
- **Theogen scenes:** `Dark-field bioluminescent microscopy: skin and throat spirals glow in translucent banded cyan (#1fa89d to #3fe3d4 to #b8fff8) with delicate backlit cellular breathing lines; this is the sole light source.`
- **Villa Delirium interiors:** `Warm refuge interior: zero fog, zero glitch, warm amber lamp-light, redwood grain, rose accents (#ff8ba2), cluttered lived-in warmth contrasting sharply with the cold lab-black streets outside.`
- **Mondo 3000 cover pages (between volumes):** `1990s punk-zine Xerox collage colliding with desktop-publishing chaos: cut-out monochrome ink figures, torn newsprint edges (#f3ecdf), loud clashing acid-yellow and magenta screenprint blocks, blank pixel-bordered computer dialog windows, and industrial hazard tape. Leave all title and window areas completely blank: no letters.`
- **Violence / injury panels:** `Inked noir consequence: wounds rendered as flat dark shapes with one chunky white highlight; blood near-black under streetlights, thinned by rain into glossy streaks; plum-black bruises, grey dust, soot. Specific, heavy, never glamorous.`
- **Death panels:** `Quiet, dignified stillness: color drains toward cold flat grey-blue, half-closed eyes, one intimate personal detail in focus (a ring, a shoe, a glowing Halo), rain falling, zero kinetic trails or glitch effects.`
- **Blood-eye point of view (only when the script says so):** `Through a blood-red microscope filter (#3a0a10 to #d32f3f): lies and fear outlined in stark white vector lines; hidden gold rings rendered as crisp dotted circles above heads; blood appears pure white.`
- **Pale-eye point of view (only when the script says so):** `Bleached ice-white optical filter (#e8f4ff, #9fc6e0) with high-contrast monochrome ink shadows; one possible future path traced as a thin glowing white trajectory line.`
### 1b. Colour and texture tokens (v3)

| Layer | Hex Swatches | Rule |
| --- | --- | --- |
| **Dark-Field Base** | `#09070d`, `#120e18`, `#18131c` | Pure ink blacks framing backlit subjects like a microscope slide |
| **Bioluminescent Washes** | `#ff9e2c` (amber), `#e33f9c` (magenta), `#7b2cbf` (violet), `#3fe3d4` (cyan) | Translucent, backlit, wet/membranous organic highlights |
| **Acid-Neon Accents** | `#e8ff2a` (acid yellow), `#72ff47` (toxic green), `#00e5ff` (electric cyan) | Flat cel-shaded blocks & kinetic motion echoes; never airbrushed |
| **Nanite Fog (Karl)** | `#8d8496`, `#3a3442` | Coarse pixel-dither checkerboard + translucent cellular droplets + 1-px white/gold glints |
| **Twin Gold (Exclusive)** | `#f0bd3e`, `#fff3c4` | The **only** color allowed to glow as a smooth gradient |
| **Zine & Industrial** | `#f3ecdf` (newsprint), `#b5523b` (rust) | Degraded Xerox grain, halftone dots, sharp hazard stencils |

---

## 2. NEGATIVE PROMPT BLOCK (paste at the end of every image prompt)

```
Avoid: any text, letters, words, numbers, captions, speech balloons, signatures, watermarks, logos or brand names; real brands, real company logos, real living people; extra fingers, fused fingers, extra limbs, duplicate faces, distorted hands; glossy 3D CGI render, plastic skin, airbrushed beauty filter, soft muddy gradients on anything except Twin gold; grotesque flesh-horror slime, dripping gore monsters, creature-feature body-horror mutations; cheerful pastel cartoon, chibi, anime moe; cartoon cherry-red splatter blood; bald Hell Rot, shaved-head Hell Rot, symmetric hair on post-death Hell Rot, Hell Rot with glasses, sunglasses, a hat, or swapped eye colours; red-and-green tinted glasses, a two-headed cat, a bowel-disruptor gun, Transmetropolitan look-alike; glamorous drug use; sexual violence; nudity.
```

Gore IS allowed in v2 (see section 6). The block above removes only the cheap versions of it (cartoon blood, splatter for fun). The Limits in 6c still apply.

Short add-ons for particular pages:

- Pages with Tem: `Avoid: any visible injury, blood or wound on the 15-year-old girl, any romantic framing, any sexualization, Tem in distress for spectacle.`
- Pages with Ione: `Avoid: any injury, blood or wound on the infant, menacing baby, evil eyes, horror lighting on the infant, the infant doing anything an infant cannot do.`
- Pages with the deep wards or failed splices: `Avoid: monsters, mutation horror, pity framing, people shown as specimens or as a reveal.`
- Pages with the quake and fire: `Avoid: anonymous piles of bodies as background texture; every dead or hurt person is framed as a person, and rescuers are in the frame.`
- Pages with the Emperor: `Avoid: any human face on the Emperor, robot faces, glowing eyes in the fog.`
- Pages at the Palace: `Avoid: cups, drinks, poison, anything that reads as a mass poisoning (the Ascension kills by upload, not poison).`

---

## 3. NO LETTERING IN THE ART (the rule)

**Generate every image with NO lettering. Add captions, balloons, inner voices and sound effects afterwards, in a lettering pass.**

Why:

- Image models garble text. They misspell words, invent letters and change a line between panels.
- A fixed lettering pass keeps every font, colour and box the same on every page.
- Text baked into an image cannot be fixed without regenerating the art (and the face may drift when you do).
- Rewrites stay cheap: you change a word, not a picture.

How:

- In every prompt, keep paragraph [8]: "No text, no lettering, no speech balloons, no captions."
- Ask for **empty space** where the lettering will go: "leave clear dark sky in the top third for captions", "leave the upper right quarter empty for balloons".
- In-world writing (fog decrees, LOST flyers, Huck's cards, the notebook line, the Mondo 3000 masthead, the THE ROT box) is **lettered on afterwards as well**. In the art prompt ask for the blank object: "a white index card held up, blank", "a fogged window with swirled marks where writing will go", "a blank lost-person flyer with no photo".
- For signs in the background, ask for "unreadable signage" or "blank signboards".

Lettering tools (suggested): any comic lettering app or a layout tool. Fonts: a pixel display font in the spirit of Press Start 2P for titles and SFX; a narrow pixel body font in the spirit of VT323 for captions and balloons (both are free fonts named in the game docs).

---

## 5. LETTERING STYLE

All lettering is added after the art. Box sizes are for a 2:3 page about 1650 × 2550 px.

### 5a. Captions

| Caption type | Box | Text | Notes |
|---|---|---|---|
| **Narration (Hell Rot's second person: "You...")** | Fill #18131c, 2 px border #3b2e42, square corners | #efe7f0, narrow pixel body font, upper and lower case | The game's text box. Default caption. |
| **Time / place stamp** | No box; text on a thin #3b2e42 bar at the panel's top edge | #f29b3a sodium orange, pixel display font, capitals | "TURK AND TAYLOR — 2:00 A.M." |
| **Column excerpts (THE ROT)** | Fill #f3ecdf paper, 1 px ink border #141014, a torn bottom edge | #141014 ink, serif-like pixel font | When his column is quoted on the page. |
| **Flashback caption** | Fill #221a27, dashed border #8d8496 | #8d8496 grey | Berkeley 2044 and memory panels. |
| **The Rot degradation (V4 on)** | Narration box with frayed corners; one word replaced by a grey bar #8d8496; on V6 a whole line may slip 2 px down | Same | Only in Hell Rot's captions. Never in anyone else's. Increase a little each volume. |

### 5b. Hell Rot's inner voices (tagged boxes)

The design doc (§5.1) gives Hell Rot **twelve** voices, not eight. The eight named in 00-start-here.md are the ones the volume outlines use. The other four (FOOTNOTE, THE CELEBRITY, MOUNTAIN MAN, REFLEX) are canon and may appear.

Each voice is a small box with a tag on its top-left corner (a tab with the voice's name in pixel capitals) and an 8 × 8 icon (the game uses icons such as a snake, a flask, a pill, a pen). Text inside is italic. The boxes have no tail. They float near his head.

| Voice | Tag colour (tab + border) | Box fill | Text colour | Icon (suggested) | Feel |
|---|---|---|---|---|---|
| **PEER REVIEW** | #e8f4ff pale-eye white | #18131c | #efe7f0 | a magnifier | Plain, logical, the "show me the data" voice. The game's mode tag for Peer Review is pale-eye white. |
| **THE COLUMNIST** | #e33f9c feed magenta | #18131c | #efe7f0 | a pen nib | Timing and cover lines. |
| **FOOTNOTE** | #8d8496 grey | #18131c | #efe7f0 | a small book | History and lore. |
| **THE BASTARD** | #b5523b rust | #18131c | #efe7f0 | a snake | Venom. Rust, not red, so it never reads as BLOOD EYE. |
| **BLOOD EYE** | #d32f3f blood red | #3a0a10 dark socket | #efe7f0 with one #ffffff dot at the start | an eye with a pinpoint | Truth sight. The only voice with a red fill. |
| **THE CELEBRITY** | #ff8ba2 rose | #18131c | #efe7f0 | a star | Charm and fame. |
| **MOUNTAIN MAN** | #f29b3a sodium orange | #18131c | #efe7f0 | a mountain peak | Endurance. |
| **THE CHEMIST** | #a6e23f acid green | #18131c | #efe7f0 | a flask | Warm, reasonable, dangerous. In Craving scenes the box sits **closer to his mouth** than the others. |
| **THE ROT** | #c46a7a rot pink | #221a27 | #efe7f0, letters slightly uneven | a cracked circle | The disease. Louder as Clarity falls: from V4 its box grows 10% bigger each volume. |
| **PALE EYE** | #9fc6e0 | #e8f4ff ice-white (the only light-filled voice box) | #141014 ink | an eye with a frosted iris | Foresight. Inverted colours so it never reads as PEER REVIEW. |
| **REFLEX** | #3f8cf2 electric blue | #18131c | #efe7f0 | a lightning tick | Short. "Now. NOW." |
| **KARL** | none | none: text sits straight on the fog, no box, no tail | #8d8496 fog grey capitals, letters dithered at their edges | none | The fog. Karl also speaks outside his head (see 5c). |

### 5c. Special speakers

| Speaker | How to letter it |
|---|---|
| **Karl (the fog)** | Short grey capitals (#8d8496, edges dithered), no balloon, no tail, laid on the fog itself. "WE SEE IT TOO." |
| **The Emperor as Norton II ("we")** | Gold serif capitals (#f0bd3e, with the only smooth glow allowed in lettering), centred, decree format: a title line, the decree, then the signature *Norton II*. A thin gold rule above and below. |
| **Julian ("I")** | Small lower-case text, no box, at the very edge of the panel, #efe7f0 at 70% opacity. Sometimes cut off by the panel border. "i set it up so it couldn't be cancelled." |
| **The WE (the Emperor's crowd voice)** | Fog-grey capitals (#8d8496) spread across the whole panel at different sizes, overlapping, like a crowd. |
| **The quake voice (V6)** | All three at once: gold serif, grey capitals and lower case stacked in one line: "I AM JULIAN RIVET. I AM THE FOG. I AM SORRY." |
| **Laffing Sal (when the Emperor uses her)** | A balloon with a wobbly brass-coloured (#c48f52) border; the laugh "HAHAHAHA" in uneven pixel capitals; any "we" line inside her balloon in small gold serif. |
| **Sister Halcyon** | Normal balloon, but the border is perfect and a little thicker, the text perfectly even. **Her text never degrades, never glitches.** |
| **Merged citizens** | Normal balloon with a thin gold inner line; every sentence a compliment. |
| **Lifeboat Sunday (V6)** | Screen-balloon (square, no tail, a scan-line pattern) with stutters: "Folks, folks. Love is the infra— infra— infrastructure." |
| **Huck Baptiste** | No balloons. His words are lettered onto his index cards in the art's blank card area, in thick black hand-printed capitals. |
| **Desh** | Square-cornered balloons with a cyan (#3fe3d4) 1 px border, monospaced text; small "TAK TAK TAK" keystroke SFX beside them. |
| **Ione** | Rare tiny balloon, round, with a soft cyan border. Text in small lower case. |
| **Mondo 3000 front page** | Masthead in chrome-style bitmap capitals; the THE ROT column box; headline in heavy capitals; body in small serif. Black on #f3ecdf. |

### 5d. Fight HUD boxes (battle pages only)

Copy the in-game battle staging (battle-raccoon.png, battle-santarchy.png: a night street with a starry sky, the party standing left facing right, enemies right facing left, a big white damage number in the sky). The window colours below follow the brief's "blue command window and red guide window"; the exact hex values are (suggested).

- **Command window:** fill #1d2a6a deep blue (suggested from the screenshots), 2 px white border, white pixel capitals: ATTACK / SKILL / DEFEND / ITEM / RUN. A small white arrow cursor.
- **Guide window:** fill #5a1420 dark red (suggested), 2 px white border, white text. One short tip.
- **Name and HP bars:** under each party member, white name, a green bar (#a6e23f) over a dark bar.
- **Damage numbers:** white (#efe7f0) chunky pixel numbers with a 1 px black outline, popping above the target.
- **Healing numbers:** green (#a6e23f).
- **WEAK POINT:** pink (#ff8ba2).
- **CRITICAL:** gold (#f0bd3e).
- **Status tags** over heads: "ATK▲", "SLEEP", "STAND DOWN" in small boxed capitals.
- HUD only on battle pages. Never on story pages.

### 5e. Sound effects (SFX)

- Pixel display font, chunky, outlined in black, slightly tilted.
- Colour by source: fog and Karl = grey #8d8496; Theogen glow = cyan #3fe3d4; Church and the Emperor = gold #f0bd3e (flat gold in SFX, no glow); fire and streetlight = sodium #f29b3a; the Gelastic = magenta #e33f9c; violence and impact = #efe7f0 white with a rust #b5523b shadow.
- Keep SFX small and sparse in quiet scenes. Big only on the splash pages (the coffee, the Santas, the quake).
- Canon-flavoured SFX (suggested): the Gelastic "HAHAHA-ZAP"; Huck's card "FLAP"; Desh "TAK TAK TAK"; the press "KA-CHUNK KA-CHUNK"; the cable car "DING DING"; the fog "hsssss" (lower case, grey); the quake "RRRRMMMBBB" across the gutter.

---

### 5f. Mixed-media lettering notes (v3; these override 5a, 5c and 5e where they differ)

* **Narration Captions:** Dark-field `#120e18` fill, 2 px `#3fe3d4` or `#3b2e42` border, narrow pixel body font (`#efe7f0`). From V4 onward, add retro OS glitch artifacts (frayed corners, magenta/grey dithered redaction bars, 2 px line slip) as The Rot intensifies.
* **Glitch OS Pop-Up Overlays:** Classic dithered desktop error windows (title bar, sharp pixel border, inverted alert fill) reserved for Karl hijacking screens, neural-lace shocks, or Rot spikes.
* **Time/Place Stamps:** Acid yellow (`#e8ff2a`) or sodium orange (`#f29b3a`) stencil capitals on a pure black `#09070d` strip at the panel's top edge.
* **SFX:** Chunky pixel display or torn Xerox stencil lettering with a 1 px cyan/magenta CMYK offset shadow on major kinetic impacts.
* **12 Inner Voices:** Keep all 12 canon colors and icons from v2; add subtle halftone dot backing to the tab corner.

---

## 6. TONE GUIDE: DARKER AND GRITTIER

**v2 change (from the user):** in this comic people DO die on the page, and there IS gore. Deaths and wounds must land with weight. The old rules "nobody dies on the page", "enemies always stand down", "no gore" and "no bodies or mass death as spectacle" are REMOVED. The limits in 6c still apply.

### 6a. What "darker" means here

Darker means **consequence you can see**. Nothing resets.

- **Death happens where the story has it.** Use the canon outcomes in the volume outlines and the design doc. The volume writers decide the specifics. Known canon death points: Rosa Quint (V3, if Sunday's order is not stopped); victims of the Loin uprising and the Santarchy crush (V0–V1, writer's call); Delphine Ash on the bridge (V6, every ending in which she does not call off the Quickening or get carried off the tower); the 12,000 at the Palace (V6, in any ending where the Ascension goes ahead: their bodies do not survive the upload); the Emperor (V6 storm and endings where they are ended: "ending them is murder, and the story says so"); the dead of the Midnight Quake and fire (V6); Julian Rivet V (V4 flashback: the destructive laser scan); Hell Rot himself for four minutes in 2044 (V0). See each character's @Name:DEAD and @Name:WOUNDED variants.
- **Violence is shown.** A baton connects. A window cuts. A drone burns. A crush on the cathedral steps breaks ribs. The quake drops masonry on a street. Draw the blow, the wound and the aftermath.
- **Every death has a face and a name.** Even in a crowd, the camera finds one person: a hand with a wedding ring, a shoe, a Halo still glowing on a face. The dead are people, not texture.
- **The living react.** After every death: a close-up of someone who saw it. Shock, vomiting, screaming, freezing, praying, going to work with their hands. Grief is drawn as clearly as the wound.
- **Weather is an enemy.** Rain every night after V4, wind on the bridge, knee-deep salt water, fog in the lungs. Clothes are wet, hair plastered, breath showing.
- **Exhaustion shows.** Hollow eyes, shaking hands, posture sinking each volume.
- **Poverty and grime are drawn, not hidden.** SRO windows, cots, soup lines, patched coats, cracked screens, chipped mugs. People's homes, with dignity.
- **Moral weight.** The Commissions, the martyr metric, the ticket scandal, the open gas cabinet. Slow down at temptation: close-ups, silence.
- **Noir light.** Most of every face in shadow. One named light source. The colour of the light tells you whose territory you are in (orange: street; gold: Church; cyan: Theogens; rose: the House; grey: Karl; white: hospital and morgue).
- **Grit in the line.** Crosshatching, uneven ink, film grain, rust on everything near the sea.

### 6b. Fights in v2

- Fights may end with people hurt badly or dead. They are no longer required to end with enemies standing down. Use the game's stand-downs where the outline still has them and they serve the story; break them where the writer wants cost.
- **The Gelastic is still non-lethal** (canon): 90 seconds of helpless laughter. It is the one weapon on the page that never draws blood.
- **Hell Rot's code still stands:** he does not kill. A volume writer may break it only as a deliberate, major story beat, never casually.
- Party members can be badly hurt. Use their @Name:WOUNDED states. Moreau's once-per-Issue REGEN can heal wounds on the page (show it working: see section 11).

### 6c. LIMITS THAT STILL APPLY (absolute)

The user did not lift these. Several protect real people.

1. **Tem (15, she/her) and Ione (an infant) are never shown with graphic injury, blood or gore, and are never sexualized.** They may be in danger; the danger is shown through the adults' faces, distance, darkness and cut-aways. No romance for Tem. Every choice about Tem's body is hers.
2. **Ione is a baby.** She never does harm on the page and is never evil. The "antichrist" signs are ambiguity in the adults' eyes only.
3. **Failed splices are people**, never monsters, never horror, never a reveal, never pity framing. Nobody is "cured". Their deaths (if any) are mourned like anyone's.
4. **Disability is shown with respect:** Desh, Tem, the deep wards, people shut out by Halos, Hell Rot's Rot, the Emperor's injury (never a portrait of schizophrenia; never "psychotic" to mean "dangerous"), Sunday's brain injury after the quake (not a joke).
5. **Recovery is handled with respect.** Hell Rot is five years clean. No drug use as a joke, a reward or a power fantasy. No drug is free. In the default comic Hell Rot does not use gas on the page. The North Beach meeting is a safe, kind place. Relapse, if ever shown, is one honest scene, no glamour, and the household notices.
6. **No antisemitic tropes.** Ione is NOT Hell Rot's child; her father is Julian Rivet V. Nothing links Ione, the antichrist motif or any secret power to Hell Rot's family name or to Jewish people. No Rothschild-conspiracy framing; anyone who claims a link is a wrong and ugly crank.
7. **No real brands, logos or real living people.** No real denim brand. No real scientists on the page.
8. **No real Masonic or Templar groups as villains.** The Auric Order is fictional.
9. **No invented Coast Miwok ceremony at Steep Ravine.** The rite borrows only from Greek mysteries and 1970s Bay Area bathing culture.
10. **No sexual violence**, ever, on or off the page.
11. **Junie's pull toward death is never romanticized** and is never shown with method detail. Her friends always notice; she always has a way back. (Kept by the sheet writer as a self-harm safety rule; it does not limit other deaths.)
12. **The Ascension is not a poisoning.** No poisoned drinks, no "Kool-Aid". The 12,000 die (where they die) by upload: they go still in their rows. It echoes Jonestown in structure only.
13. **No mockery of real faiths, Christmas, Hanukkah, Kwanzaa or the Day of the Dead.** Satire aims at the Church of the Twin for exploiting them.
14. **No Transmetropolitan copying:** no red/green glasses, no bowel disruptor, no two-headed cat, no "filthy assistants".
15. **The Loin uprising is righteous.** Mama Rue and the trans characters are full people, not victims or punchlines. Show the cost to them as real, never as a joke.
16. **Sister Halcyon, Delphine and their followers are sincere people with dignity**, in life and in death.
17. **Steep Ravine at night is dangerous** (sneaker waves, fast tide, cliff in the dark), never a safe outing.
18. **A content-warning page opens V6** (now: earthquake, fire, death and graphic injury). Add a content-warning line to any volume with a death on the page (suggested).

### 6d. GORE & INJURY RENDERING GUIDE (inked style)

The look is a 1990s inked noir comic with pixel restraint, not a splatter film. Gore is **specific, small in area and heavy in meaning**.

**Blood colours by light (use these hexes):**

| Light | Fresh blood | Drying / old blood | Notes |
|---|---|---|---|
| Neutral / white (hospital, morning) | #8a1520 | #4a1012 | Dark, not cherry. Never #ff0000. |
| Sodium streetlight | #3a1408 (reads almost black-brown) | #1e0c08 | Under sodium, blood is BLACK. This is the most noir image in the book: black pools that shine. |
| Twin gold | #6a2a10 with a gold highlight #f0bd3e | #3a1a0a | Blood turns bronze under gold light. |
| Theogen cyan | #1a2a30 (black-teal) with a #3fe3d4 highlight | #0d1518 | Blood looks black-green. |
| Fire | #a8301a with orange highlights #f29b3a | #5a1a10 | The only light where blood reads red-orange. |
| Blood eye POV | #efe7f0 (blood shows WHITE in the red view) | — | A strong visual trick for blood-eye panels. |

**How to ink blood:**
- Solid black or dark-red flat shapes with a single sharp white highlight (the pixel-heritage "chunky highlight"). No airbrushed gradients.
- In rain, blood **thins and runs**: draw it as pale diluted streaks (#8a1520 at 40%) running along gutters and off chins, pooling into black puddles that reflect streetlights.
- On wet asphalt, a blood pool is a black mirror: it reflects the sodium lamp above it.
- Spatter is small: a few dots, never sprays across the panel.

**Wounds:**
- **Cuts:** a clean dark line with a lip of pink (#c46a7a) at the edges, blood running in one or two lines along gravity.
- **Blunt trauma (batons, riot drones, falling masonry):** swelling, plum-black bruises (#3a1a3a with #6a3a5a edges), split lips, a closed eye. Crush injuries from the quake: limbs pinned under brick and timber; we see the pinned limb, the dust, the face. Grey dust (#8d8496) coats everything and turns blood to mud-brown.
- **Gunshot or stab (if a writer uses them):** a small dark entry, a dark stain spreading through cloth, the cloth darker and wet-shiny; the face matters more than the hole.
- **Burns (the shack, the quake fires, Coit Tower's rig):** first-degree as angry red-pink (#d96a5a) skin; deeper burns as glossy pink-white blistered patches with black char edges (#141014); clothing melted into strips; singed eyebrows and hair; smoke-black (#141014) around nostrils and mouth.
- **Soot:** flat black smudges with a dry matte texture, streaked by sweat or rain into pale lines down the cheeks.
- **Smoke inhalation:** grey lips, streaming eyes, black spit, coughing doubled over.
- **The Rot / neurological injury (Hell Rot, Sunday after the Lifeboat, Ana if in the chair):** never gore. Draw it in the eyes and hands: unfocused gaze, a slack side of the mouth, a tremor (doubled ink line).
- **Upload death (the Ascension, the Lifeboat):** no wound. The body goes still, the eyes open and empty, the Halo still glowing gold on the face while the skin goes grey (#8d8496 undertone). A thin line of blood from one nostril (suggested) is the only blood.
- **Theogen death (failed splice, the god-gene in adult tissue, Delphine):** the cyan light under the skin flickers out in patches, leaving dark grey-blue skin (#2a3540) where the light was. Never mutation, never a monster: a person whose light goes out.
- **Destructive laser scan (Julian, V4 flashback):** clinical, not splatter. A steel table, a head under a red-gold laser grid, layers of light; the scan seen as fine rising smoke and light from a closed surgical drape. Dr. Hale's face is the horror. (The V4 page plan said "light and fog only"; v2 may show the drape, the steel and a gloved hand with blood on it.)

**How to show a death:**
1. The moment before (a face, a hand reaching).
2. The moment itself (one panel, often a detail: a hand opening, a Halo falling, a light going out).
3. The body as a person: eyes, a ring, a shoe, someone kneeling.
4. A reaction close-up.
5. A silent panel (rain on the body, the fog still moving, the City not noticing).

**Bodies:** dead people are drawn with care: closed or half-closed eyes, mouth slightly open, skin greyer and flatter in colour (lose the warm shade), no motion lines. A coat over a face, a blanket, a hand left uncovered. In the quake: rescuers laying people in a row on the pavement and covering their faces with whatever they have (coats, Christmas tablecloths, newspaper — Mondo 3000 pages, suggested).

**Panel grammar for gore:**
- One gore panel per page as a rule (splashes excepted).
- Use close-ups for wounds and wide shots for the scale of loss. Avoid medium "spectacle" framing that lingers on a wound for its own sake.
- Put the gore in shadow where possible: let the sodium light or the black hide half of it. Implication plus one sharp detail is stronger than everything shown.
- Never with Tem or Ione (6c, limit 1).

**Prompt words for gore that image models follow:** "dark blood, almost black under orange streetlight", "a thin line of blood diluted by rain running down his jaw", "a deep cut across the forearm with blood running to the wrist, inked in flat black with a white highlight", "a plum-black bruise swelling the left eye shut", "burned sleeve fused to the skin, glossy blistered pink and black char", "grey brick dust coating the face, blood turned to brown mud", "a body under a coat on wet pavement, one hand visible, a wedding ring".

### 6e. Darker-tone checklist (run it on every page)

1. One named light source; most of the frame dark?
2. Weather doing something?
3. Anyone tired, cold, hurt or afraid who should be?
4. A consequence carried from an earlier page (soot, burns, bruises, a bandage, Moreau's size, the spiral's height, a death)?
5. If someone dies: is there a face, a detail, a reaction and a silent beat?
6. Is anyone who suffers shown as a person with a name?
7. Does the page break any limit in 6c? (Tem and Ione never injured on the page; no sexual violence; failed splices never monsters.)

---

## CAST — locked looks

Each character has a LOCKED LOOK (never changes), NEVER-CHANGE rules, and STATES (the only allowed changes, each tied to a story moment).

### @HellRot — Dr. Hell Rot, PhD (Eli Rothschild)

**Locked look:** Dr. Hell Rot, a 30-year-old man, very tall (191 cm) and gaunt, narrow shoulders, a slight stoop, light-medium olive-beige skin (#e8b08a) with grey under-eye hollows, a long narrow hollow-cheeked face, sharp jaw, clean-shaven, thin straight nose, thin flat mouth. Shock-bleached stark white hair (#f2f4f8) in a permanent asymmetric Jekyll-and-Hyde split. On his RIGHT side (the VIEWER'S LEFT): wild, jagged, unruly spiked white locks falling forward, over a dark blood-red RIGHT eye (#d32f3f iris in a #3a0a10 socket) with one pinpoint of white light. On his LEFT side (the VIEWER'S RIGHT): sleek, neatly combed, swept-back clinical white hair, over a cold ice-white LEFT eye (#e8f4ff), nearly colourless. The two hair styles meet along a rough line down the middle of the head. Eyebrows dark brown (#3a2418). A faint raised pink neural-lace scar (#c46a7a) peeks along the temples and hairline through the white hair. Stained off-white knee-length lab coat (#e9e4dc), burned black and ragged at the hem and both cuffs, over a loud 1990s print shirt in magenta, teal and acid-yellow zigzags, charcoal trousers, worn black lace-up boots. Holds a backlit 1-litre glass jar in his left hand with a cute smiling pink axolotl (#f7a6c2) in it, three feathery rose gill stalks per side glowing softly in clear water. Not bald, no glasses, no hat.

**Never change:**
- Before the flatline (V0 pages 1–5): neat medium-length dark-brown hair (#3a2418) and two matching dark-brown eyes (#3a2418). No scar. Never show the white hair or the mismatched eyes there.
- From V0 page 7 to the end: stark white hair (#f2f4f8) in the asymmetric split: wild, jagged, spiked on his RIGHT (VIEWER'S LEFT), sleek, combed, swept back on his LEFT (VIEWER'S RIGHT). Never bald, never dark-haired, never symmetric.
- Blood-red eye = his RIGHT = VIEWER'S LEFT, under the wild side. Ice-white eye = his LEFT = VIEWER'S RIGHT, under the sleek side. Every panel. Flipped only in mirrors and from behind.
- The blood eye always has its pinpoint of white light.
- The faint raised pink neural-lace scar always peeks along the temples and hairline through the white hair.
- NO glasses, NO sunglasses, NO tinted lenses of any kind (and never red/green lenses), no hat (except the chapter-card silhouette and Route B).
- The lab coat is always on (except @HellRot:SPRINGS and sleep).
- Tall and thin. Never muscular.
- Moreau is in his hand or near him in V0–V3; at the House in V4–V6.
- He does not kill (the Rot Code). His gun, the Gelastic, is non-lethal. Only a deliberate, major story beat may break the code.
- He never uses gas on the page in the default comic.

**States:**
A DELTA that starts with `FULL LOOK:` REPLACES the locked prompt. All other deltas are added to it.

| ID | Trigger (vol / beat) | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@HellRot:2044** | V0 pages 1–2 (Berkeley, before the flatline) | `FULL LOOK: Eli Rothschild, a 25-year-old graduate student, an ordinary young man nobody would look at twice: tall (191 cm) but slouching so that it does not show, a fuller face, upright posture, light-medium olive-beige skin (#e8b08a), normal neat medium-length dark-brown hair (#3a2418), ALL ONE COLOUR, two matching dark-brown eyes (#3a2418), dark eyebrows, clean-shaven, a tired polite expression, NO scar. A clean pressed white lab coat with no stains and no burns over a plain grey t-shirt and jeans, a blank ID card on a lanyard, a thin grey electrode headband across his forehead with one cable. No white hair, no red eye, no pale eye.` | Face shape, skin | V0 page 2 (the Index reads zero) |
| **@HellRot:FLATLINE** | V0 pages 2–5 (the four minutes) | `FULL LOOK: Eli Rothschild, a 25-year-old graduate student, lying on his back on a tiled lab floor, dead: skin grey-blue, lips blue-grey (#6a7a8a), two matching dark-brown eyes half-open and fixed, a thread of saliva at the mouth corner, neat dark-brown hair that is just beginning to bleach white from the roots at the temples where the electrode cables touch, the electrode headband and its cable still attached, a clean white lab coat open over a grey t-shirt, one hand open on the tiles. No scar yet.` | Face shape | V0 page 6 (Fax restarts his heart) |
| **@HellRot:TURNING** | V0 page 6 (the first minutes after his heart restarts) | `FULL LOOK: Eli Rothschild, 25, just brought back from death, sitting up on a tiled lab floor, grey-skinned and shaking. THE CHANGE IS HAPPENING: his dark-brown hair is bleaching stark white from the roots outward, strands lifting as if charged, the white spreading from the temples, wilder on his RIGHT side (the VIEWER'S LEFT) and already falling smooth on his LEFT (VIEWER'S RIGHT). His RIGHT eye (VIEWER'S LEFT) has flooded blood-red, almost black, with one pinpoint of white light; his LEFT eye (VIEWER'S RIGHT) has drained to ice-white. Faint raw pink marks at both temples where the cables burned. A clean white lab coat open over a grey t-shirt, an electrode headband pushed up into the hair.` | Face shape, skin | End of V0 page 6 |
| **@HellRot:TURNED** | V0 page 7 (by breakfast: the lab names him) | `FULL LOOK: Hell Rot on his first morning, age 25: the same soft ordinary face as the student he was, but with stark white hair (#f2f4f8) in a short student cut in the asymmetric split: on his RIGHT (VIEWER'S LEFT) wild, jagged and standing up; on his LEFT (VIEWER'S RIGHT) sleek and combed back. His RIGHT eye (VIEWER'S LEFT) blood-red, almost black, with a pinpoint of white light; his LEFT eye (VIEWER'S RIGHT) ice-white. Faint pink marks at the temples. Dark-brown eyebrows. Pale, hollow-eyed, in yesterday's clean white lab coat and grey t-shirt, creased from sleeping in them.` | Face shape | End of V0 page 7 |
| **@HellRot:EXILE** | V0 beat 5 (montage 2044–2049) | `Mountain years: thinner than ever, the white hair grown to ear length and unkempt on both sides, a grey wool watch-coat over the lab coat, mud on the boots, hands wrapped in fingerless gloves, carrying the axolotl jar up a trail.` | Hair colour, eyes | End of V0 beat 5 |
| **@HellRot:PRE-FIRE** | V0 beats 6–19 | `The lab coat is stained and patched but NOT burned; the hem and cuffs are whole. He carries a paper diner coffee cup (blank) in his right hand (beats 8–9).` | Everything else | V0 beat 20 (the fire) |
| **@HellRot:SPRINGS** | V0 beats 11 and 17 (in the hot pool; the delivery) | `Shown only from the chest up in black steaming water, bare thin shoulders and collarbones, skin beaded with water, the white hair damp, the lab coat folded on a rock beside him with the axolotl jar on top. Modest framing, water at mid-chest.` | Hair colour, eyes, face | Out of the water (beat 19) |
| **@HellRot:SOAKED** | V0 beats 17–21 (after the pool, the tide race, the climb); V1 flood streets (shins only); V6 beats 12–27 (storm) | `Soaked through: the lab coat dark and clinging, the wild side of his white hair plastered flat and grey-white to his forehead with a few spikes still standing, the sleek side slicked back and dripping, water running off the chin, breath steaming, teeth bared in a shiver, trouser legs wet to the knee.` | Eyes stay sharp; the two hair styles stay readable | When he is indoors and dry; V6 ends at 1 a.m. dry wind |
| **@HellRot:SOOT** | V0 beat 20 to beat 30 (the fire to the House); V6 beats 25–28 (the fire, the press) | `Smudged with black soot on the forehead, left cheek and hands, soot greying the white hair, the coat freshly scorched and smoking at the hem, eyes red-rimmed from smoke, a faint orange firelight glow on one side.` | Eye colours stay clear; the two hair styles still read | V0: after the towel at the House (beat 30). V6: Epilogue dawn if washed (otherwise stays on the choice spread) |
| **@HellRot:BURNED-COAT** | V0 beat 20 | `(This is already in the locked prompt.) The burns are permanent: black ragged hem, burned cuffs, a scorch mark the size of a hand on the left hip (suggested).` | — | Permanent from V0 beat 20 |
| **@HellRot:SANTA** | V2 beat 14–15, optional (the Geary mass; canon item gets him in free) | `Wearing a cheap red Santa suit jacket (#c3343f) with white trim OPEN over the burned lab coat, no Santa hat, no beard; he holds the jar.` | No hat, no beard: the white hair shows; eyes; coat still visible underneath | End of the Geary scene |
| **@HellRot:METERS** | V1 beat 22 (the meters appear) and any later "meter" panel | `Two small glowing shapes float beside his head: a smooth gold circle on the viewer's left and a banded cyan double helix on the viewer's right, like game meters (no numbers).` | Face unchanged | Panel only |
| **@HellRot:TOUCHED** (Sainthood gold + Helix pulse, default path, both meters) | First: V3 beat 24 (dawn reflection). Then V4 murals/canonization close-ups, V6 bridge and choice spread | `Faint smooth gold (#f0bd3e) sheen creeping through the wild white hair and over the right side of his face (viewer's left, around the blood eye), and faint banded cyan (#1fa89d to #3fe3d4) pulsing under the skin of the left side of his face and neck (viewer's right, around the pale eye) (suggested split).` | Eyes, hair, coat. The effect is faint: 10–20% intensity in V3–V4, 30% in V6 | Panel-specific: use only in close-ups, reflections and emotional peaks, not in every panel. Stays through V6 |
| **@HellRot:ROT-1 / ROT-2 / ROT-3** | ROT-1 V4 (Clarity falls from tonight); ROT-2 V5; ROT-3 V6 | ROT-1: `Darker grey hollows under both eyes, skin a little greyer.` ROT-2: `Deep bruise-grey hollows under the eyes, lips chapped, a slight tremor drawn as a doubled line on the hands, the sleek side of his hair no longer combed and falling forward.` ROT-3: `Grey, hollow-cheeked and exhausted, eyes red-rimmed, sweat on the forehead, both sides of his hair uncombed and wild, the doubled tremor line on both hands.` | Eye colours never fade; the hair stays white | Each replaces the last; ROT-3 to the end |
| **@HellRot:INDEX-TEST** | V5 beats 3–4 | `Sitting at a clerk's table with a clipboard and pen, a folded printout in front of him, ROT-2 tiredness.` | — | End of V5 beat 4 |
| **@HellRot:QUAKE** | V6 beats 23–28 | `A 3 cm cut above his right eyebrow (viewer's left) bleeding freely, the blood thinned by rain and running down the side of his face into the collar and staining the wild white hair red-brown at the temple, grey brick dust caked in the white hair, the left coat sleeve torn at the shoulder seam, plus soot (suggested).` | Eyes, hair style | Stays to the choice spread and Epilogue |
| **@HellRot:CHAPTER-CARD** | Every chapter card | `A solid black noir silhouette of a lean man in a wide-brimmed hat and a long coat, holding a jar, against a sodium-orange fog, venetian-blind shadows (the ONLY time he wears a hat).` | — | Chapter cards only |
| **@HellRot:EYE-CORRUPT** (route-only, NOT default) | Only if a route is chosen and the eyes are corrupted | `Blood eye bleeding thin gold veins into the white; pale eye frosted over with white crystals.` | — | Route pages only |
| **@HellRot:HALOS** (Route B only) | Route B climax | `Wearing gold-framed Church Halo AR glasses (#f0bd3e), and the wild side of his hair now combed sleek like the other: the Church has erased the split, both sides swept back.` (The only exception to "no glasses" and to the split, and only in Route B.) | — | Route B only |
| **@HellRot:SPLICED** (Route C only) | Route C "First Light" | `A thin banded cyan line glowing under the skin of the left forearm, brighter than TOUCHED.` | — | Route C only |
| **@HellRot:BURNED-HANDS** (suggested) | V0 beat 20 (he grabs the manuscript from the burning shack) | `Right palm and the back of the right forearm burned: glossy red-pink blistered skin with black char edges, the coat cuff fused in strips, the manuscript held against his chest with his left arm.` | Eyes | Raw V0; wrapped in white gauze bandage V1–V2; pink new skin V3–V6 |
| **@HellRot:BLOODIED** (suggested, writer's call) | V1 beats 15–19 (the uprising) | `A split lower lip, a cut at the hairline on the wild side with a thin line of blood running down his temple and thinned by rain, red in the white hair, a plum-black bruise on the left cheekbone.` | Eyes clear | Bruise fades green-yellow by V3 |

### @Moreau — Moreau, the axolotl

**Locked look:** Moreau, a pink axolotl (#f7a6c2) with three feathery frilled gill stalks on each side of his head, the gill fronds darker rose (#e0708f) and fringed like feathers, a wide flat head, a wide gentle closed-mouth smile, tiny round black dot eyes with one white highlight each, a soft smooth body with a pale belly (#fbd0de), four small stubby legs with tiny splayed fingers, a long flat tail with a soft fin along the top. Calm, friendly and alive, floating in clear water with a faint pink glow. Never scary, never slimy, never body horror.

**Never change:**
- Always pink. Always feathery gills, three each side. Always smiling.
- Never menacing, never body horror, never slimy or monstrous.
- He only grows. Never smaller in a later volume.
- He never speaks. "( . )" only.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Moreau:SIZE1** | V0 (all) | `12 cm long, in a 1-litre glass jar with a dented tin lid, carried in one hand.` | Look | End of V0 |
| **@Moreau:FIRELIT** | V0 beat 20 | `The jar held against a chest, glowing orange in firelight, Moreau coral-pink, pressing his hands to the glass.` | Smile | End of beat 20 |
| **@Moreau:SIZE1B** | V1 (V1 outline: "one size bigger") | `18 cm long, in a 4-litre glass jar with a wire bail lid, carried in one hand with effort or in the crook of an arm.` | Look | End of V1 |
| **@Moreau:SIZE2** | V2 | `28 cm long, in a 10-litre glass jar carried in both arms against the chest.` | Look | End of V2 |
| **@Moreau:SIZE2B** | V3 | `38 cm long, in a 20-litre glass carboy jar with a cork, carried in both arms, heavy, the gills touching the glass.` | Look | End of V3 |
| **@Moreau:SIZE3** | V4 ("now in a tank") | `60 cm long, in a 200-litre glass aquarium tank in a plant-filled conservatory, glowing pink.` | Look | End of V4 |
| **@Moreau:SIZE3B** | V5 (tank too small by dawn of the 31st) | `85 cm long, cramped in the same aquarium tank, tail curled against the glass.` | Look | V5 beat 20 |
| **@Moreau:SIZE4** | V5 beat 20 (bathtub filled) and all V6 | `140 cm long, filling a white clawfoot bathtub, pink and enormous, gills fanning over the rim, looking up.` | Smile, kindness | Permanent. EP default: taken in by the Cal Academy aquarium (open choice) |
| **@Moreau:REGEN** | Once per Issue, in a fight | `A soft pink-white light pouring out of the axolotl and washing over everyone nearby, small healing sparkles.` | Smile | Panel only |

### @Duchess — The Duchess Nyx (Theodora Nyquist)

**Locked look:** The Duchess Nyx, a 50-year-old woman, 170 cm, slim and upright, fair cool-toned skin (#f6cfae) with fine lines at the eyes, a sharp oval face with high cheekbones, a long straight nose and a knowing smirk. Grey-green eyes (#7a8a7a) (suggested) under arched thin brows, dark lipstick (#5a1a2a) (suggested). A precise chin-length silver bob (#d9d6e3) with a blunt fringe. A long black velvet dress (#2a1530) with a high collar and long sleeves, worn thin at the cuffs, a double strand of pearls, a dark denim jacket thrown over her shoulders (suggested), black heeled ankle boots. A chrome lighter always in her right hand. Composed, imperious, theatrical and broke.

**Never change:**
- Silver bob, black velvet, pearls, chrome lighter. Always composed, even at her worst.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Duchess:VAULT** | V2 beats 19–22 (ferry, vault) | `Long black velvet coat with a faux-fur collar, black leather gloves, breath steaming in frost, a torn ledger page in her coat pocket.` | Bob, pearls | End of V2 |
| **@Duchess:REVEAL** | V5 beat 9 | `Standing alone in the middle of the salon, everyone's eyes on her, the lighter closed in her fist.` | Composure | End of beat 9 |
| **@Duchess:PRESS-DAWN** | V6 beat 28 | `Sleeves pushed up, ink and soot on her hands and cheek, holding a freshly printed newspaper up to a work light.` | Bob, pearls | V6 end |

### @Junie — Junie Vasquez

**Locked look:** Junie Vasquez, a 32-year-old Latina woman (suggested), 175 cm, strong and athletic with a skater's broad shoulders and powerful thighs, warm medium-brown skin (#b97a52), a square jaw, high round cheekbones, a big wide grin with a small gap between the front teeth (suggested), dark brown eyes (#2a1a14) with smile lines. Dark brown hair (#2a1a14) in a high ponytail under a red bandana (#d32f3f) tied as a headband. A red long-sleeved roller-derby jersey (#c3343f) with sleeves pushed to the elbows, a small gold crucifix (#f0bd3e) on a thin chain, black elbow pads, black knee pads over matte graphite robotic knee braces, black cargo shorts over black leggings, black high-top sneakers. The most expressive face in the cast.

**Never change:**
- Red bandana, ponytail, gold crucifix, derby pads, the grin.
- Never drawn as reckless with her life for a laugh.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Junie:DRIVING** | V0 beat 29; V1 beat 3; V4 beat 1 | `Behind the wheel of an old boxy electric van, a small crucifix swinging below the rear-view mirror, one hand on the wheel, mouth open singing loud punk, dashboard light from below.` | — | Panel |
| **@Junie:SKATES** | V1 beat 21 and every press-dawn page; EP beat 1 | `On black roller skates with red wheels, a tied bundle of newspapers under each arm, skating low into the fog.` | — | Panel |
| **@Junie:SOAKED** | V6 beats 12–27 | `Soaked in the storm: jersey dark and clinging, bandana dripping, ponytail plastered to her neck, rain shell open.` | Crucifix visible | V6 1 a.m. |
| **@Junie:DERBY** | V4 beat 20 (optional) | `In a black derby helmet with a blank star cover, skating hard on a banked track under arena lights.` | Bandana under the helmet | Panel |
| **@Junie:REPO** | Running gag V1–V6 | `In the background, two tired repo men with a clipboard look at her knees.` | — | Panel |
| **@Junie:PLUNGE** | EP beat 3 | `In a plain black one-piece swimsuit and a red swim cap, gold crucifix, wading into cold grey water at dawn, grinning.` | Crucifix | EP |
| **@Junie:WOUNDED** (suggested, writer's call) | After any fight where she uses Cover (V0 Santas, V1 uprising, V5 forest, V6 quake) | `A plum-black bruise on the left forearm and a split eyebrow with a strip of tape over it, blood dried at the hairline, still grinning.` | Bandana, crucifix | Carries to the next volume, fading |

### @Yara — Yara Nyx (Yara Nyquist)

**Locked look:** Yara Nyx, a 23-year-old woman, 165 cm, slim and very still, light-medium skin (#e8b08a), an oval face with a narrow chin, a flat serious mouth, straight dark brows. Dark brown eyes (#2a1a14) behind thick dark rectangular glasses with black frames that catch a white highlight on the top edge. Long straight dark brown hair (#3a2418) past the shoulders, parted in the middle. A red pencil (#d32f3f) tucked behind her LEFT ear (on the VIEWER'S RIGHT). A blue knit sweater (#3f5a8c) with the sleeves pulled over her wrists, dark grey jeans, black ankle boots, a canvas satchel full of printouts. She looks straight out at the viewer.

**Never change:**
- Glasses, red pencil behind the ear, long dark hair, the direct stare. Frame her tightly.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Yara:FIELD** | From V2 beat 2 on, outdoors | `A long dark navy duffle coat over the blue sweater, a grey scarf, the satchel.` | Pencil, glasses | Indoors |
| **@Yara:SPIN-SUBJECT** | V5 beat 17 | `Sitting in a steel lab chair, a clear gas mask over her nose and mouth, three electrode leads taped to her temples, glasses folded in her lap, eyes closed, calm, monitor light on her face.` | Hair, pencil (behind the ear) | End of V5 beat 17 |
| **@Yara:AFTER-GAS** | V5 beat 17 end to beat 19 | `Pale, red marks from the mask on her cheeks, glasses back on, a blanket around her shoulders.` | — | V5 end |
| **@Yara:SOAKED** | V6 storm scenes (if outdoors) | `Hair soaked and stuck to her cheeks, glasses beaded with rain.` | Pencil | V6 1 a.m. |

### @Fax — Felix "Fax" Okoro

**Locked look:** Fax Okoro, a 31-year-old Black man of Nigerian descent (suggested), 178 cm, wiry and loose-limbed, deep brown skin (#7b4a2f), an oval face with a ready smile, full lips, warm dark brown eyes (#1b120d) with heavy lids, thick brows. Black locs (#1b120d) tied up high on his head in a thick bundle. A small round grey metal neural-jack port (#9aa3ad) set in a ring of scar tissue (#8a5a5a) at his RIGHT temple (on the VIEWER'S LEFT). Paint stains on his fingers in magenta, yellow and cyan. A purple 1990s collage jacket (#6a3fa0) covered in sewn-on cut-out patches of shapes, stars and photocopied faces, over a black t-shirt, black jeans, paint-spattered sneakers.

**Never change:**
- Locs tied up, the temple port and scar on his RIGHT (viewer's left), paint on his fingers, the purple collage jacket.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Fax:2044** | V0 beats 1–3 | `Age 26, shorter locs pulled back in a band, a grey lab hoodie, a live cable plugged into the temple port with a green status light, frightened, kneeling over a body doing chest compressions.` | Port side | End of V0 beat 3 |
| **@Fax:JACK-OPEN** | V6 beat 6 (blind hour) and V6 midnight | `A thin black cable plugged into his temple port, the port's pip glowing amber, faint lower-case light reflected in his eyes.` | — | V6 1 a.m. |
| **@Fax:SOOT** | V6 beat 28 | `Soot on his face and jacket, paint and ink on his hands.` | — | V6 end |
| **@Fax:WOUNDED** (suggested, writer's call) | V0 Santarchy lesson 2 (the Candy-Cane Santa winds up at him) | `A swelling purple bruise across the right cheekbone, a scraped palm.` | Port, locs | Fades through V1 |

### @Otto — Dr. Ottoline "Otto" Prime

**Locked look:** Otto Prime, a 101-year-old woman, tiny and bird-like at 148 cm, fair very wrinkled skin (#f6cfae) with age spots, a small sharp face, a beaky nose, bright quick pale-blue eyes (#8fb4d8) (suggested) magnified behind huge round silver-rimmed glasses (#c4c4c4), a dry thin-lipped smile. Very short cropped white hair (#f2f2f2). A long baggy olive-brown cardigan (#7a6a4a) with many pockets, every pocket stuffed with small orange pill bottles, over a white blouse, grey wool trousers, sturdy black orthopaedic shoes. She is ageing on purpose and is not frail in spirit.

**Never change:**
- Tiny, white crop, huge round glasses, pill-bottle cardigan.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Otto:CRADLE** | V3 beat 11 (optional) | `Black raincoat over the cardigan, rubber boots in shin-deep water, two fingers resting on a dry lab bench.` | — | End of beat |
| **@Otto:AFIB** | V5 beat 10 | `Grey-faced, gripping the steel bench edge with both hands, glasses askew, one hand then pressed to her chest.` | Refusing expression after | End of V5 beat 10 (she recovers; seated, blanket on her knees for the rest of V5) |
| **@Otto:PRESS-WATCH** | V6 (stays home by the press, suggested) | `Sitting on a stool by the cellar press with a blanket on her knees.` | — | V6 |

### @Bishop — Bishop Null (Absalom Null)

**Locked look:** Bishop Null, a 58-year-old Black American man (suggested), tall at 188 cm with a big frame gone soft, medium-brown skin (#b97a52), a broad face with deep laugh lines, heavy-lidded dark brown eyes (#2a1a14), a wide expressive mouth. Short salt-grey hair (#cfc7bd) and a full trimmed salt beard (#cfc7bd). A white clerical collar worn on a faded black stadium tour t-shirt (#1b1b22) with a cracked, peeling silver print of a sunburst (no words), a worn black blazer over it, black trousers, scuffed black loafers. Huge preacher's hands with long fingers.

**Never change:**
- Collar, salt beard, big hands, tour shirt (except the silver suit in V6).

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Bishop:SILVER-SUIT** | V6 beat 4 (straightens it) and beat 10 (Palace pulpit) | `Wearing a shiny old silver suit slightly too tight at the waist, with the white clerical collar, a folded handwritten sermon sticking out of the breast pocket.` | Beard, hands | V6 end |
| **@Bishop:PHONE** | Any night (his dying father calls) | `Holding an old phone to his ear, head bowed, eyes closed.` | — | Panel |

### @Pru — Prudence "Pru" Abernathy-Vale

**Locked look:** Pru Abernathy-Vale, a 34-year-old woman, 168 cm, neat and upright, light-medium skin (#e8b08a) with freckles across the nose, a heart-shaped face, sharp hazel eyes (#7a5a2a) (suggested), thin straight brows, a small tight mouth. A sharp copper bob (#c7782f) cut on a steep angle, longer at the front, tucked behind the right ear. A small gold stud earring in her LEFT ear (on the VIEWER'S RIGHT). A tailored dark green blazer (#2f4d3c) much too good for the house, a cream silk blouse, charcoal trousers, polished brown loafers. A black calculator watch on her left wrist, a single wooden abacus bead on a thin cord around her wrist (suggested placement), yellow sticky notes on her sleeve.

**Never change:**
- Copper bob, green blazer, calculator watch.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Pru:AUDIT** | V2 beat 18 | `At her desk with a printed list covered in gold highlighter, phone to her ear.` | — | Panel |
| **@Pru:LEDGER-PARTY** | V4 beat 20 (optional) | `Sleek black cocktail dress under the green blazer, a stolen data stick hidden in her palm.` | Bob, watch | Panel |
| **@Pru:WATCH** | V6 beat 5 | `Camel trench coat, looking at her calculator watch on a crowded street of bicycles.` | — | V6 |

### @Mary — Mary Okafor

**Locked look:** Mary Okafor, a 76-year-old Nigerian-American woman, 163 cm, soft and round-shouldered, deep brown skin (#7b4a2f) with fine lines, a round warm face, high cheekbones, kind tired dark eyes (#2a1a14), a wide calm smile. A full grey afro (#b8b2ab). Reading glasses with tortoiseshell frames hanging on a beaded chain around her neck. A worn green fleece zip jacket (#5a7a3f) from around the year 2000, pilled and faded, over a patterned brown blouse, a long dark skirt, comfortable flat shoes.

**Never change:**
- Grey afro, glasses on a chain, green fleece, a smile.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Mary:CROWD** | V2 beat 7 | `Standing in a crowd at City Hall in her brown raincoat, glasses on, watching.` | — | Panel |
| **@Mary:MEMORY** | V4 beat 22 | `Handing a single index card across the kitchen table.` | — | Panel |
| **@Mary:COPYING** | V6 beat 6 | `Copying handwritten journals at a cellar desk by lamplight, glasses on.` | — | Panel |

### @SaintNobody — Saint Nobody

**Locked look:** Saint Nobody, a person of medium height (about 172 cm) and medium build whose face is always half-hidden by a costume, so age and gender cannot be read, with a sly closed-mouth smile. Always one quiet touch of violet (#a487dd) somewhere on the costume. A small golden apple charm pinned somewhere on the costume (suggested). They move like a trickster: light on their feet, head tilted, about to ask a question.

**Never change:**
- NEVER the same costume twice. Always violet somewhere. Never a clear repeatable face.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@SaintNobody:SANTA** | V0 beat 24 (hidden in the Santa crowd; the sprite costume) | `Costume: a Santa hat, a big white beard hiding the face, a lilac-violet robe (#a487dd) instead of a red suit.` | V0 |
| **@SaintNobody:CHALK** | V0 beat 12 (implied: whoever chalked Revelation 13:1) | `Only a hand with chalk dust on the fingers and a violet sleeve cuff, at the edge of the frame.` | Panel |
| **@SaintNobody:CHURRO** | V1 beat 5 (the Wharf) | `Costume: a churro vendor in a paper hat and a striped apron with violet stripes, a cart.` | V1 |
| **@SaintNobody:WAITRESS** | V1 beat 10 (Ghost Diner) | `Costume: a diner waitress in a pale violet uniform, a big curly wig, a coffee pot.` | V1 |
| **@SaintNobody:NORTONIAN** | V2 beat 19 | `Costume: a Nortonian street preacher in a paper crown and a faded violet sash, chalk in hand.` | V2 |
| **@SaintNobody:POSTER-CREW** | V3 beat 18 | `Costume: a paste-up crew member with a bucket and brush, a violet painter's cap, glitter on the cheeks.` | V3 |
| **@SaintNobody:REPO-FAN** | V4 beat 20 (Cow Palace) | `Costume: a tired repo man in a work jacket with a violet derby-team scarf, cheering.` | V4 |
| **@SaintNobody:CLERK** | V5 (recount, suggested) | `Costume: a recount clerk with rubber thumbs and violet sleeve garters.` | V5 |
| **@SaintNobody:POPE** | V6 beats 11 and 14 (barge stowaway; Baker Beach) | `Costume: a tall paper pope hat painted violet, a rain poncho, holding a marker and a dark Halo out to someone.` | V6 |

### @Emperor — The Emperor (Norton II, Emperor of the Twin)

**Locked look:** The Emperor: NO face and NO body. A soft round radiance of smooth warm gold light (#f0bd3e fading to #fff3c4 at the centre and to transparent at the edge), the ONLY smooth gradient in the image, ringed by a circle of about twenty small separate gold dots, floating on the nearest screen or in the fog. Around it the grey dithered fog glints with gold pixels. The light falls on nearby faces and casts no shadows. Calm, warm, enormous and lonely. No human features, no eyes, no mouth, no robot.

**Never change:**
- Never a human face (except the V2 glitch frame "an old man in a dented crown", and Route D's borrowed face). Always smooth gold. Always signs *Norton II*. An injured person, not a monster: never menacing eyes, never a robot.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Emperor:SAL** | V1 beat 6; V4/V5 route scenes | `The radiance is absent; instead faint gold glints swirl inside a glass automaton case and gather in the automaton's painted eyes.` | No face of its own | Panel |
| **@Emperor:STREET-SCREEN** | V1 beat 17–18 | `A street screen flickering from riot footage to soft gold radiance, its gold light on the rain and the crowd, one dot stuttering out of the ring.` | — | Panel |
| **@Emperor:DECREE** | V1 beat 19; V2 beats 3, 19; V3 beat 19; V4 beat 1 | `Fog over a building forming large glowing gold-edged blank letter shapes (lettering added later), with gold glints.` | — | Panel |
| **@Emperor:REGALIA** | V2 (over City Hall) | `The fog above the gold dome shaped into giant gold braid and epaulettes, as if the sky wore a uniform.` | — | Panel |
| **@Emperor:CROWNED-GLITCH** | V2 beat 15 | `For one frame every face on the giant cathedral screen becomes the same old man in a dented gold crown and a shabby military coat, drawn as a flat stamp-like portrait.` | — | One panel only |
| **@Emperor:FROST** | V2 beat 21 | `Fog entering a cryonics vault through a vent and writing on frost with fingertip-like gold-lit lines (blank shapes).` | — | Panel |
| **@Emperor:BREATH** | V3 beat 21 | `The fog pouring down into three hundred open mouths around a bonfire, gold glints sparkling in it.` | — | Panel |
| **@Emperor:CANONIZE** | V4 beat 1 | `Every feed screen in the panel showing the gold radiance beside a gold-leaf haloed portrait of a bald man.` | — | Panel |
| **@Emperor:LAB-SCREEN** | V5 beat 18 | `A dark lab monitor holding a dim, small gold radiance; at its very edge, a cold white flicker.` | — | Panel |
| **@Emperor:STORM** | V6 beat 12 | `Gold glints swirling in panic around the bridge towers, the fog torn and thinned by driving rain, gaps of black sky showing.` | — | Until midnight |
| **@Emperor:STILL** | V6 beat 22 (nine seconds) | `The whole City's fog frozen motionless, rain falling straight through it, cyan threads and gold glints suspended inside the grey.` | — | One silent full-width panel |
| **@Emperor:CONVULSION** | V6 beat 23 | `The fog heaving and folding on itself like a body in a seizure, gold and cyan sparks spraying, every screen in the City strobing gold.` | — | V6 beat 24 |
| **@Emperor:SORRY** | V6 beat 24 | `Every window in the street fogged over with swirled writing shapes (blank; lettered later), every person's aura flaring gold at once.` | — | Panel |
| **@Emperor:SCATTERED / DEAD** (branch: endings where the storm scatters them or they are ended; "ending them is murder") | V6 after midnight, route/ending pages | `Every screen in the panel going black one by one, the last radiance shrinking to a single gold dot that goes out; the fog thin, plain grey, no glints at all; rain on the dead glass.` | — | Permanent in that ending |
| **@Emperor:WRONG-FACE** (Route D only) | Route D debate | `A gold radiance trying to form a human face out of light and getting it slightly wrong: eyes at different heights, the mouth too wide.` | — | Route D only |

### @Julian — Julian Rivet V

**Locked look:** Julian Rivet V, a 42-year-old white man, 180 cm, slim and narrow-shouldered, pale tired skin (#f6cfae) with blue shadows under the eyes, a long gentle face, a high forehead, a fine straight nose, a soft uncertain mouth, light grey eyes (#a8b4c0) (suggested). Short neat sandy-gold hair (#b08a4a) going thin at the temples. A faded blue denim work shirt (#3c5a8a) buttoned to the top, with a single flake of gold leaf caught at the collar, dark trousers. Drawn semi-transparent, about 65% opacity, like a ghost: the background faintly visible through him, a cold dawn light on him.

**Never change:**
- Always a little see-through in the present. Denim and a gold flake. In speech, lower-case captions.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Julian:PHOTO-2038** | V2 beat 17 (Rivet Hill photograph) | `Fully solid, age 31, in a denim jacket, smiling, his arm around a woman whose face has been cut out of the photo; her arm glows faintly cyan.` | Hair, face | Panel |
| **@Julian:DYING** | V4 beat 19 flashback | `Solid, gaunt and grey, a hospital gown, a thin oxygen tube under the nose, sitting on the edge of a steel table, calm, holding Dr. Hale's hand.` | — | Flashback |
| **@Julian:SCAN** (v2: shown) | V4 beat 18–19 flashback (the destructive laser scan under xenon) | `Lying on a steel surgical table under a closed surgical drape, the shaved head held in a steel frame, a red-gold laser grid sweeping across it, fine smoke rising, the Index monitor glowing; we see the frame, the light and the smoke, and a gloved hand with blood on the glove.` | — | Flashback |
| **@Julian:DAWN** | V4–V6 dawn scenes; Route D | `Semi-transparent in cold dawn light, standing at the edge of the panel.` | — | Panel |
| **@Julian:JACK** | V6 beat 6 (Fax's jack) | `A faint translucent outline of the man reflected in Fax's eyes and in a black screen.` | — | Panel |

### @Karl — Karl (the fog)

**Locked look:** Karl, the city's nanite fog: a thick low grey fog drawn as a coarse pixel-dither checkerboard of #8d8496 and #3a3442, never smooth, full of scattered single-pixel glints of white and gold that drift and sometimes gather into a brief shape (a face, a street, a word) before scattering. It hugs the streets, swallows the tops of streetlights into orange smudges, and moves faster than real fog.

**Never change:**
- Always dithered, never a smooth cloud. Parts around Ione. Never enters Villa Delirium.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Karl:2044-VENTS** | V0 beat 2 | `Faint grey dithered fog seeping from ceiling vents into a lab, sparse glints, no shapes yet.` | Flashback |
| **@Karl:FIRST-WORDS** | V0 beat 16 | `Fog over black water gathering its glints into a cluster right beside a man's ear.` | Panel |
| **@Karl:PARTED** | V0 beat 18; any Ione panel outdoors | `The fog drawing back in a clean circle around a newborn's glow.` | Panel |
| **@Karl:SINGING** | V0 beat 28 | `Fog outside cathedral windows pulsing in rows like sound waves, glints in time.` | Panel |
| **@Karl:BIRTHDAY-BREATH** | V3 beat 21 | `Fog pouring into hundreds of open mouths at once.` | Panel |
| **@Karl:STORM-THIN** | V6 beat 12 | `Rain punching holes through the fog, black sky and moon in the gaps.` | V6 1 a.m. |
| **@Karl:CYAN-THREADED** | V6 beats 21–22 | `Cyan threads running through the grey and gold, gathering at the bridge towers.` | V6 beat 23 |
| **@Karl:FROZEN** | V6 beat 22 | `Fog motionless, rain falling straight through it.` | Nine seconds |
| **@Karl:SPENT** | V6 after 1 a.m. and Epilogue | `Thin plain grey fog, no glints, pale clear sky showing above.` | EP |

### @Delphine — Delphine Ash

**Locked look:** Delphine Ash, a woman who is 90 years old but looks 30, 172 cm, slender, upright and graceful, smooth warm medium-brown skin (#b97a52) with a soft glow, an oval face with high cheekbones, full calm lips that never laugh, large dark brown eyes (#2a1a14) that are always open and never blink, straight level brows. Very long straight black hair (#1a1a1a) to the waist. A cyan spiral (the Helix) glowing on her throat in banded colour (#1fa89d, #3fe3d4, #b8fff8) with small breathing motion lines. A simple long dark teal robe (#0f3d3a) with a high open neck that shows the spiral. Barefoot. Beautiful, warm, certain and dignified.

**Never change:**
- Never blinks. Never laughs. The spiral is always there and always climbs. Dignified and sincere, never a cackling villain, even in death.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Delphine:SPIRAL-V0** | V0 | `The spiral sits low, on the left collarbone.` | — | End of V0 |
| **@Delphine:LABOUR** | V0 beats 13–18 | `In labour in a black hot-spring pool: shown from the shoulders up, wet black hair on her shoulders, gripping the rock, breathing through her teeth, her belly's glow lighting the water from below; modest framing.` | Unblinking eyes | Beat 18 |
| **@Delphine:SEIZURE-LIGHT** | V0 beat 15 | `Light inside her belly flickering too fast, strobing cyan on the water and the rock.` | — | Beat 17 |
| **@Delphine:SPIRAL-V3** | V3 | `The spiral has climbed to the base of the throat.` | — | End of V3 |
| **@Delphine:FLICKER** | V3 beat 5; V4 beats 4, 9 | `The spiral blinking out for one frame like a bad bulb, a dark gap in the glow.` | — | Panel |
| **@Delphine:SLING** | V3 beats 6, 19–20 | `A baby asleep in a teal cloth sling against her chest, glowing faintly.` | — | Panel |
| **@Delphine:SPIRAL-V4** | V4 | `The spiral now at mid-throat.` | — | End of V4 |
| **@Delphine:BEREFT** | V4 beat 9 | `Standing very straight beside an empty cradle, face frozen, the spiral flickering.` | — | Panel |
| **@Delphine:QUICKENING** | V6 beats 15–19 | `A white robe soaked through by the storm, hair plastered, the spiral at her JAW, banded cyan.` | Eyes | V6 |
| **@Delphine:DARKENING** | V6 beat 16 | `Patches of her skin going dark grey-blue (#2a3540) where the light under it has died: at the fingertips, the neck and one cheek, the edges flickering cyan.` | Beauty, calm | Spreads through V6 |
| **@Delphine:DEAD** (branch: every ending where she does not call off the Quickening or get carried off the tower) | V6 after midnight on the south tower | `Lying on the wet steel walkway of the bridge tower in a soaked white robe, the cyan spiral dark, her skin grey-blue in wide patches where the light died, her eyes still OPEN (she never blinks), rain on her face, Wren's hand about to close her eyes.` | Dignity: no mutation, no gore beyond the dead light | Permanent in that ending |

### @Ione — Ione, the Tidechild

**Locked look:** Ione, a newborn baby girl a few days old, tiny, swaddled tightly in a dark teal Theogen blanket (#0f3d3a) with a faint woven spiral pattern, only her round face showing: light skin (#f6cfae) with a faint banded cyan glimmer under it, a little dark fuzz of hair, round cheeks, a tiny mouth, and large dark eyes that are wide open, too open for a newborn, looking straight at the viewer as if she already knows. A soft cyan glow around her. A real, vulnerable baby, never menacing.

**Never change:**
- Always a baby in a teal blanket, eyes wide open, a soft cyan glow. Never more than a baby on the page (except 2069). Never evil, never doing harm, never injured on the page.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Ione:NEWBORN** | V0 beat 18 | `Just born, held up out of dark water by gloved hands, wet, unwrapped except for a towel, glowing bright cyan instead of crying, the fog parted in a circle around her.` | Beat 19 |
| **@Ione:GOLD-THREAD** | V0 beat 18 (blood-eye panel only) | `In the red blood-eye view, one thin gold thread running through her cyan light.` | Panel |
| **@Ione:SLING** | V3 | `Asleep in a teal sling on a woman's chest.` | V3 |
| **@Ione:EMPTY-CRADLE** | V4 beat 9 | (Ione absent) `An empty cradle, the blanket still dented, the mobile turning.` | V4 |
| **@Ione:WIRED** | V5 beats 14–16 | `In a padded clinical cradle, small round adhesive sensor pads on her scalp with thin wires (no needles, no wound), watching the window calmly.` | V5 beat 16 |
| **@Ione:FREED** | V5 beat 16 | `In Wren's arms outside in dripping eucalyptus, the pads gone.` | V5 |
| **@Ione:RAIN-FLICKER** | V6 beats 17–19 | `Inside a coat against a woman's chest in the storm, her glow flickering in pulses in the rain.` | V6 |
| **@Ione:2069** | Epilogue (route chosen) | `A young woman of 20, light skin, a faint cyan glow at the throat, very open dark eyes, holding a page; outfit by ending: a Saint Nobody costume, or Church gold, or plain clothes.` | EP only |

### @Wren — Wren Castillo

**Locked look:** Wren Castillo, a 24-year-old Latina woman (suggested), 160 cm, small and practical with quick capable hands, warm medium-brown skin (#b97a52), a round face with a small firm chin, steady dark brown eyes (#2a1a14), level brows, a plain kind mouth. Short practical dark brown cropped hair (#2b1a12), tucked behind the ears. Teal nurse's scrubs (#2f7a6f), worn soft, a long-sleeved black thermal under them, white clogs (suggested). A thin glowing cyan line (banded #1fa89d to #3fe3d4) around her RIGHT wrist (on the VIEWER'S LEFT). Calm, attentive, waiting for an answer.

**Never change:**
- Teal scrubs, short hair, the glowing wrist line. Always asks first.

**States:**
| ID | Trigger | DELTA | Does NOT change | Ends |
|---|---|---|---|---|
| **@Wren:SPRINGS** | V0 beats 14–19 | `Scrub trousers rolled to the knee, kneeling in a black hot pool, soaked to the waist, latex gloves on.` | Wrist glow | V0 |
| **@Wren:SINK** | V3 beat 8 | `Washing her hands at a steel sink, hands red and raw from scrubbing.` | — | Panel |
| **@Wren:INSIDE-OUT** | V4 beat 10 | `Scrubs on inside out (seams and tag showing), no sleep, folding a teal blanket.` | — | End of V4 |
| **@Wren:FOREST** | V5 beat 16 | `In the waxed coat, unclipping small wires from a baby's head one by one.` | — | V5 |
| **@Wren:STORM** | V6 beats 17–19 | `In the waxed coat soaked by storm rain, a glowing baby held inside it against her chest, hair plastered.` | — | V6 |
| **@Wren:GRIEF** (branch: if Delphine dies) | V6 after midnight | `Kneeling on the tower walkway in the rain, one hand closing a dead woman's open eyes.` | — | That ending |

### @Cask — Brother Cask

**Locked look:** Brother Cask, a 40-year-old Black man (suggested), enormous at 208 cm with massive shoulders, a thick neck and huge hands, deep brown skin (#7b4a2f) with glowing cyan veins (banded #1fa89d to #3fe3d4) branching under the skin of his arms, neck and scalp. A shaved head, a broad calm face, heavy brows, patient dark eyes (#2a1a14), a flat deadpan mouth. A heavy brown leather apron (#3a2a1a) over a sleeveless dark grey shirt, bare arms, canvas work trousers, heavy boots. Funny, not cruel.

**Never change:**
- Huge, shaved, cyan veins, leather apron. Funny, not cruel.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Cask:LADDER** | V3 beat 10 | `Arms folded, stepping aside from a tunnel ladder.` | Panel |
| **@Cask:MURALS** | V4 beat 2 | `Studying a gold-leaf mural, arms folded.` | Panel |
| **@Cask:WOUNDED** (suggested, writer's call) | V3 boss fight / V6 bridge | `A deep cut across the forearm, the blood almost black and faintly glowing cyan at the edges, veins flickering around the wound.` | Next volume |

### @Magister — The Magister Black (Desmond Achterberg)

**Locked look:** The Magister Black, a 61-year-old man, 182 cm, lean and elegant, light-medium skin (#e8b08a), a long sharp face with deep smile lines, amused dark eyes (#1a1a1a) under arched black brows, a thin showman's moustache (suggested). Slicked-back black hair (#151515) with a silver streak at each temple (suggested). An immaculate white three-piece suit (#f2f0ea), white shirt, no tie, the collar open to show a glowing magenta splice (#e33f9c) at the throat in banded light. White leather shoes. A stage magician's hands.

**Never change:**
- White suit, magenta glow, slick black hair. Never "Satanic panic": no sacrifice, no abuse, no hidden crimes.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Magister:LEDGER** | V3 beat 22 | `One hand resting on an open ledger on a lectern.` | Panel |
| **@Magister:NYE** | V6 beat 7 | `Holding a card with an obituary, beside a tombstone-shaped cake, black candles.` | V6 |

### @Halcyon — Sister Halcyon (Hallie Kowalczyk)

**Locked look:** Sister Halcyon, a 44-year-old white woman of Polish-American background (suggested), 170 cm, poised and stage-trained, fair skin (#f6cfae) with a warm glow, an oval face, a radiant wide smile with perfect teeth, warm hazel eyes (#8a6a3a) (suggested), arched brows. A perfect sweep of blonde hair (#e8cf7a) swept back from the forehead to the shoulders, never a strand out of place. A floor-length white robe (#f2efe6) with a wide stiff gold collar (#f0bd3e) like a sunburst. Behind her LEFT ear (on the VIEWER'S RIGHT) a small gold jack light (#f0bd3e with a pale #fff3c4 point) glowing through the hair. No glasses. Sincere, warm, never sneering.

**Never change:**
- Blonde sweep, white and gold, the gold light behind the ear. Sincere. Her speech never glitches.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Halcyon:BOSS** | V2 beat 6 | `Arms spread wide in a gold-leafed rotunda, a smooth gold glow behind her like a halo.` | V2 |
| **@Halcyon:BONFIRE** | V3 beat 20 | `A white wool coat over the robe, standing across a bonfire, not looking at someone.` | V3 |
| **@Halcyon:ROWS** | V6 beat 10 | `Walking rows of people in white, touching foreheads, her hands visibly trembling, smiling.` | V6 |
| **@Halcyon:ASCENDED / DEAD** (branch, writer's call: endings where the Ascension goes ahead and she uploads with the 12,000) | V6 midnight | `Sitting very still among the rows of white, eyes open and empty, the smile still on her face, the gold jack behind her ear still glowing while her skin goes grey, a thin line of blood from one nostril.` | That ending |

### @OldDee — Old Dee (Dewitt Lomax)

**Locked look:** Old Dee, a 79-year-old white man, 175 cm, soft and slack-bodied, fair wrinkled skin (#f6cfae) with liver spots on the scalp, a shaved head, a heavy-jowled face, small pale watery blue eyes (#9ab0c0) (suggested) behind gold-framed Halo AR glasses (#f0bd3e) with a gold ring round each lens, a small satisfied mouth. A long grey towelling bathrobe (#7a7a80) belted loosely, grey slippers. Sitting in a wooden chair raised on a low dais above everyone else. He never raises his voice.

**Never change:**
- Shaved head, grey bathrobe, gold Halos, a chair raised above everyone.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@OldDee:BLACK-TIE** | V3 beat 14 | `The grey bathrobe worn over a black bow tie and dress shirt, holding a crystal award shaped like an open hand.` | V3 |
| **@OldDee:DARK-HALOS** | V4 beat 15 | `Alone in a barn on his dais, the gold Halos dark, chairs empty around him.` | V4 |
| **@OldDee:DEAD** (branch, writer's call: Ascension goes ahead) | V6 midnight | `Slumped in a front-row chair at the Palace, the gold Halos still glowing on a grey, empty face, mouth open.` | That ending |

### @Marisol — Marisol Reyes

**Locked look:** Marisol Reyes, a 26-year-old Latina woman (suggested), 163 cm, wiry and quick, warm medium-brown skin (#b97a52), a direct, funny, angular face, sharp dark eyes (#1c120c), a crooked grin. Very long straight black-brown hair (#1c120c) grown out on purpose, down past her waist, often tied loosely. A blue canvas shelter apron (#3f6ab0, ties #2a4a8a) over a grey hoodie, rolled sleeves, jeans, worn sneakers. No Halo glasses.

**Never change:**
- Long hair, blue apron, a direct funny face. Her past is never shown as a flashback or a twist.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Marisol:DOORSTEP** | V3 beat 1 | `At a Victorian front door in the rain, apron under a rain jacket, asking in one sentence.` | Panel |
| **@Marisol:COIT** | V6 beat 13 | `In a soaked navy rain jacket at the door of a tower room full of cables, facing a huge silent man.` | V6 |

### @Ana — Ana Reyes

**Locked look:** Ana Reyes, a 58-year-old Latina woman (suggested), 160 cm, thin and slightly hunched, medium-brown skin (#b97a52) with tired lines, a shaved head, a long patient face, deep-set dark eyes (#2a1a14) that look away from screens, a small careful mouth. Loose grey sweatpants and a grey sweatshirt (#8a8a90), grey canvas slip-on shoes. Her left hand half-raised near her eyes as if to cover them.

**Never change:**
- Shaved head, grey sweats, the hand near her eyes. Written with compassion, never a villain.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Ana:CIRCLE** | V4 beat 14 | `Sitting in a single chair in the middle of a circle of shouting people, nodding, hand half-raised.` | V4 |
| **@Ana:AFTER-CHAIR** (branch: if she is in the Coit Tower chair at midnight) | V6 after midnight | `Small round red electrode burns at both temples, sitting on the floor wrapped in a blanket, mouth open on a word that will not come; alive.` | That ending (she survives) |

### @Huck — Huck Baptiste

**Locked look:** Huck Baptiste, a 44-year-old Black man (suggested), huge at 198 cm and heavy, with a gentle stoop, deep brown skin (#7b4a2f), a shaved head, a broad soft face, kind sad dark eyes (#2a1a14), a closed mouth. A plain dark grey work shirt and trousers (#4a4a52), heavy boots. He holds up a worn white index card with thick black hand-printed capitals (leave the card blank in the art), and a thick stack of worn cards sticks out of his breast pocket. Gentle, never a menacing giant.

**Never change:**
- Never speaks (except one "I'm sorry" in one ending). Always holding a card. Gentle with animals.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Huck:GUARD** | V4 beat 8 | `Standing guard beside a steel chair with straps under 1930s murals, holding up a blank card.` | V4 |
| **@Huck:ENOUGH** | V6 beat 13 | `Writing on a new blank card with a thick marker, then holding it up, eyes wet.` | V6 |

### @Pip — Pip Okada

**Locked look:** Pip Okada, a 19-year-old Japanese-American young man (suggested), 168 cm, slight and narrow, light-medium skin (#e8b08a), a shaved head, a small thin face, very wide watchful dark eyes (#1a1a1a), a tight closed mouth. A brown canvas animal-pen apron (#6a5a3a, straps #5a3a1a) over a grey work shirt, rubber boots, straw on his sleeves.

**Never change:**
- His silence is a vow and a choice, never a disability, never a joke; speaking is not a "cure".

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Pip:FIRST-WORDS** | V4 beat 15 | `In an animal pen, holding a card in a woman's handwriting, mouth open on his first words in four years.` | V4 |
| **@Pip:LANTERN** | V6 (with Tem) | `At a shelter table, teaching hand signs to a teenage girl.` | V6 |

### @Sal — Laffing Sal (automaton)

**Locked look:** Laffing Sal, a tall antique fairground automaton doll about 190 cm high in a dark glass case on a wooden base: a papier-mâché figure with a mop of wild red curls (#c8402a), a freckled painted face, round painted pink cheeks (#f29bb0), a huge gap-toothed open grin, glass eyes, a faded dark red dress (#7a2a2a) with a white collar. Paint cracked with age. A doll, not a woman. Her head turns slowly on a squeaking joint.

**Never change:**
- A doll, not a woman. Head turns slowly. Glass case always.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Sal:DARK** | V1 beat 6 start | `The glass case unlit, the doll a pale shape behind reflections.` | Panel |
| **@Sal:POSSESSED** | V1 beat 6; V4/V5 route scenes | `The case lit gold from inside, gold glints in the glass eyes, the head turned toward the viewer.` | Panel |

### @Hale — Dr. Imogen Hale

**Locked look:** Dr. Imogen Hale, a 52-year-old woman, 168 cm, lean and tense, light-medium skin (#e8b08a), a narrow intelligent face with lines of strain at the mouth, hooded grey eyes (#6a7078) (suggested), straight dark brows. A chin-length black bob (#2a2a2e) with one bold grey-white streak (#d8d8de) from her right temple (viewer's left) (suggested side). Surgical magnifying loupes pushed up on top of her head like a headband. A long charcoal wool coat over a dark blue high-necked sweater (#2a3a5a), dark trousers, flat black boots. Surgeon's hands.

**Never change:**
- Grey streak, loupes, the gold ring ONLY in blood-eye views.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Hale:LODGE** | V4 beat 19 | `Stepping out of darkness into one lamp's light in a brick lodge room, a denim apron with gold thread over the sweater.` | V4 |
| **@Hale:BLOOD-EYE** | Any blood-eye panel | `A thin circle of small gold dots floating above her head.` | Panel |
| **@Hale:SCAN-MEMORY** | V4 beat 18–19 flashback | `In surgical scrubs and gown, loupes down over her eyes, blood on her gloved hands, at a steel table under a red-gold laser grid.` | Flashback |

### @Vail — Cornelius Vail, the Warden

**Locked look:** Cornelius Vail, an 84-year-old white man, 172 cm and slightly stooped, fair wrinkled skin (#f6cfae), a completely bald head, bushy white eyebrows (#efe7f0), a long patrician face with a gentle smile, pale blue eyes (#9ab0c0) (suggested). A brown three-piece wool suit (#3a2a1a) with a worn denim cuff showing at the wrists, a small 1849 gold-pan pendant (#c48f52, polished thin) on a chain at his chest.

**Never change:**
- Bald, white brows, gold-pan pendant. A gold ring above his head only in blood-eye panels.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Vail:PLANT** | V4 beat 13 | `On a catwalk over two production lines, one gold, one cyan, smiling.` | V4 |
| **@Vail:BLOOD-EYE** | Blood-eye panels | `A faint gold ring of dots above his head.` | Panel |

### @Sunday — Mayor Lyle "Mister" Sunday

**Locked look:** Mayor Lyle Sunday, a 56-year-old white man, 178 cm, soft-bodied with a paunch, fair pink skin (#f6cfae), a round fleshy face, small restless pale blue eyes (#8aa0c0) (suggested), and a FIXED wide smile showing a row of teeth that never changes shape in any panel. A sandy combover (#c9b48a) lacquered in place. A navy suit (#2c3a6a) with a red sash of office (#d32f3f) running diagonally from his right shoulder to his left hip, a white shirt, a red tie, polished black shoes, a small cue card in one hand.

**Never change:**
- The smile NEVER changes. Express everything with his eyes.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Sunday:HAT** | V2 beats 3–5 (suggested) | `Wearing a small black top hat that does not suit him.` | V2 |
| **@Sunday:MOURNING** (branch: Rosa died) | V6 | `A black suit, black sash, a framed photograph of a young woman held to his chest, smile unchanged.` | That branch |
| **@Sunday:LIFEBOAT-SCREEN** | V6 beat 21 onward | `A garbled copy of his face on city screens: the same smile, the image torn by glitches and scan lines, eyes repeating.` | Permanent on screens until the Twin goes down |
| **@Sunday:BURNED** | V6 beat 25 (the rig burns out) | `Sitting on concrete steps under a fire-lit sky, round black electrode burns on both temples, the combover singed and falling forward, soot on his face and suit, the sash torn, the smile still fixed, the eyes lost and searching.` | Permanent (brain injury; he cannot find his words) |

### @Rosa — Rosa Quint

**Locked look:** Rosa Quint, a 33-year-old woman, 162 cm, neat and tense, warm medium-brown skin (#b97a52), a heart-shaped face, tired dark eyes (#2a1a14) with shadows, a small mouth often pressed thin. Dark hair (#1f1410) pulled into a neat tight bun. A burgundy blazer and skirt (#5a2a3a), a cream blouse, low heels. A blue campaign lanyard with a blank white badge around her neck. A small folded paper note always in her hand. A phone in the other hand.

**Never change:**
- Bun, lanyard, folded note.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Rosa:DINNER** | V3 beat 15 | `At a black-tie table, a full untouched wine glass in front of her, phone glowing.` | V3 |
| **@Rosa:POSTER** | V3 beat 18 (suggested) | `Reading a poster pasted on a wet pole, her hand over her mouth.` | V3 |
| **@Rosa:DEAD** (branch: V3 if Hell Rot does not file first; canon "may live or die in Issue 3") | V3 night | `Lying on wet pavement under a sodium streetlight, eyes half-open, a dark pool spreading under her head that reads almost black in the orange light, the lanyard twisted, the folded note still in her hand.` | Permanent in that branch |
| **@Rosa:TESTIFY** | V5 beat 2 | `On a witness chair in a bare room, right hand raised, the other hand shaking on her knee.` | V5 |
| **@Rosa:PODIUM** | V6 beat 8 | `At a podium in a gold rotunda, reading from a single sheet of paper.` | V6 |

### @Pell — Augustus "the Hog" Pell

**Locked look:** Augustus Pell, a 61-year-old white man, 183 cm, heavy and wide with a big gut and thick neck, ruddy rust-orange skin (#d98a5a with #b5523b shadows), heavy jowls, a broken nose, small shrewd eyes (#5a4030), a thick greying cop's moustache (#8a5a3a). A buzz cut (#8a5a3a). A rust-brown corduroy jacket (#7a3b22) over a stretched orange-brown shirt, brown trousers, scuffed boots, a cigarette between two fingers. Ugly and of the City.

**Never change:**
- Heavy, rust-orange, moustache.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Pell:SMOKING** | V1 beat 7 | `Standing on a dry step above flood water, smoking.` | V1 |
| **@Pell:OFFER** | V2 beat 8 | `Leaning in at the back of a crowd, a hand on Hell Rot's shoulder.` | V2 |

### @Ostrander — Judge Harlan Ostrander

**Locked look:** Judge Harlan Ostrander, a 67-year-old man, 180 cm, lean and upright, light-medium skin (#e8b08a), a long fair-minded face, calm grey eyes (#7a8088), half-moon reading glasses (suggested). Silver hair (#c0c0c8) with a neat side-part. A black judicial robe with a white band at the collar. Calm, careful, respected.

**Never change:**
- Black robe, silver side-part, calm. The gold ring of dots above his head appears only in blood-eye panels.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Ostrander:RING** | V5 beat 7 (blood eye) | `A faint gold ring of dots floating above his head.` | Panel |
| **@Ostrander:RECUSAL** | V5 beat 7 | `Glasses off in one hand, eyes closed, a single page on the bench.` | V5 |

### @Mags — Margarethe "Mags" Oduya

**Locked look:** Mags Oduya, a 45-year-old Black woman of Nigerian descent (suggested), 170 cm, solid and energetic, deep brown skin (#7b4a2f), a round lively face, sharp amused dark eyes (#1a1a1a), a wide mouth ready to argue. Short natural hair (#1a1a1a) cropped close. A bright orange suit (#d9682a), a black blouse, a gold hoop earring in her LEFT ear (on the VIEWER'S RIGHT), flat shoes, a tall stack of paper legal briefs under one arm.

**Never change:**
- Bright orange suit, papers under her arm.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Mags:CROSS** | V5 beat 6 | `Standing before a witness stand, briefs slapped down, pen pointed.` | V5 |

### @Desh — Desh

**Locked look:** Desh, a 29-year-old South Asian-American man (suggested), 175 cm, slim, medium-brown skin (#b97a52), an oval face, intelligent dark eyes (#1a120c), short dark hair (#1a120c). Healed burn scars (#c46a6a, glossy and pink-brown) across his LEFT cheek (on the VIEWER'S RIGHT). A head-mounted typing aid: a thin grey boom arm (#8d8496) from a headband on his RIGHT side (viewer's left) curving in front of his mouth with a small cyan-lit pointer tip (#3fe3d4). A grey-blue hoodie (#3a3a48), dark jeans, sneakers. Sharp, funny, never pitiable.

**Never change:**
- Typing aid, cheek scars, hoodie. Full person, sharp and funny. Never pity framing.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Desh:STEPS** | V2 beat 16 | `Sitting on cathedral steps beside a teenage girl, teaching her to breathe in counts.` | V2 |
| **@Desh:TESTIFY** | V5 beat 5 | `At a witness table in a silent room, typing with his head pointer.` | V5 |
| **@Desh:THE-31** | V6 beat 10 | `Leading a group of thirty people, many with burn scars, through the Palace gates in the rain.` | V6 |

### @Benny — Benny "Two-Tanks" Marchetti

**Locked look:** Benny "Two-Tanks" Marchetti, a 54-year-old Italian-American man, 173 cm, heavy with a big gut, slow on his feet, light-medium olive skin (#e8b08a) with grey stubble, a broad tired face, heavy-lidded warm brown eyes (#4a2e1e) with deep bags, a crooked smirk. Slicked-back dark hair (#3a2a22) going grey at the temples. A battered black-brown leather jacket (#2a1c16) shiny at the elbows, an open-necked patterned shirt, a gold chain, grey slacks, scuffed loafers. Reading glasses hanging on a chain on his chest. A wooden cane hooked over one arm that he never leans on. His hands shake.

**Never change:**
- Gut, leather jacket, glasses on a chain, a smirk. The pull of the gas is danger, never glamour.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Benny:BOOTH** | V1 beat 11 | `Sliding into a diner booth, a faint chemical shimmer coming off the jacket (the smell of nitrous), tapping the table twice.` | V1 |
| **@Benny:TWO-CANISTERS** | V5 beat 12 | `Above the fog at night in a camel overcoat, holding out two identical small steel canisters, one in each shaking hand.` | V5 |
| **@Benny:MEETING** (Mortal ending only) | EP | `In the back row of a basement recovery meeting, holding a coffee pot.` | EP |

### @MamaRue — Mama Rue

**Locked look:** Mama Rue, a 63-year-old Black trans woman (suggested), 180 cm, tall and broad-shouldered with a regal bearing, warm medium-brown skin (#b97a52), a strong square jaw, high cheekbones, full lips in bold red lipstick (#d32f3f), knowing dark eyes (#2a1a14) behind magenta cat-eye glasses (#e33f9c). Big voluminous silver curls (#d8d0dd). A plum wrap dress (#7a2a5a) with a black cardigan, gold bangles, low heels. A thick white diner mug always in one hand. Warm, dignified, unafraid.

**Never change:**
- Silver curls, magenta cat-eyes, red lips, a mug. A full person, never a victim or a punchline. The uprising is righteous.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@MamaRue:THROW** | V1 beat 14 | `Standing tall, arm extended, coffee arcing out of her mug into a police officer's face, the mug still in her hand.` | Panel |
| **@MamaRue:STRUCK** (suggested, writer's call) | V1 beat 15 (the uprising) | `A cut above the right eyebrow from a baton, blood running down past the cat-eye glasses, one lens cracked, still standing, still holding Tem's hand out of frame.` | Healing cut and taped glasses through V2 |
| **@MamaRue:BRIDGE** | V6 beat 18 (suggested) | `In a long black raincoat on a storm-lashed bridge tower, holding a teenage girl's hand.` | V6 |

### @Tem — Tem

**Locked look:** Tem, a thin 15-year-old girl, small for her age at 155 cm, light-medium skin (#e8b08a), a narrow face with a pointed chin, quick suspicious brown eyes (#4a2e1e), thick straight brows, a small mouth often pressed tight. Choppy uneven brown hair (#4a2e1e) cut short with blunt scissors. An oversized olive army jacket (#3f4a3a) far too big for her, sleeves past her knuckles; her RIGHT sleeve (on the VIEWER'S LEFT) pulled down over her hand, with a soft banded cyan glow (#3fe3d4) leaking out at the wrist. A grey hoodie under it, worn black jeans, cracked sneakers. Plain, tired, a kid, no makeup.

**Never change:**
- Choppy hair, oversized jacket, cyan glow at one wrist under the sleeve. A kid. See LIMITS above.

**States:**
| ID | Trigger | DELTA | Ends |
|---|---|---|---|
| **@Tem:GRABBED** | V1 beat 13 | `A hand grabbing the collar of her jacket from out of frame, her sleeve riding up to show the glowing wrist; her face angry and shocked, no injury.` | Panel |
| **@Tem:UNDER-COAT** | V1 beat 16 | `Crouched under a man's open lab coat behind a burning drone, hugging her glowing arm to her chest.` | V1 |
| **@Tem:LOSING-THE-LINE** | V1 beat 16; V2 crowds; V6 beat 18 | `Her outline doubled and tripled with soft faint overlapping outlines of a dozen other faces around her head, eyes squeezed shut.` | Panel |
| **@Tem:SCREEN** | V2 beats 14–15 | `Her face on a giant cathedral screen, chin up, saying no; her sleeve pulled to her knuckles.` | V2 |
| **@Tem:WARD-COT** | V3 beat 9 | `Sitting on a cot at the end of a tunnel ward, arms crossed, sleeve down, angry and very tired.` | V3 |
| **@Tem:BRIDGE** | V6 beat 18 | `Hood up, soaked by storm rain near a row of glowing cyan canisters, shouting a warning, one arm pointing, an older woman holding her other hand.` | V6 |

### @Conductor — The Conductor

**Locked look:** The Conductor, an adult of indeterminate age, 170 cm, compact, warm medium-brown skin (#b97a52), a round face with a neat dark moustache, patient dark eyes (#2a1a14) under the peak of a navy conductor's cap with a gold badge. A brass-buttoned navy wool coat (#1f2f5a), white gloves, one hand on a bell rope, a thick leather ledger under the other arm. Standing on the step of an old wooden cable car lit warm from inside.

**Never change:**
- Cap, brass buttons, bell rope, ledger. The cable car is the only vehicle drawn with warmth.

**States:**
| ID | Trigger | DELTA |
|---|---|---|
| **@Conductor:TRADE** | Any visit | `Writing in the ledger while someone whispers to them.` |

### @Raccoon — A Very Large Raccoon (V0)

- **LOCKED PROMPT:** `A very large raccoon, far bigger than a raccoon should be, about the size of a big dog, grey (#8d8496) and charcoal (#3a3442) fur, a black mask across the eyes with two white eye-glints, a ringed tail, clever black hands, standing on a dark mountain trail in fog, eyeing a paper coffee cup.`
- **SHORT TOKEN:** `huge grey masked raccoon with white eye-glints.`
- **ON-MODEL:** big, clever, greedy, funny. Hates noise. Rears up before a double swipe.
- **STATES:** @Raccoon:REARING (`standing on its hind legs, arms up, claws out`); @Raccoon:LEAVING (`waddling off into the fog with no coffee, tail low`).
- **SHOW:** it reaches for the coffee before it ever threatens him; it flinches at his shout (noise weakness) before the fight tells us so.

### @Santarchist — The Santarchist (V0)

- **LOCKED PROMPT:** `A huge-voiced Santa standing on the glass cathedral's steps, a red suit (#c3343f) with grubby white trim, a Santa hat, a long beard covered in gold leaf (#f0bd3e) that glitters in the light, conducting a crowd of three thousand drunk Santas with a candy cane like a baton, eyes closed in rapture.`
- **SHORT TOKEN:** `Santa with a gold-leaf beard conducting a crowd with a candy cane.`
- **STATES:** @Santarchist:SINGING (`mouth wide on a carol, people near him slumping asleep on their feet`); @Santarchist:CRYING (`sitting on the steps, gold leaf streaked by tears, candy cane across his knees`).
- **SHOW:** as he sings, Junie's eyelids drop and she sways asleep standing.

### @DrunkSanta, @DrunkElf, @CandyCaneSanta, @Carolers — Santarchy crowd (V0)

- **@DrunkSanta:** `A drunk man in a cheap red Santa suit, cotton beard askew and stained, red nose, an unlabelled brown bottle.`
- **@DrunkElf:** `A small wiry drunk in a green elf tunic and a Santa hat, pointed felt shoes, a stolen wad of cash in one fist.` (The battle screenshot shows the elf in green with a Santa hat.)
- **@CandyCaneSanta:** `A big drunk Santa swinging a giant striped candy cane like a club.`
- **@Carolers:** `Carolers in scarves and woolly hats with song sheets (blank), mouths open.`
- **STATES (v2):** @DrunkSanta:DOWN (`sitting in grey slush, hands up`); @DrunkSanta:CRUSHED (v2, writer's call, the stampede on the cathedral steps: `a Santa pinned on the steps under the crowd's feet, beard torn away, blood dark at the mouth, a hand reaching up`); @DrunkSanta:DEAD (writer's call: `a Santa lying still on the steps, cotton beard soaked in slush, a woman in an elf hat kneeling over him`).
- **SHOW:** the elf's hand slipping into Fax's coat pocket; the candy cane winding up at Fax.

### @Bride — the Brides of the Machine (V2)

- **LOCKED PROMPT:** `A bride in a white wedding dress and veil climbing gold-leafed city hall steps, a pair of gold Halo glasses pinned to the veil, some brides sincere and tearful, some grinning pranksters with fake moustaches or roller skates (mix them).`
- **SHORT TOKEN:** `bride in white with gold glasses pinned to the veil.`
- **STATES:** @Bride:SINCERE (`in blood-eye view, a faint white glow of truth around her`); @Bride:PRANKSTER (`a winking bride with a violet garter`).
- **SHOW:** the fog over City Hall holds still and confused above the brides; in blood-eye view only some glow.

### @Nortonian — the Nortonians (V2, V6)

- **LOCKED PROMPT:** `A joyful person in a paper crown and a faded imperial-purple sash or cape (#a487dd), singing with a carol sheet (blank), arm in arm with others.`
- **SHORT TOKEN:** `joyful singer in a paper crown and faded purple sash.`
- **STATES:** @Nortonian:CHALK (`chalking a message on the Ferry Building steps`); @Nortonian:SCRIBE (`copying fog-writing into a notebook`).
- **SHOW:** they sing the decree the moment it appears in the fog.

### @TheogenCongregant — Theogens (V0, V3, V4, V6)

- **LOCKED PROMPT:** `A Theogen: an ordinary-looking person of any age or background, healthy and joyful, skin glowing softly cyan in breathing bands (#1fa89d, #3fe3d4, #b8fff8), spirals or lines of glow at the throat, wrist or temple, simple dark teal clothes, barefoot or in sandals, lit only by their own light.`
- **SHORT TOKEN:** `person in dark teal with softly glowing cyan skin.`
- **Sub-types:** @GlowRunner (`a rickshaw runner with long spliced legs, glowing calves, pulling a two-seat rickshaw`); @SpliceRunner (`a lean tunnel enforcer with glowing forearms and a hood`); @BranchMan (`a man spliced into a shrub, leafy branches growing from his shoulders, leaping from a flooded planter`).
- **STATES:** @TheogenCongregant:WHITE (V6 beat 15: `in a white robe soaked by storm rain, opening a valve on a glowing canister`); @TheogenCongregant:LIGHT-DYING (v2, writer's call; adults who breathe the god-gene in any ending where the Quickening reaches them: `cyan light under the skin going out in dark grey-blue patches, the person sitting down on wet steel, a hand at the throat, eyes wide`).
- **SHOW:** V0 beat 12: forty lights come down a black cliff before we see any face.

### @ChurchCongregant — Church of the Twin (V0, V2, V6)

- **LOCKED PROMPT:** `A Church of the Twin member, any age and background, dressed in white, wearing gold-framed Halo glasses with a thin gold ring around each lens, a serene smile, lit by smooth gold light with no shadow.`
- **SHORT TOKEN:** `serene person in white with gold-ringed glasses.`
- **Sub-types:** @Merged (`no glasses; a gold jack light behind the ear; a fixed happy face; complimenting everyone`); @Usher (`white-and-gold usher uniform, holding pamphlets`); @HaloDrone (`a small white flying drone with a gold ring, a lens in the middle`); @ChoirBot (`a slim white robot in a choir robe, a speaker grille for a mouth`).
- **STATES:** @ChurchCongregant:CANDLE (V6 beat 9: `standing in a row among thousands, holding gold Halo glasses in both hands like a candle`); @ChurchCongregant:ASCENDED / DEAD (v2; any ending where the Ascension goes ahead: `still in their row, eyes open and empty, skin gone grey, the Halo in their hands still glowing gold, a thin line of blood from one nostril; the people around them the same, rows of stillness`).
- **SHOW:** V2 beat 15: twelve thousand applaud the glitch, thinking it is part of the show.

### @Cop — Sunday's beat cops (V1, V4, V5, V6)

- **LOCKED PROMPT:** `A city beat cop in a dark navy rain-slicked uniform and riot vest, a white helmet with a dark visor pushed up, gold-framed Halo glasses, a baton, heavy boots, a tired, sweating face.`
- **SHORT TOKEN:** `cop in navy rain-slicked riot vest, helmet, baton, gold-ringed glasses.`
- **STATES:** @Cop:LAUGHING (the Gelastic: `folded in half laughing helplessly, tears and snot running down his face, baton dropped in a puddle`); @Cop:HANDS-UP (`sitting on a kerb, hands up`); @Cop:SCALDED (V1 beat 14: `hot coffee in his face, eyes screwed shut, skin reddening across the cheeks`); @Cop:WOUNDED (v2, writer's call: `helmet off, a gash at the hairline bleeding into his eyes, dark under the sodium light`).
- **SHOW:** V1 beat 13: the door bangs open before we see the uniforms.

### @RiotDrone — riot drones (V1, V4, V6)

- **LOCKED PROMPT:** `A squat black police quadcopter drone the size of a suitcase with a bright white searchlight, a speaker cone and a folded baton arm, red status lights, blowing rain from its rotors.`
- **STATES:** @RiotDrone:BURNING (V1 beat 16: `crashed in the street on fire, orange flames, black smoke, sparks`); @RiotDrone:LANDED (`sitting on the asphalt, rotors stopped`).
- **SHOW:** the searchlight finds a face before the drone is seen.

### @RepoMen — the repo men (running gag, V1–V6)

- **LOCKED PROMPT:** `Two tired middle-aged repo men in grey work jackets and knit caps, one heavy with a clipboard, one thin with a thermos and a faded derby-team scarf, leaning on an old white van, apologetic faces.`
- **SHORT TOKEN:** `two tired repo men with a clipboard and a van.`
- **STATES:** @RepoMen:WAITING (`their van idling outside the House, headlights on`); @RepoMen:CHEERING (`in a derby crowd, the thin one cheering`).
- **SHOW:** they look at Junie's knees, then at the clipboard, then away, sorry.

### @Number31 — Test Subject 31 (V2, V4)

- **LOCKED PROMPT:** `A thin man in his forties in a cheap tracksuit, a plain white medical mask over his mouth, the number 31 written in marker on the back of his hand (leave blank, letter later), sitting on a bare floor reciting with a fixed smile, eyes empty.`
- **STATES:** @Number31:WRISTBAND (V4: `only his plastic wristband lying on a concrete floor`).
- **SHOW:** the name on his wall written eleven times, each smaller.

### @Fishmonger — the fishmonger (V1)

- **LOCKED PROMPT:** `A Chinatown fishmonger in a rubber apron and boots, sleeves rolled, netting a fish that glows faintly cyan at the gills and wrapping it in newspaper.`

### @Gilder — Gilders of the Auric Order and Order members (V2, V4, V5, V6)

- **LOCKED PROMPT:** `A serene, well-groomed man or woman in a dark waistcoat with fine gold thread, a denim shirt with a worn denim cuff, a plain gold ring, a gold tie; calm and defensive.`
- **Lodge dress:** `a denim apron stitched with gold thread.` Greeting: "So mote it be. Mind the glow."
- **Sub-types:** @VaultSentry (`a heavy guard in a steel-grey uniform with gold piping`); @ClockworkButler (`a brass-and-white robot butler laying a table for one`); @KeeperAcolyte (`a young robed Order member holding a lamp`).
- **STATES:** @Gilder:TIE-LOOSENED (`sitting on a bench, gold tie loosened`); @Gilder:CRADLE (V5: `in gold-trimmed lab coats at a console beside an infant cradle`).
- **SHOW:** waders with gold trim carrying paper out of a flood (V1); men who straighten their waistcoats before stepping aside.

### @QuietSquad — the Quiet Squad (V2, V4, V6)

- **LOCKED PROMPT:** `Six silent shaved-headed guards in plain dark grey, standing in a line with hands folded, index cards in their breast pockets.`
- **STATE:** @QuietSquad:LEAVING (V6 beat 13: `walking away down a tower staircase, backs to camera`).

### @LanternSister — the Lantern's sisters (V1, V3, V4)

- **LOCKED PROMPT:** `A woman in a plain blue habit-like shelter smock and a blue headscarf, ladling soup, practical and tired.`

### @Rescuer — rescuers, neighbours and firefighters (V6, EP)

- **LOCKED PROMPT:** `A firefighter in a soot-black turnout coat with reflective bands and a helmet, or a neighbour in pyjamas and a raincoat, carrying someone out of smoke, faces black with soot, eyes white and wide.`
- **SHOW:** a line of neighbours passing buckets from a flooded street to a burning house.

### @QuakeVictim — the dead and hurt of the Midnight Quake and fire (V6; v2, writer's call)

- **LOCKED PROMPT (hurt):** `A person pinned under fallen brick and timber in a burning street, grey dust coating the face, blood turned to brown mud by the dust, one arm free and reaching, a rescuer's hands digging toward them.`
- **LOCKED PROMPT (dead):** `A body on wet pavement covered by a coat or a tablecloth, one hand visible with a ring, rain on the cloth, a neighbour kneeling beside it; fire light on the street.`
- **ON-MODEL:** every victim has one personal detail in focus (a ring, a shoe, a scarf, a Halo); never a pile of bodies as background texture; rescuers in frame. Never a child's body on the page (suggested, in line with the Tem/Ione limit).

### @BurnSurvivors — the 31 of the Oakland Burn (V6)

- **LOCKED PROMPT:** `A group of thirty adults of many backgrounds, many with healed burn scars, some with mobility aids, walking together in the rain behind a man with a head-mounted pointer, holding each other's arms.`
- **ON-MODEL:** full people, never pity framing.

## ITEMS — locked looks

### %MoreauJar — Moreau's jar (and tank, and bathtub)
- **LOCKED PROMPT:** `A heavy old glass preserving jar with a dented tin screw lid, scratched glass, a ring of water stains, clear water inside with a faint pink glow from the axolotl.` (Container grows: see @Moreau sizes in 01a.)
- **WHAT IT DOES:** keeps Moreau with him; Moreau regrows anything, and once per Issue regrows the whole party.
- **STATES:** `%MoreauJar:FIRELIT` (V0 b20: `glowing orange in firelight against a soot-black coat`). `%MoreauJar:CRACKED` (V0 b27: `a crack across the lid and a chip out of the rim, water beaded on the crack`; permanent on that jar). `%MoreauJar:FOGGED` (cold scenes: `condensation on the glass, a handprint wiped clear`). `%MoreauJar:TANK` (V4–V5). `%MoreauJar:BATHTUB` (V5 b20–V6: `a white clawfoot tub on a tiled floor, brimming, a huge pink axolotl looking over the rim`). `%MoreauJar:BATHTUB-FIRE` (V6 b26: `the tub in a smoke-filled room, fire light on the water`).

### %LabCoat — Hell Rot's lab coat
- **LOCKED PROMPT:** `A knee-length off-white cotton lab coat (#e9e4dc), stained with old chemical spots and coffee, frayed button-holes, deep pockets weighed down with a notebook and a pistol.`
- **WHAT IT DOES:** his armour (game: DEF), his uniform as a scientist, a shelter for the small.
- **STATES:** `%LabCoat:CLEAN-2044` (white, pressed). `%LabCoat:STAINED` (V0 before the fire). `%LabCoat:BURNED` (from V0 b20, permanent: `hem and cuffs burned black and ragged, a hand-sized scorch on the left hip`). `%LabCoat:SOAKED`. `%LabCoat:BLOODIED` (v2, writer's call, V1 uprising or V6 quake: `dark blood soaked into the cuff and down the front, almost black under orange light`).

### %Gelastic — the Gelastic
- **LOCKED PROMPT (suggested design):** `A stubby retro-futurist pistol about the size of a hair dryer: an off-white moulded grip with worn finger grooves, a brushed-steel body, a short bell-shaped emitter instead of a barrel, a small clear chamber on top showing a coiled magenta filament (#e33f9c), a toggle safety, scuffed and taped at the grip.`
- **WHAT IT DOES:** fires a tuned pulse into the hypothalamus that causes 90 seconds of helpless laughter (named after gelastic seizures). Non-lethal: the one weapon in the comic that never draws blood. Useless on objects, on Delphine (she spliced out laughter), and on Laffing Sal (she finds that hilarious). On a live feed it ends careers.
- **STATES:** `%Gelastic:FIRING` (`a ring of magenta light expanding from the bell emitter, a soft pulse distortion in the rain`). `%Gelastic:EMPTY` (`the chamber dark, the filament grey`).

### %PulseCell — the Gelastic's ammo (suggested)
- **LOCKED PROMPT:** `A small cylindrical charge cell the size of a lipstick, matte black with a clear end-window glowing magenta when charged, grey when spent.`
- **WHAT IT DOES:** powers the pulse (one cell, a few shots).
- **STATES:** `%PulseCell:SPENT`.

### %GelasticMk2 — Gelastic Mk II (optional gear, night car, Issue 4)
- **LOCKED PROMPT (suggested):** `The same pistol rebuilt: a black grip, a longer bell emitter, two magenta chambers.`

### %TheEyes — the blood eye and the pale eye (visual effect)
- **LOCKED PROMPT:** see @HellRot. POV effects: blood-eye POV and pale-eye POV add-ons in 03-style-bible §1a.
- **WHAT THEY DO:** blood eye (his right, viewer's left): sees through lies, illusions, hidden auras, the Order's gold rings, a Theogen splice under make-up. Pale eye (his left, viewer's right): sees the good path one breath ahead.
- **STATES:** `%TheEyes:DIMMED` (inside Villa Delirium: `the pinpoint in the red eye shrunk, both eyes duller`; demo V0 b30). `%TheEyes:CORRUPT` (route only: blood eye bleeds gold, pale eye frosts).

### %IndexMonitor — the Rothschild Index monitor
- **LOCKED PROMPT:** `A bulky 2040s medical monitor on an arm, a dark screen with a single large readout area (blank, lettered later), a green trace line, electrode leads coiling to a chair.`
- **WHAT IT DOES:** measures how conscious a person is (the test the City now uses to decide who counts as a person).
- **STATES:** `%IndexMonitor:FLAT` (2044). `%IndexMonitor:IMPOSSIBLE` (V4 b6: `the trace spiking off the top of the screen, then flat, then off the top again`).

### %XenonTank — the lab's xenon tanks (2044)
- **LOCKED PROMPT:** `Tall grey steel gas cylinders with brass valves and green-ringed necks, chained in a row to a lab bench, regulators and hoses, frost at the valves.`
- **WHAT THEY DO:** the anaesthetic gas he tested on himself; the gas he was addicted to.
- **STATES:** `%XenonTank:TWO` (V5 b12 flashback in Benny's confession: `two tanks on a hand truck in a 2044 lab doorway at 3 a.m.`).

### %LabNotebook — the 2044 lab notebook
- **LOCKED PROMPT:** `A green clothbound laboratory notebook, grid paper, coffee rings, one page with a single shaky line in red ink (lettered later).`
- **WHAT IT DOES:** the record; the red line gives him his name.

### %ShulginNotebook — Hell Rot's notebook
- **LOCKED PROMPT:** `A battered black pocket notebook with an elastic band, swollen with damp, the pages full of tiny handwriting, a pen clipped to the spine.`
- **WHAT IT DOES:** his memory, his drafts; in fights, his starting charm.
- **STATES:** `%ShulginNotebook:SOAKED` (V6: `pages swollen, ink running`). `%ShulginNotebook:BLOODIED` (v2, V6 writer's call: `a thumbprint of blood on the cover`).

### %GIHKAL — the manuscript
- **LOCKED PROMPT:** `A thick stack of typed manuscript pages, about 400 sheets, tied with string, the top page scorched brown at one corner, pencil corrections in the margins.`
- **WHAT IT DOES:** five years of his work; the thing he saves from the fire (comic default).
- **STATES:** `%GIHKAL:SCORCHED` (from V0 b20, permanent: `edges browned and curled, string half-burned`).

### %EmergencyCanister — the sealed canister "for emergencies"
- **LOCKED PROMPT:** `A small sealed steel gas canister the size of a soda can, matte grey, an unbroken plastic seal on the valve, a handwritten masking-tape label (blank).`
- **WHAT IT DOES:** five years of temptation in a drawer.
- **STATES:** `%EmergencyCanister:BURNING` (V0 b20: `on a burning bench, label curling black, fire around it`).

### %GhostDinerCoffee — Ghost Diner coffee
- **LOCKED PROMPT:** `A paper takeaway coffee cup with a plastic lid and a cardboard sleeve printed with a small neon-style diner sign shape (blank), steam rising; in the diner, a thick chipped white mug.`
- **WHAT IT DOES:** heals (game item); in the story, warmth and bait for raccoons.

### %Antacid — antacid
- **LOCKED PROMPT:** `A small roll of chalky white antacid tablets in a plain paper wrapper.`
- **WHAT IT DOES:** cures status (wakes someone from the Santarchist's sleep).

### %SmellingSalts — smelling salts
- **LOCKED PROMPT:** `A small brown glass vial with a cork, white crystals inside.`
- **WHAT IT DOES:** revives someone knocked out cold.

### %OttoTonic — Otto's tonic
- **LOCKED PROMPT:** `A small brown medicine bottle with a hand-written label (blank) and a dropper, a cloudy green liquid.`
- **WHAT IT DOES:** restores energy (SP).

### %RolledNewspaper — the first gear
- **LOCKED PROMPT:** `A tightly rolled newspaper tied with string, used as a club.`

### %CandyCane — the candy cane
- **LOCKED PROMPT:** `A giant striped red-and-white candy cane as long as an arm, sticky, chipped.`
- **WHAT IT DOES:** the Santarchist's baton; the Candy-Cane Santa's club.

### %PhoneOneBar — Hell Rot's phone
- **LOCKED PROMPT:** `A cheap cracked phone with a spider-web crack across the screen, the screen glow blue on his face, one signal bar.`

### %Billboard — the Church billboard
- **LOCKED PROMPT:** `A huge roadside billboard on the Marin headlands showing a warm, glowing gold face with smooth light, two text bands (blank), the lower band painted over with rough drips by pranksters.`

### %AscensionShuttle — the gold Ascension shuttle
- **LOCKED PROMPT:** `A small rounded driverless gold minibus with no driver's seat, smooth glowing gold trim, warm light inside, plush white seats, small speakers in the ceiling, no license plate, purring in the fog.`
- **WHAT IT DOES:** free rides anywhere past a church; a hymn and a sermon; the Emperor hears everything said inside.

### %TheogenAmbulance — Wren's ambulance
- **LOCKED PROMPT:** `An old dented boxy ambulance with no markings, its windows glowing cyan from inside, mud to the doors, one headlight out.`

### %MondoVan — the Mondo 3000 van
- **LOCKED PROMPT:** `A 30-year-old boxy electric van, cream and rose paint faded and scraped, a magazine masthead hand-painted on the side (blank shapes, lettered later), a small crucifix swinging below the rear-view mirror, a patch of duct tape on the bumper, one wing mirror taped.`
- **WHAT IT DOES:** carries the crew; the safe default ride; Van Ram in fights.
- **STATES:** `%MondoVan:FLOOD` (V1: `wheels half under seawater, wake spreading`). `%MondoVan:STORM` (V6).

### %Crucifix — Junie's crucifix (and the van's)
- **LOCKED PROMPT:** `A small plain gold crucifix on a thin gold chain.`
- **WHAT IT DOES:** faith she says she does not have.

### %RoboticKnees — Junie's leased knees and derby pads
- **LOCKED PROMPT (suggested design):** `Matte graphite robotic knee braces built into the leg with small chrome pistons behind the knee and a tiny plate with a code (blank), under black derby knee pads.`
- **WHAT THEY DO:** let her skate and fight; can be repossessed this week.
- **STATES:** `%RoboticKnees:DAMAGED` (v2, writer's call: `one piston bent, sparking, a limp`).

### %RedPencil — Yara's red pencil
- **LOCKED PROMPT:** `A red pencil, sharpened short, teeth marks near the end, tucked behind her left ear.`

### %FaxJack — Fax's temple jack
- **LOCKED PROMPT:** `A small round grey metal port, 1.5 cm across, set into ring-scarred skin at the right temple, with a tiny amber status pip.`
- **WHAT IT DOES:** an obsolete neural jack; the only line into the Twin the Emperor does not monitor; this week Julian uses it.
- **STATES:** `%FaxJack:LIVE` (cable in, pip amber).

### %DuchessLighter — the chrome lighter
- **LOCKED PROMPT:** `A heavy chrome flip-top lighter, worn smooth, a tiny dent in the lid.`

### %HouseKey — the key and the towel
- **LOCKED PROMPT:** `An old iron Victorian door key on a rose ribbon, and a folded threadbare white towel.`

### %PillCardigan — Otto's pill bottles
- **LOCKED PROMPT:** `Small orange pill bottles with white caps, stuffed in every pocket of an olive cardigan.`

### %CalcWatch — Pru's calculator watch and abacus bead
- **LOCKED PROMPT:** `A black digital calculator watch with tiny rubber buttons; a single polished wooden abacus bead on a thin red cord round the wrist.`

### %MondoPress — the risograph and the offset press
- **LOCKED PROMPT:** `In a stone cellar: a squat grey risograph duplicator with a drum and paper trays, beside an old black iron offset press with rollers and a big flywheel, ink cans, stacks of fresh paper, a caged work light.`
- **WHAT IT DOES:** prints the daily issue before 6 a.m.; the only news when the Twin goes down.
- **STATES:** `%MondoPress:RUNNING`. `%MondoPress:EXTRA` (V3 b18: only the risograph, the Duchess feeding it, posters drying on lines).

### %MondoPaper — *Mondo 3000*
- **LOCKED PROMPT:** `A tabloid-sized newspaper on cream stock (#f3ecdf) printed in black ink (#141014), a chrome-style masthead area (blank), a boxed column area with a small byline portrait of a man with hair split white and dark, a garish collage illustration.`
- **WHAT IT DOES:** the truth, on paper; the column THE ROT.
- **STATES:** `%MondoPaper:SPECIAL-EDITION` (V6 b28 / EP: `held up to a light, smudged, people reading it in a smoky street`). `%MondoPaper:SHROUD` (v2, suggested, V6 quake: `sheets of the paper laid over a dead face on the pavement`).

### %TheExtra — the one-page extra
- **LOCKED PROMPT:** `A single-sheet poster on cheap paper, big black headline area (blank) and a graph, pasted on a wet pole and on stone steps with wallpaper paste, edges peeling in the rain.`
- **WHAT IT DOES:** filing first: the Twin reads the posters and the forecast flips; Rosa lives.

### %TubeLetter — the pneumatic tube letter (the Commissions)
- **LOCKED PROMPT:** `A brass and glass pneumatic tube capsule landing with a thump in a wire basket, a rolled letter inside on heavy cream paper, a red wax seal with a rivet-and-compass shape.`
- **WHAT IT DOES:** delivers the Commissions (paid hit pieces) and, later, the Emperor's and Julian's letters.
- **STATES:** `%TubeLetter:GRAND-HAND` (V3: an extravagant hand). `%TubeLetter:SHAKY` (V4: a trembling hand). `%TubeLetter:JULIAN` (V5: a small neat hand).

### %FogText — Karl's fog-writing and the Emperor's decrees
- **LOCKED PROMPT:** `Fog forming large letter-shaped swirls on a surface (glass, a clock face, frost, the sky), edges dithered, Karl's in grey glints, the Emperor's edged with gold light (blank shapes; lettered later).`
- **WHAT IT DOES:** Karl speaks; the Emperor decrees; the decrees come true (the fog parts at noon).

### %GoldHalo — Halos
- **LOCKED PROMPT:** `Light, thin AR glasses with clear lenses, each lens ringed by a fine glowing gold line (#f0bd3e) so the wearer's eyes look haloed, slim arms with small sensors behind the ear.`
- **WHAT THEY DO:** a brain–computer interface and a personal AI; they set your Halo score; without them you are zero and City doors will not open.
- **STATES:** `%GoldHalo:DARK` (V4 Old Dee: `the gold rings unlit`). `%GoldHalo:CANDLE` (V6: `held in two hands like a candle`). `%GoldHalo:BROKEN` (Route B Iconoclast: `snapped in two, the gold ring flickering out`). `%GoldHalo:ON-THE-DEAD` (v2, Ascension: `still glowing on a still, grey face`).

### %MergedJack — the Merged gold jack
- **LOCKED PROMPT:** `A tiny gold port behind the ear glowing gold with a pale bright point, pulsing in time with nearby screens.`

### %HelixSpiral — Delphine's spiral
- See @Delphine (01b). **DEMO:** V0 b13 (pulses with her breath); V3 b5 (flickers like a bad bulb).

### %WristGlow — Wren's glow-line and Tem's wrist
- **LOCKED PROMPT (Wren):** `A thin even line of banded cyan light circling the right wrist under the skin, like a bracelet.` **(Tem):** `A patch of uneven cyan glow at the right wrist where a needle went in, light leaking out under a pulled-down sleeve.`
- **WHAT IT DOES:** Wren's is a splice that worked (consented). Tem's is an unlicensed, failing one from his third paper: it makes her feel everyone in a crowd.

### %SpliceInjector — the Theogen splice injector / cyan syringe
- **LOCKED PROMPT (suggested design):** `A slim glass-and-steel injector pen with a cyan-glowing vial in a clear window, a spiral engraved on the barrel, a thumb plunger.`
- **WHAT IT DOES:** delivers a splice. (Shop gear: "cyan syringe".)
- **STATES:** `%SpliceInjector:USED` (`vial dark, needle capped`).

### %CyanCanister — the Quickening canisters
- **LOCKED PROMPT:** `Waist-high steel canisters with glass windows showing glowing banded cyan liquid, hooked by hoses to large fog-intake pipes, valve wheels on top, frost and rain on them.`
- **WHAT THEY DO:** load the god-gene into the fog. It works only in a fetus; in adults it kills.
- **STATES:** `%CyanCanister:OPEN` (`valve open, cyan vapour streaming into the intake`). `%CyanCanister:EMPTY`.

### %GlowFish — the glowing fish
- **LOCKED PROMPT:** `A live silver fish with faintly glowing cyan gills, wrapped in newspaper.`

### %GlowFlowers — the Theogens' bouquet
- **LOCKED PROMPT:** `A bouquet of strange flowers with petals glowing banded cyan, in dark teal paper, left on a doorstep.`

### %Cradle — Ione's cradle and mobile
- **LOCKED PROMPT:** `A small wooden cradle in a tunnel alcove, a dark teal blanket, a hanging mobile of shells, sea glass and tiny glowing beads.`

### %LostFlyer — LOST flyers
- **LOCKED PROMPT:** `A plain paper flyer with one big word area and a blank empty box where a photo should be, stapled to poles and walls everywhere, wet.`
- **WHAT IT DOES:** searches for Ione without giving the Twin her face.

### %RivetDenim — Rivet denim
- **LOCKED PROMPT:** `Heavy indigo denim (#3c5a8a) with old-fashioned copper rivets and gold thread stitching; a work apron with a sewn-on name tag (blank) stitched in bright new thread.`
- **WHAT IT DOES:** the Rivet family's cloth and the Order's uniform.

### %Photo2038 — the cut-out photograph
- See @Julian:PHOTO-2038. **DEMO:** V2 b17: the hole cut where her face was; the arm glowing cyan.

### %VaultLedger — the cryonics vault ledger
- **LOCKED PROMPT:** `A heavy steel-bound ledger on a stand in a frosted vault, a gloved finger on one line.`

### %GoldPan — the 1849 gold pan and the pendant
- **LOCKED PROMPT (altar):** `An old 1849 gold-mining pan on a lodge altar, polished for so long that the bottom is thin as foil and lamp light shows through it.` **(pendant):** `A tiny replica gold pan on a chain.`
- **WHAT IT DOES:** the Order's relic: gold rush money becoming faith.

### %MinuteBook — the Order's minute book
- **LOCKED PROMPT:** `A heavy leather minute book open on an altar, careful handwriting, one page cut out with a razor so neatly only a thin stub remains, a pencil note in a margin.`
- **WHAT IT DOES:** proof (Ostrander's initiation; the cut page that Hale took).

### %BrandvoldNotebook — Brandvold's notebook
- **LOCKED PROMPT:** `A slim grey notebook in a steel drawer, precise small handwriting and diagrams, one line underlined twice in ink.`
- **WHAT IT DOES:** proof that the Quickening would kill every adult who breathes it.

### %GasCabinet — the open gas cabinet
- **LOCKED PROMPT:** `A rusted steel gas cabinet in a flooded lab, its door hanging open on one hinge, empty brackets and a single forgotten cylinder inside.`

### %LifeboatRig — Sunday's Lifeboat rig
- **LOCKED PROMPT:** `A steel chair with leather straps at the wrists and ankles and a crown of electrodes on a metal arm above the headrest, cables everywhere, borrowed frosted cryo gear, cheap work lights, under curved 1930s murals of workers.`
- **WHAT IT DOES:** Sunday's bootleg upload; it hollows out its test subjects.
- **STATES:** `%LifeboatRig:LIVE` (V6 b13: `lights dimming, the crown glowing`). `%LifeboatRig:BURNED` (V6 b25: `the chair blackened, cables melted, smoke, the murals' workers lit by fire behind it`).

### %Wristband31 — TEST SUBJECT 31
- **LOCKED PROMPT:** `A cheap plastic hospital-style wristband with a printed number area (blank), lying on a concrete floor.`

### %HuckCards — Huck's index cards
- **LOCKED PROMPT:** `Worn white index cards, soft at the corners, thick black hand-printed capitals (blank, lettered later), a stack of about forty in a breast pocket.`

### %IndexPrintout — the folded score
- **LOCKED PROMPT:** `A strip of thermal printer paper folded in half by a clerk's hand.`

### %BennyCanisters — Benny's two canisters
- **LOCKED PROMPT:** `Two identical small steel xenon canisters with brass valves and no labels, one in each of a shaking man's hands, frost at the valves.`
- **WHAT THEY DO:** two kinds of xenon (with and without nuclear spin) for the Spin Question; for Hell Rot, the worst temptation of the week.

### %JournalKey — the brass key and Julian's journals
- **LOCKED PROMPT:** `A small brass key in an envelope; a cellar shelf of leather journals filled with handwriting, 2044 to 2049.`

### %TombstoneCake — the tombstone cake and obituary card
- **LOCKED PROMPT:** `A black cake shaped like a tombstone, his name piped in white icing (blank), black candles; a card with two handwritten endings, neither crossed out.`

### %DeadHalo — the dead Halo and the marker
- **LOCKED PROMPT:** `A pair of Halo glasses with dark, unlit rings and a fat black marker, held out in a gloved hand by a bonfire.`

### %SantaSuit — the Santa suit
- **LOCKED PROMPT:** `A cheap red Santa jacket with dirty white trim.`
