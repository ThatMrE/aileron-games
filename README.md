# Aileron Games

The studio site for Aileron Games, live at [https://aileron.games](https://aileron.games).

Aileron makes scientific games and novel interfaces: particle physics, molecular biology, geometry, a biopunk tarot, drug-approval regulation, and a few experiments that are just for play. Every game linked from the homepage is playable in the browser.

## Run it locally

The site is static HTML, CSS, and JavaScript. From the repository root:

```bash
python3 -m http.server 8765
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

## Deploy

Netlify publishes the repository root (`publish = "."` in `netlify.toml`). That file also sets the security headers and the Android package content type. Connect the repo and publish the default branch; there is no build step.

## Android downloads

Two release APKs are tracked on purpose, because the site links to them:

- `GodDoesNotPlayDice.apk`, linked from God Does Not Play Dice
- `FDAForeverDoesntAllow.apk`, linked from FDA: Forever Doesn't Allow

Other `*.apk`, `*.aab`, and keystore files are gitignored, as are zip archives and other packaged build output.

## Layout

- `index.html` is the studio homepage
- each game is its own HTML page, with a web manifest where it installs
- `styles/` holds the shared tokens and components for the studio shell
- `assets/` holds images, icons, and self-hosted fonts
- `privacy.html` is the privacy policy

## License

[MIT](LICENSE). Copyright 2026 Elliot Roth.
