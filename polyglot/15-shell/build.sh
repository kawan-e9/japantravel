#!/usr/bin/env bash
# build.sh: bangun modul yang toolchain-nya ada; lewati yang tidak ada secara jujur.
set -u
cd "$(dirname "$0")/.."
skip() { echo "LEWATI $1 — $2 tidak ditemukan"; }

if command -v cc >/dev/null 2>&1; then
  echo "BANGUN 08-c (demo + shared library)"; make -C 08-c --no-print-directory
else skip 08-c cc; fi

if command -v c++ >/dev/null 2>&1; then
  echo "BANGUN 09-cpp (route optimizer)"; make -C 09-cpp --no-print-directory
else skip 09-cpp c++; fi

if command -v javac >/dev/null 2>&1; then
  echo "BANGUN 04-java"; (cd 04-java && javac ItineraryServer.java)
else skip 04-java javac; fi

if command -v cargo >/dev/null 2>&1; then
  echo "BANGUN 07-rust"; (cd 07-rust && cargo build --quiet)
else skip 07-rust cargo; fi

if command -v go >/dev/null 2>&1; then
  echo "BANGUN 06-go"; (cd 06-go && go build -o itinerary-service .)
else skip 06-go go; fi

if command -v dotnet >/dev/null 2>&1; then
  echo "BANGUN 10-csharp"; (cd 10-csharp && dotnet build --nologo -v q)
else skip 10-csharp dotnet; fi

echo "Modul interpretasi (TypeScript/JavaScript/Python/PHP/Swift/Dart/Kotlin/SQL)"
echo "tidak butuh langkah build terpisah di sini; lihat test.sh / run.sh."
