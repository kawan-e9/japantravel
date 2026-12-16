# Kontrak Bersama Polyglot Japan Travel

Satu-satunya sumber data untuk 15 modul bahasa adalah `itinerary.json` di folder ini.
Semua modul membaca berkas yang sama; tidak ada modul yang menyalin angka itinerary
ke dalam kodenya (kecuali seed SQL, yang dihasilkan dari data yang sama).

## Isi `itinerary.json`

| Kunci | Arti |
|---|---|
| `contractVersion` | Versi kontrak (sekarang `1`). Naikkan bila skema berubah. |
| `trip` | Judul, tanggal mulai/selesai (ISO `YYYY-MM-DD`), daftar kota, catatan sanitasi. |
| `rates` | Kurs acuan aplikasi: `jpyToKrw = 9.0`, `jpyToIdr = 105`. |
| `budgetRules` | Ambang status anggaran harian (lihat di bawah). |
| `days[]` | 10 hari, 27 Des 2026 – 5 Jan 2027: `day`, `date`, `weekday`, `city`, `title`, dan `budget` (`transportJpy`, `foodJpy`, `attractionJpy`, `totalJpy`). |
| `legs[]` | Ruas transport nyata: `day`, `from`, `to`, `mode`, `costJpy`, `minutes` (mis. shinkansen Tokyo–Odawara ¥3.280, 36 menit). |

Data ini itinerary nyata yang **tersanitasi**: tidak ada alamat penginapan,
nomor booking, nama orang, atau data pribadi lain. Anggaran adalah kebutuhan
harian (transport + makan + atraksi) di luar pesawat dan penginapan,
totalnya ¥68.950 untuk 10 hari.

## Aturan bersama (identik di semua bahasa)

1. **Status anggaran hari** dari `budget.totalJpy`:
   `hemat` bila `< ¥5.000`, `normal` bila `¥5.000–¥10.000`, `boros` bila `> ¥10.000`.
2. **Konversi kurs**: `KRW = round(JPY × 9.0)`, `IDR = round(JPY × 105)`.
3. **Total perjalanan** = jumlah `totalJpy` semua hari = **¥68.950**
   (= KRW 620.550 = Rp7.239.750). Rata-rata ¥6.895/hari.
4. **Hitungan status** pada data contoh: hemat 1 hari, normal 8 hari, boros 1 hari
   (3 Jan, hari shinkansen + onsen Hakone, ¥12.550).
5. **Tanggal** harus berurutan naik dan berurutan hari demi hari tanpa celah;
   semua anggaran harus positif (total hari > 0, komponen ≥ 0).

Setiap modul yang bisa dijalankan mencetak baris kanonik yang sama persis,
supaya konsistensi lintas bahasa bisa dicek mesin oleh `15-shell/test.sh`:

```
TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750
```

## Cara modul menemukan berkas

Modul menerima path sebagai argumen pertama bila diberikan; bila tidak,
ia mencari `../shared/itinerary.json` relatif terhadap folder modulnya
(untuk SQL: `seed.sql` adalah salinan data yang sama dalam bentuk tabel).
