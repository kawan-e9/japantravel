-- Kueri laporan Japan Travel. Jalankan setelah schema.sql + seed.sql:
--   sqlite3 :memory: < schema.sql ... (atau lewat 15-shell/test.sh)
-- Baris terakhir adalah baris kanonik lintas bahasa.

-- 1) Ringkasan per hari beserta statusnya
SELECT day, date, city, budget_jpy, status FROM day_status ORDER BY day;

-- 2) Total per kategori pengeluaran
SELECT category, SUM(amount_jpy) AS total_jpy FROM expenses
GROUP BY category ORDER BY total_jpy DESC;

-- 3) Hari termahal dan termurah
SELECT 'termahal' AS label, day, city, budget_jpy FROM days
WHERE budget_jpy = (SELECT MAX(budget_jpy) FROM days)
UNION ALL
SELECT 'termurah', day, city, budget_jpy FROM days
WHERE budget_jpy = (SELECT MIN(budget_jpy) FROM days);

-- 4) Total biaya legs transport tercatat (mis. shinkansen Tokyo-Odawara ¥3.280)
SELECT COUNT(*) AS ruas, SUM(cost_jpy) AS total_legs_jpy FROM legs;

-- 5) Baris kanonik: harus sama persis dengan semua bahasa lain
SELECT 'TOTAL_JPY=' || (SELECT SUM(budget_jpy) FROM days)
    || ' HEMAT='  || (SELECT COUNT(*) FROM day_status WHERE status = 'hemat')
    || ' NORMAL=' || (SELECT COUNT(*) FROM day_status WHERE status = 'normal')
    || ' BOROS='  || (SELECT COUNT(*) FROM day_status WHERE status = 'boros')
    || ' KRW='    || CAST(ROUND((SELECT SUM(budget_jpy) FROM days) * 9.0) AS INTEGER)
    || ' IDR='    || CAST(ROUND((SELECT SUM(budget_jpy) FROM days) * 105.0) AS INTEGER)
    AS canonical;
