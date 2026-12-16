package app.semper.reader;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

/**
 * 셈페르 시험 앱. 책의 본문은 웹 엔진(WebView)이 그리고, 앱다운 부분은 이 껍데기가 맡는다.
 * - 시작 화면: 흰 바탕 + 책 마크(시스템 시작 화면과 같은 자리·크기). 웹의 첫 화면이 다 그려져 SemperApp.ready()를 부르면 걷는다.
 * - 손가락 확대·두 번 두드려 확대·길게 눌러 글 고르기 없음, 기기 글자 배율을 따르지 않음(글자 크기는 리더의 보기 설정).
 * - 뒤로: 웹에 먼저 묻는다(window.__semperBack) — 열린 시트·카드부터 닫고, 홈에서는 ‘한 번 더 누르면 닫기’.
 * - 연결이 없어 첫 화면을 못 받으면 웹 오류 페이지 대신 앱의 안내 화면. 연결되면 스스로 다시 연다.
 * - 손끝 떨림(햅틱)은 기기의 표준 반응(설정에서 끄면 꺼짐). 진동 권한을 쓰지 않는다.
 * - 책을 펼쳐 읽는 동안(웹의 리더 화면)에는 웹이 SemperApp.setReading(true)를 불러 FLAG_SECURE를 켠다:
 *   스크린샷·화면 녹화·최근 앱 미리보기·화면 공유에 검은 화면만 남는다. 상태 표시줄을 숨기고, 화면이 꺼지지 않게 한다(손대지 않은 지 10분이면 풀림).
 * - 셈페르 주소 밖의 링크(출처 페이지 등)는 기기 브라우저로 연다. 웹 다리는 셈페르 주소에서만 쓰인다.
 * - 읽어주기: 웹이 SemperApp.ttsSpeak로 문장을 넘기면 기기의 글자 읽어주기 엔진으로 읽는다(Tts). 화면이 꺼지거나 앱이 뒤로 가도
 *   알림과 함께 계속 읽고(TtsService), 그동안에는 웹뷰를 쉬게 하지 않는다(다음 문장·다음 장을 웹이 넘겨줘야 하므로).
 */
