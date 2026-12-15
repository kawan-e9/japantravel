package id.japanwinter.guide;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import java.util.Calendar;

/** Widget hitung mundur keberangkatan Jepang 27 Des 2026. Ketuk untuk membuka aplikasi. */
public class CountdownWidgetProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) {
            RemoteViews views = new RemoteViews(context.getPackageName(),
                    R.layout.widget_countdown);
            Calendar today = Calendar.getInstance();
            today.set(Calendar.HOUR_OF_DAY, 0);
            today.set(Calendar.MINUTE, 0);
            today.set(Calendar.SECOND, 0);
            today.set(Calendar.MILLISECOND, 0);
            Calendar depart = Calendar.getInstance();
            depart.set(2026, Calendar.DECEMBER, 27, 0, 0, 0);
            depart.set(Calendar.MILLISECOND, 0);
            Calendar end = Calendar.getInstance();
            end.set(2027, Calendar.JANUARY, 5, 0, 0, 0);
            end.set(Calendar.MILLISECOND, 0);
            long dayMs = 24L * 60 * 60 * 1000;
            long toDepart = Math.round((depart.getTimeInMillis() - today.getTimeInMillis()) / (double) dayMs);
            String big;
            String label;
            if (toDepart > 0) {
                big = String.valueOf(toDepart);
                label = "hari lagi ke Jepang";
            } else if (today.getTimeInMillis() <= end.getTimeInMillis()) {
                long dayN = Math.round((today.getTimeInMillis() - depart.getTimeInMillis()) / (double) dayMs) + 1;
                big = "Hari " + dayN;
                label = "sedang di Jepang";
            } else {
                big = "✓";
                label = "perjalanan selesai";
            }
            views.setTextViewText(R.id.widget_days, big);
            views.setTextViewText(R.id.widget_label, label);
            Intent open = new Intent(context, MainActivity.class);
            open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent pi = PendingIntent.getActivity(context, id, open,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            views.setOnClickPendingIntent(R.id.widget_root, pi);
            manager.updateAppWidget(id, views);
        }
    }
}
