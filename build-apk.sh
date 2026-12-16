#!/usr/bin/env bash
# Build APK Japan Travel tanpa Gradle:
# aapt2 (resources+assets) -> javac -> d8 (dex) -> zipalign -> apksigner
# Toolchain lokal Muse di ~/workspace/.build-kawan (JDK + build-tools + platform).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
TOOLCHAIN="$HOME/workspace/.build-kawan"
export JAVA_HOME="$TOOLCHAIN/jdk"
export PATH="$JAVA_HOME/bin:$PATH"
BT="$TOOLCHAIN/bt/android-15"
ANDROID_JAR="$TOOLCHAIN/plat/android-35/android.jar"
APP="$ROOT/app/src/main"
BUILD="$ROOT/build"
OUT_DIR="$ROOT/dist"
mkdir -p "$BUILD" "$OUT_DIR"

# Aset web terbaru dari root repo masuk ke APK (desain index apa adanya)
cp "$ROOT/index.html" "$ROOT/app.js" "$ROOT/style.css" "$ROOT/manifest.json" \
   "$ROOT/sw.js" "$ROOT/tailwind.min.css" "$ROOT/icon-192.png" \
   "$ROOT/icon-512.png" "$ROOT/favicon.ico" "$ROOT/og-preview.svg" \
   "$APP/assets/"

echo "== aapt2 compile resources =="
rm -rf "$BUILD/compiled" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"
mkdir -p "$BUILD/compiled" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"
"$BT/aapt2" compile --dir "$APP/res" -o "$BUILD/compiled/res.zip"

echo "== aapt2 link =="
"$BT/aapt2" link \
  -o "$BUILD/unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$APP/AndroidManifest.xml" \
  -A "$APP/assets" \
  -R "$BUILD/compiled/res.zip" \
  --java "$BUILD/gen" \
  --min-sdk-version 26 \
  --target-sdk-version 35 \
  --version-code 17 \
  --version-name "3.12" \
  --auto-add-overlay

echo "== javac =="
find "$BUILD/gen" "$APP/java" -name '*.java' > "$BUILD/sources.txt"
javac -encoding UTF-8 -source 8 -target 8 \
  -bootclasspath "$ANDROID_JAR" \
  -d "$BUILD/classes" \
  @"$BUILD/sources.txt"

echo "== d8 dex =="
# shellcheck disable=SC2046
"$BT/d8" --lib "$ANDROID_JAR" --min-api 26 --output "$BUILD/dex" \
  $(find "$BUILD/classes" -name '*.class')

echo "== pack dex into apk =="
python3 - "$BUILD/unsigned.apk" "$BUILD/dex/classes.dex" <<'PY'
import sys, zipfile
apk, dex = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(apk, "a", compression=zipfile.ZIP_STORED) as z:
    z.write(dex, "classes.dex")
print("classes.dex added")
PY

echo "== zipalign =="
"$BT/zipalign" -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"
"$BT/zipalign" -c -p 4 "$BUILD/aligned.apk" && echo "zipalign OK"

echo "== signing (kunci tetap Muse, sama dengan Bus Radar v3.20+) =="
# Kunci tetap bersama semua aplikasi Muse supaya revisi berikutnya bisa
# ditimpa tanpa uninstall. Keystore + file password TIDAK masuk repo
# (.gitignore) dan tidak dibuat ulang di sini: kunci baru = tidak bisa menimpa.
KEYSTORE="${MUSE_KEYSTORE:-$HOME/workspace/github-update/eumseongbusradar/eumseong-bus-release.keystore}"
KEYPASS_FILE="${MUSE_KEYSTORE_PASSWORD_FILE:-$(dirname "$KEYSTORE")/.keystore-password}"
KEY_ALIAS="${MUSE_KEY_ALIAS:-eumseongbus}"
if [ ! -f "$KEYSTORE" ] || [ ! -f "$KEYPASS_FILE" ]; then
  echo "Kunci tetap Muse tidak ditemukan (keystore/password file). Build berhenti; jangan buat kunci baru." >&2
  exit 1
fi
FINAL="$OUT_DIR/Japan-Travel-v3.12.apk"
"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$(cat "$KEYPASS_FILE")" \
  --key-pass "pass:$(cat "$KEYPASS_FILE")" \
  --out "$FINAL" \
  "$BUILD/aligned.apk"

echo "== verify =="
"$BT/apksigner" verify --verbose "$FINAL"
"$BT/aapt2" dump badging "$FINAL" | head -20
ls -lh "$FINAL"
echo "APK OK: $FINAL"
