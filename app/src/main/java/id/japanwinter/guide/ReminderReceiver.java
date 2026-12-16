package id.japanwinter.guide;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

/** Menampilkan notifikasi pengingat perjalanan saat alarm berbunyi (v3.7). */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL_ID = "pengingat_perjalanan";

    @Override
    public void onReceive(Context context, Intent intent) {
        // Tanpa izin notifikasi (Android 13+) notifikasi memang tidak
        // ditampilkan; pengingat toast di dalam aplikasi tetap ada.
        if (Build.VERSION.SDK_INT >= 33
                && context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                        != PackageManager.PERMISSION_GRANTED) {
            return;
        }
        NotificationManager nm = (NotificationManager)
                context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        NotificationChannel channel = new NotificationChannel(CHANNEL_ID,
                "Pengingat perjalanan", NotificationManager.IMPORTANCE_HIGH);
        channel.setDescription("Pengingat 30 menit sebelum slot itinerary Jepang");
        channel.enableVibration(true);
        nm.createNotificationChannel(channel);

        String id = intent.getStringExtra("id");
        String title = intent.getStringExtra("title");
        String body = intent.getStringExtra("body");
        Intent open = new Intent(context, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(context,
                (id == null ? 0 : id.hashCode()) & 0x7fffffff, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification notification = new Notification.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_stat_reminder)
                .setContentTitle(title == null ? "Pengingat perjalanan" : title)
                .setContentText(body == null ? "" : body)
                .setStyle(new Notification.BigTextStyle()
                        .bigText(body == null ? "" : body))
                .setContentIntent(pi)
                .setAutoCancel(true)
                .setVibrate(new long[]{0, 120, 60, 120})
                .build();
        nm.notify((id == null ? 1 : id.hashCode()) & 0x7fffffff, notification);
    }
}
