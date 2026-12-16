// 02 — JavaScript: modul/worker agregasi pengeluaran Japan Travel.
// Peran: mengelompokkan anggaran per hari dan per kategori (transport/makan/
// atraksi), mencari hari termahal/termurah, dan menjawab permintaan agregasi
// dari worker thread supaya UI utama tidak ikut menghitung.
// Dijalankan: node aggregate.mjs [path/itinerary.json]   (mode CLI)
//             node --test aggregate.test.mjs              (uji)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isMainThread, parentPort, workerData } from "node:worker_threads";

export function budgetStatus(totalJpy, rules) {
  if (totalJpy < rules.hematBelowJpy) return "hemat";
  if (totalJpy > rules.borosAboveJpy) return "boros";
  return "normal";
}

export function aggregate(it) {
  const perDay = it.days.map((d) => ({
    day: d.day, date: d.date, city: d.city,
    totalJpy: d.budget.totalJpy,
    status: budgetStatus(d.budget.totalJpy, it.budgetRules),
  }));
  const perCategory = { transportJpy: 0, foodJpy: 0, attractionJpy: 0 };
  for (const d of it.days) for (const k of Object.keys(perCategory)) perCategory[k] += d.budget[k];
  const totalJpy = perDay.reduce((s, d) => s + d.totalJpy, 0);
  const counts = { hemat: 0, normal: 0, boros: 0 };
  for (const d of perDay) counts[d.status]++;
  const sorted = [...perDay].sort((a, b) => b.totalJpy - a.totalJpy);
  const legsTotalJpy = it.legs.reduce((s, l) => s + l.costJpy, 0);
  return {
    perDay, perCategory, totalJpy, counts,
    averagePerDayJpy: Math.round(totalJpy / it.days.length),
    mostExpensiveDay: sorted[0], cheapestDay: sorted[sorted.length - 1],
    legsTotalJpy,
    krw: Math.round(totalJpy * it.rates.jpyToKrw),
    idr: Math.round(totalJpy * it.rates.jpyToIdr),
  };
}

export function canonicalLine(it) {
  const a = aggregate(it);
  return `TOTAL_JPY=${a.totalJpy} HEMAT=${a.counts.hemat} NORMAL=${a.counts.normal} BOROS=${a.counts.boros} KRW=${a.krw} IDR=${a.idr}`;
}

export function loadItinerary(path) {
  const here = dirname(fileURLToPath(import.meta.url));
  return JSON.parse(readFileSync(path ?? join(here, "..", "shared", "itinerary.json"), "utf8"));
}

// Mode worker: terima { itinerary } lewat workerData, kirim hasil agregasi.
if (!isMainThread && parentPort) {
  parentPort.postMessage(aggregate(workerData.itinerary));
} else if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const it = loadItinerary(process.argv[2]);
  const a = aggregate(it);
  console.log(`Per kategori: transport ¥${a.perCategory.transportJpy} · makan ¥${a.perCategory.foodJpy} · atraksi ¥${a.perCategory.attractionJpy}`);
  console.log(`Rata-rata ¥${a.averagePerDayJpy}/hari · termahal hari ${a.mostExpensiveDay.day} (${a.mostExpensiveDay.city}) ¥${a.mostExpensiveDay.totalJpy} · termurah hari ${a.cheapestDay.day} ¥${a.cheapestDay.totalJpy}`);
  console.log(`Total legs transport tercatat: ¥${a.legsTotalJpy} dari ${it.legs.length} ruas`);
  console.log(canonicalLine(it));
}
