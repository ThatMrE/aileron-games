# DNA Chess — Android app (Play Store wrapper)

A thin native Android wrapper around the live DNA Chess PWA. `MainActivity` is a
full-screen `WebView` that loads **https://aileron.games/dna-chess.html?source=apk**,
so the app is always in sync with the site — every fix you deploy to
`dna-chess.html` reaches installed apps instantly, and the board's offline
support (its service worker) keeps working inside the app.

This is the same approach as the sibling `android-weji/` project, packaged as a
**Gradle** project because the Google Play Store requires an **Android App
Bundle (`.aab`)** for new apps, which Gradle produces directly.

- **Package / applicationId:** `games.aileron.dnachess`
- **Launches:** `https://aileron.games/dna-chess.html?source=apk`
- **minSdk 21, targetSdk 36**, portrait, no third-party dependencies.

## Prerequisites

- **JDK 17 or later**.
- **Android SDK** with an Android 36 platform + build-tools. Easiest via
  **Android Studio** (it also installs the right SDK bits automatically).
- First build downloads Gradle 8.11.1 (via the committed wrapper) and the Android
  Gradle Plugin from Google's Maven — needs network access.

> Google Play needs API level 36 for new phone apps since 31 August 2026.

## Quick start (Android Studio — recommended)

1. **Open** the `android-dna-chess/` folder in Android Studio (*File → Open*).
2. Let it sync, accept any SDK/build-tools install prompts.
3. **Run** on a device/emulator (▶), or build an artifact:
   - *Build → Build Bundle(s) / APK(s) → Build APK(s)* for a test APK.
   - *Build → Generate Signed Bundle / APK → Android App Bundle* for the Play
     Store `.aab` (walks you through creating/using a keystore).

## Command line

From `android-dna-chess/`:

```bash
# Debug APK (auto-signed with the debug key) — good for sideloading/testing:
./gradlew assembleDebug
# → app/build/outputs/apk/debug/app-debug.apk

# Release App Bundle for the Play Store (see signing below):
./gradlew bundleRelease
# → app/build/outputs/bundle/release/app-release.aab
```

### Signing a release

Build the bundle without a key, then sign it on your own machine:

```bash
bash tools/sign-bundle.sh app/build/outputs/bundle/release/app-release.aab
```

The first run makes your **upload key** in `~/.aileron-keys/`. Back up that file
and its passphrase, and never commit them. The script needs only a JDK.

To sign inside Gradle instead, put these values in `~/.gradle/gradle.properties`
(outside the repo). `app/build.gradle` uses them for the `release` build type.

```properties
DNACHESS_STORE_FILE=/absolute/path/to/dnachess-upload.jks
DNACHESS_STORE_PASSWORD=...
DNACHESS_KEY_ALIAS=dnachess
DNACHESS_KEY_PASSWORD=...
```

With **Play App Signing** (recommended), you upload this bundle and Google
manages the final release signing key. If you lose the upload key, Google can
reset it.

## Publishing to Google Play

1. Create the app in the [Play Console](https://play.google.com/console)
   (name **DNA Chess**, category Games).
2. Upload `app-release-signed.aab` to a testing track first (Internal testing).
3. Fill the store listing. Assets in `store-assets/`:
   - `play-store-icon-512.png` — 512×512 app icon.
   - `feature-graphic-1024x500.png` and `screenshots/`.
   - `listing.md`: the text to paste.
4. Complete the Data safety form (the app collects nothing itself; it loads a
   website), content rating, and target audience, then roll out.

## Bumping the version

Edit `app/build.gradle`: increment `versionCode` (integer, every upload) and
`versionName` (display string). The web content updates on its own — you only
need a new build when the native shell or version metadata changes.

## Notes

- No `assetlinks.json` / Digital Asset Links needed: this is a `WebView` shell,
  not a Trusted Web Activity. (If you later prefer a TWA — which uses Chrome
  and removes the WebView entirely — that path needs a
  `/.well-known/assetlinks.json` on aileron.games with your signing SHA-256,
  plus the `androidx.browser` TWA `LauncherActivity` instead of the WebView.)
- The wrapper only allows `*.aileron.games` inside the WebView; external links
  open in the user's real browser.
- Launched from the app, the site loads with `?source=apk`, which shows the
  focused board view (the marketing sections are hidden) while keeping the
  how-to and full gameplay.
