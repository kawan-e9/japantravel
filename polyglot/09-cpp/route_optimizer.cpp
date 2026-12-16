// 09 — C++: algoritma rute Japan Travel.
// Peran: optimasi urutan kunjungan kota — nearest-neighbor lalu perbaikan
// 2-opt atas matriks jarak antar kota itinerary (Ishige, Oarai, Tokyo,
// Hakone, Narita; jarak jalan/rel perkiraan km). Juga membaca total anggaran
// dari kontrak supaya baris kanoniknya ikut terverifikasi lintas bahasa.
// Dijalankan: make && ./route_optimizer [path/itinerary.json]
#include <algorithm>
#include <cmath>
#include <fstream>
#include <iostream>
#include <limits>
#include <numeric>
#include <sstream>
#include <string>
#include <vector>

namespace {

struct City { std::string name; double lat; double lon; };

// Koordinat kota itinerary (perkiraan pusat kota).
const std::vector<City> kCities = {
    {"Ishige", 36.11, 139.97},
    {"Oarai", 36.31, 140.57},
    {"Tokyo", 35.68, 139.77},
    {"Hakone", 35.23, 139.11},
    {"Narita", 35.77, 140.39},
};

double haversineKm(const City& a, const City& b) {
    constexpr double kEarthKm = 6371.0;
    constexpr double kDeg = M_PI / 180.0;
    double dLat = (b.lat - a.lat) * kDeg;
    double dLon = (b.lon - a.lon) * kDeg;
    double h = std::pow(std::sin(dLat / 2), 2) +
               std::cos(a.lat * kDeg) * std::cos(b.lat * kDeg) *
                   std::pow(std::sin(dLon / 2), 2);
    return 2 * kEarthKm * std::asin(std::sqrt(h));
}

using Matrix = std::vector<std::vector<double>>;

double routeLength(const std::vector<int>& route, const Matrix& dist) {
    double total = 0;
    for (size_t i = 1; i < route.size(); ++i) total += dist[route[i - 1]][route[i]];
    return total;
}

std::vector<int> nearestNeighbor(int start, const Matrix& dist) {
    std::vector<int> route{start};
    std::vector<bool> used(dist.size(), false);
    used[start] = true;
    while (route.size() < dist.size()) {
        int last = route.back(), best = -1;
        double bestDist = std::numeric_limits<double>::max();
        for (size_t i = 0; i < dist.size(); ++i) {
            if (!used[i] && dist[last][i] < bestDist) {
                bestDist = dist[last][i];
                best = static_cast<int>(i);
            }
        }
        route.push_back(best);
        used[best] = true;
    }
    return route;
}

// 2-opt untuk rute terbuka: balik segmen bila memperpendek total.
void twoOpt(std::vector<int>& route, const Matrix& dist) {
    bool improved = true;
    while (improved) {
        improved = false;
        for (size_t i = 1; i + 1 < route.size(); ++i) {
            for (size_t j = i + 1; j < route.size(); ++j) {
                std::vector<int> candidate = route;
                std::reverse(candidate.begin() + i, candidate.begin() + j + 1);
                if (routeLength(candidate, dist) < routeLength(route, dist) - 1e-9) {
                    route = candidate;
                    improved = true;
                }
            }
        }
    }
}

std::string status(long totalJpy) {
    if (totalJpy < 5000) return "hemat";
    if (totalJpy > 10000) return "boros";
    return "normal";
}

// Jumlahkan totalJpy dari bagian days kontrak (parsing seperlunya).
std::vector<long> readDayTotals(const std::string& path) {
    std::ifstream in(path);
    std::stringstream ss;
    ss << in.rdbuf();
    std::string json = ss.str();
    std::vector<long> totals;
    const std::string key = "\"totalJpy\":";
    size_t legsPos = json.find("\"legs\"");
    size_t pos = 0;
    while ((pos = json.find(key, pos)) != std::string::npos) {
        if (legsPos != std::string::npos && pos > legsPos) break;
        totals.push_back(std::stol(json.substr(pos + key.size())));
        pos += key.size();
    }
    return totals;
}

}  // namespace

int main(int argc, char** argv) {
    std::string path = argc > 1 ? argv[1] : "../shared/itinerary.json";

    size_t n = kCities.size();
    Matrix dist(n, std::vector<double>(n, 0));
    for (size_t i = 0; i < n; ++i)
        for (size_t j = 0; j < n; ++j) dist[i][j] = haversineKm(kCities[i], kCities[j]);

    // Urutan nyata itinerary (kota basis per hari, tanpa pengulangan berurutan):
    // Ishige -> Oarai -> Tokyo -> Hakone -> Narita.
    std::vector<int> actual = {0, 1, 2, 3, 4};
    std::vector<int> optimized = nearestNeighbor(0, dist);
    twoOpt(optimized, dist);

    auto printRoute = [](const char* label, const std::vector<int>& route, const Matrix& d) {
        std::cout << label << ": ";
        for (size_t i = 0; i < route.size(); ++i)
            std::cout << (i ? " -> " : "") << kCities[route[i]].name;
        std::cout << " (" << std::llround(routeLength(route, d)) << " km garis lurus)\n";
    };
    printRoute("Urutan itinerary nyata", actual, dist);
    printRoute("Urutan terpendek dari Ishige (nearest-neighbor + 2-opt)", optimized, dist);
    std::cout << "Catatan: rute nyata dipilih karena basis menginap & jadwal tahun baru, "
                 "bukan semata jarak terpendek.\n";

    auto totals = readDayTotals(path);
    long total = std::accumulate(totals.begin(), totals.end(), 0L);
    long hemat = 0, normal = 0, boros = 0;
    for (long t : totals) {
        std::string s = status(t);
        if (s == "hemat") ++hemat;
        else if (s == "boros") ++boros;
        else ++normal;
    }
    std::cout << "TOTAL_JPY=" << total << " HEMAT=" << hemat << " NORMAL=" << normal
              << " BOROS=" << boros << " KRW=" << std::llround(total * 9.0)
              << " IDR=" << std::llround(total * 105.0) << "\n";
    return 0;
}
