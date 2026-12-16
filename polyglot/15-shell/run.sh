#!/usr/bin/env bash
# run.sh: jalankan demo ringkas tiap modul yang toolchain-nya ada.
# Pemakaian: bash 15-shell/run.sh [nomor-modul]   mis. bash 15-shell/run.sh 03
set -u
cd "$(dirname "$0")/.."
ONLY="${1:-}"
run() { # nomor, nama, perintah...
  local num="$1" name="$2"; shift 2
  if [ -n "$ONLY" ] && [ "$ONLY" != "$num" ]; then return; fi
  echo "----- $num $name -----"
  "$@" || echo "(gagal/dilewati: $name)"
}
have() { command -v "$1" >/dev/null 2>&1; }

have node    && run 01 typescript node 01-typescript/itinerary.ts
have node    && run 02 javascript node 02-javascript/aggregate.mjs
have python3 && run 03 python python3 03-python/itinerary.py
have javac   && run 04 java bash -c 'cd 04-java && javac ItineraryServer.java && java ItineraryServer --summary'
have kotlinc && run 05 kotlin bash -c 'cd 05-kotlin && kotlinc Itinerary.kt -include-runtime -d /tmp/itinerary-kotlin.jar && java -jar /tmp/itinerary-kotlin.jar'
have go      && run 06 go bash -c 'cd 06-go && go run . --summary'
have cargo   && run 07 rust bash -c 'cd 07-rust && cargo run --quiet -- ../shared/itinerary.json'
have cc      && run 08 c bash -c 'make -C 08-c --no-print-directory >/dev/null && ./08-c/itinerary_demo shared/itinerary.json'
have c++     && run 09 cpp bash -c 'make -C 09-cpp --no-print-directory >/dev/null && ./09-cpp/route_optimizer shared/itinerary.json'
have dotnet  && run 10 csharp bash -c 'cd 10-csharp && dotnet run --nologo'
have php     && run 11 php php 11-php/report.php
have swift   && run 12 swift bash -c 'cd 12-swift && swift Itinerary.swift'
have dart    && run 13 dart bash -c 'cd 13-dart && dart run itinerary.dart'
have sqlite3 && run 14 sql sqlite3 :memory: ".read 14-sql/schema.sql" ".read 14-sql/seed.sql" ".read 14-sql/queries.sql"
echo "----- 15 shell -----"
echo "Orkestrasi ini sendiri: check.sh / build.sh / test.sh / run.sh"
