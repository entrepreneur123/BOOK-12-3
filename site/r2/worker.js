// 오래된 문장 — R2 판 서버(시험용, 운영은 아직 site/server.js + D1).
// 큰 책 앱들의 방식: 파일은 객체 저장소(R2)에 '내용 주소'(f/<해시>.<확장자>)로 한 번만 두고, 책마다 버전 목록(books/<id>/<ver>.json),
// 배포마다 카탈로그(releases/<rel>.json), 지금 배포를 가리키는 current.json 하나. 되돌리기 = current.json만 바꾸기.
// 앱(또는 서비스 워커)은 /api/books/<id>로 목록을 받아 /f/<열쇠>를 받는다: 영원히 안 바뀌므로 1년 immutable 캐시.
// 지금 앱처럼 상대 경로(img/…)로 부르면 paths/<rel>.json 색인으로 찾아 준다(옮겨 가는 동안의 호환).
// 유료 책 대비: SIGN_KEY가 있으면 /f/는 서명된 짧은 수명 주소만 받는다(?e=만료초&s=서명). 나라 제한은 운영과 같다(ALLOW, 기본 KR).
// 이용권 관문(12-16, 월정액 대비): PAYWALL='1'이면 책 본문을 내주는 요청 — 책 목록(/api/books/<id>) · 책 데이터(/f/<열쇠>.js, book-<id>.js) — 은
// 서명된 쿠키 sp(site/api.js의 passOk, D1 읽기 없음)가 있어야 하고, 없으면 403 {error:'pass'}. 카탈로그·index.html·글꼴·그림·음악은 그대로 열려 있다(둘러보기).
// PAYWALL이 없으면(기본) 아래 관문 코드는 아무것도 하지 않는다.
// 바인딩: BOOKS(R2). 후기 API(site/api.js + D1)는 운영 그대로 붙인다(deploy 때 이어 붙임).

const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'";
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json; charset=utf-8', css: 'text/css; charset=utf-8',
  webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2', woff: 'font/woff', mp4: 'audio/mp4', m4a: 'audio/mp4', mp3: 'audio/mpeg', txt: 'text/plain; charset=utf-8' };
const IMMUTABLE = 'public, max-age=31536000, immutable';
const HELD = 'private, no-store';   // 이용권이 있어야 받는 답: 브라우저·중간 캐시에 남지 않게(끝난 뒤 캐시에서 꺼내 읽지 못하게). 엣지 캐시에도 넣지 않는다
const BLOCKED = '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>셈페르</title>'
  + '<body style="margin:0;font:16px/1.7 system-ui,sans-serif"><main style="max-width:30em;margin:22vh auto 0;padding:0 24px"><h1 style="font-size:20px">셈페르</h1>'
  + '<p>죄송합니다. 이 서비스는 지금 대한민국에서만 이용할 수 있어요. 책마다 저작권 보호 기간이 나라에 따라 달라서, 다른 나라에서는 아직 열어 두지 않았습니다.</p></main></body></html>';

const enc = new TextEncoder();
const text = (s, status, extra = {}) => new Response(s, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });
const json = (o, status = 200, cc = 'no-store') => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': TYPES.json, 'Cache-Control': cc, 'X-Content-Type-Options': 'nosniff' } });

// 같은 격리(isolate) 안에서는 작은 목록을 잠깐 기억해 R2 읽기(유료 단위: Class B)를 아낀다
const memo = new Map();
async function getJSON(env, key, ttl) {
  const now = Date.now(), m = memo.get(key);
  if (m && (ttl < 0 || now - m.t < ttl)) return m.v;
  const o = await env.BOOKS.get(key);
  const v = o ? await o.json() : null;
  if (memo.size > 64) memo.clear();
  memo.set(key, { v, t: now });
  return v;
}
const curTTL = (env) => (env.CUR_TTL != null ? +env.CUR_TTL : 30000);   // current.json은 30초마다 다시 본다(배포·되돌리기 반영)
const current = async (env) => (await getJSON(env, env.CURRENT || 'current.json', curTTL(env)))?.rel;   // 미리보기(--qa)는 CURRENT=current-qa.json
const release = (env, rel) => getJSON(env, `releases/${rel}.json`, -1);   // 배포·책 목록·색인은 이름에 버전이 있어 바뀌지 않는다
const paths = (env, rel) => getJSON(env, `paths/${rel}.json`, -1);

