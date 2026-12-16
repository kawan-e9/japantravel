// 07 — Rust: CLI validator kontrak itinerary Japan Travel.
// Peran: penjaga gerbang kontrak — memastikan tanggal berurutan tanpa celah,
// anggaran positif dan komponennya menjumlah ke total, sebelum modul bahasa
// lain memercayai itinerary.json. Keluar dengan kode 1 bila ada masalah.
// Dijalankan: cargo run -- [path/itinerary.json]

use std::env;
use std::fs;
use std::process::exit;

#[derive(Debug)]
struct Day {
    day: i64,
    date: String,
    city: String,
    transport: i64,
    food: i64,
    attraction: i64,
    total: i64,
}

/// Ambil semua nilai integer setelah kunci `"key":` secara berurutan.
fn ints_after(json: &str, key: &str) -> Vec<i64> {
    let needle = format!("\"{key}\":");
    let mut out = Vec::new();
    let mut rest = json;
    while let Some(pos) = rest.find(&needle) {
        let tail = rest[pos + needle.len()..].trim_start();
        let num: String = tail
            .chars()
            .take_while(|c| c.is_ascii_digit() || *c == '-')
            .collect();
        if let Ok(n) = num.parse() {
            out.push(n);
        }
        rest = &rest[pos + needle.len()..];
    }
    out
}

/// Ambil semua nilai string setelah kunci `"key":` secara berurutan.
fn strings_after(json: &str, key: &str) -> Vec<String> {
    let needle = format!("\"{key}\":");
    let mut out = Vec::new();
    let mut rest = json;
    while let Some(pos) = rest.find(&needle) {
        let tail = rest[pos + needle.len()..].trim_start();
        if let Some(stripped) = tail.strip_prefix('"') {
            if let Some(end) = stripped.find('"') {
                out.push(stripped[..end].to_string());
            }
        }
        rest = &rest[pos + needle.len()..];
    }
    out
}

/// Hari sejak epoch (algoritma civil-from-days Howard Hinnant, dibalik).
fn days_from_civil(y: i64, m: i64, d: i64) -> i64 {
    let y = if m <= 2 { y - 1 } else { y };
    let era = if y >= 0 { y } else { y - 399 } / 400;
    let yoe = y - era * 400;
    let mp = (m + 9) % 12;
    let doy = (153 * mp + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146097 + doe - 719468
}

fn parse_date(s: &str) -> Option<i64> {
    let parts: Vec<i64> = s.split('-').filter_map(|p| p.parse().ok()).collect();
    if parts.len() == 3 {
        Some(days_from_civil(parts[0], parts[1], parts[2]))
    } else {
        None
    }
}

fn status(total: i64) -> &'static str {
    if total < 5000 {
        "hemat"
    } else if total > 10000 {
        "boros"
    } else {
        "normal"
    }
}

fn main() {
    let path = env::args()
        .nth(1)
        .unwrap_or_else(|| "../shared/itinerary.json".to_string());
    let json = fs::read_to_string(&path).unwrap_or_else(|e| {
        eprintln!("tidak bisa membaca {path}: {e}");
        exit(2);
    });

    // Potong bagian days saja supaya "day" pada legs tidak ikut terbaca.
    let days_json = json
        .split("\"legs\"")
        .next()
        .unwrap_or(&json)
        .split("\"days\"")
        .nth(1)
        .unwrap_or("");
    let numbers = ints_after(days_json, "day");
    let dates = strings_after(days_json, "date");
    let cities = strings_after(days_json, "city");
    let transport = ints_after(days_json, "transportJpy");
    let food = ints_after(days_json, "foodJpy");
    let attraction = ints_after(days_json, "attractionJpy");
    let totals = ints_after(days_json, "totalJpy");

    let n = numbers.len();
    let mut problems: Vec<String> = Vec::new();
    if n == 0 || dates.len() != n || totals.len() != n {
        problems.push("struktur days tidak lengkap".to_string());
    }
    let days: Vec<Day> = (0..n.min(dates.len()).min(totals.len()))
        .map(|i| Day {
            day: numbers[i],
            date: dates[i].clone(),
            city: cities.get(i).cloned().unwrap_or_default(),
            transport: transport.get(i).copied().unwrap_or(0),
            food: food.get(i).copied().unwrap_or(0),
            attraction: attraction.get(i).copied().unwrap_or(0),
            total: totals[i],
        })
        .collect();

    for (i, d) in days.iter().enumerate() {
        if d.day != (i as i64) + 1 {
            problems.push(format!("nomor hari melompat di indeks {i}: {}", d.day));
        }
        if d.total <= 0 {
            problems.push(format!("hari {}: total anggaran harus positif", d.day));
        }
        if d.transport < 0 || d.food < 0 || d.attraction < 0 {
            problems.push(format!("hari {}: komponen anggaran negatif", d.day));
        }
        if d.transport + d.food + d.attraction != d.total {
            problems.push(format!("hari {}: komponen tidak menjumlah ke total", d.day));
        }
        if i > 0 {
            match (parse_date(&days[i - 1].date), parse_date(&d.date)) {
                (Some(prev), Some(cur)) if cur - prev == 1 => {}
                _ => problems.push(format!(
                    "tanggal tidak berurutan: {} -> {}",
                    days[i - 1].date,
                    d.date
                )),
            }
        }
    }

    for d in &days {
        println!("Hari {} · {} · {} · ¥{} [{}]", d.day, d.date, d.city, d.total, status(d.total));
    }
    let total: i64 = days.iter().map(|d| d.total).sum();
    let hemat = days.iter().filter(|d| status(d.total) == "hemat").count();
    let normal = days.iter().filter(|d| status(d.total) == "normal").count();
    let boros = days.iter().filter(|d| status(d.total) == "boros").count();
    println!(
        "TOTAL_JPY={} HEMAT={} NORMAL={} BOROS={} KRW={} IDR={}",
        total,
        hemat,
        normal,
        boros,
        (total as f64 * 9.0).round() as i64,
        (total as f64 * 105.0).round() as i64
    );
    if problems.is_empty() {
        println!("VALID: kontrak itinerary lolos semua pemeriksaan ({} hari).", days.len());
    } else {
        for p in &problems {
            eprintln!("TIDAK VALID: {p}");
        }
        exit(1);
    }
}
