# Polyglot Japan Travel — 15 Bahasa, Satu Itinerary

Modul ini menerapkan **15 bahasa pemrograman di dalam Japan Travel**, bukan
sebagai proyek terpisah. Setiap bahasa memegang peran nyata yang menyambung ke
perjalanan musim dingin 27 Desember 2026 – 5 Januari 2027 (Ishige, Oarai,
Tokyo, Hakone, Narita), dan semuanya berbicara lewat **satu kontrak JSON
bersama**: [`shared/itinerary.json`](shared/itinerary.json), dijelaskan di
[`shared/CONTRACT.md`](shared/CONTRACT.md).

> **Aplikasi utama tidak diubah oleh modul ini.** `index.html`, `app.js`, dan
> `style.css` (UI washi/asanoha/hanko) beserta aplikasi Android yang ada tetap
> persis seperti sebelumnya. Folder `polyglot/` ini berdiri di sampingnya:
> lapisan data, analisis, layanan, dan model klien yang membaca itinerary
> yang sama. Menghapus folder ini tidak mengubah aplikasi utama sama sekali.

Data di kontrak adalah itinerary nyata yang **tersanitasi**: 10 hari, anggaran
kebutuhan harian (transport + makan + atraksi, di luar pesawat dan
penginapan) total **¥68.950**, ruas transport nyata seperti shinkansen
Tokyo–Odawara ¥3.280 — tanpa alamat penginapan, nomor booking, atau data
pribadi apa pun.

## Arsitektur

```
polyglot/
├── shared/
│   ├── itinerary.json     <- satu-satunya sumber data (kontrak v1)
│   └── CONTRACT.md        <- skema + aturan bersama
├── 01-typescript/  ... 15-shell/   <- 15 modul, satu bahasa satu peran
└── README.md              <- berkas ini
```

Prinsipnya: **satu data, banyak pembaca**. Tidak ada modul yang menyalin angka
itinerary ke dalam kodenya; semua membaca `shared/itinerary.json` (seed SQL
dihasilkan dari data yang sama). Aturan bersama identik di semua bahasa:

- Status anggaran hari: **hemat** `< ¥5.000`, **normal** `¥5.000–¥10.000`,
  **boros** `> ¥10.000`.
- Kurs acuan aplikasi: `¥1 = KRW 9,0` dan `¥1 = Rp105`.
- Setiap modul mencetak baris kanonik yang sama persis, supaya konsistensi
  lintas bahasa bisa diverifikasi mesin:

```
TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750
```

Artinya: total ¥68.950 (= KRW 620.550 = Rp7.239.750), rata-rata ¥6.895/hari;
1 hari hemat (5 Jan, ¥1.500), 8 hari normal, 1 hari boros (3 Jan, shinkansen +
onsen Hakone, ¥12.550). Per kategori: transport ¥32.500, makan ¥27.500,
atraksi ¥8.950. Sebelas ruas transport tercatat berjumlah ¥18.120.

## Tabel peran 1–15

| # | Bahasa | Folder | Peran nyata di Japan Travel |
|---|---|---|---|
| 1 | TypeScript | `01-typescript/` | Lapisan tipe klien: `ItineraryDay`, hitung total anggaran, status hari, render ringkasan hari |
| 2 | JavaScript | `02-javascript/` | Worker/modul agregasi pengeluaran per hari & kategori (worker thread + unit test) |
| 3 | Python | `03-python/` | Analisis itinerary, konversi kurs JPY–KRW–IDR, validasi kontrak, API ringan (`/summary`, `/days`, `/convert`) + unit test |
| 4 | Java | `04-java/` | Backend `HttpServer` ringkasan itinerary — keluarga yang sama dengan aplikasi Android Japan Travel yang juga Java |
| 5 | Kotlin | `05-kotlin/` | Data class itinerary + state widget hitung mundur siap Jetpack Compose/Glance |
| 6 | Go | `06-go/` | Microservice endpoint jadwal/kurs cepat (`/summary`, `/days`, `/convert`), binary tunggal |
| 7 | Rust | `07-rust/` | CLI validator kontrak: tanggal berurutan tanpa celah, anggaran positif, komponen menjumlah ke total |
| 8 | C | `08-c/` | Inti perhitungan + shared library: konversi mata uang, status anggaran, sisa hari (siap FFI/JNI/ctypes) |
| 9 | C++ | `09-cpp/` | Algoritma rute: urutan kota terpendek (nearest-neighbor + 2-opt) dibanding urutan itinerary nyata |
| 10 | C# | `10-csharp/` | Utilitas .NET pembaca itinerary (`System.Text.Json`) + laporan anggaran |
| 11 | PHP | `11-php/` | Laporan HTML itinerary untuk shared hosting + webhook konversi kurs (POST JSON) |
| 12 | Swift | `12-swift/` | Model `Codable` klien iOS (SwiftUI/WidgetKit) + sisa hari keberangkatan |
| 13 | Dart | `13-dart/` | Model Dart murni + view-model kartu hari siap dibungkus widget Flutter |
| 14 | SQL | `14-sql/` | Skema SQLite (`days`, `legs`, `expenses`), seed dari itinerary tersanitasi, kueri laporan |
| 15 | Shell | `15-shell/` | Orkestrasi: `check.sh`, `build.sh`, `test.sh`, `run.sh` — melewati toolchain yang tidak ada secara jujur |

