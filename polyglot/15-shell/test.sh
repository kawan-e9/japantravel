#!/usr/bin/env bash
# test.sh: jalankan uji semua modul yang toolchain-nya ada, lalu verifikasi
# baris kanonik lintas bahasa identik persis. Modul tanpa toolchain dilewati
# dan dilaporkan, bukan dianggap lulus.
set -u
cd "$(dirname "$0")/.."
EXPECTED="TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750"
FAIL=0
declare -a RESULTS=()

check_canonical() { # nama, output
  local name="$1" out="$2"
  if printf '%s\n' "$out" | grep -qxF "$EXPECTED"; then
    RESULTS+=("LULUS  $name — baris kanonik cocok")
  else
    RESULTS+=("GAGAL  $name — baris kanonik tidak cocok")
    FAIL=1
  fi
}
skip() {
  RESULTS+=("LEWATI $1 — $2 tidak ditemukan")
  # Mode ketat (CI): modul yang dilewati dianggap gagal, supaya
  # "semuanya lulus" berarti benar-benar ke-15 bahasa teruji.
  if [ "${POLYGLOT_STRICT:-0}" = "1" ]; then FAIL=1; fi
}

# 01 TypeScript (type-stripping Node; tsc hanya bila ada)
if command -v node >/dev/null 2>&1; then
  check_canonical "01-typescript" "$(node 01-typescript/itinerary.ts 2>&1)"
  TSC=""
  if command -v tsc >/dev/null 2>&1; then TSC="tsc"
  elif [ -x 01-typescript/node_modules/.bin/tsc ]; then TSC="./node_modules/.bin/tsc"; fi
  if [ -n "$TSC" ]; then
    (cd 01-typescript && "$TSC" --noEmit) && RESULTS+=("LULUS  01-typescript tsc --noEmit") \
      || { RESULTS+=("GAGAL  01-typescript tsc --noEmit"); FAIL=1; }
  else
    RESULTS+=("CATAT  01-typescript tanpa tsc: jalan via type-stripping Node, tipe belum terverifikasi tsc")
    if [ "${POLYGLOT_STRICT:-0}" = "1" ]; then FAIL=1; fi
  fi
else skip 01-typescript node; fi

# 02 JavaScript + unit test worker
if command -v node >/dev/null 2>&1; then
  check_canonical "02-javascript" "$(node 02-javascript/aggregate.mjs 2>&1)"
  if (cd 02-javascript && node --test aggregate.test.mjs >/dev/null 2>&1); then
    RESULTS+=("LULUS  02-javascript node --test")
  else RESULTS+=("GAGAL  02-javascript node --test"); FAIL=1; fi
else skip 02-javascript node; fi

# 03 Python + unit test + API ringan
if command -v python3 >/dev/null 2>&1; then
  check_canonical "03-python" "$(python3 03-python/itinerary.py 2>&1)"
  if (cd 03-python && python3 -m unittest test_itinerary >/dev/null 2>&1); then
    RESULTS+=("LULUS  03-python unittest")
  else RESULTS+=("GAGAL  03-python unittest"); FAIL=1; fi
  (cd 03-python && python3 api.py 18765 >/dev/null 2>&1) &
  API_PID=$!
  sleep 1
  API_OUT="$(python3 -c "import urllib.request,json;print(json.load(urllib.request.urlopen('http://127.0.0.1:18765/summary'))['totalJpy'])" 2>/dev/null || echo gagal)"
  kill "$API_PID" 2>/dev/null; wait "$API_PID" 2>/dev/null
  if [ "$API_OUT" = "68950" ]; then RESULTS+=("LULUS  03-python API /summary totalJpy=68950")
  else RESULTS+=("GAGAL  03-python API /summary ($API_OUT)"); FAIL=1; fi
else skip 03-python python3; fi

# 04 Java
if command -v javac >/dev/null 2>&1 && command -v java >/dev/null 2>&1; then
  check_canonical "04-java" "$(cd 04-java && javac ItineraryServer.java && java ItineraryServer --summary 2>&1)"
else skip 04-java javac/java; fi

# 05 Kotlin
if command -v kotlinc >/dev/null 2>&1 && command -v java >/dev/null 2>&1; then
  check_canonical "05-kotlin" "$(cd 05-kotlin && kotlinc Itinerary.kt -include-runtime -d /tmp/itinerary-kotlin.jar >/dev/null 2>&1 && java -jar /tmp/itinerary-kotlin.jar 2>&1)"
else skip 05-kotlin kotlinc; fi

# 06 Go
if command -v go >/dev/null 2>&1; then
  check_canonical "06-go" "$(cd 06-go && go run . --summary 2>&1)"
else skip 06-go go; fi

# 07 Rust (validator: kode keluar harus 0)
if command -v cargo >/dev/null 2>&1; then
  RUST_OUT="$(cd 07-rust && cargo run --quiet -- ../shared/itinerary.json 2>&1)"; RUST_CODE=$?
  check_canonical "07-rust" "$RUST_OUT"
  [ "$RUST_CODE" -eq 0 ] && RESULTS+=("LULUS  07-rust validator kode keluar 0") \
    || { RESULTS+=("GAGAL  07-rust validator kode keluar $RUST_CODE"); FAIL=1; }
else skip 07-rust cargo; fi

# 08 C
if command -v cc >/dev/null 2>&1; then
  make -C 08-c --no-print-directory >/dev/null 2>&1
  check_canonical "08-c" "$(./08-c/itinerary_demo shared/itinerary.json 2>&1)"
else skip 08-c cc; fi

# 09 C++
if command -v c++ >/dev/null 2>&1; then
  make -C 09-cpp --no-print-directory >/dev/null 2>&1
  check_canonical "09-cpp" "$(./09-cpp/route_optimizer shared/itinerary.json 2>&1)"
else skip 09-cpp c++; fi

# 10 C#
if command -v dotnet >/dev/null 2>&1; then
  check_canonical "10-csharp" "$(cd 10-csharp && dotnet run 2>&1)"
else skip 10-csharp dotnet; fi

# 11 PHP
if command -v php >/dev/null 2>&1; then
  check_canonical "11-php" "$(php 11-php/report.php 2>&1)"
else skip 11-php php; fi

# 12 Swift
if command -v swift >/dev/null 2>&1; then
  check_canonical "12-swift" "$(cd 12-swift && swift Itinerary.swift 2>&1)"
else skip 12-swift swift; fi

# 13 Dart
if command -v dart >/dev/null 2>&1; then
  check_canonical "13-dart" "$(cd 13-dart && dart run itinerary.dart 2>&1)"
else skip 13-dart dart; fi

# 14 SQL
if command -v sqlite3 >/dev/null 2>&1; then
  SQL_OUT="$(sqlite3 :memory: ".read 14-sql/schema.sql" ".read 14-sql/seed.sql" ".read 14-sql/queries.sql" 2>&1)"
  check_canonical "14-sql" "$SQL_OUT"
else skip 14-sql sqlite3; fi

echo "== Hasil uji polyglot Japan Travel =="
printf '%s\n' "${RESULTS[@]}"
echo "Baris kanonik yang diharapkan: $EXPECTED"
if [ "$FAIL" -eq 0 ]; then if [ "${POLYGLOT_STRICT:-0}" = "1" ]; then echo "SEMUA 15 BAHASA LULUS (mode ketat)"; else echo "SEMUA MODUL YANG TERUJI LULUS"; fi; else echo "ADA KEGAGALAN"; fi
exit "$FAIL"
