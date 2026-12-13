# GitHub Actions

File `android.yml` dan `check.yml` di folder ini adalah workflow
GitHub Actions. Pindahkan keduanya ke `.github/workflows/` lewat
halaman GitHub (Add file → Create new file → ketik path
`.github/workflows/android.yml`) agar aktif:

- **android.yml** — build APK debug otomatis tiap push ke main,
  hasil tersedia sebagai artifact workflow.
- **check.yml** — periksa sintaks JavaScript dan file inti tiap push.
