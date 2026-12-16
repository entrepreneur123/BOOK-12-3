package app.semper.reader;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * 읽어주기. 무엇을 읽을지·멈춤·이어 읽기·잠들기 타이머·다음 장은 모두 웹이 정하고, 여기는 말하기와 뒤에서 버티기만 맡는다.
 * - 말하기: 기기의 글자 읽어주기 엔진(TextToSpeech). 엔진 호출은 다른 앱과의 통신이라 따로 둔 스레드에서 한다.
 * - 읽는 동안: 소리 초점(다른 소리가 끼어들면 바로 끊고 웹에 pause), CPU 깨워 두기, 미디어 세션(이어폰 단추·잠금 화면),
 *   이어폰이 뽑히면 바로 끊기, 알림과 포그라운드 서비스(TtsService).
 * - 웹에 알리는 일: start·done·end·error(낭독 번호 seq, 문장 번호 i)와 cmd(알림·이어폰 단추). 웹이 ttsSpeak·ttsStop을 다시 부르면
 *   그 전 낭독의 start·done·end는 하나도 보내지 않는다(gen).
 * 표시 없는 메서드는 주 스레드에서만 부른다.
 */
final class Tts {
    static final String TAG = "SemperTts";
    /** 알림 단추(TtsService)가 찾아오는 곳. 읽어주기가 열려 있는 동안만 */
    static volatile Tts live;

    /** 오류 코드: 엔진이 알려 준 값(TextToSpeech.ERROR_* = -3 합성 · -4 엔진 · -5 출력 · -6·-7 네트워크 · -8 잘못된 요청 · -9 목소리 미설치)은 그대로, -1 엔진이 받지 않음 */
    static final int E_ENGINE = -100;   // 엔진이 없거나 잇지 못함
    static final int E_LANG = -101;     // 한국어 목소리가 없음

    private static final long WAKE_MS = 10 * 60_000L;   // 문장이 시작될 때마다 다시 잡는다(한 문장이 이보다 길 수 없다 — 웹이 죽어도 영영 깨어 있지 않게)
    private static final long GAP_MS = 30_000L;         // 목록을 다 읽고 웹이 다음 것을 넘겨줄 때까지 기다려 주는 시간
    private static final long ANSWER_MS = 2500L;        // 멈춤·닫기를 알렸는데 웹이 답하지 않으면 스스로 한다
    private static final long WATCH_MS = 5000L;         // 읽는 동안 엔진이 살아 있는지 살피는 간격
    private static final long LINK_MS = 20_000L;        // 엔진이 이만큼 지나도 이어졌다는 답이 없으면 못 이은 것으로 친다
    private static final int NONE = 0, CONNECTING = 1, READY = 2, FAILED = 3;
    private static final AudioAttributes ATTR = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build();

    private static final class Req {
        int g; long seq; long[] i; String[] s; float rate; String voice, title, sub; boolean retried;
    }

    private final MainActivity act;
    private final Context app;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Object timers = new Object();   // 이 클래스가 주 스레드에 걸어 둔 일(닫을 때 한꺼번에 걷는다)
    private HandlerThread thread;
    private Handler eng;

    /** 웹이 ttsSpeak·ttsStop을 부를 때마다 오른다(다리 스레드에서 바로). 엔진에 넘기는 문장마다 이 값을 적어 두고, 달라졌으면 버린다 */
    final AtomicInteger gen = new AtomicInteger();
    /** 앱이 스스로 끊은 낭독(소리 초점 잃음·이어폰 뽑힘·오류) */
    private volatile int dead = -1;

    private volatile TextToSpeech tts;
    private volatile String engine = "";   // 이어진 엔진(패키지 이름)
    private final ArrayList<String> tried = new ArrayList<>();
    private int st = NONE, epoch;
    private boolean wantInfo, relinked;
    private Req pending;   // 엔진이 이어지기를 기다리는 낭독

    // 엔진 스레드에서만
    private final HashMap<String, Voice> voices = new HashMap<>();
    private boolean koOk, unbound;
    private String applied;   // 지금 엔진에 걸어 둔 목소리(null = 한국어 기본)
    private volatile int queued = -1;   // 문장을 엔진에 다 넣은 낭독

