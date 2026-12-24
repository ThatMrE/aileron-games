#!/usr/bin/env bash
# Signs a DNA Chess .aab for Google Play. Needs only a JDK (keytool, jarsigner).
#
# RUN THIS ON YOUR OWN MACHINE. The first run makes your upload key. Later runs
# use the same key again.
#
#   bash sign-bundle.sh dnachess-1.0.0-unsigned.aab
#
# The key goes in ~/.aileron-keys, outside the repository. Set DNACHESS_KEY to
# use another path. Back up the key file and its passphrase.
set -euo pipefail

IN="${1:?Usage: bash sign-bundle.sh <unsigned.aab>}"
KEY="${DNACHESS_KEY:-$HOME/.aileron-keys/dnachess-upload.jks}"
ALIAS=dnachess
OUT="${IN%.aab}"; OUT="${OUT%-unsigned}-signed.aab"

[ -f "$IN" ] || { echo "File not found: $IN" >&2; exit 1; }
[ ! -e "$OUT" ] || { echo "$OUT exists already. Move it first." >&2; exit 1; }
for t in keytool jarsigner; do
  command -v "$t" >/dev/null || { echo "$t not found. Install a JDK first." >&2; exit 1; }
done

if [ -f "$KEY" ]; then
  read -r -s -p "Passphrase for $KEY: " PW; echo
else
  echo "No upload key at $KEY. This makes a new one."
  echo "Save the passphrase in your password manager now."
  read -r -s -p "New passphrase (12 characters or more): " PW; echo
  read -r -s -p "Again: " PW2; echo
  [ "$PW" = "$PW2" ] || { echo "The passphrases do not match." >&2; exit 1; }
  [ ${#PW} -ge 12 ] || { echo "Use 12 characters or more." >&2; exit 1; }
  umask 077
  mkdir -p "$(dirname "$KEY")"
  # Google Play needs a certificate that is valid after 22 October 2033.
  DNACHESS_PW="$PW" keytool -genkeypair -keystore "$KEY" -storetype PKCS12 -alias "$ALIAS" \
    -keyalg RSA -keysize 4096 -validity 10000 -storepass:env DNACHESS_PW \
    -dname "CN=Aileron Games, O=Aileron Games, C=US"
fi

DNACHESS_PW="$PW" jarsigner -keystore "$KEY" -storepass:env DNACHESS_PW \
  -sigalg SHA256withRSA -digestalg SHA-256 -signedjar "$OUT" "$IN" "$ALIAS" >/dev/null
jarsigner -verify "$OUT" | grep -q "jar verified" || { echo "The signature check failed." >&2; exit 1; }

echo "Signed: $OUT"
echo "Key:    $KEY (back this up)"
DNACHESS_PW="$PW" keytool -list -v -keystore "$KEY" -storepass:env DNACHESS_PW -alias "$ALIAS" | grep "SHA256:"
