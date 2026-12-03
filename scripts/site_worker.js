// 오래된 문장 사이트: KV에 내용 해시 키(blob/<sha256>)로 올린 정적 파일을 버전별 경로표(<버전>/_m)로 찾아 내주고(scripts/deploy_site.py가 VERSION과 SITE를 묶어 올림), /api/는 독자 후기(D1).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join('; ');


/* ---- 독자 후기 API(D1: env.DB). 로그인 없이: 기기마다 만든 임의 토큰(X-Dev)을 소금과 함께 해시해 '내 글'을 가린다.
   IP는 해시로만 남기고(도배·공감 부풀리기 막기), 글은 평문으로 저장해 화면에서 이스케이프한다. 서로 다른 주소에서 신고 3번이면 숨긴다. ---- */
const BOOKS = new Set(['demian', 'gatsby']);
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const H = async (salt, s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + s))).slice(0, 32);
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '').replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
const LIMIT = 8; // 기기 하나가 10분에 쓸 수 있는 글·답글 수

async function api(req, env, url) {
  const db = env.DB, salt = env.SALT || '';
  if (!db) return J({ error: 'no-db' }, 503);
  const tok = req.headers.get('X-Dev') || '';
  const dev = /^[A-Za-z0-9-]{16,64}$/.test(tok) ? await H(salt, 'd' + tok) : '';
  const path = url.pathname.slice(5);
  if (req.method === 'GET' && path === 'reviews') {
    const book = url.searchParams.get('book');
    if (!BOOKS.has(book)) return J({ error: 'book' }, 400);
    const order = url.searchParams.get('sort') === 'top' ? 'likes DESC, created DESC' : 'created DESC';
    const { results: rows } = await db.prepare(`SELECT id,nick,body,stars,likes,replies,created,dev FROM reviews WHERE book=? AND hidden=0 ORDER BY ${order} LIMIT 100`).bind(book).all();
    const st = await db.prepare('SELECT COUNT(*) n, AVG(CASE WHEN stars>0 THEN stars END) avg, SUM(CASE WHEN stars>0 THEN 1 ELSE 0 END) rated FROM reviews WHERE book=? AND hidden=0').bind(book).first();
    const ids = rows.map((r) => r.id);
    let reps = [], liked = new Set();
    if (ids.length) {
      const q = ids.map(() => '?').join(',');
      reps = (await db.prepare(`SELECT id,rid,nick,body,created,dev FROM replies WHERE rid IN (${q}) AND hidden=0 ORDER BY created`).bind(...ids).all()).results;
      if (dev) liked = new Set((await db.prepare(`SELECT rid FROM likes WHERE dev=? AND rid IN (${q})`).bind(dev, ...ids).all()).results.map((x) => x.rid));
    }
    const by = {};
    for (const p of reps) (by[p.rid] ||= []).push({ id: p.id, nick: p.nick, body: p.body, created: p.created, mine: !!dev && p.dev === dev });
    return J({ count: st.n, avg: st.avg ? Math.round(st.avg * 10) / 10 : 0, rated: st.rated || 0,
      items: rows.map((r) => ({ id: r.id, nick: r.nick, body: r.body, stars: r.stars, likes: r.likes, created: r.created, mine: !!dev && r.dev === dev, liked: liked.has(r.id), replies: by[r.id] || [] })) });
  }
  if (req.method !== 'POST') return J({ error: 'method' }, 405);
  // 다른 사이트에서 보낸 요청은 받지 않는다
  const origin = req.headers.get('Origin');
  if (origin && origin !== url.origin) return J({ error: 'origin' }, 403);
  if (!dev) return J({ error: 'dev' }, 400);
  if ((req.headers.get('Content-Type') || '').split(';')[0] !== 'application/json') return J({ error: 'type' }, 415);
  let b;
  try { b = JSON.parse((await req.text()).slice(0, 8000)); } catch { return J({ error: 'json' }, 400); }
  const now = Date.now(), ip = await H(salt, 'i' + (req.headers.get('CF-Connecting-IP') || ''));
  const tooMany = async () => {
    const t = now - 600000;
    const r = await db.prepare('SELECT (SELECT COUNT(*) FROM reviews WHERE dev=? AND created>?)+(SELECT COUNT(*) FROM replies WHERE dev=? AND created>?) d, (SELECT COUNT(*) FROM reviews WHERE ip=? AND created>?)+(SELECT COUNT(*) FROM replies WHERE ip=? AND created>?) i').bind(dev, t, dev, t, ip, t, ip, t).first();
    return r.d >= LIMIT || r.i >= LIMIT * 4; // 같은 와이파이·통신사 주소를 여럿이 쓸 수 있어 IP는 넉넉히
  };
  const nick = clean(b.nick, 16) || '익명의 독자';
  if (path === 'reviews') {
    if (!BOOKS.has(b.book)) return J({ error: 'book' }, 400);
    const body = clean(b.body, 1000), stars = Math.max(0, Math.min(5, Math.round(+b.stars || 0)));
    if (body.length < 2) return J({ error: 'short' }, 400);
    if (await tooMany()) return J({ error: 'slow' }, 429);
    const r = await db.prepare('INSERT INTO reviews(book,nick,body,stars,dev,ip,created) VALUES(?,?,?,?,?,?,?) RETURNING id').bind(b.book, nick, body, stars, dev, ip, now).first();
    return J({ id: r.id });
  }
  const id = Math.floor(+b.id || 0);
  if (path === 'replies') {
    const body = clean(b.body, 500);
    if (body.length < 1) return J({ error: 'short' }, 400);
    if (!(await db.prepare('SELECT id FROM reviews WHERE id=? AND hidden=0').bind(id).first())) return J({ error: 'gone' }, 404);
    if (await tooMany()) return J({ error: 'slow' }, 429);
    const r = await db.prepare('INSERT INTO replies(rid,nick,body,dev,ip,created) VALUES(?,?,?,?,?,?) RETURNING id').bind(id, nick, body, dev, ip, now).first();
    await db.prepare('UPDATE reviews SET replies=(SELECT COUNT(*) FROM replies WHERE rid=? AND hidden=0) WHERE id=?').bind(id, id).run();
    return J({ id: r.id });
  }
  if (path === 'like') {
    const had = await db.prepare('DELETE FROM likes WHERE rid=? AND dev=? RETURNING rid').bind(id, dev).first();
    if (!had) {
      // 토큰을 새로 만들어 공감을 부풀리지 못하게, 같은 주소에서 10분에 누를 수 있는 공감 수를 묶는다
      const n = await db.prepare('SELECT COUNT(*) n FROM likes WHERE ip=? AND created>?').bind(ip, now - 600000).first();
      if (n.n >= LIMIT * 8) return J({ error: 'slow' }, 429);
      await db.prepare('INSERT OR IGNORE INTO likes(rid,dev,ip,created) SELECT id,?,?,? FROM reviews WHERE id=? AND hidden=0').bind(dev, ip, now, id).run();
    }
    const r = await db.prepare('UPDATE reviews SET likes=(SELECT COUNT(*) FROM likes WHERE rid=?) WHERE id=? RETURNING likes').bind(id, id).first();
    return J({ liked: !had, likes: r ? r.likes : 0 });
  }
  const tb = b.kind === 'p' ? 'replies' : 'reviews';
  if (path === 'delete') {
    const r = await db.prepare(`DELETE FROM ${tb} WHERE id=? AND dev=? RETURNING id${tb === 'replies' ? ',rid' : ''}`).bind(id, dev).first();
    if (!r) return J({ error: 'not-yours' }, 403);
    if (tb === 'reviews') await db.batch([db.prepare('DELETE FROM replies WHERE rid=?').bind(id), db.prepare('DELETE FROM likes WHERE rid=?').bind(id)]);
    else await db.prepare('UPDATE reviews SET replies=(SELECT COUNT(*) FROM replies WHERE rid=? AND hidden=0) WHERE id=?').bind(r.rid, r.rid).run();
    return J({ ok: 1 });
  }
  if (path === 'report') {
    const k = tb === 'replies' ? 'p' : 'r';
    // 신고는 주소마다 한 번만 센다: 토큰 셋을 새로 만들어 남의 글을 가리지 못하게
    const r = await db.prepare('INSERT OR IGNORE INTO reports(kind,tid,ip,dev,created) VALUES(?,?,?,?,?)').bind(k, id, ip, dev, now).run();
    if (r.meta.changes) {
      await db.prepare(`UPDATE ${tb} SET reports=reports+1, hidden=CASE WHEN reports+1>=3 THEN 1 ELSE hidden END WHERE id=?`).bind(id).run();
      if (tb === 'replies') await db.prepare('UPDATE reviews SET replies=(SELECT COUNT(*) FROM replies WHERE rid=reviews.id AND hidden=0) WHERE id=(SELECT rid FROM replies WHERE id=?)').bind(id).run();
    }
    return J({ ok: 1 });
  }
  return J({ error: 'not-found' }, 404);
}

