#!/usr/bin/env bash
# Builds a real, installable APK using only the Debian/Ubuntu Android packages —
# no Android Studio, no `sdkmanager`, nothing fetched from dl.google.com.
#
#   apt-get install aapt android-sdk-build-tools android-sdk-platform-23 \
#                   apksigner zipalign dalvik-exchange default-jdk
#
# Produces build/fda-debug.apk, signed with a throwaway debug keystore.
#
# With RELEASE=1 it produces build/fda-release.apk instead, signed with the
# real release key. Credentials come from mobile/android/keystore.properties
# (made by tools/make-release-key.sh) or, in CI, from the environment:
# ANDROID_KEYSTORE_FILE, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS,
# ANDROID_KEY_PASSWORD. Nothing secret is ever written to the repository or
# echoed to the log.
set -euo pipefail

cd "$(dirname "$0")"
HERE="$PWD"
OUT="$HERE/build"
WWW="$HERE/../www"
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"

# dx is packaged under its Debian name
DX="${DX:-dalvik-exchange}"
command -v "$DX" >/dev/null || DX="java -cp /usr/share/java/com.android.dx.jar com.android.dx.command.Main"

MIN_SDK=23
# Compiled against android.jar 23 (all this shell touches is WebView + Activity),
# but we *declare* a modern target so Android 14/15 will install it: the platform
# blocks apps that target too low an API. targetSdk is a promise about behaviour,
# not a compile-time dependency, so this combination is legitimate.
TARGET_SDK=34
VERSION_CODE=1
VERSION_NAME=1.0

echo "==> regenerating web payload from ../../fda.html"
( cd "$HERE/.." && node tools/build-www.mjs )

[ -f "$WWW/index.html" ] || { echo "missing $WWW/index.html"; exit 1; }

rm -rf "$OUT"; mkdir -p "$OUT/gen" "$OUT/classes" "$OUT/apk"

echo "==> aapt2 compile resources"
aapt2 compile --dir res -o "$OUT/res.zip"

echo "==> aapt2 link (manifest + resources + assets)"
aapt2 link \
  -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml \
  -A "$WWW" \
  --java "$OUT/gen" \
  --min-sdk-version "$MIN_SDK" \
  --target-sdk-version "$TARGET_SDK" \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  -o "$OUT/apk/base.apk" \
  "$OUT/res.zip"

echo "==> javac"
# --release 8 keeps the bytecode at a level dx understands
find src "$OUT/gen" -name '*.java' > "$OUT/sources.txt"
javac --release 8 -nowarn -classpath "$ANDROID_JAR" -d "$OUT/classes" @"$OUT/sources.txt"

echo "==> dex"
$DX --dex --output="$OUT/apk/classes.dex" "$OUT/classes"

echo "==> add classes.dex to the archive"
( cd "$OUT/apk" && aapt add base.apk classes.dex >/dev/null )

echo "==> zipalign"
zipalign -f -p 4 "$OUT/apk/base.apk" "$OUT/apk/aligned.apk"

echo "==> sign"
RELEASE="${RELEASE:-0}"
PROPS="$HERE/../android/keystore.properties"

# A release build reads its credentials from the environment first (CI), then
# from the gitignored properties file (a developer machine). If RELEASE is set
# and neither is available the build stops rather than quietly producing a
# debug-signed APK that nobody can update over.
if [ "$RELEASE" = "1" ]; then
  if [ -z "${ANDROID_KEYSTORE_FILE:-}" ] && [ -f "$PROPS" ]; then
    # shellcheck disable=SC2046
    ANDROID_KEYSTORE_FILE=$(sed -n 's/^storeFile=//p'     "$PROPS")
    ANDROID_KEYSTORE_PASSWORD=$(sed -n 's/^storePassword=//p' "$PROPS")
    ANDROID_KEY_ALIAS=$(sed -n 's/^keyAlias=//p'          "$PROPS")
    ANDROID_KEY_PASSWORD=$(sed -n 's/^keyPassword=//p'    "$PROPS")
  fi
  : "${ANDROID_KEYSTORE_FILE:?release build needs a key — run tools/make-release-key.sh, or set ANDROID_KEYSTORE_FILE and friends}"
  : "${ANDROID_KEYSTORE_PASSWORD:?missing ANDROID_KEYSTORE_PASSWORD}"
  : "${ANDROID_KEY_ALIAS:?missing ANDROID_KEY_ALIAS}"
  : "${ANDROID_KEY_PASSWORD:?missing ANDROID_KEY_PASSWORD}"
  [ -f "$ANDROID_KEYSTORE_FILE" ] || { echo "keystore not found: $ANDROID_KEYSTORE_FILE" >&2; exit 1; }

  APK="$OUT/fda-release.apk"
  # apksigner reads these by name from the environment, so they must be
  # exported before it runs — and only for this release branch.
  export ANDROID_KEYSTORE_PASSWORD ANDROID_KEY_PASSWORD
  echo "==> sign (release)"
  # Passwords go in by file descriptor, never on the command line, so they
  # cannot be read out of the process table or a CI log.
  apksigner sign \
    --ks "$ANDROID_KEYSTORE_FILE" \
    --ks-key-alias "$ANDROID_KEY_ALIAS" \
    --ks-pass "env:ANDROID_KEYSTORE_PASSWORD" \
    --key-pass "env:ANDROID_KEY_PASSWORD" \
    --out "$APK" "$OUT/apk/aligned.apk"
else
  APK="$OUT/fda-debug.apk"
  KS="$OUT/debug.keystore"
  if [ ! -f "$KS" ]; then
    keytool -genkeypair -v -keystore "$KS" -storepass android -keypass android \
      -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10950 \
      -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
  fi
  echo "==> sign (debug)"
  apksigner sign --ks "$KS" --ks-pass pass:android --key-pass pass:android \
    --out "$APK" "$OUT/apk/aligned.apk"
fi

echo "==> verify"
apksigner verify --print-certs "$APK" | head -3
aapt dump badging "$APK" | head -4

echo
echo "APK: $APK  ($(du -h "$APK" | cut -f1))"
echo "install with:  adb install -r $APK"
