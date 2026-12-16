package id.japanwinter.guide;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Message;
import android.os.PowerManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.view.Window;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/**
 * Japan Winter Field Guide — offline WebView wrapper around assets/index.html.
 * All app data stays on-device (WebView localStorage).
 */
public class MainActivity extends Activity {
    private static final int REQ_FILE_CHOOSER = 1001;
    private static final int REQ_WRITE_STORAGE = 1002;
    private static final int REQ_LOCATION = 2001;
    private static final int REQ_RUNTIME_PERMS = 2002;
    private String pendingGeoOrigin;
    private GeolocationPermissions.Callback pendingGeoCallback;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private String pendingFileName;
    private String pendingMime;
    private byte[] pendingBytes;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        // v3.8: padding inset langsung pada WebView (v3.6) tidak menggeser
        // konten web, header sticky tetap bertumpuk status bar/punch hole.
        // Inset sistem diterapkan pada container native: WebView di-layout
        // di dalam area aman, di bawah status bar dan di atas navigation bar.
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#F3EFE6"));
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                v.setPadding(insets.getSystemWindowInsetLeft(),
                        insets.getSystemWindowInsetTop(),
                        insets.getSystemWindowInsetRight(),
                        insets.getSystemWindowInsetBottom());
                return insets.consumeSystemWindowInsets();
            }
        });
        webView.setBackgroundColor(Color.parseColor("#F3EFE6"));
        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        root.requestApplyInsets();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
                settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) settings.setSafeBrowsingEnabled(true);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        settings.setAllowContentAccess(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setSupportMultipleWindows(true);
        settings.setUserAgentString(settings.getUserAgentString() + " JapanTravelApp/3.7");
        // v3.7: Kompas Stasiun memakai navigator.geolocation; tanpa ini
        // fitur GPS selalu gagal di dalam APK. Izin Android-nya diminta
        // saat fitur dipakai / lewat panduan izin, bukan diam-diam.
        settings.setGeolocationEnabled(true);

        webView.addJavascriptInterface(new Bridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleUrl(request.getUrl());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleUrl(Uri.parse(url));
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin,
                    GeolocationPermissions.Callback callback) {
                if (hasLocationPermission()) {
                    callback.invoke(origin, true, false);
                } else {
                    pendingGeoOrigin = origin;
                    pendingGeoCallback = callback;
                    requestPermissions(new String[]{
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            Manifest.permission.ACCESS_COARSE_LOCATION}, REQ_LOCATION);
                }
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("image/*");
                try {
                    startActivityForResult(Intent.createChooser(intent, "Pilih foto voucher"),
                            REQ_FILE_CHOOSER);
                } catch (ActivityNotFoundException e) {
                    filePathCallback = null;
                    toast("Tidak ada aplikasi galeri/file di perangkat ini");
                    return false;
                }
                return true;
            }

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog,
                                          boolean isUserGesture, Message resultMsg) {
                // target="_blank" links (Google Maps, Navitime, ...) open in the
                // user's real browser / maps app instead of a blank WebView window.
                WebView.HitTestResult hit = view.getHitTestResult();
                String url = hit != null ? hit.getExtra() : null;
                if (url != null) {
                    openExternal(url);
                    return false;
                }
                WebView transport = new WebView(MainActivity.this);
                transport.setWebViewClient(new WebViewClient() {
                    @Override
                    public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                        openExternal(req.getUrl().toString());
                        return true;
                    }
                });
                WebView.WebViewTransport t = (WebView.WebViewTransport) resultMsg.obj;
                t.setWebView(transport);
                resultMsg.sendToTarget();
                return true;
            }
        });

        applyBarColors(false);
        maybeShowPermissionGuide();
        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl("file:///android_asset/index.html");
        }
    }


    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)
                        == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION)
                        == PackageManager.PERMISSION_GRANTED;
    }

    /**
     * Panduan izin sekali jalan (v3.7, pola Bus Radar): hanya izin yang
     * benar dipakai fitur aplikasi ini — notifikasi + alarm untuk
     * pengingat itinerary 30 menit, lokasi untuk Kompas Stasiun, dan
     * baterai tidak dibatasi agar vivo tidak menunda pengingat/widget.
     * Ditunda 7 hari bila pengguna memilih "Nanti"; semua fitur lain
     * tetap jalan tanpa izin-izin ini.
     */
    private void maybeShowPermissionGuide() {
        final boolean notifMissing = Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                        != PackageManager.PERMISSION_GRANTED;
        final boolean locationMissing = !hasLocationPermission();
        AlarmManager alarms = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        final boolean exactMissing = alarms != null
                && !ReminderScheduler.exactAllowed(alarms);
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        final boolean batteryMissing = pm != null
                && !pm.isIgnoringBatteryOptimizations(getPackageName());
        if (!notifMissing && !locationMissing && !exactMissing && !batteryMissing) return;
        final SharedPreferences prefs =
                getSharedPreferences("permission_guide", Context.MODE_PRIVATE);
        if (System.currentTimeMillis() < prefs.getLong("snoozeUntil", 0L)) return;

        StringBuilder msg = new StringBuilder(
                "Agar pengingat itinerary berbunyi 30 menit sebelum jadwal "
                + "dan Kompas Stasiun bisa memakai GPS, izinkan yang perlu saja:\n");
        int n = 0;
        if (notifMissing) msg.append("\n").append(++n)
                .append(". Notifikasi: pengingat perjalanan di luar aplikasi.");
        if (locationMissing) msg.append("\n").append(++n)
                .append(". Lokasi: jarak & arah stasiun dari posisimu (hanya saat fitur dibuka).");
        if (exactMissing) msg.append("\n").append(++n)
                .append(". Alarm & pengingat: agar pengingat tepat waktu, tidak ditunda sistem.");
        if (batteryMissing) msg.append("\n").append(++n)
                .append(". Baterai: pilih \"Tidak dibatasi\" agar HP (terutama vivo) tidak menunda pengingat/widget.");
        msg.append("\n\nTanpa izin ini aplikasi tetap jalan; pengingat hanya tampil saat aplikasi terbuka.");

        AlertDialog.Builder b = new AlertDialog.Builder(this)
                .setTitle("Izin pengingat & kompas stasiun")
                .setMessage(msg.toString())
                .setNegativeButton("Nanti", new DialogInterface.OnClickListener() {
                    @Override public void onClick(DialogInterface d, int w) {
                        prefs.edit().putLong("snoozeUntil",
                                System.currentTimeMillis() + 7L * 24 * 3600_000L).apply();
                    }
                });
        final boolean runtimeMissing = notifMissing || locationMissing;
        if (runtimeMissing) {
            b.setPositiveButton("Izinkan notifikasi & lokasi",
                    new DialogInterface.OnClickListener() {
                        @Override public void onClick(DialogInterface d, int w) {
                            java.util.List<String> perms = new java.util.ArrayList<String>();
                            if (notifMissing) perms.add(Manifest.permission.POST_NOTIFICATIONS);
                            if (locationMissing) {
                                perms.add(Manifest.permission.ACCESS_FINE_LOCATION);
                                perms.add(Manifest.permission.ACCESS_COARSE_LOCATION);
                            }
                            requestPermissions(perms.toArray(new String[0]),
                                    REQ_RUNTIME_PERMS);
                        }
                    });
            if (exactMissing || batteryMissing) {
                b.setNeutralButton(exactMissing ? "Buka izin alarm" : "Pengaturan baterai",
                        new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) {
                                if (exactMissing) openExactAlarmSettings();
                                else openBatterySettings();
                            }
                        });
            }
        } else {
            if (exactMissing) {
                b.setPositiveButton("Buka izin alarm", new DialogInterface.OnClickListener() {
                    @Override public void onClick(DialogInterface d, int w) {
                        openExactAlarmSettings();
                    }
                });
            }
            if (batteryMissing) {
                b.setNeutralButton("Pengaturan baterai", new DialogInterface.OnClickListener() {
                    @Override public void onClick(DialogInterface d, int w) {
                        openBatterySettings();
                    }
                });
            }
        }
        // Tampilkan sesudah layar utama siap, jangan menabrak muatan awal.
        new android.os.Handler(android.os.Looper.getMainLooper())
                .postDelayed(new Runnable() {
                    @Override public void run() { if (!isFinishing()) b.show(); }
                }, 2500);
    }

    private void openExactAlarmSettings() {
        try {
            startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                    Uri.parse("package:" + getPackageName())));
        } catch (Exception ignored) {}
    }

    private void openBatterySettings() {
        try {
            startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                    Uri.parse("package:" + getPackageName())));
        } catch (Exception ignored) {
            try {
                startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
            } catch (Exception ignored2) {}
        }
    }

    private boolean handleUrl(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        if ("file".equals(scheme) || "data".equals(scheme) || "blob".equals(scheme)
                || "about".equals(scheme)) {
            return false; // app itself
        }
        // Simulator Tokyo Subway yang disematkan (iframe) di tab Peta:
        // biarkan dimuat di dalam WebView supaya bisa dimainkan tanpa keluar aplikasi.
        String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase();
        if ("https".equals(scheme)
                && host.equals("tokyo-subway-sim-13r.virtualreality602693.chatgpt.site")) {
            return false;
        }
        openExternal(uri.toString());
        return true;
    }

    private void openExternal(final String url) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    Intent intent;
                    if (url.startsWith("intent:")) {
                        intent = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);
                    } else {
                        intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    }
                    intent.addCategory(Intent.CATEGORY_BROWSABLE);
                    startActivity(intent);
                } catch (Exception e) {
                    toast("Tidak bisa membuka tautan: " + url);
                }
            }
        });
    }

    private void applyBarColors(boolean dark) {
        Window window = getWindow();
        int bg = Color.parseColor(dark ? "#101820" : "#EAF1F5");
        window.setStatusBarColor(bg);
        window.setNavigationBarColor(bg);
        View decor = window.getDecorView();
        int flags = decor.getSystemUiVisibility();
        if (dark) {
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        } else {
            flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        }
        decor.setSystemUiVisibility(flags);
        if (webView != null) webView.setBackgroundColor(bg);
    }

    private void toast(final String msg) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show();
            }
        });
    }

    /** Save an exported file (backup JSON / calendar .ics) into Downloads. */
    private void saveToDownloads(String name, String mime, byte[] bytes) {
        String safeName = name.replaceAll("[^A-Za-z0-9._-]", "_");
        if (safeName.isEmpty()) safeName = "japan-winter-export";
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                values.put(MediaStore.Downloads.MIME_TYPE, mime);
                values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                values.put(MediaStore.Downloads.IS_PENDING, 1);
                Uri uri = getContentResolver().insert(
                        MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) throw new IllegalStateException("MediaStore insert gagal");
                OutputStream out = getContentResolver().openOutputStream(uri);
                if (out == null) throw new IllegalStateException("OutputStream kosong");
                out.write(bytes);
                out.close();
                values.clear();
                values.put(MediaStore.Downloads.IS_PENDING, 0);
                getContentResolver().update(uri, values, null, null);
            } else {
                if (checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE)
                        != PackageManager.PERMISSION_GRANTED) {
                    pendingFileName = safeName;
                    pendingMime = mime;
                    pendingBytes = bytes;
                    requestPermissions(
                            new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE},
                            REQ_WRITE_STORAGE);
                    return;
                }
                File dir = Environment.getExternalStoragePublicDirectory(
                        Environment.DIRECTORY_DOWNLOADS);
                if (!dir.exists()) dir.mkdirs();
                File file = new File(dir, safeName);
                FileOutputStream out = new FileOutputStream(file);
                out.write(bytes);
                out.close();
            }
            toast("Tersimpan di folder Download: " + safeName);
        } catch (Exception e) {
            toast("Gagal menyimpan file: " + e.getMessage());
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions,
                                           int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION && pendingGeoCallback != null) {
            pendingGeoCallback.invoke(pendingGeoOrigin, hasLocationPermission(), false);
            pendingGeoOrigin = null;
            pendingGeoCallback = null;
        }
        if (requestCode == REQ_WRITE_STORAGE && pendingBytes != null) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                saveToDownloads(pendingFileName, pendingMime, pendingBytes);
            } else {
                toast("Izin penyimpanan ditolak; file tidak disimpan");
            }
            pendingFileName = null;
            pendingMime = null;
            pendingBytes = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                results = new Uri[]{data.getData()};
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript(
                "(window.__androidBack && window.__androidBack()) ? 'handled' : 'exit'",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (value == null || !value.contains("handled")) {
                            finish();
                        }
                    }
                });
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    /** JavaScript bridge used by index.html when running inside the APK. */
    public class Bridge {
        @JavascriptInterface
        public void copyText(String text) {
            final String value = text == null ? "" : text;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    ClipboardManager cm = (ClipboardManager)
                            getSystemService(Context.CLIPBOARD_SERVICE);
                    if (cm != null) {
                        cm.setPrimaryClip(ClipData.newPlainText("Japan Winter Guide", value));
                    }
                }
            });
        }

        @JavascriptInterface
        public void openExternal(String url) {
            if (url != null) MainActivity.this.openExternal(url);
        }

        @JavascriptInterface
        public void saveFile(String name, String mime, String base64) {
            try {
                byte[] bytes = Base64.decode(base64 == null ? "" : base64, Base64.DEFAULT);
                saveToDownloads(name == null ? "export" : name,
                        mime == null ? "application/octet-stream" : mime, bytes);
            } catch (Exception e) {
                toast("Gagal menyimpan file: " + e.getMessage());
            }
        }

        /** Daftar pengingat itinerary (JSON) dari app.js untuk alarm native. */
        @JavascriptInterface
        public void scheduleReminders(String json) {
            ReminderScheduler.scheduleAll(MainActivity.this, json);
        }

        @JavascriptInterface
        public void setDarkMode(final boolean dark) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyBarColors(dark);
                }
            });
        }
    }
}
