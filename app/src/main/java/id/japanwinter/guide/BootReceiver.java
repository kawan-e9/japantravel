package id.japanwinter.guide;

import android.appwidget.AppWidgetManager;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;

/**
 * Sesudah HP restart / jam atau zona waktu berubah / APK ditimpa (v3.7):
 * pasang ulang alarm pengingat perjalanan dan segarkan widget hitung
 * mundur, tanpa harus membuka aplikasi dulu.
 */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        ReminderScheduler.rescheduleFromPrefs(context);
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(
                new ComponentName(context, CountdownWidgetProvider.class));
        if (ids != null && ids.length > 0) {
            Intent update = new Intent(context, CountdownWidgetProvider.class);
            update.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
            update.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
            context.sendBroadcast(update);
        }
    }
}