## Cara menjalankan

Dari folder `polyglot/`:

```bash
bash 15-shell/check.sh   # toolchain mana yang ada di mesin ini
bash 15-shell/build.sh   # bangun modul terkompilasi yang toolchain-nya ada
bash 15-shell/test.sh    # uji semua modul + verifikasi baris kanonik lintas bahasa
bash 15-shell/run.sh     # demo ringkas tiap modul (atau: run.sh 03 untuk satu modul)
```

Contoh per modul:

```bash
node 01-typescript/itinerary.ts
node --test 02-javascript/aggregate.test.mjs
python3 03-python/itinerary.py
python3 03-python/api.py 8765        # lalu buka /summary, /days, /convert?jpy=3280
make -C 08-c && ./08-c/itinerary_demo shared/itinerary.json
make -C 09-cpp && ./09-cpp/route_optimizer shared/itinerary.json
sqlite3 :memory: ".read 14-sql/schema.sql" ".read 14-sql/seed.sql" ".read 14-sql/queries.sql"
```

Modul yang toolchain-nya belum terpasang tetap bisa dijalankan begitu
toolchain-nya ada, misalnya `cd 06-go && go run . --summary`,
`cd 07-rust && cargo run -- ../shared/itinerary.json`,
`cd 04-java && javac ItineraryServer.java && java ItineraryServer --summary`,
`php 11-php/report.php`, `swift 12-swift/Itinerary.swift` (dari foldernya),
`dart run 13-dart/itinerary.dart` (dari foldernya),
`cd 10-csharp && dotnet run`.

## Hasil uji — semuanya lulus ✅

Diuji ulang 16 Desember 2026 setelah **semua toolchain dipasang** di mesin
pengembangan ini (sebelumnya 9 modul dilewati karena compiler-nya belum ada).
Versi toolchain: Node v24.22.1 + TypeScript 5.9.3 (`tsc`), Python 3.12.3,
Temurin JDK 21.0.13.1, Kotlin 2.0.21, Go 1.23.4, Rust/cargo 1.100.1,
gcc/g++ 13.3.0, .NET SDK 8.0.404, PHP 8.3.13, Swift 6.0.2, Dart 3.5.4,
SQLite 3.45.1, Bash 5.2.

Perintah buktinya (mode ketat: modul yang dilewati dianggap gagal):

```bash
POLYGLOT_STRICT=1 bash 15-shell/test.sh
```

| Modul | Hasil |
|---|---|
| 01 TypeScript | **Lulus** — baris kanonik cocok + `tsc --noEmit` (type-check penuh, `package.json`/`package-lock.json` di foldernya) |
| 02 JavaScript | **Lulus** — agregasi + 5 unit test `node --test`, termasuk worker thread |
| 03 Python | **Lulus** — analisis, 5 unit test `unittest`, API `/summary` menjawab `totalJpy=68950` |
| 04 Java | **Lulus** — `javac` + `java ItineraryServer --summary`, baris kanonik cocok |
| 05 Kotlin | **Lulus** — `kotlinc -include-runtime` + `java -jar`, baris kanonik cocok |
| 06 Go | **Lulus** — `go run . --summary`, baris kanonik cocok |
| 07 Rust | **Lulus** — validator `cargo run` kode keluar 0, baris kanonik cocok |
| 08 C | **Lulus** — demo + shared library terbangun tanpa peringatan, baris kanonik cocok |
| 09 C++ | **Lulus** — rute nyata 367 km vs urutan terpendek 255 km (garis lurus), baris kanonik cocok |
| 10 C# | **Lulus** — `dotnet run`, baris kanonik cocok |
| 11 PHP | **Lulus** — `php report.php`, baris kanonik cocok |
| 12 Swift | **Lulus** — `swift Itinerary.swift`, baris kanonik cocok |
| 13 Dart | **Lulus** — `dart run itinerary.dart`, baris kanonik cocok |
| 14 SQL | **Lulus** — skema + seed + kueri di SQLite, baris kanonik cocok |
| 15 Shell | **Lulus** — `check.sh`/`build.sh`/`test.sh`/`run.sh` mengorkestrasi semuanya |

