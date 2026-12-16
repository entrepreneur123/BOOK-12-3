package app.semper.reader;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.session.MediaSession;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.util.Log;

/**
 * 읽어주기 알림 + 뒤에서 버티기(미디어 재생 포그라운드 서비스). 말하기와 상태는 Tts가 맡고, 여기는 그 상태를 알림으로 보여 주고
 * 알림 단추(이전 문장·재생/멈춤·다음 문장·닫기)를 Tts에 넘긴다.
 * - 읽는 동안: 포그라운드. 멈추면(ttsStop(true)) 알림은 멈춤 모양으로 남고 10분까지는 포그라운드를 지킨다(그사이 알림에서 바로 이어 읽기).
 *   그 뒤에는 포그라운드를 내려놓고 알림만 남긴다(밀어서 지울 수 있음).
 * - 읽어주기가 닫히면(ttsStop(false)·페이지 새로 뜸·앱이 치워짐) 알림을 걷고 서비스도 끝낸다.
 * 상태는 주 스레드에서만 바뀐다.
 */
public final class TtsService extends Service {
    private static final String CH = "tts";
    private static final int ID = 1;
    private static final String CMD = "app.semper.reader.tts.";
    private static final long REST_MS = 10 * 60_000L;
    private static final int NONE = 0, PLAY = 1, PAUSE = 2;

    private static TtsService live;
    private static int state = NONE;
    private static String title = "", sub = "";
    private static MediaSession.Token token;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private boolean fg;
    private String shown;   // 지금 떠 있는 알림의 내용(같으면 다시 띄우지 않는다)

    /** 읽는 중·멈춤 알림을 띄운다(읽는 중이면 서비스도 포그라운드로) */
    static void show(Context c, String t, String s, boolean playing, MediaSession.Token tok) {
        title = t;
        sub = s;
        token = tok;
        state = playing ? PLAY : PAUSE;
        if (live != null) { live.apply(false); return; }
        try {
            if (playing) { c.startForegroundService(new Intent(c, TtsService.class)); return; }
        } catch (RuntimeException e) {
            // 안드로이드 12+: 앱이 뒤에 있으면 새로 시작하지 못할 때가 있다 → 알림만 띄우고 읽기는 그대로 한다
            Log.w(Tts.TAG, "서비스를 시작하지 못함", e);
        }
        post(c);
    }

    /** 알림을 걷고 서비스를 끝낸다 */
    static void hide(Context c) {
        state = NONE;
        token = null;
        if (live != null) live.apply(false);
        else nm(c).cancel(ID);   // 시작을 부탁해 둔 서비스가 곧 뜨면 onStartCommand가 스스로 끝낸다
    }

    /** 알림 권한을 방금 받았다: 떠 있어야 할 알림을 다시 띄운다 */
    static void refresh(Context c) {
        if (state == NONE) return;
        if (live != null) { live.shown = null; live.apply(false); }
        else post(c);
    }

    @Override
    public void onCreate() {
        super.onCreate();
        live = this;
    }

    @Override
    public int onStartCommand(Intent in, int flags, int startId) {
        String a = in == null ? null : in.getAction();
        if (a != null && a.startsWith(CMD)) {
            // 알림 단추. 읽어주기가 이미 닫혔으면(앱이 죽었다 이 알림 때문에 다시 뜬 때 포함) 남은 알림을 걷는다
            Tts t = Tts.live;
            if (t != null && state != NONE) t.cmd(a.substring(CMD.length()));
            else state = NONE;
            if (state == NONE) apply(false);
            // 포그라운드를 내려놓은 뒤(멈춘 지 오래)의 단추: 웹이 이어 읽으면 show()가 다시 올린다. 아니면 할 일이 없으니 끝낸다(알림은 남는다)
            else if (!fg) { ui.removeCallbacks(idle); ui.postDelayed(idle, 5000); }
            return START_NOT_STICKY;
        }
        // show()의 startForegroundService: 그사이 멈췄거나 닫혔어도 포그라운드로 한 번은 올려야 한다(안 그러면 시스템이 앱을 죽인다)
        apply(true);
        return START_NOT_STICKY;
    }

