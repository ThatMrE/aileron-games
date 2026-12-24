# DNA Chess — Internal testing release notes

For the Google Play **Internal testing** track. Release 1 — `versionName 1.0.0`,
`versionCode 1`, applicationId `games.aileron.dnachess`.

---

## Release name (Play Console)

```
1.0.0 (1) — Internal test
```

## "What's new" / release notes (paste into the `en-US` field — max 500 chars)

```
First internal build of DNA Chess. Please confirm the game loads, Core mode is
the default on a fresh install, and pass-and-play plus all three AI levels work.
Check install/offline, orientation, and the back button. The app is a WebView of
aileron.games/dna-chess.html — report anything that looks off vs. the website.
Thanks for testing!
```
*(That block is 462 characters — under the 500-char limit.)*

---

## Tester instructions (paste into the testers' email / the track's feedback note)

**What this build is:** a thin native wrapper around the live game at
`https://aileron.games/dna-chess.html?source=apk`. The game itself updates from
the website, so most gameplay fixes won't need a new build — this test is mainly
about the **app shell**: install, launch, offline, navigation, and that nothing
is broken versus playing in a browser.

**Please check:**
- [ ] Installs cleanly from the internal-testing link; icon + name ("DNA Chess") look right on the home screen.
- [ ] Launches to the board; **Core mode is the default** on first run.
- [ ] **How-to** overlay shows for a first-time player and can be dismissed.
- [ ] Pass-and-play (two players, one device) completes a game.
- [ ] AI opponent works at **Easy, Normal, and Hard**.
- [ ] Undo and the end-of-game "how it was won" recap work.
- [ ] Switching to **Advanced** mode works (organelles, 2 actions/turn) and the choice sticks.
- [ ] **Offline:** turn on airplane mode after first load — the board still opens and plays.
- [ ] **Back button** navigates sensibly and doesn't drop you out unexpectedly.
- [ ] Rotation / different screen sizes render without clipping.
- [ ] External links (if any) open in the real browser, not inside the app.

**Known / expected for this build:**
- Content is loaded from the website, so a network hiccup on very first launch can delay the board; it caches after that.
- No account, no ads, no analytics by design — nothing to sign into.
- Privacy policy: https://aileron.games/privacy

**How to report:** reply to the tester email (or the Play feedback channel) with
device model, Android version, and a screenshot or short screen recording of
anything wrong.

---

## Reminder for the next build

Bump `versionCode` (and usually `versionName`) in `android-dna-chess/app/build.gradle`
before uploading another `.aab` — Play rejects a re-used `versionCode`.
