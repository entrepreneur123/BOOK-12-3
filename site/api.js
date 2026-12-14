// 오래된 문장 사이트: /api/* 독자 후기 API. D1 바인딩 env.DB, 소금은 비밀값 env.SALT.
// scripts/deploy_site.py가 이 파일과 site/server.js를 이어 붙여 Pages의 _worker.js 하나로 올린다(나라 제한은 server.js가 먼저 맡는다).
/* ---- 독자 후기 API(D1: env.DB). 로그인 없이: 기기마다 만든 임의 토큰(X-Dev)을 소금과 함께 해시해 '내 글'을 가린다.
   IP는 해시로만 남기고(도배·공감 부풀리기 막기), 글은 평문으로 저장해 화면에서 이스케이프한다. 서로 다른 주소에서 신고 3번이면 숨긴다. ---- */
const BOOKS = new Set(['demian', 'gatsby', 'siddhartha', 'ningen']);  // 예전 기본값. 서버가 globalThis.BOOK_IDS(지금 배포의 책 전부)를 채우면 그것을 쓴다
const bookOk = (b) => typeof b === 'string' && (globalThis.BOOK_IDS || BOOKS).has(b);
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const H = async (salt, s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + s))).slice(0, 32);
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '').replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
const RANK = { t: 0, v: null }; // 랭킹 계산 결과(isolate마다 60초)
const LIMIT = 8; // 기기 하나가 10분에 쓸 수 있는 글·답글 수

async function api(req, env, url) {
  const db = env.DB, salt = env.SALT || '';
  if (!db) return J({ error: 'no-db' }, 503);
  const tok = req.headers.get('X-Dev') || '';
  const dev = /^[A-Za-z0-9-]{16,64}$/.test(tok) ? await H(salt, 'd' + tok) : '';
  const path = url.pathname.slice(5);
  if (req.method === 'GET' && path === 'reviews') {
    const book = url.searchParams.get('book');
    if (!bookOk(book)) return J({ error: 'book' }, 400);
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
  // 고전 랭킹(12-14): 최근 24시간·7일·30일 동안 읽은 기기 수(기기마다 하루에 책 한 번). 같은 isolate 안에서는 60초 동안 다시 세지 않는다
  if (req.method === 'GET' && path === 'rank') {
    const now = Date.now();
    if (!RANK.v || now - RANK.t > 60000) {
      const q = (ms) => db.prepare('SELECT book b, COUNT(*) n FROM reads WHERE created>? GROUP BY book ORDER BY n DESC LIMIT 30').bind(now - ms);
      const [d, w, m] = (await db.batch([q(864e5), q(6048e5), q(2592e6)])).map((r) => r.results.filter((x) => bookOk(x.b)));
      RANK.v = { d, w, m }; RANK.t = now;
    }
    return J(RANK.v);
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
  // 읽음 알림(랭킹): 리더에서 20초 넘게 읽은 책. 같은 날·같은 기기·같은 책은 한 번만, 한 주소에서 하루 200번·책마다 20번까지
  if (path === 'read') {
    if (!bookOk(b.book)) return J({ error: 'book' }, 400);
    if (req.headers.get('X-QA-Key')) return J({ ok: 0, qa: 1 });   // 운영 점검(site_e2e·walk)이 연 리더는 랭킹에 세지 않는다
    const day = Math.floor((now + 324e5) / 864e5), t = now - 864e5;
    const c = await db.prepare('SELECT COUNT(*) n, SUM(book=?) k FROM reads WHERE ip=? AND created>?').bind(b.book, ip, t).first();
    if (c.n >= 200 || (c.k || 0) >= 20) return J({ ok: 0 });
    await db.prepare('INSERT OR IGNORE INTO reads(day,book,dev,ip,created) VALUES(?,?,?,?,?)').bind(day, b.book, dev, ip, now).run();
    if (Math.random() < 0.01) await db.prepare('DELETE FROM reads WHERE created<?').bind(now - 35 * 864e5).run();
    return J({ ok: 1 });
  }
  const nick = clean(b.nick, 16) || '익명의 독자';
  if (path === 'reviews') {
    if (!bookOk(b.book)) return J({ error: 'book' }, 400);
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
