// 01 — TypeScript: tipe + logika klien Japan Travel.
// Peran: lapisan tipe untuk UI — definisi ItineraryDay, hitung total anggaran,
// status hari, dan render ringkasan hari sebagai teks/HTML aman.
// Dijalankan: node itinerary.ts [path/itinerary.json]
// (Node >= 22.6 menjalankan .ts lewat type-stripping; sintaks di sini sengaja
//  "erasable" saja — tanpa enum/namespace — supaya tetap jalan tanpa tsc.
//  Untuk type-check penuh: npx tsc --noEmit, lihat tsconfig.json.)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export type BudgetStatus = "hemat" | "normal" | "boros";

export interface DayBudget {
  transportJpy: number;
  foodJpy: number;
  attractionJpy: number;
  totalJpy: number;
}

export interface ItineraryDay {
  day: number;
  date: string; // ISO YYYY-MM-DD
  weekday: string;
  city: string;
  title: string;
  budget: DayBudget;
}

export interface TransportLeg {
  day: number;
  from: string;
  to: string;
  mode: string;
  costJpy: number;
  minutes: number;
}

export interface Itinerary {
  contractVersion: number;
  trip: { title: string; startDate: string; endDate: string; cities: string[] };
  rates: { jpyToKrw: number; jpyToIdr: number };
  budgetRules: { hematBelowJpy: number; borosAboveJpy: number };
  days: ItineraryDay[];
  legs: TransportLeg[];
}

export function budgetStatus(totalJpy: number, rules: Itinerary["budgetRules"]): BudgetStatus {
  if (totalJpy < rules.hematBelowJpy) return "hemat";
  if (totalJpy > rules.borosAboveJpy) return "boros";
  return "normal";
}

export function totalBudgetJpy(it: Itinerary): number {
  return it.days.reduce((sum, d) => sum + d.budget.totalJpy, 0);
}

export function convert(jpy: number, it: Itinerary): { krw: number; idr: number } {
  return { krw: Math.round(jpy * it.rates.jpyToKrw), idr: Math.round(jpy * it.rates.jpyToIdr) };
}

export function statusCounts(it: Itinerary): Record<BudgetStatus, number> {
  const counts: Record<BudgetStatus, number> = { hemat: 0, normal: 0, boros: 0 };
  for (const d of it.days) counts[budgetStatus(d.budget.totalJpy, it.budgetRules)]++;
  return counts;
}

const yen = (n: number): string => "¥" + n.toLocaleString("id-ID");

export function renderDaySummary(d: ItineraryDay, it: Itinerary): string {
  const status = budgetStatus(d.budget.totalJpy, it.budgetRules);
  return `Hari ${d.day} · ${d.date} (${d.weekday}) · ${d.city} — ${d.title} · ${yen(d.budget.totalJpy)} [${status}]`;
}

export function canonicalLine(it: Itinerary): string {
  const total = totalBudgetJpy(it);
  const c = statusCounts(it);
  const { krw, idr } = convert(total, it);
  return `TOTAL_JPY=${total} HEMAT=${c.hemat} NORMAL=${c.normal} BOROS=${c.boros} KRW=${krw} IDR=${idr}`;
}

export function loadItinerary(path?: string): Itinerary {
  const here = dirname(fileURLToPath(import.meta.url));
  const file = path ?? join(here, "..", "shared", "itinerary.json");
  return JSON.parse(readFileSync(file, "utf8")) as Itinerary;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const it = loadItinerary(process.argv[2]);
  for (const d of it.days) console.log(renderDaySummary(d, it));
  console.log(canonicalLine(it));
}
