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

/* ---- 이용권(12-16, 월정액 대비). PAYWALL='1'일 때만 잠근다 — 그 전에는 'open'(지금처럼 누구나 읽음)이고 GET /api/pass는 D1도 쿠키도 건드리지 않는다.
   기기(X-Dev 해시, 후기와 같은 값)가 코드를 넣으면 D1(pass_codes, schema.sql)에 그 코드가 맡은 구간(start~until, ms)을 적는다. 기기의 끝 시각 = 쥔 코드들의 MAX(until).
   확인된 기기에는 쿠키 sp=<기기 해시>.<끝>.<만료>.<HMAC>을 주고, 책 본문 요청(site/r2/worker.js의 관문)은 passOk()로 그 쿠키만 본다(D1 읽기 없음).
   그래서 코드를 옮기거나 운영자가 끝낸 기기의 옛 쿠키는 만료(PASS_TTL, 길어야 끝 시각)까지는 통한다: 앱이 /api/pass를 다시 부르면 그때 지워진다.
   비밀값(deploy_site.py가 만듦): PASS_KEY(쿠키 서명) · ADMIN_KEY(운영: 머리 X-Admin, scripts/pass_admin.py). ---- */
const DAY = 864e5, MOVES = 3;                    // MOVES: 코드 하나를 다른 기기로 옮길 수 있는 횟수
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';   // 코드 글자: 헷갈리는 0·O·1·I·L을 뺀 31자
const keyOk = (k) => typeof k === 'string' && k.length >= 32;
const eqStr = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };   // 걸린 시간으로 값이 새지 않게
const passTTL = (env) => { const n = Math.floor(+env.PASS_TTL); return n > 0 ? n : 604800; };   // 앱이 이 답을 끊긴 채로 믿어도 되는 시간(초) = 쿠키 수명
const passCode = (s) => { const c = String(s ?? '').slice(0, 64).toUpperCase().replace(/[\s-]/g, ''); return /^[2-9A-HJKMNP-Z]{12}$/.test(c) ? c : ''; };   // 소문자·빈칸·줄표는 받아 준다
function newCode() {
  let s = '';
  while (s.length < 12) for (const x of crypto.getRandomValues(new Uint8Array(16))) if (x < 248 && s.length < 12) s += ABC[x % 31];   // 248 = 31×8: 치우침 없이
  return s;
}
const PK = { k: '', v: null };   // 가져온 서명 열쇠(isolate마다 한 번)
async function passSig(env, msg) {
  if (PK.k !== env.PASS_KEY) { PK.v = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.PASS_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); PK.k = env.PASS_KEY; }
  const s = new Uint8Array(await crypto.subtle.sign('HMAC', PK.v, new TextEncoder().encode(msg)));
  return btoa(String.fromCharCode(...s)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
// 관문이 부른다: 쿠키 sp의 서명이 맞고 만료 전인가. D1을 읽지 않는다
async function passOk(req, env) {
  if (!keyOk(env.PASS_KEY)) return false;
  const m = /(?:^|;\s*)sp=([0-9a-f]{32}\.\d{1,15}\.(\d{1,15}))\.([\w-]{43})\s*(?:;|$)/.exec(req.headers.get('Cookie') || '');
  return !!m && +m[2] > Date.now() && eqStr(m[3], await passSig(env, m[1]));
}
// 기기의 지금 상태를 답하고 쿠키를 맞춘다: 이용권이 있으면 새로 서명해 주고, 잠근 동안 없으면 지운다
async function passReply(env, db, dev, now) {
  const paid = env.PAYWALL === '1', ttl = passTTL(env);
  const until = dev ? (await db.prepare('SELECT MAX(until) u FROM pass_codes WHERE dev=?').bind(dev).first('u')) || 0 : 0;
  const r = J({ mode: paid ? 'paid' : 'open', ok: !paid || until > now, until, now, ttl: paid ? ttl : 86400 });
  const tail = '; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=';
  if (until > now && keyOk(env.PASS_KEY)) {
    const msg = `${dev}.${until}.${Math.min(until, now + ttl * 1000)}`;
    r.headers.append('Set-Cookie', `sp=${msg}.${await passSig(env, msg)}${tail}${Math.min(ttl, Math.ceil((until - now) / 1000))}`);
  } else if (paid) r.headers.append('Set-Cookie', `sp=${tail}0`);
  return r;
}
// /api/pass · /api/pass/redeem · 운영(/api/pass/codes · set · stat). 모르는 주소면 null(아래 후기 API가 예전처럼 답한다)
async function pass(req, env, url, path, dev, salt) {
  const db = env.DB, paid = env.PAYWALL === '1', now = Date.now(), get = req.method === 'GET', post = req.method === 'POST';
  const admin = (get && path === 'pass/stat') || (post && (path === 'pass/codes' || path === 'pass/set'));
  if (!admin && !(get && path === 'pass') && !(post && path === 'pass/redeem')) return null;
  // 운영 열쇠가 없거나 틀리면 없는 주소처럼 답한다
  if (admin && !(keyOk(env.ADMIN_KEY) && eqStr(req.headers.get('X-Admin') || '', env.ADMIN_KEY))) return J({ error: 'not-found' }, 404);
  if (path === 'pass' && !paid) return J({ mode: 'open', ok: true, until: 0, now, ttl: 86400 });   // 열어 둔 동안: D1도 쿠키도 없음
  if (!db) return J({ error: 'no-db' }, 503);
  if (!admin && paid && !keyOk(env.PASS_KEY)) return J({ error: 'no-key' }, 503);
  if (path === 'pass') return passReply(env, db, dev, now);
  if (path === 'pass/stat') return J(await db.prepare('SELECT COUNT(*) codes, COUNT(dev) used, COUNT(DISTINCT CASE WHEN until>? THEN dev END) active FROM pass_codes').bind(now).first());   // active = 지금 이용권이 있는 기기 수
  const origin = req.headers.get('Origin');
  if (origin && origin !== url.origin) return J({ error: 'origin' }, 403);
  if (!admin && !dev) return J({ error: 'dev' }, 400);
  if ((req.headers.get('Content-Type') || '').split(';')[0] !== 'application/json') return J({ error: 'type' }, 415);
  let b;
  try { b = JSON.parse((await req.text()).slice(0, 8000)); } catch { return J({ error: 'json' }, 400); }
  if (!b || typeof b !== 'object') b = {};
  if (path === 'pass/codes') {
    const days = +b.days, n = +b.n;
    if (!Number.isInteger(days) || days < 1 || days > 3660) return J({ error: 'days' }, 400);
    if (!Number.isInteger(n) || n < 1 || n > 200) return J({ error: 'n' }, 400);
    const { results } = await db.prepare('INSERT OR IGNORE INTO pass_codes(code,days,note,created) SELECT value,?1,?2,?3 FROM json_each(?4) RETURNING code')
      .bind(days, clean(b.note, 80), now, JSON.stringify(Array.from({ length: n }, newCode))).all();
    return J({ codes: results.map((x) => x.code) });
  }
  const code = passCode(b.code);
  if (!code) return J({ error: 'code' }, 400);   // 모양부터 틀린 코드: D1을 읽지 않는다
  if (path === 'pass/set') {
    // 이 코드가 주는 끝 시각을 바꾼다(끝내기·늘리기). 아직 아무도 쓰지 않은 코드에는 끝 시각이 없다
    const until = +b.until;
    if (!Number.isInteger(until) || until < 0 || until > 1e14) return J({ error: 'until' }, 400);
    const r = await db.prepare('UPDATE pass_codes SET until=?1,start=MIN(start,?1) WHERE code=?2 AND dev IS NOT NULL').bind(until, code).run();
    if (r.meta.changes) return J({ ok: true });
    return J({ error: (await db.prepare('SELECT 1 x FROM pass_codes WHERE code=?').bind(code).first()) ? 'unused' : 'code' }, 400);
  }
  // 코드 넣기. 맞히기 막기: 틀린 시도(pass_tries)를 기기·주소마다 10분에 묶는다(후기와 같은 한도)
  const ip = await H(salt, 'i' + (req.headers.get('CF-Connecting-IP') || '')), t = now - 600000;
  const n = await db.prepare('SELECT (SELECT COUNT(*) FROM pass_tries WHERE dev=?1 AND created>?3) d, (SELECT COUNT(*) FROM pass_tries WHERE ip=?2 AND created>?3) i').bind(dev, ip, t).first();
  if (n.d >= LIMIT || n.i >= LIMIT * 4) return J({ error: 'slow' }, 429);
  const miss = async (error, status) => {
    await db.prepare('INSERT INTO pass_tries(dev,ip,created) VALUES(?,?,?)').bind(dev, ip, now).run();
    if (Math.random() < 0.01) await db.prepare('DELETE FROM pass_tries WHERE created<?').bind(now - DAY).run();
    return J({ error }, status);
  };
  const top = 'MAX(?2,COALESCE((SELECT MAX(until) FROM pass_codes WHERE dev=?1),0))';   // 구간의 시작: 이 기기의 이용권이 남았으면 그 끝에 잇고, 아니면 지금
  for (let i = 0; ; i++) {   // 같은 코드를 여럿이 한꺼번에 넣으면 조건(dev·moves·until)이 어긋난다 → 다시 읽는다. 옮기기가 3번까지라 몇 번 안에 답이 정해진다
    if (i > 5) return J({ error: 'busy' }, 503);
    const c = await db.prepare('SELECT dev,start,until,moves FROM pass_codes WHERE code=?').bind(code).first();
    if (!c) return miss('code', 400);
    if (c.dev === dev) break;     // 이 기기가 이미 넣은 코드: 바뀌는 것 없음
    if (!c.dev) {                 // 처음 쓰는 코드
      const r = await db.prepare(`UPDATE pass_codes SET dev=?1,used=?2,start=${top},until=${top}+days*${DAY} WHERE code=?3 AND dev IS NULL`).bind(dev, now, code).run();
      if (r.meta.changes) break;
      continue;
    }
    // 다른 기기가 쓰던 코드: 이 코드에서 남은 시간만 이 기기로 옮긴다. 옛 기기에서 이 코드 뒤에 이어 둔 코드들은 그만큼 앞당긴다(옮겨서 시간이 늘지 않게)
    const left = c.until - Math.max(now, c.start);
    if (left <= 0) break;         // 다 쓴 코드: 옮길 시간이 없다
    if (c.moves >= MOVES) return miss('moved', 409);
    const r = await db.batch([
      db.prepare('UPDATE pass_codes SET start=start-?1,until=until-?1 WHERE dev=?2 AND code<>?3 AND start>=?4 AND EXISTS(SELECT 1 FROM pass_codes WHERE code=?3 AND dev=?2 AND moves=?5 AND until=?4)').bind(left, c.dev, code, c.until, c.moves),
      db.prepare(`UPDATE pass_codes SET dev=?1,moves=moves+1,start=${top},until=${top}+?3 WHERE code=?4 AND dev=?5 AND moves=?6 AND until=?7`).bind(dev, now, left, code, c.dev, c.moves, c.until),
    ]);
    if (r[1].meta.changes) break;
  }
  return passReply(env, db, dev, now);
}

async function api(req, env, url) {
  const db = env.DB, salt = env.SALT || '';
  const tok = req.headers.get('X-Dev') || '';
  const dev = /^[A-Za-z0-9-]{16,64}$/.test(tok) ? await H(salt, 'd' + tok) : '';
  const path = url.pathname.slice(5);
  if (path === 'pass' || path.startsWith('pass/')) { const r = await pass(req, env, url, path, dev, salt); if (r) return r; }
  if (!db) return J({ error: 'no-db' }, 503);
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