    // 엔진 살피기: 지금 읽고 있는 낭독과 마지막으로 시작한 문장
    private int flying = -1;
    private long flySeq, flyI, lastEv;
    private long[] flyList;
    private boolean quiet, flyDone;

    // 열린 낭독
    private boolean open, playing, focus, noisyOn;
    private float rate = 1f;
    private String title = "", sub = "";
    private MediaSession ms;
    private AudioFocusRequest afr;
    private PowerManager.WakeLock wl;
    private AudioTrack blip;

    Tts(MainActivity a) {
        act = a;
        app = a.getApplicationContext();
    }

    /** 읽어주기가 열려 있는가(멈춰 알림만 남은 때 포함). 열려 있는 동안에는 웹뷰를 쉬게 하지 않는다 */
    boolean open() { return open; }

    private Handler eng() {
        if (eng == null) {
            thread = new HandlerThread("semper-tts");
            thread.start();
            eng = new Handler(thread.getLooper());
        }
        return eng;
    }

    private boolean stale(int g) { return g != gen.get() || g == dead; }

    private void later(Runnable r, long ms) { ui.postAtTime(r, timers, SystemClock.uptimeMillis() + ms); }

    /* ---------- 엔진 잇기 · 목소리 ---------- */

    /** ttsInit: 엔진을 잇고(이어져 있으면 다시 물어) 한국어 목소리를 웹에 알린다 */
    void init() {
        wantInfo = true;
        if (st == READY) eng().post(this::info);
        else if (st != CONNECTING) connect(null);
    }

    /** 엔진을 잇는다. name이 null이면 기기 설정에서 고른 기본 엔진 */
    private void connect(String name) {
        st = CONNECTING;
        if (name == null) tried.clear();
        else tried.add(name);
        final int e = ++epoch;
        // 엔진이 하나도 없으면 생성자 안에서 바로 실패를 알려 온다 → 한 박자 미뤄 받는다
        try {
            tts = new TextToSpeech(app, status -> ui.post(() -> onInit(e, status, name)), name);
        } catch (RuntimeException x) {
            tts = null;
            ui.post(() -> onInit(e, TextToSpeech.ERROR, name));
        }
        ui.postDelayed(() -> onInit(e, TextToSpeech.ERROR, name), LINK_MS);   // 이미 답이 왔으면 onInit이 흘려버린다
    }

    private void onInit(int e, int status, String name) {
        if (e != epoch || st != CONNECTING) return;
        final TextToSpeech t = tts;
        if (status != TextToSpeech.SUCCESS || t == null) {
            tts = null;
            // 기본 엔진을 못 이었다. 시스템 엔진이 없는 기기에 따로 깐 엔진만 있으면(기본으로 고르지 않은 채) 그렇다 → 깔린 엔진을 하나씩 직접 잇는다
            String next = null;
            try {
                if (t != null) for (TextToSpeech.EngineInfo x : t.getEngines()) if (x.name != null && !tried.contains(x.name)) { next = x.name; break; }
            } catch (RuntimeException ignored) { }
            if (t != null) eng().post(() -> shut(t));
            if (next != null) { connect(next); return; }
            st = FAILED;
            if (wantInfo) {
                wantInfo = false;
                act.ttsEmit(ev("init").put("ok", false).put("err", "engine").put("engine", "").put("voices", new JSONArray()).put("def", JSONObject.NULL), -1);
            }
            Req r = pending;
            pending = null;
            if (r != null) fail(r, first(r), E_ENGINE);
            return;
        }
        st = READY;
        String d = name;
        try { if (d == null) d = t.getDefaultEngine(); } catch (RuntimeException ignored) { }
        engine = d == null ? "" : d;
        t.setOnUtteranceProgressListener(prog);
        t.setAudioAttributes(ATTR);
        eng().post(this::info);
    }

