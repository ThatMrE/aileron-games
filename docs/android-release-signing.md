# Android release signing

The APK the website serves (`/FDAForeverDoesntAllow.apk`) has until now been
signed with a throwaway debug key that `mobile/native/build.sh` generates on
whatever machine happens to run the build. That works once. It fails the
second time: Android refuses to install an update signed by a different key
than the installed copy, so anyone who has the app must uninstall it before
they can take a new version, losing their gravesite and run ledger with it.

A release key fixes that. This is how to make one.

## What you are about to create

The release key is the app's permanent identity.

- Anyone holding it can publish something Android will accept as this app.
- If it is lost, **no future build can ever update an installed copy again**.
  There is no recovery and no appeal; the only route back is a new package
  name and asking everyone to reinstall.

So it is generated on your machine, backed up by you, and never committed.
`.gitignore` already blocks `*.keystore`, `*.jks` and
`mobile/android/keystore.properties`.

## Decide this first: Play Store or not

| | Self-managed key | Play App Signing |
|---|---|---|
| Who holds the signing key | you | Google |
| What you hold | the signing key | an *upload* key |
| If you lose it | the app can never be updated | Google reissues your upload key |
| Needed for | direct APK downloads, F-Droid, sideloading | Google Play |

The site serves a direct download, so a self-managed key is what is needed
today and is what the script below makes. If this app later goes to Play,
enrol in Play App Signing and the key you make now becomes the upload key —
the same file, used for a slightly different job, so nothing here is wasted.

## 1. Make the key

On your own machine, from the repository root:

```sh
bash mobile/tools/make-release-key.sh
```

It asks for a passphrase, writes `mobile/android/fda-release.keystore` and a
`chmod 600` `mobile/android/keystore.properties`, prints the certificate
fingerprints, and refuses to overwrite a key that already exists.

**Back it up before you do anything else.** Put the `.keystore` file and its
passphrase in a password manager or an encrypted backup. GitHub Actions
secrets are write-only — once set they cannot be read back, so a secret is
not a backup.

## 2. Give CI the same key

```sh
gh secret set ANDROID_KEYSTORE_B64      --repo ThatMrE/aileron-games < <(base64 -w0 mobile/android/fda-release.keystore)
gh secret set ANDROID_KEYSTORE_PASSWORD --repo ThatMrE/aileron-games
gh secret set ANDROID_KEY_ALIAS         --repo ThatMrE/aileron-games
gh secret set ANDROID_KEY_PASSWORD      --repo ThatMrE/aileron-games
```

On macOS `base64 -w0` is just `base64`.

## 3. Ship one release-signed APK

The committed APK has to be replaced once, by hand, so that every later
update installs over it:

```sh
cd mobile && node tools/build-www.mjs && cd ..
RELEASE=1 bash mobile/native/build.sh
cp mobile/native/build/fda-release.apk FDAForeverDoesntAllow.apk
```

Commit that file. **Everyone who installed a debug-signed build before this
point still has to uninstall once** — that break is unavoidable and happens
exactly once, now rather than at every future update.

Check what you are about to commit:

```sh
apksigner verify --print-certs FDAForeverDoesntAllow.apk
```

It should name your certificate, not `CN=Android Debug`.

Then update one sentence in the game. `fda.html`'s install panel currently
says a newer APK may not install over an older one, which is true only while
the build is debug-signed. Search `fda.html` for "fresh debug key" and
replace that clause with something like "signed with a stable release key, so
updates install over each other." Leaving it is a small lie that will outlive
the problem it describes.

## Building a release later

- **Locally** — `RELEASE=1 bash mobile/native/build.sh`, which reads
  `mobile/android/keystore.properties`. Without a key it stops with an error
  instead of quietly producing a debug-signed file.
- **In CI** — run the Android workflow by hand with `action: release`. It
  decodes the keystore outside the workspace, builds, verifies the result is
  not debug-signed, shreds the keystore even if the build failed, and uploads
  `fda-release.apk` as an artifact. Without the secret it skips signing and
  warns; it never falls back to a debug key.
- **Capacitor** — `mobile/android/app/build.gradle` already reads the same
  `keystore.properties`, so `./gradlew assembleRelease` works once step 1 is
  done.

## If the key is ever exposed

Treat a leaked signing key as permanent. You cannot revoke it. The only real
response is to publish under a new package name and tell people to reinstall,
so the backup in step 1 should live somewhere you would be comfortable
storing a password that cannot be changed.
