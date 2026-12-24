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
First internal build of DNA Chess. Please confirm that the game loads, the rules
show on a fresh install, and you can finish a game against each AI level and with
a friend on one device. Check offline play and the back button. Close
the app in the middle of a game and confirm that the game is still there. The app
shows aileron.games/dna-chess.html, so report anything that looks different from
the website. Thank you for testing.
```
*(That block is 431 characters. The limit is 500.)*

---

## Tester instructions (paste into the testers' email / the track's feedback note)

**What this build is:** a thin native wrapper around the live game at
`https://aileron.games/dna-chess.html?source=apk`. The game itself updates from
the website, so most gameplay fixes won't need a new build — this test is mainly
about the **app shell**: install, launch, offline, navigation, and that nothing
is broken versus playing in a browser.

**Please check:**
- [ ] Installs cleanly from the internal-testing link; icon + name ("DNA Chess") look right on the home screen.
- [ ] Launches to the board, with the **AI at Normal** as the opponent on first run.
- [ ] The **rules** show for a first-time player and close with the Play button.
- [ ] Pass-and-play (two players, one device) completes a game.
- [ ] AI opponent works at **Easy, Normal, and Hard**.
- [ ] Undo and the end-of-game result work.
- [ ] **Resume:** close the app in the middle of a game, open it again, and the same game is there.
- [ ] **Offline:** turn on airplane mode after first load — the board still opens and plays.
- [ ] **Back button** navigates sensibly and doesn't drop you out unexpectedly.
- [ ] The full board, the three build buttons and the menu fit on one screen and stay
  clear of the status bar and the navigation bar.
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
