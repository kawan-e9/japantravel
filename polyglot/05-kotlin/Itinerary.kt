// 05 — Kotlin: data class itinerary + state widget hitung mundur Japan Travel.
// Peran: model untuk sisi Android modern (siap Jetpack Compose / Glance):
// data class yang memetakan kontrak JSON, status anggaran, dan state widget
// hitung mundur keberangkatan yang tinggal dirender composable-nya.
// Parsing JSON di sini sengaja manual-ringan (regex atas kontrak kita sendiri)
// supaya berkas ini berdiri sendiri tanpa kotlinx.serialization; di aplikasi
// sungguhan ganti parseDays() dengan @Serializable + Json.decodeFromString.
// Dijalankan: kotlinc Itinerary.kt -include-runtime -d itinerary.jar
//             java -jar itinerary.jar [path/itinerary.json]
import java.io.File
import java.time.LocalDate
import java.time.temporal.ChronoUnit
import kotlin.math.roundToLong

enum class BudgetStatus { HEMAT, NORMAL, BOROS }

data class DayBudget(
    val transportJpy: Int,
    val foodJpy: Int,
    val attractionJpy: Int,
    val totalJpy: Int,
)

data class ItineraryDay(
    val day: Int,
    val date: LocalDate,
    val weekday: String,
    val city: String,
    val title: String,
    val budget: DayBudget,
) {
    val status: BudgetStatus
        get() = when {
            budget.totalJpy < 5_000 -> BudgetStatus.HEMAT
            budget.totalJpy > 10_000 -> BudgetStatus.BOROS
            else -> BudgetStatus.NORMAL
        }
}

/** State siap-render untuk widget hitung mundur (Compose/Glance tinggal menggambarnya). */
data class CountdownWidgetState(
    val daysUntilDeparture: Long,
    val headline: String,
    val subline: String,
    val nextCity: String,
    val todayBudgetJpy: Int?,
    val todayStatus: BudgetStatus?,
)

fun countdownState(days: List<ItineraryDay>, today: LocalDate = LocalDate.now()): CountdownWidgetState {
    val start = days.first().date
    val until = ChronoUnit.DAYS.between(today, start)
    val current = days.firstOrNull { it.date == today }
    val headline = when {
        until > 1 -> "$until hari lagi ke Jepang"
        until == 1L -> "Besok berangkat ke Jepang"
        current != null -> "Hari ${current.day} · ${current.city}"
        else -> "Perjalanan selesai"
    }
    return CountdownWidgetState(
        daysUntilDeparture = until,
        headline = headline,
        subline = current?.title ?: days.first().title,
        nextCity = current?.city ?: days.first().city,
        todayBudgetJpy = current?.budget?.totalJpy,
        todayStatus = current?.status,
    )
}

fun parseDays(json: String): List<ItineraryDay> {
    val re = Regex(
        """"day":\s*(\d+),\s*"date":\s*"([^"]+)",\s*"weekday":\s*"([^"]+)",\s*"city":\s*"([^"]+)",\s*"title":\s*"([^"]+)".*?"transportJpy":\s*(\d+),\s*"foodJpy":\s*(\d+),\s*"attractionJpy":\s*(\d+),\s*"totalJpy":\s*(\d+)""",
        RegexOption.DOT_MATCHES_ALL,
    )
    return re.findAll(json).map { m ->
        val g = m.groupValues
        ItineraryDay(
            day = g[1].toInt(), date = LocalDate.parse(g[2]), weekday = g[3],
            city = g[4], title = g[5],
            budget = DayBudget(g[6].toInt(), g[7].toInt(), g[8].toInt(), g[9].toInt()),
        )
    }.toList()
}

fun canonicalLine(days: List<ItineraryDay>): String {
    val total = days.sumOf { it.budget.totalJpy }
    val hemat = days.count { it.status == BudgetStatus.HEMAT }
    val normal = days.count { it.status == BudgetStatus.NORMAL }
    val boros = days.count { it.status == BudgetStatus.BOROS }
    val krw = (total * 9.0).roundToLong()
    val idr = (total * 105.0).roundToLong()
    return "TOTAL_JPY=$total HEMAT=$hemat NORMAL=$normal BOROS=$boros KRW=$krw IDR=$idr"
}

fun main(args: Array<String>) {
    val file = File(args.getOrElse(0) { "../shared/itinerary.json" })
    val days = parseDays(file.readText())
    val state = countdownState(days)
    println("Widget: ${state.headline} — ${state.subline}")
    days.forEach { println("Hari ${it.day} · ${it.date} · ${it.city} · ¥${it.budget.totalJpy} [${it.status.name.lowercase()}]") }
    println(canonicalLine(days))
}
