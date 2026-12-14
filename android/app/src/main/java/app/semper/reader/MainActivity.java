package app.semper.reader;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

/**
 * 셈페르 시험 앱: 웹 앱(SITE)을 웹뷰 하나로 연다.
 * - 앱 화면(홈·서재·밑줄·책 소개)은 캡처·녹화가 된다.
 * - 책을 펼쳐 읽는 동안(웹의 리더 화면)에는 웹이 SemperApp.setReading(true)를 불러 FLAG_SECURE를 켠다:
 *   스크린샷·화면 녹화·최근 앱 미리보기·화면 공유에 검은 화면만 남는다. 상태 표시줄도 숨긴다. 리더를 나가면 되돌린다.
 * - 셈페르 주소 밖의 링크(출처 페이지 등)는 기기 브라우저로 연다. 웹 다리는 셈페르 주소에서만 쓰인다.
 */
public class MainActivity extends Activity {
    static final String SITE = "https://oraedoen-munjang.pages.dev";
    static final String HOST = "oraedoen-munjang.pages.dev";

    private WebView web;
    private FrameLayout root;
    private boolean dark = false;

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
        makeWeb();
        // 되살리기에 실패하면(null) 빈 화면 대신 첫 화면을 연다
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(SITE + "/");
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
    }

    private void makeWeb() {
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);           // 읽은 자리·밑줄·서재(localStorage)
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setUserAgentString(s.getUserAgentString() + " SemperApp/0.1");
        web.addJavascriptInterface(new Bridge(), "SemperApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException ignored) { }
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                // 첫 화면조차 못 받았을 때만(서비스 워커가 내려받은 책·앱 껍데기를 내주면 여기 오지 않는다)
                if (r.isForMainFrame()) v.loadDataWithBaseURL(null, offlinePage(), "text/html", "utf-8", null);
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // 웹뷰 렌더러가 죽으면(메모리 부족 등) 앱을 닫지 않고 웹뷰만 새로 만든다
                root.removeView(web);
                web.destroy();
                setReading(false);
                makeWeb();
                web.loadUrl(SITE + "/");
                return true;
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private String offlinePage() {
        return "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style=\"margin:0;display:grid;place-items:center;height:100vh;"
                + "font:15px/1.8 -apple-system,system-ui,sans-serif;color:#555;text-align:center;padding:0 32px;box-sizing:border-box\">"
                + "<div>" + getString(R.string.offline).replace("\n", "<br>")
                + "<br><br><a href='" + SITE + "/' style='color:#141414;font-weight:600'>다시 열기</a></div></body>";
    }

    /** 웹(app/index.html)이 부르는 다리. 웹은 window.SemperApp이 있을 때만 부른다 */
    final class Bridge {
        @JavascriptInterface
        public void setReading(boolean on) { runOnUiThread(() -> MainActivity.this.setReading(on)); }

        @JavascriptInterface
        public void setDark(boolean on) { runOnUiThread(() -> MainActivity.this.setDark(on)); }
    }

    /** 셈페르 주소의 페이지가 부를 때만 따른다(밖의 페이지가 다리를 쓰지 못하게) */
    private boolean ours() {
        String u = web == null ? null : web.getUrl();
        return u != null && u.startsWith(SITE + "/");
    }

    /**
     * 책을 펼친 동안: 캡처·녹화 막기(FLAG_SECURE — 스크린샷·녹화·화면 공유·최근 앱 미리보기가 검게)
     * + 상태 표시줄 숨김(위에서 쓸어내리면 잠깐 보임). 리더를 나가면 둘 다 되돌린다
     */
    void setReading(boolean on) {
        if (on && !ours()) return;
        if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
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

    private void back() {
        if (web != null && web.canGoBack()) web.goBack();
        else finish();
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
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
