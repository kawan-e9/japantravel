// 04 — Java: backend HttpServer ringkasan itinerary Japan Travel.
// Peran: layanan backend JVM (keluarga yang sama dengan aplikasi Android
// Japan Travel yang juga Java). Tanpa dependensi: com.sun.net.httpserver
// bawaan JDK, parsing JSON kontrak dilakukan seperlunya dengan regex.
// Endpoint: GET /summary  -> JSON ringkasan; GET / -> teks ringkas.
// Dijalankan: javac ItineraryServer.java && java ItineraryServer [port]
//             java ItineraryServer --summary   (cetak baris kanonik lalu keluar)
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class ItineraryServer {
    record Day(int day, String date, String city, int totalJpy) {}

    static String status(int totalJpy) {
        if (totalJpy < 5000) return "hemat";
        if (totalJpy > 10000) return "boros";
        return "normal";
    }

    static List<Day> parseDays(String json) {
        // Kontrak kita sendiri dan stabil: ambil field per objek hari.
        Pattern p = Pattern.compile(
            "\"day\":\\s*(\\d+),\\s*\"date\":\\s*\"([^\"]+)\",\\s*\"weekday\":\\s*\"[^\"]+\","
            + "\\s*\"city\":\\s*\"([^\"]+)\".*?\"totalJpy\":\\s*(\\d+)",
            Pattern.DOTALL);
        List<Day> days = new ArrayList<>();
        Matcher m = p.matcher(json);
        while (m.find()) {
            days.add(new Day(Integer.parseInt(m.group(1)), m.group(2), m.group(3),
                             Integer.parseInt(m.group(4))));
        }
        return days;
    }

    static String canonicalLine(List<Day> days) {
        int total = days.stream().mapToInt(Day::totalJpy).sum();
        long hemat = days.stream().filter(d -> status(d.totalJpy()).equals("hemat")).count();
        long normal = days.stream().filter(d -> status(d.totalJpy()).equals("normal")).count();
        long boros = days.stream().filter(d -> status(d.totalJpy()).equals("boros")).count();
        return "TOTAL_JPY=" + total + " HEMAT=" + hemat + " NORMAL=" + normal
             + " BOROS=" + boros + " KRW=" + Math.round(total * 9.0)
             + " IDR=" + Math.round(total * 105.0);
    }

    public static void main(String[] args) throws IOException {
        Path file = Path.of("..", "shared", "itinerary.json");
        List<Day> days = parseDays(Files.readString(file, StandardCharsets.UTF_8));
        if (args.length > 0 && args[0].equals("--summary")) {
            days.forEach(d -> System.out.printf("Hari %d · %s · %s · ¥%,d [%s]%n",
                    d.day(), d.date(), d.city(), d.totalJpy(), status(d.totalJpy())));
            System.out.println(canonicalLine(days));
            return;
        }
        int port = args.length > 0 ? Integer.parseInt(args[0]) : 8766;
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", port), 0);
        server.createContext("/summary", exchange -> {
            int total = days.stream().mapToInt(Day::totalJpy).sum();
            String body = "{\"days\":" + days.size() + ",\"totalJpy\":" + total
                    + ",\"krw\":" + Math.round(total * 9.0)
                    + ",\"idr\":" + Math.round(total * 105.0) + "}";
            byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            exchange.sendResponseHeaders(200, bytes.length);
            try (OutputStream out = exchange.getResponseBody()) { out.write(bytes); }
        });
        server.start();
        System.out.println("Japan Travel Java backend di http://127.0.0.1:" + port + "/summary");
    }
}