    /** (엔진 스레드) 한국어를 걸어 보고 목소리를 모은다: 한국어만, 아직 내려받지 않은 것은 빼고, 기기 안 목소리 먼저·좋은 음질 먼저 */
    private void info() {
        final TextToSpeech t = tts;
        if (t == null) return;
        String def = null;
        int lang = TextToSpeech.LANG_NOT_SUPPORTED;
        final ArrayList<Voice> ko = new ArrayList<>();
        boolean bound = false;
        try {
            lang = t.setLanguage(Locale.KOREAN);
            if (lang >= TextToSpeech.LANG_AVAILABLE) {
                Voice d = t.getVoice();
                if (d != null) def = d.getName();
            }
            Set<Voice> all = t.getVoices();   // 엔진과 끊겨 있으면 null
            bound = all != null;
            if (all != null) {
                for (Voice v : all) {
                    if (v == null || v.getName() == null || !korean(v.getLocale())) continue;
                    Set<String> f = v.getFeatures();
                    if (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    ko.add(v);
                }
            }
        } catch (RuntimeException x) {   // 엔진에 따라 목소리를 묻다가 던지기도 한다
            Log.w(TAG, "info", x);
        }
        Collections.sort(ko, (a, b) -> {
            if (a.isNetworkConnectionRequired() != b.isNetworkConnectionRequired()) return a.isNetworkConnectionRequired() ? 1 : -1;
            if (a.getQuality() != b.getQuality()) return b.getQuality() - a.getQuality();
            return a.getName().compareTo(b.getName());
        });
        final JSONArray arr = new JSONArray();
        voices.clear();
        for (Voice v : ko) {
            voices.put(v.getName(), v);
            String c = v.getLocale().getCountry();
            arr.put(obj().put("id", v.getName()).put("name", v.getName())
                    .put("lang", c.isEmpty() ? "ko" : "ko-" + ("KOR".equalsIgnoreCase(c) ? "KR" : c.toUpperCase(Locale.ROOT)))
                    .put("net", v.isNetworkConnectionRequired()).put("q", v.getQuality()));
        }
        koOk = lang >= TextToSpeech.LANG_AVAILABLE;
        applied = null;   // 위에서 한국어 기본 목소리로 돌려놓았다
        final boolean lost = !bound && !koOk;
        unbound = lost;
        final J o = ev("init").put("ok", koOk);
        if (!koOk) o.put("err", lost ? "engine" : "lang");
        o.put("engine", engine).put("voices", arr).put("def", def == null ? JSONObject.NULL : def);
        ui.post(() -> {
            if (t != tts || st != READY) return;
            // 이어 둔 엔진 앱이 그사이 죽었다(업데이트 등): 한 번 다시 잇고 다시 묻는다
            if (lost && !relinked) { relinked = true; relink(); return; }
            relinked = false;
            if (wantInfo) { wantInfo = false; act.ttsEmit(o, -1); }
            final Req r = pending;
            pending = null;
            if (r != null && !stale(r.g) && st == READY) eng().post(() -> say(r));
        });
    }

    /** 엔진을 놓고 새로 잇는다(기다리는 낭독 pending과 물어 둔 ttsInit은 이어진 뒤 그대로 처리된다) */
    private void relink() {
        final TextToSpeech old = tts;
        tts = null;
        st = NONE;
        if (old != null) eng().post(() -> shut(old));
        connect(null);
    }

    private static boolean korean(Locale l) {
        if (l == null) return false;
        String s = l.getLanguage();
        return "ko".equalsIgnoreCase(s) || "kor".equalsIgnoreCase(s);
    }

    private static void shut(TextToSpeech t) {
        try { t.stop(); t.shutdown(); } catch (RuntimeException ignored) { }
    }

    /* ---------- 읽기 ---------- */

    /** ttsSpeak: 하던 낭독을 버리고 이 목록을 읽는다. g는 다리가 부름을 받은 순간 올려 둔 gen */
    void speak(String json, int g) {
        final Req r;
        try {
            r = parse(json, g);
        } catch (JSONException | RuntimeException x) {
            // 읽을 수 없는 요청: 하던 낭독은 이미 옛것이 됐으니 끊고, 못 읽었다고 알린다
            Log.w(TAG, "ttsSpeak: 읽을 수 없는 요청 " + x);
            pending = null;
            hush();
            act.ttsEmit(ev("error").put("seq", -1).put("i", -1).put("code", TextToSpeech.ERROR_INVALID_REQUEST), g);
            if (open) rest();
            return;
        }
        ui.removeCallbacksAndMessages(timers);
        pending = null;
        open = true;
        live = this;
        playing = true;
        rate = r.rate;
        title = r.title;
        sub = r.sub;
        session();
        TtsService.show(app, title, sub, true, ms == null ? null : ms.getSessionToken());
        act.askNotify();
        wake(WAKE_MS);
        noisy(true);
        begin(r, false);
    }

    private void begin(Req r, boolean again) {
        if (stale(r.g) || !open) return;
        if (!gainFocus()) {
            // 방금 띄운 서비스가 아직 포그라운드가 아니라 거절됐을 수 있다(안드로이드 15+는 뒤에 있는 앱에 초점을 주지 않는다): 한 번만 다시
            if (!again) { later(() -> begin(r, true), 600); return; }
            // 통화 중 등 → 읽지 않고 웹에 멈춤을 알린다
            dead = r.g;
            cmd("pause");
            return;
        }
        blip();
        flying = r.g;
        flySeq = r.seq;
        flyI = first(r);
        flyList = r.i;
        flyDone = false;
        quiet = false;
        lastEv = SystemClock.uptimeMillis();
        later(this::watch, WATCH_MS);
        if (st == READY) eng().post(() -> say(r));
        else {
            pending = r;
            if (st != CONNECTING) connect(null);
        }
    }

    /**
     * 읽는 동안 엔진을 살핀다. 엔진 앱이 읽다가 죽으면(충돌·업데이트) 아무 소식도 오지 않아 웹이 다음 문장을 마냥 기다리게 된다 →
     * 문장을 다 넣었는데 엔진이 두 번 잇달아 ‘말하고 있지 않다’고 하고 그사이 소식도 없으면 오류(ERROR_SERVICE)로 알린다
     */
    private void watch() {
        final int g = flying;
        final TextToSpeech t = tts;
        if (g < 0 || stale(g) || !open || !playing) return;
        if (t == null || st != READY || queued != g) { later(this::watch, WATCH_MS); return; }   // 아직 잇는 중이거나 넣는 중
        eng().post(() -> {
            boolean sp;
            try { sp = t.isSpeaking(); } catch (RuntimeException x) { sp = false; }
            final boolean speaking = sp;
            ui.post(() -> {
                if (flying != g || stale(g) || !open || !playing) return;
                if (speaking || SystemClock.uptimeMillis() - lastEv < WATCH_MS) quiet = false;
                else if (!quiet) quiet = true;
                else {
                    // 마지막으로 시작한 문장이 이미 끝났으면 못 읽은 것은 그다음 문장이다
                    long i = flyI;
                    if (flyDone && flyList != null) for (int k = 0; k + 1 < flyList.length; k++) if (flyList[k] == flyI) { i = flyList[k + 1]; break; }
                    error(g, flySeq, i, TextToSpeech.ERROR_SERVICE);
                    return;
                }
                later(this::watch, WATCH_MS);
            });
        });
    }

    /** (엔진 스레드) 빠르기·목소리를 걸고 문장을 차례로 넣는다. 첫 문장이 앞의 것을 모두 밀어낸다 */
    private void say(Req r) {
        if (stale(r.g)) return;
        final TextToSpeech t = tts;
        if (t == null) { fail(r, first(r), E_ENGINE); return; }
        try {
            if (!koOk) {   // 그사이 한국어 목소리를 깔았을 수도, 엔진과 끊겼을 수도 있다: 한 번 다시 잇고 본다
                if (!r.retried) { r.retried = true; ui.post(() -> revive(r)); }
                else fail(r, first(r), unbound ? E_ENGINE : E_LANG);
                return;
            }
            t.setSpeechRate(r.rate);
            String v = r.voice != null && voices.containsKey(r.voice) ? r.voice : null;
            if (v == null ? applied != null : !v.equals(applied)) {
                if (v == null || t.setVoice(voices.get(v)) != TextToSpeech.SUCCESS) {
                    v = null;
                    if (t.setLanguage(Locale.KOREAN) < TextToSpeech.LANG_AVAILABLE) { koOk = false; fail(r, first(r), E_LANG); return; }
                }
                applied = v;
            }
            final int n = r.s.length, max = TextToSpeech.getMaxSpeechInputLength();
            if (n == 0) {
                t.stop();
                ui.post(() -> { if (!stale(r.g) && open) { flying = -1; act.ttsEmit(ev("end").put("seq", r.seq), r.g); rest(); } });
                return;
            }
            boolean head = true;
            for (int k = 0; k < n; k++) {
                List<String> ps = pieces(r.s[k], max);
                for (int p = 0; p < ps.size(); p++) {
                    if (stale(r.g)) return;   // 넣는 사이 웹이 다른 것을 불렀다: 뒤따르는 일이 앞의 것을 밀어낸다
                    boolean lastP = p == ps.size() - 1;
                    // 문장 하나가 엔진의 한도를 넘어 조각났으면 start는 첫 조각, done은 끝 조각에서만
                    int f = (p == 0 ? 1 : 0) | (lastP ? 2 : 0) | (lastP && k == n - 1 ? 4 : 0);
                    String id = r.g + ":" + r.seq + ":" + r.i[k] + ":" + f;
                    String s = ps.get(p);
                    int mode = head ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
                    // 읽을 글자가 없는 문장(줄표·말줄임표뿐)은 엔진마다 다르게 굴어서 짧은 쉼으로 바꾼다
                    int res = speakable(s) ? t.speak(s, mode, null, id) : t.playSilentUtterance(150, mode, id);
                    if (res != TextToSpeech.SUCCESS) {
                        // 엔진 앱이 죽었다 살아났을 수 있다(업데이트 등): 한 번만 다시 잇고 읽는다
                        if (head && !r.retried) { r.retried = true; ui.post(() -> revive(r)); }
                        else fail(r, r.i[k], TextToSpeech.ERROR);
                        return;
                    }
                    head = false;
                }
            }
            queued = r.g;
        } catch (RuntimeException x) {
            Log.w(TAG, "say", x);
            fail(r, first(r), TextToSpeech.ERROR);
        }
    }

    private void revive(Req r) {
        if (stale(r.g) || !open) return;
        pending = r;
        relink();
    }

    private static long first(Req r) { return r.i.length > 0 ? r.i[0] : -1; }

    private static boolean speakable(String s) {
        for (int k = 0; k < s.length(); ) {
            int c = s.codePointAt(k);
            if (Character.isLetterOrDigit(c)) return true;
            k += Character.charCount(c);
        }
        return false;
    }

    /** 엔진이 한 번에 받는 길이(4000자)를 넘는 문장을 나눈다: 문장 끝 → 쉼표·빈칸 → 그래도 없으면 글자 사이(짝 글자는 가르지 않는다) */
    static List<String> pieces(String s, int max) {
        if (s.length() <= max) return Collections.singletonList(s);
        ArrayList<String> out = new ArrayList<>();
        int a = 0;
        final int n = s.length();
        while (n - a > max) {
            int cut = -1;
            final int lo = a + max / 2, hi = a + max;
            for (int j = hi; j > lo && cut < 0; j--) if (".!?。…\n".indexOf(s.charAt(j - 1)) >= 0) cut = j;
            for (int j = hi; j > lo && cut < 0; j--) {
                char c = s.charAt(j - 1);
                if (Character.isWhitespace(c) || ",;:，、".indexOf(c) >= 0) cut = j;
            }
            if (cut < 0) cut = Character.isHighSurrogate(s.charAt(hi - 1)) ? hi - 1 : hi;
            out.add(s.substring(a, cut));
            a = cut;
        }
        out.add(s.substring(a));
        return out;
    }

    private static Req parse(String json, int g) throws JSONException {
        JSONObject o = new JSONObject(json);
        Req r = new Req();
        r.g = g;
        r.seq = o.getLong("seq");
        JSONArray l = o.getJSONArray("list");
        final int n = l.length();
        r.i = new long[n];
        r.s = new String[n];
        for (int k = 0; k < n; k++) {
            JSONObject it = l.getJSONObject(k);
            r.i[k] = it.getLong("i");
            r.s[k] = it.isNull("s") ? "" : it.getString("s");
        }
        double x = o.optDouble("rate", 1.0);
        r.rate = (float) (x >= 0.5 ? Math.min(x, 3.0) : x == x ? 0.5 : 1.0);   // 0.5~3, 수가 아니면 1
        String v = o.isNull("voice") ? null : o.optString("voice", "");
        r.voice = v == null || v.isEmpty() ? null : v;
        r.title = o.isNull("title") ? "" : o.optString("title", "");
        r.sub = o.isNull("sub") ? "" : o.optString("sub", "");
        return r;
    }

    /* ---------- 엔진이 알려 오는 일 ---------- */

    private final UtteranceProgressListener prog = new UtteranceProgressListener() {
        @Override public void onStart(String id) { on(id, 0, 0); }
        @Override public void onDone(String id) { on(id, 1, 0); }
        @Override public void onError(String id) { on(id, 2, TextToSpeech.ERROR); }
        @Override public void onError(String id, int code) { on(id, 2, code); }
        // onStop(밀려나거나 끊긴 문장)은 알리지 않는다
    };

    /** (엔진의 스레드) 문장 표: 낭독(gen):seq:i:조각 표시 */
    private void on(String id, int what, int code) {
        final int g, f;
        final long seq, i;
        try {
            String[] p = id.split(":");
            g = Integer.parseInt(p[0]);
            seq = Long.parseLong(p[1]);
            i = Long.parseLong(p[2]);
            f = Integer.parseInt(p[3]);
        } catch (RuntimeException x) {
            return;
        }
        if (stale(g)) return;
        ui.post(() -> {
            if (stale(g) || !open) return;
            lastEv = SystemClock.uptimeMillis();
            if (what == 0) {
                flyI = i;
                flyDone = false;
                if ((f & 1) != 0) { wake(WAKE_MS); act.ttsEmit(ev("start").put("seq", seq).put("i", i), g); }
            } else if (what == 1) {
                if ((f & 2) != 0) { flyDone = true; act.ttsEmit(ev("done").put("seq", seq).put("i", i), g); }
                if ((f & 4) != 0) { flying = -1; act.ttsEmit(ev("end").put("seq", seq), g); rest(); }
            } else {
                error(g, seq, i, code);
            }
        });
    }

    /** (아무 스레드) 읽지 못했다: 웹에 알리고 남은 줄을 끊는다 */
    private void fail(Req r, long i, int code) {
        ui.post(() -> { if (!stale(r.g) && open) error(r.g, r.seq, i, code); });
    }

    private void error(int g, long seq, long i, int code) {
        dead = g;
        flying = -1;
        pending = null;
        hush();
        act.ttsEmit(ev("error").put("seq", seq).put("i", i).put("code", code), g);
        rest();
    }

    /** 다 읽었거나 못 읽었다: 웹이 다음 것(ttsSpeak)이나 끝(ttsStop)을 알려 올 때까지 잠깐만 깨어 기다리고, 소식이 없으면 멈춘 것으로 친다 */
    private void rest() {
        wake(GAP_MS);
        final int g = gen.get();
        later(() -> { if (open && playing && gen.get() == g) { dead = g; stop(true); } }, GAP_MS);
    }

    /* ---------- 멈춤 · 닫기 ---------- */

    private void hush() {
        final TextToSpeech t = tts;
        if (t != null) eng().post(() -> { try { t.stop(); } catch (RuntimeException ignored) { } });
    }

    /** ttsStop: 말을 끊고 줄을 비운다. keep이면 멈춘 알림을 남겨 거기서 다시 이어 읽을 수 있게, 아니면 알림까지 걷는다 */
    void stop(boolean keep) {
        ui.removeCallbacksAndMessages(timers);
        pending = null;
        hush();
        if (!keep) { close(); return; }
        if (!open) return;
        playing = false;
        unwake();
        dropFocus();
        noisy(false);
        try { if (blip != null) blip.stop(); } catch (RuntimeException ignored) { }
        state();
        TtsService.show(app, title, sub, false, ms == null ? null : ms.getSessionToken());
    }

    /** 읽어주기를 닫는다: 알림·서비스·세션까지. 페이지가 새로 뜨거나 웹뷰가 죽은 때도 여기로 온다 */
    void close() {
        ui.removeCallbacksAndMessages(timers);
        pending = null;
        dead = gen.get();
        hush();
        final boolean was = open;
        open = false;
        playing = false;
        live = null;
        unwake();
        dropFocus();
        noisy(false);
        if (ms != null) {
            try { ms.setActive(false); ms.release(); } catch (RuntimeException ignored) { }
            ms = null;
        }
        if (blip != null) {
            try { blip.release(); } catch (RuntimeException ignored) { }
            blip = null;
        }
        TtsService.hide(app);
        if (was) act.ttsClosed();
    }

    /** 액티비티가 사라진다: 엔진까지 놓는다 */
    void shutdown() {
        close();
        ui.removeCallbacksAndMessages(timers);
        epoch++;
        st = NONE;
        wantInfo = false;
        final TextToSpeech t = tts;
        tts = null;
        if (t != null) eng().post(() -> shut(t));
        if (thread != null) { thread.quitSafely(); thread = null; eng = null; }
    }

    /* ---------- 알림·이어폰 단추 ---------- */

    /**
     * 알림 단추·이어폰 단추·소리 초점·이어폰 뽑힘을 웹에 알린다. 무엇을 할지는 웹이 정해 ttsSpeak·ttsStop으로 답한다.
     * 멈춤·닫기만은 웹이 답하지 않아도(멈춘 페이지) 듣는 사람 뜻대로 되게 조금 기다렸다 스스로 한다
     */
    void cmd(String c) {
        if (!open) return;
        act.ttsEmit(ev("cmd").put("c", c), -1);
        final boolean stop = "stop".equals(c);
        if (!stop && !"pause".equals(c)) return;
        final int g = gen.get();
        later(() -> {
            if (!open || gen.get() != g) return;
            if (stop) close();
            else if (playing) { dead = g; stop(true); }
        }, ANSWER_MS);
    }

    /** 말을 바로 끊는다(소리 초점을 잃었거나 이어폰이 뽑혔다). 이 낭독의 남은 소식은 보내지 않는다 */
    private void cut() {
        dead = gen.get();
        pending = null;
        hush();
    }

    private void session() {
        if (ms == null) {
            ms = new MediaSession(app, "SemperTts");
            ms.setCallback(new MediaSession.Callback() {
                // 단추 하나짜리 이어폰은 시스템이 지금 상태를 보고 onPlay·onPause 가운데 하나로 바꿔 준다
                @Override public void onPlay() { if (!playing) cmd("toggle"); }
                @Override public void onPause() { cmd("pause"); }
                @Override public void onSkipToNext() { cmd("next"); }
                @Override public void onSkipToPrevious() { cmd("prev"); }
                @Override public void onStop() { cmd("stop"); }
                @Override public void onCustomAction(String a, Bundle x) { if ("close".equals(a)) cmd("stop"); }
            }, ui);
            ms.setSessionActivity(TtsService.open(app));
        }
        ms.setMetadata(new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, sub).build());
        state();
        ms.setActive(true);
    }