    private void apply(boolean started) {
        ui.removeCallbacks(rest);
        String key = state + "\n" + title + "\n" + sub + "\n" + (token == null ? 0 : token.hashCode());
        if (state == PLAY || started) {
            if (!fg || !key.equals(shown)) front();
        } else if (state == PAUSE && !key.equals(shown)) {
            post(this);
        }
        shown = key;
        if (state == PAUSE && fg) ui.postDelayed(rest, REST_MS);
        if (state == NONE) {
            stopForeground(STOP_FOREGROUND_REMOVE);
            fg = false;
            nm(this).cancel(ID);
            stopSelf();
        }
    }

    private void front() {
        Notification n = build(this);
        try {
            if (Build.VERSION.SDK_INT >= 29) startForeground(ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            else startForeground(ID, n);
            fg = true;
        } catch (RuntimeException e) {
            // 뒤에서는 포그라운드로 올리지 못할 때가 있다(12+) → 알림만
            Log.w(Tts.TAG, "포그라운드로 올리지 못함", e);
            post(this);
        }
    }

    /** 멈춘 지 오래: 포그라운드를 내려놓고 알림만 남긴다(알림에서 다시 누르면 서비스가 새로 떠 Tts에 전한다) */
    private final Runnable rest = () -> {
        if (state != PAUSE || !fg) return;
        stopForeground(STOP_FOREGROUND_DETACH);
        fg = false;
        post(this);
        stopSelf();
    };

    private final Runnable idle = () -> { if (!fg) stopSelf(); };

    /** 앱을 최근 앱 목록에서 치웠다: 읽어주기도 끝낸다 */
    @Override
    public void onTaskRemoved(Intent root) {
        Tts t = Tts.live;
        if (t != null) t.close();
        else { state = NONE; apply(false); }
    }

    @Override
    public void onDestroy() {
        ui.removeCallbacksAndMessages(null);
        if (live == this) live = null;
        if (state == NONE) nm(this).cancel(ID);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent in) { return null; }

    /* ---------- 알림 ---------- */

    private static NotificationManager nm(Context c) {
        return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    }

    private static void post(Context c) {
        try { nm(c).notify(ID, build(c)); } catch (RuntimeException e) { Log.w(Tts.TAG, "알림", e); }
    }

    /** 알림 몸통을 누르면 앱으로 돌아온다 */
    static PendingIntent open(Context c) {
        Intent in = new Intent(c, MainActivity.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(c, 0, in, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static PendingIntent cmd(Context c, String what) {
        return PendingIntent.getService(c, 0, new Intent(c, TtsService.class).setAction(CMD + what),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static Notification.Action action(Context c, int icon, int label, String what) {
        return new Notification.Action.Builder(Icon.createWithResource(c, icon), c.getString(label), cmd(c, what)).build();
    }

    private static Notification build(Context c) {
        NotificationChannel ch = new NotificationChannel(CH, c.getString(R.string.tts_channel), NotificationManager.IMPORTANCE_LOW);
        ch.setShowBadge(false);
        nm(c).createNotificationChannel(ch);   // 이미 있으면 그대로 둔다
        final boolean playing = state == PLAY;
        Notification.MediaStyle style = new Notification.MediaStyle().setShowActionsInCompactView(0, 1, 2);
        if (token != null) style.setMediaSession(token);
        Notification.Builder b = new Notification.Builder(c, CH)
                .setSmallIcon(R.drawable.ic_stat)
                .setContentTitle(title)
                .setContentText(sub)
                .setContentIntent(open(c))
                .setDeleteIntent(cmd(c, "stop"))   // 멈춘 알림을 밀어서 지우면 닫기
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setCategory(Notification.CATEGORY_TRANSPORT)
                .setShowWhen(false)
                .setOnlyAlertOnce(true)
                .setOngoing(playing)
                .addAction(action(c, R.drawable.ic_tts_prev, R.string.tts_prev, "prev"))
                .addAction(playing ? action(c, R.drawable.ic_tts_pause, R.string.tts_pause, "toggle")
                        : action(c, R.drawable.ic_tts_play, R.string.tts_play, "toggle"))
                .addAction(action(c, R.drawable.ic_tts_next, R.string.tts_next, "next"))
                .addAction(action(c, R.drawable.ic_tts_close, R.string.tts_close, "stop"))
                .setStyle(style);
        if (Build.VERSION.SDK_INT >= 31) b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
        return b.build();
    }
}
