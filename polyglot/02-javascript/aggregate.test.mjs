import { test } from "node:test";
import assert from "node:assert/strict";
import { Worker } from "node:worker_threads";
import { aggregate, budgetStatus, canonicalLine, loadItinerary } from "./aggregate.mjs";

const it = loadItinerary();

test("total anggaran 10 hari = ¥68.950", () => {
  assert.equal(it.days.length, 10);
  assert.equal(aggregate(it).totalJpy, 68950);
});

test("status hari: hemat <5000, normal 5000-10000, boros >10000", () => {
  assert.equal(budgetStatus(4999, it.budgetRules), "hemat");
  assert.equal(budgetStatus(5000, it.budgetRules), "normal");
  assert.equal(budgetStatus(10000, it.budgetRules), "normal");
  assert.equal(budgetStatus(10001, it.budgetRules), "boros");
  assert.deepEqual(aggregate(it).counts, { hemat: 1, normal: 8, boros: 1 });
});

test("agregasi kategori menjumlah ke total", () => {
  const a = aggregate(it);
  const sum = a.perCategory.transportJpy + a.perCategory.foodJpy + a.perCategory.attractionJpy;
  assert.equal(sum, a.totalJpy);
  assert.equal(a.mostExpensiveDay.day, 8); // 3 Jan: shinkansen + onsen Hakone
});

test("baris kanonik konsisten lintas bahasa", () => {
  assert.equal(canonicalLine(it), "TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750");
});

test("worker thread mengembalikan agregasi yang sama", async () => {
  const result = await new Promise((resolve, reject) => {
    const w = new Worker(new URL("./aggregate.mjs", import.meta.url), { workerData: { itinerary: it } });
    w.once("message", resolve);
    w.once("error", reject);
  });
  assert.equal(result.totalJpy, 68950);
});