    private void state() {
        if (ms == null) return;
        // 안드로이드 13+의 재생 카드는 알림 단추 대신 여기 적힌 동작으로 단추를 그린다 → 닫기도 여기에
        ms.setPlaybackState(new PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE
                        | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_STOP)
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        PlaybackState.PLAYBACK_POSITION_UNKNOWN, playing ? rate : 0f)
                .addCustomAction(new PlaybackState.CustomAction.Builder("close", app.getString(R.string.tts_close), R.drawable.ic_tts_close).build())
                .build());
    }

    /**
     * 소리는 엔진 앱이 낸다. 시스템은 이어폰 단추를 ‘마지막으로 소리를 낸 앱’의 세션에 주므로, 이 앱이 직접 낸 소리가 없으면
     * 단추가 다른 앱(전에 듣던 음악)으로 간다 → 읽기 시작할 때마다 아주 짧은 무음을 직접 낸다
     */
    private void blip() {
        try {
            if (blip == null) {
                final int n = 4000;   // 8kHz 모노 16비트 0.25초
                blip = new AudioTrack.Builder().setAudioAttributes(ATTR)
                        .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                                .setSampleRate(8000).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                        .setTransferMode(AudioTrack.MODE_STATIC).setBufferSizeInBytes(n).build();
                blip.write(new byte[n], 0, n);
            } else {
                blip.stop();
                blip.reloadStaticData();
            }
            blip.play();
        } catch (RuntimeException x) {
            Log.w(TAG, "blip", x);
        }
    }

    /* ---------- 소리 초점 · 깨워 두기 · 이어폰 뽑힘 ---------- */

    private boolean gainFocus() {
        if (focus) return true;
        AudioManager am = (AudioManager) app.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return true;
        if (afr == null) {
            afr = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN).setAudioAttributes(ATTR)
                    .setOnAudioFocusChangeListener(this::onFocus, ui).build();
        }
        focus = am.requestAudioFocus(afr) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
        return focus;
    }

    private void dropFocus() {
        focus = false;
        AudioManager am = (AudioManager) app.getSystemService(Context.AUDIO_SERVICE);
        if (am != null && afr != null) am.abandonAudioFocusRequest(afr);
    }

    private void onFocus(int change) {
        if (change == AudioManager.AUDIOFOCUS_GAIN) { focus = true; return; }   // 돌아와도 스스로 다시 읽지 않는다(웹이 정한다)
        // 잠깐 줄여 달라는 요청(알림 소리·길 안내 한마디)에는 그대로 읽는다
        if (change != AudioManager.AUDIOFOCUS_LOSS && change != AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) return;
        focus = false;
        if (open && playing) { cut(); cmd("pause"); }
    }

    private final BroadcastReceiver noisy = new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent in) {
            // 이어폰이 뽑혀 스피커로 새기 전에 끊는다
            if (AudioManager.ACTION_AUDIO_BECOMING_NOISY.equals(in.getAction()) && open && playing) { cut(); cmd("pause"); }
        }
    };

    private void noisy(boolean on) {
        if (on == noisyOn) return;
        noisyOn = on;
        try {
            if (!on) app.unregisterReceiver(noisy);
            else if (Build.VERSION.SDK_INT >= 33) app.registerReceiver(noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY), Context.RECEIVER_NOT_EXPORTED);
            else app.registerReceiver(noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY));
        } catch (RuntimeException x) {
            Log.w(TAG, "noisy", x);
        }
    }

    private void wake(long ms) {
        try {
            if (wl == null) {
                PowerManager pm = (PowerManager) app.getSystemService(Context.POWER_SERVICE);
                if (pm == null) return;
                wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "semper:tts");
                wl.setReferenceCounted(false);
            }
            wl.acquire(ms);   // 다시 잡으면 시간만 새로 센다
        } catch (RuntimeException x) {
            Log.w(TAG, "wake", x);
        }
    }

    private void unwake() {
        try { if (wl != null && wl.isHeld()) wl.release(); } catch (RuntimeException ignored) { }
    }

    /* ---------- JSON ---------- */

    /** put이 던지지 않는 JSONObject(값은 늘 글자·수·참거짓이라 던질 일이 없다) */
    static final class J extends JSONObject {
        @Override
        public J put(String k, Object v) {
            try { super.put(k, v); } catch (JSONException ignored) { }
            return this;
        }
        @Override public J put(String k, boolean v) { return put(k, (Object) v); }
        @Override public J put(String k, int v) { return put(k, (Object) v); }
        @Override public J put(String k, long v) { return put(k, (Object) v); }
    }

    private static J obj() { return new J(); }

    private static J ev(String t) { return obj().put("t", t); }
}
