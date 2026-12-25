# DNA Chess — Google Play store listing

Copy-paste-ready text and asset checklist for the Play Console listing.

---

## Title (max 30 chars)

```
DNA Chess
```

## Short description (max 80 chars)

```
Chess meets molecular biology: mutate your rival's genes to give them cancer.
```

## Full description (max 4000 chars)

```
Your back row is not kings and rooks. It is your GENOME: nine genes. Mutate five of your opponent's genes before they mutate five of yours, and their cell gets cancer.

ONE SHORT RULESET
• You start with a row of RNA and one of each enzyme, in a new order each game.
• On every third turn, one of your genes makes one more RNA.
• Then you take one action: build an enzyme, move, capture, or use an enzyme.
• Move onto an enemy molecule to capture it, as in chess.
• RNA is your army and your money. It blocks squares, and it pays for enzymes.

FIVE ENZYMES
• Nuclease (2 RNA) moves on diagonals and mutates an enemy gene that it touches.
• Ligase (2 RNA) repairs one of your genes, and is used up.
• Transposase (2 RNA) jumps like a knight and mutates an enemy gene one jump away.
• Cas9 moves like a queen and mutates an enemy gene that it touches. You get only one.
• Helicase (3 RNA) moves any distance in a straight line, to hunt and to guard.

A GAME THAT ENDS
• After 45 turns each, the cell with more mutated genes loses.

PLAY THE AI ON YOUR PHONE
• Three levels: Easy, Normal and Hard.
• Tap a molecule to see every legal move.
• A red glow shows a gene that is about to be mutated.
• Undo any move. Close the app and continue the same game later.
• Or share the device with a friend and take turns.

REAL BIOLOGY
A nuclease cuts DNA. A ligase joins it again. A helicase moves along a strand. The drawings follow David Goodsell's "Machinery of Life" paintings.

NO ADS, NO ACCOUNTS
• No in-app purchases.
• Works offline after the first load.
• Your games and your record stay on your device.

From Aileron Games.
```

## Graphics assets (checklist)

| Asset | Spec | File |
|---|---|---|
| App icon | 512×512 PNG (32-bit) | `store-assets/play-store-icon-512.png` ✅ |
| Feature graphic | 1024×500 PNG/JPG | `store-assets/feature-graphic-1024x500.png` ✅ |
| Phone screenshots | 2–8, 16:9 or 9:16, ≥320px | `store-assets/screenshots/01–05*.png` ✅ (1080×1920) |
| (Optional) 7"/10" tablet shots | — | not provided; the phone shots pass review |

Screenshots included (1080×1920):
1. `01-overview.png`: Mutate their genes before they mutate yours.
2. `02-moves.png`: Tap a molecule and see every move.
3. `03-howto.png`: Learn the rules in a minute.
4. `04-win.png`: Five mutations win the game.
5. `05-ai.png`: Three AI levels, or a friend.

## Categorization

- **App category:** Games → **Board** (alt: Strategy).
- **Tags / keywords:** strategy, board game, chess, biology, science, education, molecular, two-player, offline, AI.
- **Contact email:** hello@aileron.games
- **Website:** https://aileron.games

## Content rating (IARC questionnaire — suggested answers)

The game is abstract (molecular pieces on a board). Answer honestly; expected outcome **Everyone** (possibly Everyone 10+ for the "cancer" disease theme):
- Violence: none (no characters, blood, or realistic violence — abstract molecules).
- Sexual content, profanity, controlled substances, gambling: none.
- Theme note: the win condition references cancer as an abstract game goal; no medical imagery.
- Interacts with users / shares location / user-generated content: **No**.

## Data safety form (declared)

- **Data collected:** none. **Data shared:** none.
- The app is a WebView loading aileron.games; it stores only local game state
  (the game in progress, AI level, sound setting, win/loss tally, and whether you
  have seen the rules) on the device via
  the browser, and requests **INTERNET** only to load the game.
- No account, no analytics, no ads, no third-party SDKs.

## Privacy policy (required by Google Play)

Play requires a hosted privacy-policy URL. **Live at: https://aileron.games/privacy**
(served by `privacy.html`; also linked from the homepage footer). Paste that URL
into the Play Console listing. The page states, in full:

```
Aileron Games does not collect, store, or share any personal data. Our games and
apps have no accounts, no analytics, no advertising, and no third-party trackers.
The DNA Chess app loads the game from aileron.games and saves only your game
preferences and score tally locally on your device. It requests the INTERNET
permission solely to load the game. Contact: hello@aileron.games
```

## Release notes (What's new — v1.0.0)

```
First release. Play DNA Chess against the AI at three levels, or share the device
with a friend. One short ruleset, and it works offline after the first load.
```

## Still to supply before publishing

- ~~Host the privacy policy~~ ✅ live at https://aileron.games/privacy.
- A **feature graphic** is included; a promo video is optional.
- Take/replace screenshots any time from the live app (these were captured from
  aileron.games/dna-chess.html).
- Build & upload the signed `.aab` (see `../README.md`).
