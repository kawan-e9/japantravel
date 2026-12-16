#include "itinerary_core.h"
#include <stdlib.h>

BudgetStatus budget_status(long total_jpy) {
    if (total_jpy < 5000) return BUDGET_HEMAT;
    if (total_jpy > 10000) return BUDGET_BOROS;
    return BUDGET_NORMAL;
}

const char *budget_status_name(BudgetStatus status) {
    switch (status) {
        case BUDGET_HEMAT: return "hemat";
        case BUDGET_BOROS: return "boros";
        default: return "normal";
    }
}

long jpy_to_krw(long jpy) { return (long)(jpy * 9.0 + (jpy >= 0 ? 0.5 : -0.5)); }
long jpy_to_idr(long jpy) { return (long)(jpy * 105.0 + (jpy >= 0 ? 0.5 : -0.5)); }

/* Hari sejak epoch dari tanggal sipil (algoritma Howard Hinnant). */
static long days_from_civil(long y, long m, long d) {
    y -= m <= 2;
    long era = (y >= 0 ? y : y - 399) / 400;
    long yoe = y - era * 400;
    long mp = (m + 9) % 12;
    long doy = (153 * mp + 2) / 5 + d - 1;
    long doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    return era * 146097 + doe - 719468;
}

static long parse_iso(const char *s) {
    long y = strtol(s, NULL, 10);
    long m = strtol(s + 5, NULL, 10);
    long d = strtol(s + 8, NULL, 10);
    return days_from_civil(y, m, d);
}

long days_between_iso(const char *from_iso, const char *to_iso) {
    return parse_iso(to_iso) - parse_iso(from_iso);
}
