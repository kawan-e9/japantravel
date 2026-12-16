// 13 — Dart: model + kartu widget siap Flutter untuk Japan Travel.
// Peran: model Dart murni (tanpa Flutter) yang memetakan kontrak JSON, plus
// view-model kartu hari yang tinggal dibungkus widget Flutter (Card/ListTile).
// Dijalankan: dart run itinerary.dart [path/itinerary.json]
import 'dart:convert';
import 'dart:io';

enum BudgetStatus { hemat, normal, boros }

class DayBudget {
  final int transportJpy;
  final int foodJpy;
  final int attractionJpy;
  final int totalJpy;
  const DayBudget(this.transportJpy, this.foodJpy, this.attractionJpy, this.totalJpy);

  factory DayBudget.fromJson(Map<String, dynamic> json) => DayBudget(
        json['transportJpy'] as int,
        json['foodJpy'] as int,
        json['attractionJpy'] as int,
        json['totalJpy'] as int,
      );
}

class ItineraryDay {
  final int day;
  final String date;
  final String weekday;
  final String city;
  final String title;
  final DayBudget budget;
  const ItineraryDay(this.day, this.date, this.weekday, this.city, this.title, this.budget);

  factory ItineraryDay.fromJson(Map<String, dynamic> json) => ItineraryDay(
        json['day'] as int,
        json['date'] as String,
        json['weekday'] as String,
        json['city'] as String,
        json['title'] as String,
        DayBudget.fromJson(json['budget'] as Map<String, dynamic>),
      );

  BudgetStatus status({int hematBelowJpy = 5000, int borosAboveJpy = 10000}) {
    if (budget.totalJpy < hematBelowJpy) return BudgetStatus.hemat;
    if (budget.totalJpy > borosAboveJpy) return BudgetStatus.boros;
    return BudgetStatus.normal;
  }
}

/// View-model kartu hari: semua teks & warna logis siap dirender Flutter,
/// tanpa mengimpor Flutter di berkas model ini.
class DayCardModel {
  final String headline;
  final String subline;
  final String budgetLabel;
  final BudgetStatus status;
  const DayCardModel(this.headline, this.subline, this.budgetLabel, this.status);

  factory DayCardModel.fromDay(ItineraryDay d) => DayCardModel(
        'Hari ${d.day} · ${d.city}',
        '${d.date} (${d.weekday}) — ${d.title}',
        '¥${d.budget.totalJpy}',
        d.status(),
      );
}

class Itinerary {
  final List<ItineraryDay> days;
  final double jpyToKrw;
  final double jpyToIdr;
  const Itinerary(this.days, this.jpyToKrw, this.jpyToIdr);

  factory Itinerary.fromJson(Map<String, dynamic> json) {
    final rates = json['rates'] as Map<String, dynamic>;
    return Itinerary(
      (json['days'] as List<dynamic>)
          .map((d) => ItineraryDay.fromJson(d as Map<String, dynamic>))
          .toList(),
      (rates['jpyToKrw'] as num).toDouble(),
      (rates['jpyToIdr'] as num).toDouble(),
    );
  }

  int get totalJpy => days.fold(0, (sum, d) => sum + d.budget.totalJpy);
  int count(BudgetStatus s) => days.where((d) => d.status() == s).length;

  String get canonicalLine =>
      'TOTAL_JPY=$totalJpy HEMAT=${count(BudgetStatus.hemat)} '
      'NORMAL=${count(BudgetStatus.normal)} BOROS=${count(BudgetStatus.boros)} '
      'KRW=${(totalJpy * jpyToKrw).round()} IDR=${(totalJpy * jpyToIdr).round()}';
}

Future<void> main(List<String> args) async {
  final path = args.isNotEmpty ? args[0] : '../shared/itinerary.json';
  final json = jsonDecode(await File(path).readAsString()) as Map<String, dynamic>;
  final itinerary = Itinerary.fromJson(json);
  for (final day in itinerary.days) {
    final card = DayCardModel.fromDay(day);
    print('${card.headline} · ${card.subline} · ${card.budgetLabel} [${card.status.name}]');
  }
  print(itinerary.canonicalLine);
}
