-- 14 — SQL (SQLite): skema itinerary Japan Travel.
-- Peran: penyimpanan relasional kontrak yang sama — days, legs, expenses —
-- untuk kueri laporan (total, per kategori, per status) tanpa parsing JSON.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS days (
    day         INTEGER PRIMARY KEY,
    date        TEXT NOT NULL UNIQUE,          -- ISO YYYY-MM-DD
    weekday     TEXT NOT NULL,
    city        TEXT NOT NULL,
    title       TEXT NOT NULL,
    budget_jpy  INTEGER NOT NULL CHECK (budget_jpy > 0)
);

CREATE TABLE IF NOT EXISTS legs (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    day       INTEGER NOT NULL REFERENCES days(day),
    from_city TEXT NOT NULL,
    to_city   TEXT NOT NULL,
    mode      TEXT NOT NULL,
    cost_jpy  INTEGER NOT NULL CHECK (cost_jpy >= 0),
    minutes   INTEGER NOT NULL CHECK (minutes > 0)
);

CREATE TABLE IF NOT EXISTS expenses (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    day        INTEGER NOT NULL REFERENCES days(day),
    category   TEXT NOT NULL CHECK (category IN ('transport', 'makan', 'atraksi')),
    amount_jpy INTEGER NOT NULL CHECK (amount_jpy >= 0)
);

-- Status anggaran hari, aturan bersama kontrak: hemat <5000, boros >10000.
CREATE VIEW IF NOT EXISTS day_status AS
SELECT day, date, city, budget_jpy,
       CASE WHEN budget_jpy < 5000 THEN 'hemat'
            WHEN budget_jpy > 10000 THEN 'boros'
            ELSE 'normal' END AS status
FROM days;
