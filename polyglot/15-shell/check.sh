#!/usr/bin/env bash
# 15 — Shell: orkestrasi polyglot Japan Travel.
# check.sh memeriksa toolchain mana yang tersedia di mesin ini, jujur apa adanya.
set -u
cd "$(dirname "$0")/.."

declare -A TOOLS=(
  [01-typescript]="node" [02-javascript]="node" [03-python]="python3"
  [04-java]="javac" [05-kotlin]="kotlinc" [06-go]="go" [07-rust]="cargo"
  [08-c]="cc" [09-cpp]="c++" [10-csharp]="dotnet" [11-php]="php"
  [12-swift]="swift" [13-dart]="dart" [14-sql]="sqlite3" [15-shell]="bash"
)
for module in $(printf '%s\n' "${!TOOLS[@]}" | sort); do
  tool="${TOOLS[$module]}"
  if command -v "$tool" >/dev/null 2>&1; then
    case "$tool" in
      go) ver="$(go version 2>&1 | head -n1)" ;;
      kotlinc) ver="$(kotlinc -version 2>&1 | head -n1)" ;;
      *) ver="$("$tool" --version 2>&1 | head -n1)" ;;
    esac
    printf 'ADA    %-16s %s (%s)\n' "$module" "$tool" "$ver"
  else
    printf 'TIDAK  %-16s %s tidak ditemukan — modul dilewati\n' "$module" "$tool"
  fi
done
# TypeScript: tsc untuk type-check penuh; tanpa tsc, Node >=22.6 tetap
# menjalankan .ts lewat type-stripping (tanpa pemeriksaan tipe).
if command -v tsc >/dev/null 2>&1 || [ -x 01-typescript/node_modules/.bin/tsc ]; then
  echo "ADA    tsc (type-check TypeScript penuh)"
else
  echo "TIDAK  tsc — TypeScript dijalankan via type-stripping Node, tanpa type-check"
fi
