/* 08 — C: inti perhitungan Japan Travel (shared library).
 * Peran: kernel kecil tanpa dependensi yang bisa dipanggil bahasa lain
 * (FFI/JNI/ctypes): konversi mata uang, status anggaran, sisa hari.
 * Aturan bersama identik dengan kontrak: hemat <5000, boros >10000,
 * kurs JPY->KRW 9.0 dan JPY->IDR 105. */
#ifndef ITINERARY_CORE_H
#define ITINERARY_CORE_H

#ifdef __cplusplus
extern "C" {
#endif

typedef enum { BUDGET_HEMAT = 0, BUDGET_NORMAL = 1, BUDGET_BOROS = 2 } BudgetStatus;

BudgetStatus budget_status(long total_jpy);
const char *budget_status_name(BudgetStatus status);
long jpy_to_krw(long jpy);
long jpy_to_idr(long jpy);
/* Sisa hari dari tanggal ISO "YYYY-MM-DD" ke tanggal ISO lain (bisa negatif). */
long days_between_iso(const char *from_iso, const char *to_iso);

#ifdef __cplusplus
}
#endif
#endif