public class MainActivity extends Activity {
    static final String SITE = BuildConfig.SITE;
    static final Uri SITE_URI = Uri.parse(SITE);
    static final long AWAKE_MS = 10 * 60_000L;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private WebView web;
    private FrameLayout root;
    private View splash, offline;
    private boolean dark = false, reading = false, failed = false, loading = false;
    private boolean resumed = false, webPaused = false;
    private volatile Tts tts;   // 다리 스레드도 읽는다
    private long lastBack = 0;
    private ConnectivityManager.NetworkCallback netCb;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.WHITE);
        setContentView(root);
        // Android 15(대상 35 이상)부터 앱이 상태 표시줄·내비게이션 막대 뒤까지 그려진다 → 막대만큼 안쪽으로(웹은 막대를 모른다).
        // 14 이하는 시스템이 막대 아래에 앱을 놓으므로 손대지 않는다
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                int types = WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime();
                android.graphics.Insets i = insets.getInsets(types);
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        tts = new Tts(this);
        makeWeb();
        showSplash();
        // 되살리기에 실패하면(null) 빈 화면 대신 첫 화면을 연다
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(SITE + "/");
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        watchNetwork();
    }

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private static FrameLayout.LayoutParams fill() {
        return new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
    }

    private void makeWeb() {
        web = new WebView(this);
        webPaused = false;
        web.setBackgroundColor(Color.WHITE);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);           // 읽은 자리·밑줄·서재(localStorage)
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(true);
        // 앱은 확대되지 않는다(12-16 사용자: “앱이 어떻게 손가락으로 확대하면 확대가 돼?”). 글자 크기는 리더의 보기 설정으로만
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);                     // 기기의 글자 배율로 화면 틀이 깨지지 않게
        s.setUserAgentString(s.getUserAgentString() + " SemperApp/" + BuildConfig.VERSION_NAME);
        // 길게 눌러도 글 고르기·링크 메뉴가 뜨지 않는다(입력 칸은 붙여넣기를 위해 그대로). 밑줄 긋기는 웹이 직접 다룬다.
        // 시스템이 길게 누름마다 내는 떨림은 끄고(밑줄을 잡았을 때만 웹이 haptic을 부른다)
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> {
            WebView.HitTestResult h = web.getHitTestResult();
            return h == null || h.getType() != WebView.HitTestResult.EDIT_TEXT_TYPE;
        });
        web.addJavascriptInterface(new Bridge(), "SemperApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (inSite(u)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException ignored) { }
                return true;
            }

            @Override
            public void onPageStarted(WebView v, String url, Bitmap icon) {
                failed = false;
                loading = true;
                // 페이지가 새로 뜬다(새로 고침·다시 열기): 읽어주던 페이지가 사라졌으니 말을 끊고 알림을 걷는다
                if (tts != null) tts.close();
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                // 첫 화면조차 못 받았을 때만(서비스 워커가 저장해 둔 앱 껍데기·책을 내주면 여기 오지 않는다)
                if (r.isForMainFrame()) { failed = true; loading = false; showOffline(true); }
            }

            @Override
            public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse resp) {
                // 서버가 5xx로 답했거나, 저장해 둔 앱 틀 없이 끊겨 서비스 워커가 503을 지어 준 때: 웹의 맨 오류 글 대신 안내 화면
                if (r.isForMainFrame() && resp.getStatusCode() >= 500) { failed = true; showOffline(true); }
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                loading = false;
                if (failed) return;
                showOffline(false);
                // 웹이 ready()를 부르지 못해도(옛 판·오류) 시작 화면에 갇히지 않게
                ui.postDelayed(MainActivity.this::hideSplash, 2500);
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // 웹뷰 렌더러가 죽으면(메모리 부족 등) 앱을 닫지 않고 웹뷰만 새로 만든다
                root.removeView(web);
                web.destroy();
                setReading(false);
                if (tts != null) tts.close();
                makeWeb();
                webPause();
                web.loadUrl(SITE + "/");
                return true;
            }
        });
        root.addView(web, 0, fill());   // 시작 화면·연결 안내보다 아래
    }

    private static boolean inSite(Uri u) {
        return u != null && SITE_URI.getScheme().equals(u.getScheme()) && SITE_URI.getHost().equals(u.getHost()) && SITE_URI.getPort() == u.getPort();
    }

    /* ---------- 시작 화면 ---------- */

    /** 창 전체(시스템 막대 뒤까지)에 얹는다: 시스템 시작 화면(안드로이드 12+)·창 바탕(11 이하)의 마크와 같은 자리, 같은 크기 */
    private void showSplash() {
        FrameLayout s = new FrameLayout(this);
        s.setBackgroundColor(Color.WHITE);
        s.setClickable(true);   // 아래 웹뷰로 손가락이 새지 않게
        ImageView mark = new ImageView(this);
        mark.setImageResource(R.drawable.ic_mark);
        s.addView(mark, new FrameLayout.LayoutParams(dp(288), dp(288), Gravity.CENTER));
        ((ViewGroup) getWindow().getDecorView()).addView(s, fill());
        splash = s;
        ui.postDelayed(this::hideSplash, 12000);   // 아주 느린 연결에서도 12초 뒤에는 걷는다(그 아래는 웹의 화면이나 연결 안내). 못 받으면 그 전에 연결 안내가 뜬다
    }

    private void hideSplash() {
        final View s = splash;
        if (s == null) return;
        splash = null;
        s.animate().alpha(0f).setDuration(240).withEndAction(() -> {
            ViewGroup p = (ViewGroup) s.getParent();
            if (p != null) p.removeView(s);
        }).start();
    }

    /* ---------- 연결 없음 ---------- */

    private View makeOffline() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(Color.WHITE);
        box.setClickable(true);
        box.setPadding(dp(32), dp(32), dp(32), dp(32));
        TextView t = new TextView(this);
        t.setText(R.string.offline_title);
        t.setTextColor(Color.rgb(20, 20, 20));
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, 19);
        t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setGravity(Gravity.CENTER);
        box.addView(t, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        TextView d = new TextView(this);
        d.setText(R.string.offline);
        d.setTextColor(Color.rgb(134, 134, 134));
        d.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14.5f);
        d.setGravity(Gravity.CENTER);
        d.setLineSpacing(dp(4), 1f);
        LinearLayout.LayoutParams dl = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        dl.topMargin = dp(8);
        box.addView(d, dl);
        TextView b = new TextView(this);
        b.setText(R.string.retry);
        b.setTextColor(Color.WHITE);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setGravity(Gravity.CENTER);
        b.setPadding(dp(28), 0, dp(28), 0);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.rgb(20, 20, 20));
        bg.setCornerRadius(dp(12));
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x40FFFFFF), bg, null));
        b.setOnClickListener(v -> { haptic("tick"); retry(); });
        LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(48));
        bl.topMargin = dp(28);
        box.addView(b, bl);
        return box;
    }

    private void showOffline(boolean on) {
        if (on) {
            hideSplash();
            if (offline == null) { offline = makeOffline(); root.addView(offline, fill()); }
            offline.setVisibility(View.VISIBLE);
            if (web != null) web.setVisibility(View.INVISIBLE);   // 웹 엔진의 오류 페이지를 보이지 않는다
        } else {
            if (web != null) web.setVisibility(View.VISIBLE);
            if (offline != null) offline.setVisibility(View.GONE);
        }
    }

    private boolean offlineShown() { return offline != null && offline.getVisibility() == View.VISIBLE; }

    private void retry() {
        if (web != null) web.loadUrl(SITE + "/");
    }

    /** 연결이 돌아오면 안내 화면에서 스스로 다시 연다 */
    private void watchNetwork() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm == null) return;
        netCb = new ConnectivityManager.NetworkCallback() {
            @Override
            public void onAvailable(Network n) {
                ui.post(() -> { if (offlineShown()) retry(); });
                // 연결이 잡혔다고 알려 온 직후에는 아직 인터넷에 닿지 않을 수 있다: 그때 실패했으면 조금 뒤 한 번 더
                ui.postDelayed(() -> { if (offlineShown() && !loading) retry(); }, 4000);
            }
        };
        try { cm.registerDefaultNetworkCallback(netCb); } catch (RuntimeException e) { netCb = null; }
    }

    /* ---------- 웹과 잇는 다리 ---------- */

    /** 웹(app/index.html)이 부르는 다리. 웹은 window.SemperApp이 있을 때만 부른다 */
    final class Bridge {
        @JavascriptInterface
        public void setReading(boolean on) { runOnUiThread(() -> MainActivity.this.setReading(on)); }

        @JavascriptInterface
        public void setDark(boolean on) { runOnUiThread(() -> MainActivity.this.setDark(on)); }

        /** 첫 화면이 다 그려졌다 → 시작 화면을 걷는다 */
        @JavascriptInterface
        public void ready() { runOnUiThread(() -> { if (ours()) hideSplash(); }); }

        /** 손끝 떨림: tick(가벼운 눌림) · long(길게 눌러 잡음) · confirm(끝냄) · reject(안 됨) */
        @JavascriptInterface
        public void haptic(String kind) { runOnUiThread(() -> { if (ours()) MainActivity.this.haptic(kind); }); }

        /** 지금 연결이 데이터 요금이 드는 연결(모바일 데이터·요금제 핫스팟)인가. 책을 기기에 저장할 때 Wi-Fi를 기다릴지 정한다 */
        @JavascriptInterface
        public boolean metered() {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            try { return cm != null && cm.isActiveNetworkMetered(); } catch (RuntimeException e) { return false; }
        }

        /** 지금 인터넷에 닿는 연결이 있는가(연결이 없을 때 ‘모바일 데이터로 받을까요’라고 묻지 않게 기기에 직접 묻는다) */
        @JavascriptInterface
        public boolean online() {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            try {
                Network n = cm == null ? null : cm.getActiveNetwork();
                NetworkCapabilities c = n == null ? null : cm.getNetworkCapabilities(n);
                return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
            } catch (RuntimeException e) { return true; }
        }

        @JavascriptInterface
        public String version() { return BuildConfig.VERSION_NAME; }

        /* 읽어주기. 웹이 무엇을 읽을지 정하고 앱은 말하기만 한다. 소식은 window.__semperTts(…)로 돌아간다(ttsEmit) */

        /** 이 다리에 읽어주기가 있다는 표시 */
        @JavascriptInterface
        public String ttsInfo() { return "{\"v\":1}"; }

        /** 엔진을 잇고 한국어 목소리를 알린다 → {t:'init', ok, err?, engine, voices:[{id,name,lang,net,q}], def} */
        @JavascriptInterface
        public void ttsInit() { runOnUiThread(() -> { Tts t = tts; if (t != null && ours()) t.init(); }); }

        /**
         * {seq, list:[{i,s}], rate, voice, title, sub}: 하던 것을 버리고 이 목록을 읽는다 → start·done(문장마다)·end·error.
         * 부르는 순간(이 다리 스레드에서) 낭독 번호를 올려, 그 전 낭독의 소식이 더는 웹에 가지 않게 한다
         */
        @JavascriptInterface
        public void ttsSpeak(String json) {
            final Tts t = tts;
            if (t == null) return;
            final int g = t.gen.incrementAndGet();
            runOnUiThread(() -> { if (tts == t && ours()) t.speak(json, g); });
        }

        /** 말을 끊는다. keep이면 멈춘 알림을 남기고(거기서 이어 읽기), 아니면 알림까지 걷는다 */
        @JavascriptInterface
        public void ttsStop(boolean keep) {
            final Tts t = tts;
            if (t == null) return;
            t.gen.incrementAndGet();
            runOnUiThread(() -> { if (tts == t && ours()) t.stop(keep); });
        }

        /** ttsEmit이 보낸 소식이 웹에 닿은 순간 아직 그 낭독이 살아 있는지(웹은 부르지 않는다) */
        @JavascriptInterface
        public boolean ttsLive(int g) { Tts t = tts; return t != null && t.gen.get() == g; }

        /** 기기의 글자 읽어주기 설정을 연다(엔진·한국어 목소리가 없다고 안내할 때) */
        @JavascriptInterface
        public void ttsSettings() {
            runOnUiThread(() -> {
                if (!ours()) return;
                try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); } catch (RuntimeException ignored) { }
            });
        }
    }

    /** 셈페르 주소의 페이지가 부를 때만 따른다(밖의 페이지가 다리를 쓰지 못하게) */
    private boolean ours() {
        String u = web == null ? null : web.getUrl();
        return u != null && u.startsWith(SITE + "/");
    }

    /* ---------- 읽어주기 ---------- */

    /**
     * 읽어주기 소식을 웹에 알린다: window.__semperTts(o). g가 0 이상이면 그 낭독의 소식(start·done·end·error)이다 —
     * 웹이 그사이 ttsSpeak·ttsStop을 불렀으면 버린다. 여기서 보낸 글이 웹에서 돌기까지 틈이 있어, 닿은 순간 웹 쪽에서 한 번 더 묻는다(ttsLive)
     */
    void ttsEmit(JSONObject o, int g) {
        if (web == null) return;
        web.evaluateJavascript("(function(){var f=window.__semperTts;if(typeof f==='function'"
                + (g >= 0 ? "&&window.SemperApp.ttsLive(" + g + ")" : "") + ")f(" + o + ")})()", null);
    }

    /** 읽어주기가 닫혔다: 앱이 뒤에 있으면 미뤄 둔 웹뷰 쉬기를 이제 한다 */
    void ttsClosed() { webPause(); }

    /** 처음 읽어 줄 때 한 번, 알림을 보여도 되는지 묻는다(13+). 거절해도 읽기는 그대로 된다(알림만 보이지 않는다) */
    void askNotify() {
        if (Build.VERSION.SDK_INT < 33 || !resumed) return;
        if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return;
        SharedPreferences p = getSharedPreferences("semper", MODE_PRIVATE);
        if (p.getBoolean("askedNotify", false)) return;
        p.edit().putBoolean("askedNotify", true).apply();
        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        if (code == 1 && res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) TtsService.refresh(this);
    }

    /** 앱이 뒤로 가면 웹뷰를 쉬게 한다. 읽어 주는 동안은 예외(웹이 다음 문장을 넘겨줘야 한다) — 읽어주기가 닫히면 그때 쉰다 */
    private void webPause() {
        if (web == null || resumed || webPaused || (tts != null && tts.open())) return;
        web.onPause();
        webPaused = true;
    }

    void haptic(String kind) {
        int c = HapticFeedbackConstants.CLOCK_TICK;
        if ("long".equals(kind)) c = HapticFeedbackConstants.LONG_PRESS;
        else if ("confirm".equals(kind)) c = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.VIRTUAL_KEY;
        else if ("reject".equals(kind)) c = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.LONG_PRESS;
        root.performHapticFeedback(c);   // 기기 설정에서 터치 진동을 껐으면 울리지 않는다
    }

    /**
     * 책을 펼친 동안: 캡처·녹화 막기(FLAG_SECURE — 스크린샷·녹화·화면 공유·최근 앱 미리보기가 검게)
     * + 상태 표시줄 숨김(위에서 쓸어내리면 잠깐 보임) + 화면 꺼짐 막기. 리더를 나가면 모두 되돌린다
     */
    void setReading(boolean on) {
        if (on && !ours()) return;
        reading = on;
        if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
        if (on) awake(); else { ui.removeCallbacks(sleepOk); sleepOk.run(); }
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                if (on) c.hide(WindowInsets.Type.statusBars()); else c.show(WindowInsets.Type.statusBars());
            }
        } else {
            View d = getWindow().getDecorView();
            int f = d.getSystemUiVisibility();
            d.setSystemUiVisibility(on ? f | View.SYSTEM_UI_FLAG_FULLSCREEN : f & ~View.SYSTEM_UI_FLAG_FULLSCREEN);
        }
    }

    /** 읽는 동안에는 화면이 저절로 꺼지지 않는다. 손을 대지 않은 지 10분이 지나면 기기 설정대로 꺼지게 둔다(책을 편 채 잠든 경우) */
    private final Runnable sleepOk = () -> getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

    private void awake() {
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        ui.removeCallbacks(sleepOk);
        ui.postDelayed(sleepOk, AWAKE_MS);
    }

    @Override
    public boolean dispatchTouchEvent(MotionEvent e) {
        if (reading && e.getActionMasked() == MotionEvent.ACTION_DOWN) awake();
        return super.dispatchTouchEvent(e);
    }

    /** 리더(어두운 바탕)에서는 막대를 어둡게, 나머지는 흰 바탕에 검은 아이콘 */
    void setDark(boolean on) {
        if (!ours() || on == dark) return;
        dark = on;
        int bg = on ? Color.rgb(18, 18, 18) : Color.WHITE;
        root.setBackgroundColor(bg);
        getWindow().getDecorView().setBackgroundColor(bg);   // 투명한 막대 아래 바탕(14 이하)
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int m = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(on ? 0 : m, m);
            }
        } else {
            View d = getWindow().getDecorView();
            int f = d.getSystemUiVisibility();
            int light = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            f = on ? f & ~light : f | light;
            d.setSystemUiVisibility(f);
        }
    }

    /* ---------- 뒤로 ---------- */

    /**
     * 뒤로 단추·몸짓. 웹에 먼저 묻는다: "done" = 웹이 처리(열린 시트·카드 닫기, 탭에서 홈으로) · "exit" = 홈이라 더 갈 곳 없음 · 그 밖 = 앞 화면으로.
     * 홈에서는 한 번 더 눌러야 닫힌다(닫아도 앱은 뒤에 남아 다시 열면 그 자리)
     */
    private void back() {
        if (web == null || offlineShown() || splash != null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("(function(){try{return window.__semperBack?window.__semperBack():'old'}catch(e){return 'old'}})()", v -> {
            String r = v == null ? "" : v.replace("\"", "");
            if (web == null || "done".equals(r)) return;
            if ("exit".equals(r)) { leave(); return; }
            if (web.canGoBack()) web.goBack();
            else if ("old".equals(r) || "null".equals(r)) moveTaskToBack(true);
            else web.evaluateJavascript("location.replace('#home')", null);   // 깊은 화면에서 되살아나 앞 화면이 없을 때
        });
    }

    private void leave() {
        long now = System.currentTimeMillis();
        if (now - lastBack < 2000) { moveTaskToBack(true); return; }
        lastBack = now;
        Toast.makeText(this, R.string.back_again, Toast.LENGTH_SHORT).show();
    }

    /** Android 12 이하의 뒤로 키. 13부터는 onCreate의 OnBackInvokedCallback이 받는다(매니페스트 enableOnBackInvokedCallback=true: 13~15에서 이것이 없으면 콜백이 무시되고 키로 와서 앱이 닫힌다) */
    @Override
    public boolean onKeyUp(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK && Build.VERSION.SDK_INT < 33) { back(); return true; }
        return super.onKeyUp(code, e);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        resumed = false;
        webPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        resumed = true;
        if (web != null) web.onResume();
        webPaused = false;
        if (reading) awake();
    }

    @Override
    protected void onDestroy() {
        // 읽어주기: 말·알림·서비스·엔진까지 모두 놓는다
        final Tts t = tts;
        tts = null;
        if (t != null) t.shutdown();
        ui.removeCallbacksAndMessages(null);
        if (netCb != null) {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            try { if (cm != null) cm.unregisterNetworkCallback(netCb); } catch (RuntimeException ignored) { }
            netCb = null;
        }
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
