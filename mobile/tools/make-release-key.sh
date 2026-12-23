#!/usr/bin/env bash
# Creates the Android release signing key for FDA: Forever Doesn't Allow.
#
# RUN THIS ON YOUR OWN MACHINE, not in CI and not in a throwaway container.
# The key it makes is the app's permanent identity: anyone holding it can
# publish an update that Android will accept as this app, and if it is lost
# no future build can ever install over an installed copy again. It is
# written only to disk here and never committed — mobile/android/keystore.properties
# and *.keystore are both gitignored.
#
#   bash mobile/tools/make-release-key.sh
#
# Afterwards it prints the exact commands to put the same key into GitHub
# Actions secrets, so CI can sign releases too.
set -euo pipefail

cd "$(dirname "$0")/.."                 # mobile/
KS_DIR="$PWD/android"
KS="$KS_DIR/fda-release.keystore"
PROPS="$KS_DIR/keystore.properties"
ALIAS="${ALIAS:-fda-release}"

command -v keytool >/dev/null || { echo "keytool not found — install a JDK first." >&2; exit 1; }

if [ -f "$KS" ]; then
  echo "A keystore already exists at:"
  echo "  $KS"
  echo
  echo "Refusing to overwrite it. Replacing a release key means no existing"
  echo "install can ever be updated again. If you are certain, move the old"
  echo "one aside by hand first."
  exit 1
fi

mkdir -p "$KS_DIR"

echo "Creating a release key."
echo "Choose a strong passphrase and put it in your password manager now:"
echo "losing it is the same as losing the key."
echo
read -r -s -p "Passphrase: " PW; echo
read -r -s -p "Again:      " PW2; echo
[ "$PW" = "$PW2" ] || { echo "Passphrases did not match." >&2; exit 1; }
[ ${#PW} -ge 12 ] || { echo "Use at least 12 characters." >&2; exit 1; }

# 10000 days ~= 27 years. Google Play requires a certificate valid past
# 22 Oct 2033, and rejects anything shorter, so this is the usual choice.
keytool -genkeypair -v \
  -keystore "$KS" \
  -alias "$ALIAS" \
  -keyalg RSA -keysize 4096 -validity 10000 \
  -storepass "$PW" -keypass "$PW" \
  -dname "CN=Aileron Games, O=Aileron Games, C=US"

umask 077
cat > "$PROPS" <<PROPSEOF
# Gitignored. Read by mobile/android/app/build.gradle and by
# mobile/native/build.sh when building a release APK.
storeFile=$KS
storePassword=$PW
keyAlias=$ALIAS
keyPassword=$PW
PROPSEOF
chmod 600 "$PROPS" "$KS"

echo
echo "Wrote:"
echo "  $KS"
echo "  $PROPS   (chmod 600, gitignored)"
echo
echo "Fingerprint of the certificate this app will now be signed with:"
keytool -list -v -keystore "$KS" -storepass "$PW" -alias "$ALIAS" 2>/dev/null \
  | grep -E "SHA1:|SHA256:" || true

cat <<'NEXT'

─────────────────────────────────────────────────────────────────────
BACK IT UP FIRST, BEFORE ANYTHING ELSE.
Copy the .keystore file and its passphrase somewhere durable and
private (a password manager with file attachments, or an encrypted
backup). GitHub Actions secrets are write-only: once set they cannot
be read back, so a secret is not a backup.
─────────────────────────────────────────────────────────────────────

To let CI sign releases with the same key, run these four commands
from the repository root:

  gh secret set ANDROID_KEYSTORE_B64      --repo ThatMrE/aileron-games < <(base64 -w0 mobile/android/fda-release.keystore)
  gh secret set ANDROID_KEYSTORE_PASSWORD --repo ThatMrE/aileron-games
  gh secret set ANDROID_KEY_ALIAS         --repo ThatMrE/aileron-games
  gh secret set ANDROID_KEY_PASSWORD      --repo ThatMrE/aileron-games

(The last three prompt for a value: the passphrase, then the alias
shown above, then the passphrase again.)

Then build and commit the release-signed APK once, so that every
future update installs over it instead of being refused:

  cd mobile && node tools/build-www.mjs && cd ..
  RELEASE=1 bash mobile/native/build.sh
  cp mobile/native/build/fda-release.apk FDAForeverDoesntAllow.apk
NEXT
