# Panduan Online & Sinkronisasi — Japan Winter Guide

Aplikasi tetap bisa offline. Sinkronisasi bersifat tambahan: data centang,
pengeluaran, jurnal, dan checklist hidup juga di cloud milikmu.

## 1. Google Drive (rekomendasi, gratis)
1. Buka https://script.google.com, buat proyek baru.
2. Tempel isi `apps-script.gs`, ganti `TOKEN` dengan kata rahasia buatanmu.
3. Deploy → New deployment → Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Salin URL yang berakhiran `/exec`.
5. Di aplikasi, kartu **Online & Sinkronisasi**: tempel URL dan token yang sama.
6. **Kirim ke Drive** untuk unggah, **Ambil dari Drive** di perangkat lain.
   Setelah terkonfigurasi, aplikasi mengirim otomatis tiap 5 menit saat online.
7. Data tersimpan sebagai `japan-winter-guide-sync.json` di Drive-mu.

## 2. Firebase Realtime Database (gratis)
1. https://console.firebase.google.com → buat proyek → Realtime Database.
2. Salin URL database, misalnya `https://namaproyek-default-rtdb.firebaseio.com`.
3. Atur Rules agar hanya kamu yang bisa membaca/menulis, atau gunakan
   database khusus perjalanan ini dan hapus setelah pulang.
4. Tempel URL di aplikasi, lalu Kirim/Ambil dari Firebase.

## 3. Google Calendar
- **Unduh Kalender (.ics)**: seluruh 10 hari, impor lewat
  Google Calendar → Settings → Import & export.
- **Tambah Hari Ini ke Google Calendar**: membuka formulir acara terisi
  jadwal hari terpilih, zona waktu Asia/Tokyo.

## Keamanan
- Token Apps Script adalah kata sandi sinkronisasimu, jangan dibagikan.
- URL dan token hanya tersimpan di perangkatmu, tidak di repo.
