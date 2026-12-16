/* Demo inti C: membaca itinerary.json (parsing seperlunya atas kontrak kita
 * sendiri), menjumlah totalJpy per hari, dan mencetak baris kanonik.
 * Dijalankan: make && ./itinerary_demo [path/itinerary.json] */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "itinerary_core.h"

static char *read_file(const char *path) {
    FILE *f = fopen(path, "rb");
    if (!f) return NULL;
    fseek(f, 0, SEEK_END);
    long len = ftell(f);
    fseek(f, 0, SEEK_SET);
    char *buf = malloc(len + 1);
    if (fread(buf, 1, len, f) != (size_t)len) { fclose(f); free(buf); return NULL; }
    buf[len] = '\0';
    fclose(f);
    return buf;
}

int main(int argc, char **argv) {
    const char *path = argc > 1 ? argv[1] : "../shared/itinerary.json";
    char *json = read_file(path);
    if (!json) { fprintf(stderr, "tidak bisa membaca %s\n", path); return 2; }

    long total = 0, hemat = 0, normal = 0, boros = 0;
    int day_no = 0;
    const char *cursor = json;
    const char *legs = strstr(json, "\"legs\"");
    while ((cursor = strstr(cursor, "\"totalJpy\":")) != NULL) {
        if (legs && cursor > legs) break; /* totalJpy hanya ada di days */
        long value = strtol(cursor + strlen("\"totalJpy\":"), NULL, 10);
        day_no++;
        total += value;
        BudgetStatus st = budget_status(value);
        if (st == BUDGET_HEMAT) hemat++;
        else if (st == BUDGET_BOROS) boros++;
        else normal++;
        printf("Hari %d · ¥%ld [%s]\n", day_no, value, budget_status_name(st));
        cursor += strlen("\"totalJpy\":");
    }
    printf("Sisa hari 2026-12-16 -> keberangkatan 2026-12-27: %ld\n",
           days_between_iso("2026-12-16", "2026-12-27"));
    printf("TOTAL_JPY=%ld HEMAT=%ld NORMAL=%ld BOROS=%ld KRW=%ld IDR=%ld\n",
           total, hemat, normal, boros, jpy_to_krw(total), jpy_to_idr(total));
    free(json);
    return 0;
}