const cacheFor = (p) =>
  p.endsWith('.html') ? 'no-cache'
  : p.endsWith('.js') ? 'public, max-age=300, must-revalidate'
  : 'public, max-age=86400, stale-while-revalidate=604800';

/* 경로→[해시, 형식] 표: 버전이 같으면 한 번 읽어 isolate 안에 둔다 */
let MAN = null, MANV = '';
async function manifest(env) {
  if (MANV !== env.VERSION || !MAN) {
    MAN = (await env.SITE.get(`${env.VERSION}/_m`, { type: 'json', cacheTtl: 86400 })) || {};
    MANV = env.VERSION;
  }
  return MAN;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/api/')) {
      try { return await api(req, env, u); } catch (e) { return J({ error: 'server' }, 500); }
    }
    if (req.method !== 'GET' && req.method !== 'HEAD')
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    const url = new URL(req.url);
    let p;
    try { p = decodeURIComponent(url.pathname).replace(/^\/+/, ''); } catch { p = '\0'; }
    if (p === '' || p.endsWith('/')) p += 'index.html';
    const ok = !p.includes('..') && !p.includes('\0');
    /* 파일은 내용 해시 키(blob/<sha256>)에 한 번만 올리고, 버전마다 경로→해시 표(<버전>/_m) 하나만 둔다 */
    const m = ok ? (await manifest(env))[p] : null;
    let value = m ? await env.SITE.get(`blob/${m[0]}`, { type: 'stream', cacheTtl: 86400 }) : null;
    const metadata = m ? { h: m[0].slice(0, 16), ct: m[1] } : null;
    if (!value) {
      return new Response('<!doctype html><meta charset="utf-8"><title>없는 페이지 · 오래된 문장</title><p style="font:16px/1.6 system-ui;margin:20vh auto;max-width:28em;padding:0 20px">찾는 페이지가 없어요. <a href="/">오래된 문장 처음으로</a></p>',
        { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
    }
    const etag = `"${metadata.h}"`;
    const h = new Headers({
      'Content-Type': metadata.ct,
      'Cache-Control': cacheFor(p),
      ETag: etag,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    if (p.endsWith('.html')) {
      h.set('Content-Security-Policy', CSP);
      h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    }
    const inm = (req.headers.get('If-None-Match') || '').split(',').map((x) => x.trim().replace(/^W\//, ''));
    if (inm.includes(etag)) {
      value.cancel();
      return new Response(null, { status: 304, headers: h });
    }
    h.set('Accept-Ranges', 'bytes');
    /* 음악 파일: 아이폰 사파리는 바이트 범위(Range) 요청에 206으로 답해야 재생한다 */
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
    if (range && (range[1] || range[2])) {
      const buf = await new Response(value).arrayBuffer(), n = buf.byteLength;
      let a = range[1] ? +range[1] : Math.max(0, n - +range[2]), b = range[1] && range[2] ? Math.min(+range[2], n - 1) : n - 1;
      if (a >= n || a > b) { h.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: h }); }
      h.set('Content-Range', `bytes ${a}-${b}/${n}`); h.set('Content-Length', String(b - a + 1));
      return new Response(req.method === 'HEAD' ? null : buf.slice(a, b + 1), { status: 206, headers: h });
    }
    if (req.method === 'HEAD') { value.cancel(); return new Response(null, { headers: h }); }
    return new Response(value, { headers: h });
  },
};
