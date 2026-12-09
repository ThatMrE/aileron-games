# Pun Bearable — Card List (text + emoji)

> Internal. The deck is deliberately simple: **one bold topic word + one emoji per card**, Cards-Against-Humanity style — human-typeset, no illustration.
> **Print-ready fronts for all 54 topics + the rules card have been generated** (825×1125 px, 300 dpi, poker + bleed), using licensed Twemoji SVGs. They ship as a zip (`PunBearable-card-fronts.zip`) with a proof contact sheet; re-render from `scratchpad/render-cards.js`.

## Design per card
- **Front:** white card, topic word in **bold black Helvetica/Arial, uppercase**, with the emoji above it. Poker 63×88 mm, ⅛″ bleed + safe margin, 300 dpi. (Proof uses Liberation Sans, metric-identical to Arial.)
- **Back:** the shared black card back (already built: `assets/kickstarter/card-back-print.png`).
- **Deck:** **54 topic cards + 1 rules card = 55** — a standard retail poker-deck count that drops into the MakePlayingCards 822×1122 template.

## Emoji licensing (important for print)
Use a **commercially-licensed open emoji set** and pull each glyph by its codepoint:
- **Twemoji** (CC-BY 4.0) — jdecked/twemoji  ← **used for the generated fronts**
- **OpenMoji** (CC BY-SA 4.0) — openmoji.org, download SVG/PNG by codepoint
- **Noto Emoji** (OFL / Apache-2.0) — googlefonts/noto-emoji

Do **not** use Apple / Google-system / Microsoft emoji fonts in a sold product. Required attribution line for the rulebook/box when using Twemoji: *"Emoji graphics © Twemoji, licensed under CC-BY 4.0."*

## The 54 topic cards

| # | Topic | Emoji | Unicode |
|---|---|---|---|
| 1 | Art | 🎨 | `U+1F3A8` |
| 2 | Furniture | 🪑 | `U+1FA91` |
| 3 | Memes & Internet | 😂 | `U+1F602` |
| 4 | Holidays | 🎉 | `U+1F389` |
| 5 | Transportation | 🚗 | `U+1F697` |
| 6 | Weather | 🌦️ | `U+1F326` |
| 7 | Pets | 🐶 | `U+1F436` |
| 8 | Alcohol | 🍺 | `U+1F37A` |
| 9 | Science | 🔬 | `U+1F52C` |
| 10 | Cooking | 🍳 | `U+1F373` |
| 11 | Fruit | 🍎 | `U+1F34E` |
| 12 | Vegetables | 🥦 | `U+1F966` |
| 13 | Music | 🎵 | `U+1F3B5` |
| 14 | Animals | 🦁 | `U+1F981` |
| 15 | Countries | 🌍 | `U+1F30D` |
| 16 | Games | 🎮 | `U+1F3AE` |
| 17 | Food | 🍔 | `U+1F354` |
| 18 | Sex | 💋 | `U+1F48B` |
| 19 | Colors | 🌈 | `U+1F308` |
| 20 | Comic Books | 💥 | `U+1F4A5` |
| 21 | Cartoons | 🖍️ | `U+1F58D` |
| 22 | Sports | ⚽ | `U+26BD` |
| 23 | Genres | 🎭 | `U+1F3AD` |
| 24 | Camping | 🏕️ | `U+1F3D5` |
| 25 | Vacation | 🏖️ | `U+1F3D6` |
| 26 | Celebrities | 🌟 | `U+1F31F` |
| 27 | Water | 💧 | `U+1F4A7` |
| 28 | Apparel | 👕 | `U+1F455` |
| 29 | Literature | 📚 | `U+1F4DA` |
| 30 | Space | 🪐 | `U+1FA90` |
| 31 | Politics | 🗳️ | `U+1F5F3` |
| 32 | TV | 📺 | `U+1F4FA` |
| 33 | Landmarks | 🗽 | `U+1F5FD` |
| 34 | Cities | 🏙️ | `U+1F3D9` |
| 35 | History | 📜 | `U+1F4DC` |
| 36 | Jobs | 💼 | `U+1F4BC` |
| 37 | Love | ❤️ | `U+2764` |
| 38 | Math | ➗ | `U+2797` |
| 39 | Meta | 🪞 | `U+1FA9E` |
| 40 | Pick the Theme | 🃏 | `U+1F0CF` |
| 41 | Mythology | 🐉 | `U+1F409` |
| 42 | Money | 💰 | `U+1F4B0` |
| 43 | Technology | 🤖 | `U+1F916` |
| 44 | School | 🎓 | `U+1F393` |
| 45 | Medicine | 💊 | `U+1F48A` |
| 46 | Dance | 💃 | `U+1F483` |
| 47 | Fashion | 👠 | `U+1F460` |
| 48 | Insects | 🐛 | `U+1F41B` |
| 49 | Ocean | 🌊 | `U+1F30A` |
| 50 | Weddings | 💍 | `U+1F48D` |
| 51 | Crime | 🚔 | `U+1F694` |
| 52 | Dreams | 💭 | `U+1F4AD` |
| 53 | Birds | 🐦 | `U+1F426` |
| 54 | Flowers | 🌸 | `U+1F338` |

## Notes & options
- **#18 "Sex"** → keep base deck PG-13; gate the NSFW **"Pundressed" 18+ expansion** separately (see `kickstarter-disclosure.md`). The 💋 here is intentionally mild.
- **#40 "Pick the Theme"** is the **wild card** (table names any topic). It carries a `WILD CARD · NAME ANY TOPIC` tag on the printed front.
- **#39 "Meta"** uses 🪞 (self-reference). Swap for ♾️ if preferred.
- **Modes** (Free-for-All, Elimination, Head-to-Head, Teams, Time Attack) live on the **rules card** (card 55) rather than as separate cards, to keep the printed count at a clean 55.
- **Crime #51** uses the oncoming-police-car glyph 🚔 `U+1F694`; swap for 🚓 `U+1F693` if you prefer the side view.

## Alternate emoji picks (if you want to swap)
Art 🖼️ · Games 🎲 · Sports 🏅 · Cartoons 🎞️ · Celebrities 🤩 · Space 🚀 · Politics 🏛️ · Love 💕 · Math 🔢 · Memes 🤳 · Money 💵 · Crime 🚓 · Dreams 😴 · Birds 🦉
