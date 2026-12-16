# 冬旅案内 · Japan Winter Field Guide

Panduan lapangan pribadi untuk perjalanan musim dingin Jepang
**27 Desember 2026 – 5 Januari 2027**: Jōsō, Tokyo, Hakone, Narita.

🌐 **Buka aplikasi:** https://kawan-e9.github.io/japantravel/

## Fitur
- Jadwal 10 hari dengan pemilih hari sticky dan Akses Cepat 8 tombol kanji
- Mode Simpel dan Mode Hari-H, kartu **今 Sekarang** dan pengingat 30 menit
- Pencarian global jadwal dan kuliner
- Peta rute kereta interaktif dan jadwal presisi live
  (Yahoo! Transit, Google Maps, Jorudan)
- Kuliner tanpa babi, radar kemasan, 10 rantai restoran Jepang
- Anggaran, pengeluaran dengan foto struk, saldo Suica
- Cuaca live, waktu sholat dan kiblat, kompas stasiun GPS
- Frasa Jepang besar dengan audio, kartu darurat 110/119
- Jurnal perjalanan otomatis, hemat baterai, kunci Hari-H
- Sinkronisasi Google Drive / Firebase dan ekspor Google Calendar
  (lihat [SYNC-GUIDE.md](SYNC-GUIDE.md))
- Bekerja offline sebagai PWA

## Polyglot 15 bahasa
Showcase polyglot 15 bahasa ada di dalam repo Japan Travel ini —
lihat [`polyglot/README.md`](polyglot/README.md).

## Struktur
| File | Isi |
|---|---|
| `index.html` | Struktur halaman |
| `app.js` | Seluruh logika aplikasi |
| `style.css` | Tampilan noren/shoji/hanko |
| `sw.js`, `manifest.json` | PWA dan cache offline |
| `app/` | Proyek Android (WebView) |
| `apps-script.gs` | Jembatan sinkronisasi Google Drive |

## Android
Push ke `main` memicu GitHub Actions **Build Android APK**;
APK debug tersedia sebagai artifact workflow.
Build lokal: salin file web ke `app/src/main/assets/`, lalu
`gradle assembleDebug` (JDK 17, Android SDK 34).

## Catatan
Data pribadi perjalanan. Lihat [LICENSE](LICENSE).
