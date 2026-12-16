"""API ringan Japan Travel (stdlib http.server, tanpa dependensi).

Endpoint:
  GET /summary           ringkasan anggaran + hitungan status
  GET /days              daftar hari beserta status anggarannya
  GET /convert?jpy=3280  konversi satu nominal JPY ke KRW dan IDR
Dijalankan: python3 api.py [port]   (default 8765)
"""
import json
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse

from itinerary import budget_status, convert, load, summarize

IT = load()


class Handler(BaseHTTPRequestHandler):
    def _json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/summary":
            self._json(summarize(IT))
        elif url.path == "/days":
            self._json([
                {**d, "status": budget_status(d["budget"]["totalJpy"], IT["budgetRules"])}
                for d in IT["days"]
            ])
        elif url.path == "/convert":
            try:
                jpy = float(parse_qs(url.query)["jpy"][0])
            except (KeyError, IndexError, ValueError):
                self._json({"error": "parameter jpy wajib berupa angka"}, 400)
                return
            self._json({"jpy": jpy, **convert(jpy, IT["rates"])})
        else:
            self._json({"error": "endpoint tidak dikenal"}, 404)

    def log_message(self, *args):  # senyap
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"Japan Travel API di http://127.0.0.1:{port}/summary")
    HTTPServer(("127.0.0.1", port), Handler).serve_forever()
