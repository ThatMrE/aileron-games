# GODSPLICE — how to load this into Gemini

## The files

| File | What it is |
|---|---|
| `GEMINI-1-BIBLE.md` | Art style, content rules, lettering style, and the locked look of every character and item |
| `GEMINI-VOL0…6-*.md` | One file per volume. Every panel: an art prompt, then its lettering |
| `cast-sprites.png` | The cast as they look in the game |

| Vol | Title | In-story date | File | Pages | Panels |
|---|---|---|---|---|---|
| 0 | PROLOGUE — LOW WATER | Berkeley 2044, then Sat 25 Dec 2049 | `GEMINI-VOL0-Prologue-Low-Water.md` | 47 | 214 |
| 1 | KING TIDE | Sun 26 Dec 2049 | `GEMINI-VOL1-King-Tide.md` | 45 | 230 |
| 2 | THE TWIN | Mon 27 Dec 2049 | `GEMINI-VOL2-The-Twin.md` | 45 | 213 |
| 3 | THE UNDERGROUND | Tue 28 Dec 2049 | `GEMINI-VOL3-The-Underground.md` | 44 | 221 |
| 4 | SAINT ROT | Wed 29 Dec 2049 | `GEMINI-VOL4-Saint-Rot.md` | 44 | 225 |
| 5 | THE COUNT | Thu 30 Dec 2049 | `GEMINI-VOL5-The-Count.md` | 44 | 204 |
| 6 | TWENTY-FIFTY + EPILOGUE | Fri 31 Dec 2049, then Sat 1 Jan 2050 | `GEMINI-VOL6-Twenty-Fifty-Epilogue.md` | 73 | 323 |

## How to load it

1. Open a NEW Gemini chat for each volume. Use a model with a long context and image generation.
2. Upload three files: `GEMINI-1-BIBLE.md`, ONE volume file, and `cast-sprites.png`. (Do not upload all seven volumes into one chat: together they are too long, and Gemini will start to forget the Bible.)
3. Paste the START PROMPT below as your first message.
4. Then say "Cover", "Page 1", "next" and so on. To redo one image, say "Redo panel 7.3" and what to change.
5. If a face drifts, say "Check @HellRot against the Bible and redo" (use the character's tag).

## START PROMPT (copy everything in the box)

```
You are the artist for GODSPLICE, a dark, gritty graphic novel set in a drowned San Francisco in the last week of 2049. I have uploaded three files:

1. GEMINI-1-BIBLE.md: the art style, the content rules, the lettering style, and the LOCKED LOOK of every character and item. Treat it as law.
2. One volume script. Every panel in it has an ART PROMPT and LETTERING.
3. cast-sprites.png: the cast as pixel portraits. Use it for faces, hair and colours.

How to work:
- Work one PAGE at a time, in order, starting with the cover. I will say "next" for the next page, or name a page or panel.
- For each panel on the page, generate ONE image from its ART PROMPT, in this style: Biopunk mixed-media graphic-novel art set in a flooded San Francisco in December 2049. Pure dark-field blacks (#09070d, #120e18) framing crisp inked characters with flat cel-shaded color fills, Ben-Day halftone shadow textures, and subtle CMYK chromatic offset along high-contrast edges. Cold rain and thick grey nanite fog (#8d8496) drawn with coarse pixel-dithering, wet translucent microscopy textures (backlit cellular membranes, droplets, cilia glints), and scattered single-pixel white and gold sparks. Palette collides backlit bioluminescent lab tones (translucent amber #ff9e2c, cellular magenta #e33f9c, deep violet #7b2cbf, Theogen cyan-teal #3fe3d4) against stark acid-neon accents (acid yellow #e8ff2a, toxic green #72ff47) and rusted wet-metal industrial surfaces (#b5523b). Raw punk-zine Xerox grit and clean industrial hazard striping in the environment. Only Twin gold (#f0bd3e) may glow as a smooth gradient. Clean composition, text-free, no lettering, no speech balloons, no labels, no watermarks.
- The art must contain NO text: no captions, balloons, letters, numbers, signs or logos. I add the LETTERING myself afterwards.
- After each image, print that panel's LETTERING lines exactly as written, so I can letter it.
- Use the page heading for the shape of each panel (wide, tall, square, splash, double-page spread).
- Keep every character ON-MODEL: follow the Locked look and the Never-change rules in the Bible in every panel. Change a look only when the ART PROMPT describes a state from the Bible (soot, soaked, wounded and so on). Hell Rot, after V0 page 7, has stark white hair in an asymmetric split: wild and spiked on the viewer's left over a blood-red eye, sleek and swept back on the viewer's right over an ice-white eye, with a faint pink scar at the temples. He is very tall and gaunt, never bald, and wears no glasses. The one exception is Volume 0, pages 1 to 5, before he dies and comes back: there he is an ordinary student with neat brown hair and two brown eyes, and the change happens on pages 6 and 7.
- This book is for adults. Violence, death and gore are in the script and should be drawn with weight, as the Bible's tone guide says. Obey every limit in the Bible's "Limits that still apply": the 15-year-old (Tem) and the infant (Ione) are never shown with graphic injury and never sexualized; failed splices are people, never monsters; no sexual violence; no real brands or real people.
- Do not rewrite the story, add characters or change the lettering. If an ART PROMPT is unclear or you cannot generate it, say which panel and why, and offer the closest image that keeps the same staging.

Reply "Ready" and list the volume title, the number of pages you see, and the characters who appear in the first three pages. Then wait for me.
```

## Sizes (words)

| File | Words | Of which lettering |
|---|---|---|
| `GEMINI-1-BIBLE.md` | 21,976 | |
| `GEMINI-VOL0-Prologue-Low-Water.md` | 76,971 | 6,462 |
| `GEMINI-VOL1-King-Tide.md` | 74,735 | 6,088 |
| `GEMINI-VOL2-The-Twin.md` | 66,794 | 6,184 |
| `GEMINI-VOL3-The-Underground.md` | 62,882 | 6,768 |
| `GEMINI-VOL4-Saint-Rot.md` | 73,870 | 4,904 |
| `GEMINI-VOL5-The-Count.md` | 62,265 | 4,899 |
| `GEMINI-VOL6-Twenty-Fifty-Epilogue.md` | 107,316 | 6,889 |
