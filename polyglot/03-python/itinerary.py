"""03 — Python: analisis itinerary Japan Travel + konversi kurs JPY-KRW-IDR.

Peran: lapisan analisis — ringkasan anggaran, konversi kurs, sisa hari menuju
keberangkatan, dan validasi kontrak. API ringannya ada di api.py.
Dijalankan: python3 itinerary.py [path/itinerary.json]
"""
from __future__ import annotations

import json
import sys
from datetime import date
from pathlib import Path

DEFAULT_PATH = Path(__file__).resolve().parent.parent / "shared" / "itinerary.json"


def load(path: str | Path | None = None) -> dict:
    return json.loads(Path(path or DEFAULT_PATH).read_text(encoding="utf-8"))


def budget_status(total_jpy: int, rules: dict) -> str:
    if total_jpy < rules["hematBelowJpy"]:
        return "hemat"
    if total_jpy > rules["borosAboveJpy"]:
        return "boros"
    return "normal"


def convert(jpy: float, rates: dict) -> dict:
    return {"krw": round(jpy * rates["jpyToKrw"]), "idr": round(jpy * rates["jpyToIdr"])}


def summarize(it: dict) -> dict:
    days = it["days"]
    total = sum(d["budget"]["totalJpy"] for d in days)
    counts = {"hemat": 0, "normal": 0, "boros": 0}
    for d in days:
        counts[budget_status(d["budget"]["totalJpy"], it["budgetRules"])] += 1
    per_category = {
        k: sum(d["budget"][k] for d in days)
        for k in ("transportJpy", "foodJpy", "attractionJpy")
    }
    return {
        "days": len(days),
        "totalJpy": total,
        "averagePerDayJpy": round(total / len(days)),
        "counts": counts,
        "perCategory": per_category,
        "legsTotalJpy": sum(l["costJpy"] for l in it["legs"]),
        **convert(total, it["rates"]),
    }


def days_until_departure(it: dict, today: date | None = None) -> int:
    start = date.fromisoformat(it["trip"]["startDate"])
    return (start - (today or date.today())).days


def validate(it: dict) -> list[str]:
    """Kembalikan daftar masalah kontrak; kosong berarti valid."""
    problems: list[str] = []
    dates = [date.fromisoformat(d["date"]) for d in it["days"]]
    for prev, cur in zip(dates, dates[1:]):
        if (cur - prev).days != 1:
            problems.append(f"tanggal tidak berurutan: {prev} -> {cur}")
    for d in it["days"]:
        b = d["budget"]
        if b["totalJpy"] <= 0:
            problems.append(f"hari {d['day']}: total anggaran harus positif")
        if b["transportJpy"] + b["foodJpy"] + b["attractionJpy"] != b["totalJpy"]:
            problems.append(f"hari {d['day']}: komponen anggaran tidak menjumlah ke total")
    return problems


def canonical_line(it: dict) -> str:
    s = summarize(it)
    c = s["counts"]
    return (f"TOTAL_JPY={s['totalJpy']} HEMAT={c['hemat']} NORMAL={c['normal']} "
            f"BOROS={c['boros']} KRW={s['krw']} IDR={s['idr']}")


if __name__ == "__main__":
    it = load(sys.argv[1] if len(sys.argv) > 1 else None)
    s = summarize(it)
    problems = validate(it)
    fmt = lambda n: f"{n:,}".replace(",", ".")
    print(f"{it['trip']['title']}: {s['days']} hari, total ¥{fmt(s['totalJpy'])}, "
          f"rata-rata ¥{fmt(s['averagePerDayJpy'])}/hari")
    print(f"Per kategori: transport ¥{fmt(s['perCategory']['transportJpy'])} · "
          f"makan ¥{fmt(s['perCategory']['foodJpy'])} · atraksi ¥{fmt(s['perCategory']['attractionJpy'])}")
    print(f"Sisa hari menuju keberangkatan {it['trip']['startDate']}: {days_until_departure(it)}")
    print("Validasi kontrak:", "OK" if not problems else problems)
    print(canonical_line(it))
