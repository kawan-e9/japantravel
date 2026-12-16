// 10 — C#: utilitas .NET pembaca itinerary + laporan Japan Travel.
// Peran: perkakas desktop/CI di ekosistem .NET — membaca kontrak dengan
// System.Text.Json (tanpa paket tambahan), mencetak laporan anggaran per
// hari/kategori, dan baris kanonik untuk verifikasi lintas bahasa.
// Dijalankan: dotnet run -- [path/itinerary.json]
using System.Text.Json;
using System.Text.Json.Serialization;

var path = args.Length > 0 ? args[0] : Path.Combine("..", "shared", "itinerary.json");
var json = File.ReadAllText(path);
var itinerary = JsonSerializer.Deserialize<Itinerary>(json)
    ?? throw new InvalidOperationException("itinerary.json kosong/tidak valid");

string Status(int totalJpy) =>
    totalJpy < itinerary.BudgetRules.HematBelowJpy ? "hemat"
    : totalJpy > itinerary.BudgetRules.BorosAboveJpy ? "boros"
    : "normal";

var total = itinerary.Days.Sum(d => d.Budget.TotalJpy);
var hemat = itinerary.Days.Count(d => Status(d.Budget.TotalJpy) == "hemat");
var normal = itinerary.Days.Count(d => Status(d.Budget.TotalJpy) == "normal");
var boros = itinerary.Days.Count(d => Status(d.Budget.TotalJpy) == "boros");
var krw = Math.Round(total * itinerary.Rates.JpyToKrw);
var idr = Math.Round(total * itinerary.Rates.JpyToIdr);

Console.WriteLine($"Laporan {itinerary.Trip.Title}");
foreach (var d in itinerary.Days)
    Console.WriteLine(
        $"Hari {d.Day} · {d.Date} ({d.Weekday}) · {d.City} — {d.Title} · " +
        $"¥{d.Budget.TotalJpy:N0} [{Status(d.Budget.TotalJpy)}]");
Console.WriteLine(
    $"Per kategori: transport ¥{itinerary.Days.Sum(d => d.Budget.TransportJpy):N0} · " +
    $"makan ¥{itinerary.Days.Sum(d => d.Budget.FoodJpy):N0} · " +
    $"atraksi ¥{itinerary.Days.Sum(d => d.Budget.AttractionJpy):N0}");
Console.WriteLine($"TOTAL_JPY={total} HEMAT={hemat} NORMAL={normal} BOROS={boros} KRW={krw:F0} IDR={idr:F0}");

record Itinerary(
    [property: JsonPropertyName("contractVersion")] int ContractVersion,
    [property: JsonPropertyName("trip")] Trip Trip,
    [property: JsonPropertyName("rates")] Rates Rates,
    [property: JsonPropertyName("budgetRules")] BudgetRules BudgetRules,
    [property: JsonPropertyName("days")] List<ItineraryDay> Days,
    [property: JsonPropertyName("legs")] List<TransportLeg> Legs);

record Trip(
    [property: JsonPropertyName("title")] string Title,
    [property: JsonPropertyName("startDate")] string StartDate,
    [property: JsonPropertyName("endDate")] string EndDate,
    [property: JsonPropertyName("cities")] List<string> Cities);

record Rates(
    [property: JsonPropertyName("jpyToKrw")] double JpyToKrw,
    [property: JsonPropertyName("jpyToIdr")] double JpyToIdr);

record BudgetRules(
    [property: JsonPropertyName("hematBelowJpy")] int HematBelowJpy,
    [property: JsonPropertyName("borosAboveJpy")] int BorosAboveJpy);

record ItineraryDay(
    [property: JsonPropertyName("day")] int Day,
    [property: JsonPropertyName("date")] string Date,
    [property: JsonPropertyName("weekday")] string Weekday,
    [property: JsonPropertyName("city")] string City,
    [property: JsonPropertyName("title")] string Title,
    [property: JsonPropertyName("budget")] DayBudget Budget);

record DayBudget(
    [property: JsonPropertyName("transportJpy")] int TransportJpy,
    [property: JsonPropertyName("foodJpy")] int FoodJpy,
    [property: JsonPropertyName("attractionJpy")] int AttractionJpy,
    [property: JsonPropertyName("totalJpy")] int TotalJpy);

record TransportLeg(
    [property: JsonPropertyName("day")] int Day,
    [property: JsonPropertyName("from")] string From,
    [property: JsonPropertyName("to")] string To,
    [property: JsonPropertyName("mode")] string Mode,
    [property: JsonPropertyName("costJpy")] int CostJpy,
    [property: JsonPropertyName("minutes")] int Minutes);
