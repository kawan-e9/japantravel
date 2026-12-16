"""Unit test modul Python: python3 -m unittest test_itinerary -v"""
import unittest
from datetime import date

from itinerary import budget_status, canonical_line, convert, days_until_departure, load, summarize, validate

IT = load()


class TestItinerary(unittest.TestCase):
    def test_total_68950(self):
        self.assertEqual(len(IT["days"]), 10)
        self.assertEqual(summarize(IT)["totalJpy"], 68950)

    def test_status_thresholds(self):
        rules = IT["budgetRules"]
        self.assertEqual(budget_status(4999, rules), "hemat")
        self.assertEqual(budget_status(5000, rules), "normal")
        self.assertEqual(budget_status(10000, rules), "normal")
        self.assertEqual(budget_status(10001, rules), "boros")
        self.assertEqual(summarize(IT)["counts"], {"hemat": 1, "normal": 8, "boros": 1})

    def test_conversion(self):
        # Tiket shinkansen Tokyo-Odawara ¥3.280 dan total perjalanan.
        self.assertEqual(convert(3280, IT["rates"]), {"krw": 29520, "idr": 344400})
        self.assertEqual(convert(68950, IT["rates"]), {"krw": 620550, "idr": 7239750})

    def test_contract_valid_and_canonical(self):
        self.assertEqual(validate(IT), [])
        self.assertEqual(
            canonical_line(IT),
            "TOTAL_JPY=68950 HEMAT=1 NORMAL=8 BOROS=1 KRW=620550 IDR=7239750",
        )

    def test_days_until_departure(self):
        self.assertEqual(days_until_departure(IT, date(2026, 12, 16)), 11)
        self.assertEqual(days_until_departure(IT, date(2026, 12, 27)), 0)


if __name__ == "__main__":
    unittest.main()