Keluaran akhir `test.sh` mode ketat:

```
SEMUA 15 BAHASA LULUS (mode ketat)
```

**Konsistensi lintas bahasa:** ke-15 modul mencetak baris kanonik yang
**identik persis** —
`TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750` —
dan `test.sh` gagal (kode keluar 1) bila ada satu saja yang menyimpang
atau, dalam mode ketat, dilewati.

### CI GitHub Actions

Workflow CI-nya siap di [`ci/polyglot.yml`](ci/polyglot.yml): memasang
ke-15 toolchain di runner Ubuntu 24.04 (Node, Python, JDK, Kotlin, Go, Rust,
gcc/g++, .NET, PHP, Swift, Dart, SQLite) lalu menjalankan `check.sh`,
`build.sh`, dan `test.sh` dalam mode ketat (`POLYGLOT_STRICT=1`) pada setiap
push/PR yang menyentuh `polyglot/**`.

> **Satu langkah manual:** GitHub App yang dipakai Muse tidak punya izin
> menulis `.github/workflows/` (push ke sana ditolak 403), jadi berkasnya
> disimpan di `polyglot/ci/polyglot.yml`. Pindahkan sekali saja ke
> `.github/workflows/polyglot.yml` (di web GitHub: Add file → Create new file,
> atau `git mv polyglot/ci/polyglot.yml .github/workflows/`) dan CI langsung
> aktif menjaga status "semuanya lulus" tiap push.

## Tantangan 15 bahasa — dan saran merapikannya

Tantangan sebenarnya bukan menulis 15 program kecil, melainkan menjaga
**satu kebenaran** di 15 tempat:

1. **Aturan yang sama, ditulis 15 kali.** Ambang hemat/boros dan kurs hidup di
   kontrak (`budgetRules`, `rates`), tetapi beberapa modul tanpa parser JSON
   penuh (C, C++, Java, Kotlin, Rust) masih menanam angkanya sebagai konstanta
   agar tetap tanpa dependensi. Bila ambang berubah, modul-modul itu harus
   ikut diubah — baris kanonik di `test.sh` adalah alarmnya.
2. **Parsing JSON tanpa dependensi itu rapuh.** Modul C/C++/Java/Kotlin/Rust
   mem-parsing kontrak dengan pencarian kunci/regex atas skema kita sendiri.
   Itu jujur dan cukup untuk kontrak yang stabil, tetapi bukan parser JSON
   umum: mengubah urutan kunci atau menambah `totalJpy` di tempat lain bisa
   mematahkannya. Di produksi, pakai parser resmi tiap bahasa
   (serde_json, kotlinx.serialization, Jackson/Gson) — kontraknya tidak perlu
   berubah.
3. **Seed SQL adalah salinan.** `14-sql/seed.sql` dihasilkan dari data yang
   sama, tetapi tetap salinan: mengubah `itinerary.json` tanpa menghasilkan
   ulang seed akan membuat SQL menyimpang — lagi-lagi tertangkap baris kanonik.
4. **Toolchain tidak merata.** Awalnya sembilan bahasa belum teruji di mesin
   ini karena compiler-nya belum terpasang. Sudah dibereskan: semua toolchain
   dipasang dan teruji lokal, plus workflow GitHub Actions memasang ke-15
   toolchain dan menjalankan `test.sh` mode ketat tiap push — "dilewati"
   kini berarti CI merah, bukan diam-diam lulus.
5. **Jangan biarkan modul tumbuh liar.** Nilai modul ini adalah kontraknya,
   bukan jumlah barisnya. Saran: perlakukan `shared/CONTRACT.md` sebagai
   dokumen yang diubah lebih dulu (naikkan `contractVersion`), baru modul
   mengikuti; dan bila satu bahasa tidak lagi dipakai, hapus foldernya —
   aplikasi utama tidak bergantung padanya.

Saran urutan merapikan bila ingin diteruskan: (1) jaga CI polyglot tetap hijau,
(2) ganti parsing manual dengan parser JSON resmi di Rust/Kotlin/Java,
(3) hasilkan `seed.sql` otomatis dari `itinerary.json` di `build.sh`,
(4) sambungkan satu-dua modul yang benar-benar dipakai (mis. validator Rust
sebagai gerbang sebelum rilis, API Python/Go sebagai sumber data widget)
daripada memelihara kelima belasnya sama rata.
