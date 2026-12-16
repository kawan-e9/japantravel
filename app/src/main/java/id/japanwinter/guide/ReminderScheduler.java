package id.japanwinter.guide;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Pengingat perjalanan native (v3.7): jadwal itinerary dikirim dari app.js
 * lewat AndroidBridge.scheduleReminders(), disimpan di SharedPreferences,
 * lalu dipasang sebagai alarm 30 menit sebelum tiap slot. Alarm exact
 * dipakai hanya bila sistem sudah mengizinkannya (panduan izin di
 * MainActivity); tanpa izin itu alarm inexact tetap dipasang, bisa
 * terlambat beberapa menit oleh Doze — tidak diklaim tepat waktu.
 */
public final class ReminderScheduler {
    static final String ACTION_REMINDER = "id.japanwinter.guide.REMINDER";
    private static final String PREFS = "travel_reminders";
    private static final String KEY_JSON = "json";
    private static final String KEY_IDS = "ids";

    private ReminderScheduler() {}

    /** Simpan daftar pengingat terbaru dari web, lalu pasang ulang alarmnya. */
    public static void scheduleAll(Context context, String json) {
        if (json == null) return;
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit().putString(KEY_JSON, json).apply();
        rescheduleFromPrefs(context);
    }

    /** Pasang ulang dari simpanan (dipakai sesudah boot/ganti jam/update). */
    public static void rescheduleFromPrefs(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String json = prefs.getString(KEY_JSON, null);
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarms == null) return;

        // Batalkan alarm lama agar slot yang berubah/dihapus tidak berbunyi.
        String oldIds = prefs.getString(KEY_IDS, "");
        if (oldIds != null && !oldIds.isEmpty()) {
            for (String id : oldIds.split(",")) {
                if (!id.isEmpty()) alarms.cancel(pendingIntent(context, id, "", ""));
            }
        }
        if (json == null) return;

        StringBuilder ids = new StringBuilder();
        long now = System.currentTimeMillis();
        try {
            JSONArray arr = new JSONArray(json);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject r = arr.getJSONObject(i);
                String id = r.optString("id", "r" + i);
                long at = r.optLong("at", 0L);
                if (at <= now) continue; // slot lewat tidak dipasang
                PendingIntent pi = pendingIntent(context, id,
                        r.optString("title", "Pengingat perjalanan"),
                        r.optString("body", ""));
                if (exactAllowed(alarms)) {
                    alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                } else {
                    alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                }
                if (ids.length() > 0) ids.append(',');
                ids.append(id);
            }
        } catch (Exception ignored) {
            // JSON rusak: pengingat dalam aplikasi (toast) tetap jalan.
        }
        prefs.edit().putString(KEY_IDS, ids.toString()).apply();
    }

    static boolean exactAllowed(AlarmManager alarms) {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.S
                || alarms.canScheduleExactAlarms();
    }

    private static PendingIntent pendingIntent(Context context, String id,
                                               String title, String body) {
        Intent intent = new Intent(context, ReminderReceiver.class);
        intent.setAction(ACTION_REMINDER);
        intent.putExtra("id", id);
        intent.putExtra("title", title);
        intent.putExtra("body", body);
        int requestCode = id.hashCode() & 0x7fffffff;
        return PendingIntent.getBroadcast(context, requestCode, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