// 서명: HMAC-SHA256(SIGN_KEY, "<열쇠>:<만료초>") → base64url
async function hmac(env, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SIGN_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const s = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
  return btoa(String.fromCharCode(...s)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
async function signed(env, key, ttlSec = 3600) {
  const e = Math.floor(Date.now() / 1000) + ttlSec;
  return `/${key}?e=${e}&s=${await hmac(env, `${key}:${e}`)}`;
}
async function verify(env, key, url) {
  const e = +url.searchParams.get('e'), s = url.searchParams.get('s') || '';
  if (!e || e < Date.now() / 1000) return false;
  return same(s, await hmac(env, `${key}:${e}`));
}

// 이용권 관문이 가리는 것. 책 데이터 = 경로 book-<id>.js(build_packages.py가 index.html의 <script src="book-…">에서 고른 파일)
const isBookData = (path) => /^book-[\w-]+\.js$/.test(path);
// 지금 배포에서 이용권 없이 열려 있는 .js(책 데이터가 아닌 것 = 카탈로그)의 내용 주소들. paths 색인에서 뽑아 배포가 바뀔 때만 다시 만든다
let OPEN = { rel: '', keys: new Set() };
async function openJS(env) {
  const rel = await current(env);
  if (rel && OPEN.rel !== rel) {
    const map = await paths(env, rel);
    if (map) OPEN = { rel, keys: new Set(Object.entries(map).filter(([p]) => p.endsWith('.js') && !isBookData(p)).map(([, e]) => e[0])) };
  }
  return OPEN.keys;
}
// 지금 배포의 색인에 없는 .js는 잠그되, 지난 배포의 카탈로그만은 열어 둔다(배포가 바뀌는 30초 사이·저장해 둔 옛 앱 틀이 부른다: 잠그면 홈이 빈다).
// 내용 주소만으로는 알 수 없어 첫머리(build_packages.py가 카탈로그에 쓰는 주석)로 가린다. 책 파일은 '/* 『제목』 원고 데이터'로 시작한다
const CATALOG = /^\/\*[^\n]*카탈로그\(build_packages\.py/;
const sniffed = new Map();
async function oldCatalog(env, key) {
  if (sniffed.has(key)) return sniffed.get(key);
  const o = await env.BOOKS.get(key, { range: { offset: 0, length: 96 } });
  const v = !!o && CATALOG.test(await o.text());
  if (sniffed.size > 256) sniffed.clear();
  sniffed.set(key, v);
  return v;
}

function headers(ext, hash, cc) {
  const h = new Headers({ 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes',
    'Referrer-Policy': 'strict-origin-when-cross-origin', ETag: `"${hash}"`, 'Cache-Control': cc });
  if (ext === 'html') { h.set('Content-Security-Policy', CSP); h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()'); }
  return h;
}

// R2 객체 하나를 내준다: 304 · Range(206/416) · HEAD · 엣지 캐시(Range 아닌 GET만)
async function serveObject(req, env, ctx, key, size, cc, cacheKey) {
  const ext = key.split('.').pop().toLowerCase(), hash = key.slice(2, 34);
  const h = headers(ext, hash, cc);
  const inm = req.headers.get('If-None-Match');
  if (inm && inm.split(',').some((t) => t.trim().replace(/^W\//, '') === `"${hash}"`)) return new Response(null, { status: 304, headers: h });
  const rg = /^bytes=(\d*)-(\d*)$/.exec((req.headers.get('Range') || '').trim());
  if (rg && size > 0) {
    let a, b;
    if (rg[1] === '') { if (rg[2] === '') return text('range', 416); a = Math.max(0, size - +rg[2]); b = size - 1; }
    else { a = +rg[1]; b = rg[2] === '' ? size - 1 : Math.min(+rg[2], size - 1); }
    if (a >= size || a > b) { h.set('Content-Range', `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
    h.set('Content-Range', `bytes ${a}-${b}/${size}`); h.set('Content-Length', String(b - a + 1));
    if (req.method === 'HEAD') return new Response(null, { status: 206, headers: h });
    const o = await env.BOOKS.get(key, { range: { offset: a, length: b - a + 1 } });
    if (!o) return null;
    h.set('X-Src', 'r2');
    return new Response(o.body, { status: 206, headers: h });
  }
  if (size != null) h.set('Content-Length', String(size));
  if (req.method === 'HEAD') return new Response(null, { status: 200, headers: h });
  const cache = cacheKey && typeof caches !== 'undefined' ? caches.default : null;
  if (cache) {
    const hit = await cache.match(cacheKey);
    // 캐시 열쇠는 내용 주소라 여러 경로(index.html·/f/…)가 같은 본문을 나눠 쓴다 → 머리(Cache-Control·CSP)는 캐시 것을 쓰지 않고 이 경로의 것으로
    if (hit) { h.set('X-Src', 'cache'); return new Response(hit.body, { status: 200, headers: h }); }
  }
  const o = await env.BOOKS.get(key);
  if (!o) return null;
  h.set('Content-Length', String(o.size));
  h.set('X-Src', 'r2');
  const res = new Response(o.body, { status: 200, headers: h });
  if (cache) { ctx.waitUntil(cache.put(cacheKey, res.clone())); }
  return res;
}

async function handle(req, env, ctx, url, qa) {
  const p = url.pathname;
  // 이용권 관문: 점검 열쇠(X-QA-Key)는 건너뛴다. 관문 코드(api.js)가 붙지 않은 채 PAYWALL만 켜지면 잠근 채로 둔다
  const paid = env.PAYWALL === '1';
  const locked = async () => !qa && !(typeof passOk === 'function' && (await passOk(req, env)));
  const deny = () => json({ error: 'pass' }, 403);
  // ① 내용 주소 파일
  let m = /^\/(f\/[0-9a-f]{32}\.[a-z0-9]+)$/.exec(p);
  if (m) {
    const key = m[1];
    if (env.SIGN_KEY && !(await verify(env, key, url))) return text('서명이 없거나 지났어요.', 403);
    // 이용권 관문: 지금 배포의 열린 .js(카탈로그)가 아닌 .js는 책 데이터로 본다(지난 배포의 책 데이터도 잠긴다). 캐시를 보기 전에 가린다
    let held = false;
    if (paid && key.endsWith('.js') && !(await openJS(env)).has(key)) {
      if (!(await locked())) held = true;
      else if (!(await oldCatalog(env, key))) return deny();
    }
    // R2 읽기(Class B)를 아낀다: 304는 열쇠 속 해시로 바로, Range 없는 GET은 엣지 캐시를 먼저 본 뒤에만 R2로
    const ck = held ? null : new Request(url.origin + '/' + key);
    if (ck && !req.headers.has('Range') && !req.headers.has('If-None-Match') && req.method === 'GET' && typeof caches !== 'undefined') {
      const hit = await caches.default.match(ck);
      if (hit) { const h = headers(key.split('.').pop(), key.slice(2, 34), IMMUTABLE); h.set('X-Src', 'cache'); return new Response(hit.body, { status: 200, headers: h }); }
    }
    let size = null;
    if (req.headers.has('Range') || req.method === 'HEAD') {
      const head = await env.BOOKS.head(key);
      if (!head) return text('찾는 쪽이 없어요.', 404);
      size = head.size;
    }
    return (await serveObject(req, env, ctx, key, size, held ? HELD : IMMUTABLE, ck)) || text('찾는 쪽이 없어요.', 404);
  }
  // ② API: 카탈로그 · 책 목록
  if (p === '/api/release' || p === '/api/catalog') {
    const rel = await current(env); const r = rel && (await release(env, rel));
    if (!r) return json({ error: 'release' }, 503);
    return json(r, 200, 'private, max-age=60');
  }
  m = /^\/api\/books\/([\w-]+)$/.exec(p);
  if (m) {
    if (paid && (await locked())) return deny();   // 이용권 관문: 내려받기(서비스 워커)가 받는 책 파일 목록
    const rel = await current(env); const r = rel && (await release(env, rel));
    const b = r && r.books.find((x) => x.id === m[1]);
    if (!b) return json({ error: 'book' }, 404);
    const ver = url.searchParams.get('ver') || b.ver;
    if (!/^[0-9a-f]{12}$/.test(ver)) return json({ error: 'ver' }, 400);
    const man = await getJSON(env, `books/${b.id}/${ver}.json`, -1);
    if (!man) return json({ error: 'ver' }, 404);
    if (env.SIGN_KEY) {
      const files = {};
      for (const [path, [key, size]] of Object.entries(man.files)) files[path] = [key, size, await signed(env, key)];
      return json({ ...man, files, signedUntil: Math.floor(Date.now() / 1000) + 3600 }, 200, 'private, no-store');
    }
    return json(man, 200, paid ? HELD : ver === b.ver ? 'private, max-age=60' : 'private, max-age=31536000, immutable');
  }
  if (p.startsWith('/api/')) return null;   // 후기 API 등은 운영 코드가 맡는다
  // ③ 서비스 워커(앱 껍데기와 같은 곳에서 내준다)
  if (p === '/sw.js') {
    const o = await env.BOOKS.get('sw.js');
    if (!o) return text('없음', 404);
    return new Response(o.body, { headers: { 'Content-Type': TYPES.js, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' } });
  }
  // ④ 지금 앱의 상대 경로(img/… · music/… · book-*.js · index.html)
  let path;
  try { path = decodeURIComponent(p).replace(/^\/+/, ''); } catch { path = ''; }
  if (path === '' || path === 'index') path = 'index.html';
  const held = paid && isBookData(path);   // 이용권 관문: 책 데이터를 옛 경로로 부를 때
  if (held && (await locked())) return deny();
  const rel = await current(env); const map = rel && (await paths(env, rel));
  const e = map && map[path];
  if (!e) return text('찾는 쪽이 없어요.', 404);
  const [key, size] = e;
  if (env.SIGN_KEY && /^music\//.test(path)) return text('서명된 주소로만 받을 수 있어요.', 403);   // 유료 책을 흉내 낼 때: 음악은 /f/ 서명 주소로만
  const cc = held ? HELD : path === 'index.html' ? 'private, no-cache'
    : /^(img|music|fonts)\//.test(path) ? 'public, max-age=86400, stale-while-revalidate=604800'
    : 'private, max-age=300, must-revalidate';
  // 경로는 배포마다 내용이 바뀔 수 있으니 엣지 캐시 열쇠는 경로가 아니라 내용 주소로 둔다(옛 내용이 섞이지 않음)
  return serveObject(req, env, ctx, key, size, cc, held ? null : new Request(url.origin + '/' + key));
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const allow = new Set(String(env.ALLOW || 'KR').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean));
    const country = (req.cf && req.cf.country) || '';
    // 점검 열쇠: 배포 스크립트가 만든 비밀값 QA_KEY를 머리(X-QA-Key)에 실은 요청만 나라 제한을 건너뛴다(해외에 있는 작업 환경에서 운영 점검)
    const qa = !!env.QA_KEY && env.QA_KEY.length >= 32 && same(req.headers.get('X-QA-Key') || '', env.QA_KEY);
    if (!qa && !allow.has('*') && !allow.has(country)) {
      return url.pathname.startsWith('/api/') || url.pathname.startsWith('/f/')
        ? json({ error: 'region' }, 451)
        : new Response(BLOCKED, { status: 451, headers: { 'Content-Type': TYPES.html, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
    }
    if (url.pathname.startsWith('/api/')) {
      // 후기 API가 받는 책 = 지금 배포(current)의 책들. 서버를 다시 올리지 않고 배포만 바꿔도(12-12부터) 새 책이 바로 들어오게 배포가 바뀔 때마다 다시 만든다(목록은 memo로 R2 읽기 없음)
      try { const rel = await current(env); if (rel && globalThis.BOOK_IDS_REL !== rel) { const r = await release(env, rel); if (r) { globalThis.BOOK_IDS = new Set(r.books.map((b) => b.id)); globalThis.BOOK_IDS_REL = rel; } } } catch {}
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return url.pathname.startsWith('/api/') && typeof api === 'function' ? api(req, env, url) : text('method', 405, { Allow: 'GET, HEAD' });
    }
    try {
      const r = await handle(req, env, ctx, url, qa);
      if (r) return r;
      if (typeof api === 'function') return await api(req, env, url);
      return json({ error: 'not found' }, 404);
    } catch (e) {
      return text('잠시 뒤 다시 시도해 주세요.', 503, { 'Retry-After': '5' });
    }
  },
};
