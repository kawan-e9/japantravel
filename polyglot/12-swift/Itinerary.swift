// 12 — Swift: model Codable klien iOS Japan Travel.
// Peran: model untuk aplikasi/widget iOS (SwiftUI + WidgetKit) yang membaca
// kontrak JSON yang sama persis dengan modul bahasa lain.
// Dijalankan: swift Itinerary.swift [path/itinerary.json]
import Foundation

enum BudgetStatus: String {
    case hemat, normal, boros
}

struct DayBudget: Codable {
    let transportJpy: Int
    let foodJpy: Int
    let attractionJpy: Int
    let totalJpy: Int
}

struct ItineraryDay: Codable, Identifiable {
    let day: Int
    let date: String
    let weekday: String
    let city: String
    let title: String
    let budget: DayBudget
    var id: Int { day }

    func status(rules: BudgetRules) -> BudgetStatus {
        if budget.totalJpy < rules.hematBelowJpy { return .hemat }
        if budget.totalJpy > rules.borosAboveJpy { return .boros }
        return .normal
    }
}

struct TransportLeg: Codable {
    let day: Int
    let from: String
    let to: String
    let mode: String
    let costJpy: Int
    let minutes: Int
}

struct Rates: Codable {
    let jpyToKrw: Double
    let jpyToIdr: Double
}

struct BudgetRules: Codable {
    let hematBelowJpy: Int
    let borosAboveJpy: Int
}

struct Trip: Codable {
    let title: String
    let startDate: String
    let endDate: String
    let cities: [String]
}

struct Itinerary: Codable {
    let contractVersion: Int
    let trip: Trip
    let rates: Rates
    let budgetRules: BudgetRules
    let days: [ItineraryDay]
    let legs: [TransportLeg]

    var totalJpy: Int { days.reduce(0) { $0 + $1.budget.totalJpy } }

    func count(_ status: BudgetStatus) -> Int {
        days.filter { $0.status(rules: budgetRules) == status }.count
    }

    var canonicalLine: String {
        let krw = Int((Double(totalJpy) * rates.jpyToKrw).rounded())
        let idr = Int((Double(totalJpy) * rates.jpyToIdr).rounded())
        return "TOTAL_JPY=\(totalJpy) HEMAT=\(count(.hemat)) NORMAL=\(count(.normal)) "
            + "BOROS=\(count(.boros)) KRW=\(krw) IDR=\(idr)"
    }

    /// Sisa hari menuju keberangkatan, untuk timeline widget iOS.
    func daysUntilDeparture(from today: Date = Date()) -> Int? {
        let fmt = DateFormatter()
        fmt.dateFormat = "yyyy-MM-dd"
        fmt.timeZone = TimeZone(identifier: "Asia/Tokyo")
        guard let start = fmt.date(from: trip.startDate) else { return nil }
        return Calendar.current.dateComponents([.day], from: today, to: start).day
    }
}

let path = CommandLine.arguments.count > 1
    ? CommandLine.arguments[1]
    : "../shared/itinerary.json"
let data = try Data(contentsOf: URL(fileURLWithPath: path))
let itinerary = try JSONDecoder().decode(Itinerary.self, from: data)
for day in itinerary.days {
    print("Hari \(day.day) · \(day.date) · \(day.city) · ¥\(day.budget.totalJpy) "
        + "[\(day.status(rules: itinerary.budgetRules).rawValue)]")
}
print(itinerary.canonicalLine)
