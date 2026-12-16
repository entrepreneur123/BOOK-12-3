/* 오래된 문장 — 서비스 워커(시험용). 큰 책 앱의 '내려받기 → 비행기 모드에서도 읽기'를 웹에서 흉내 낸다.
   - 앱 껍데기(index.html·글꼴)는 'shell' 캐시: index.html은 네트워크 먼저(새 배포 반영), 끊기거나 3초 넘게 느리면 캐시.
     앱 틀이 부르는 책 목록(.js)·글꼴도 함께 둔다(fillShell): 연결 없이 앱을 새로 켜도 서게(12-16).
   - 책 내려받기: 페이지가 postMessage({type:'download', id})를 보내면 /api/books/<id> 목록대로 모든 파일을 /f/<열쇠>에서 받아
     내용 해시(열쇠 앞 32자 = sha256)를 확인한 뒤 원래 경로(img/…·music/…·book-*.js)로 'books' 캐시에 넣는다. 진행은 {type:'progress'}로 알린다.
     12-16 저녁(내려받아야 읽기): 글·그림(음악이 아닌 파일)을 먼저 다 받으면 그 책은 읽을 수 있다 → 기록에 part:1(음악이 남음)을 달아 두고 {type:'core'}를 알린 뒤
     음악을 이어 받는다. {core:true}로 부르면(모바일 데이터) 글·그림까지만 받고 끝낸다. 'list'는 그런 책을 core:true로 알린다.
   - 지우기: {type:'remove', id} — 다른 내려받은 책도 쓰는 파일(같은 음악 등)은 남긴다.
   - 음악은 Range 요청으로 오므로 캐시의 파일에서 206 조각을 잘라 준다(오프라인 재생·건너뛰기).
   - 내려받지 않은 그림·글꼴은 네트워크 먼저(브라우저 HTTP 캐시를 거침) → 끊기면 'rt'·'shell' 캐시(음악 제외, 최근 300개).
     같은 이름으로 내용이 바뀌는 파일(글꼴 서브셋·다시 그린 그림)이 옛것으로 남지 않게 캐시를 먼저 보지 않는다.
   - /f/<열쇠>(내용 주소: 카탈로그·책 데이터)는 영원히 같은 내용이라 캐시 먼저. .js는 'shell'에 최근 8개만 둬 끊겨도 앱이 열린다.
   - 같은 책을 새 판으로 다시 받으면(바뀐 파일만 받음) 새 판에 없는 옛 파일은 지운다(다른 내려받은 책이 쓰면 남김).
   12-14: 앱(서재의 ‘내려받기’)에 붙임.
   - 받는 중에는 '__part/<id>' 기록을 둔다(받다 만 파일의 주인). 끊기거나 워커가 꺼져도 기록이 남아 다시 받으면 이어 받고(받은 파일은 건너뜀),
     'list'가 그 책을 part로 알려 주면 앱이 이어 받거나 'drop'으로 치운다(반쯤 받은 파일이 주인 없이 남지 않게). 같은 책의 받기·지우기는 차례로 한다. */
const SHELL = 'shell-v1', BOOKS = 'books-v1', RT = 'rt-v1', META = 'meta-v1';
const scope = new URL(self.registration.scope);
const abs = (p) => new URL(p, scope).href;

/* 앱 틀이 부르는 것(책 목록 .js · 글꼴)을 'shell'에 채운다. 처음 켠 날에는 이 워커가 자리 잡기 전에 페이지가 그것들을 받아 가 캐시에 없다 →
   그 채로 연결 없이 앱을 새로 켜면 틀(index.html)만 있고 책 목록이 없어 앱이 서지 못했다(12-16 운영 점검에서 찾음).
   fonts: 0 = 책 목록만(설치할 때·앱 틀이 바뀔 때) · 1 = 글꼴은 브라우저가 이미 가진 것만(모바일 데이터: 새로 받지 않는다) · 2 = 글꼴 모두(책을 받을 때)
   이미 둔 것은 건너뛴다. 하나가 실패해도 나머지는 채운다. 돌려주는 값 = 새로 둔 개수 */
async function fillShell(fonts) {
  const s = await caches.open(SHELL), home = await s.match(abs('./'));
  if (!home) return 0;
  const html = await home.text(), js = [], ft = [];
  const add = (a, p) => { try { const u = new URL(p, scope); if (u.origin === scope.origin && !a.includes(u.href)) a.push(u.href); } catch (err) {} };
  for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) add(js, m[1]);
  if (fonts) for (const m of html.matchAll(/url\(\s*["']?([^"')\s]+\.woff2)["']?\s*\)/g)) add(ft, m[1]);
  let n = 0;
  // 여섯 개씩 받아 둔다. 돌려주는 값 = 이번에 두지 못한 주소들
  const pool = async (list, opt) => {
    let k = 0; const left = [];
    const one = async () => {
      while (k < list.length) {
        const u = list[k++];
        try {
          if (await s.match(u)) continue;
          const r = await fetch(u, opt);
          if (r.status === 200) { await s.put(u, r); n++; } else left.push(u);
        } catch (err) { left.push(u); }
      }
    };
    await Promise.all(Array.from({ length: 6 }, one));
    return left;
  };
  await pool(js, {});
  if (ft.length) {
    // ① 브라우저가 이미 가진 글꼴(앱이 방금 쓴 것)부터: 네트워크를 쓰지 않는다 ② 나머지는 책을 받을 때만(fonts 2), 본문·원문 글꼴 먼저(화면 글꼴 Pretendard는 조각이 많아 뒤에)
    const left = await pool(ft, { cache: 'only-if-cached', mode: 'same-origin' });
    if (fonts === 2) await pool(left.sort((x, y) => /pretendard/i.test(x) - /pretendard/i.test(y)), {});
  }
  return n;
}

self.addEventListener('install', (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(['./'].map(abs))).catch(() => {}).then(() => fillShell(0)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

const BOOK = (id) => abs(`__books/${id}.json`), PART = (id) => abs(`__part/${id}.json`);
const running = new Set();   // 이 워커가 지금 받는 책(워커가 새로 뜨면 비어 있다)
const halt = new Set();      // 앱이 멈추라고 한 책(받는 중에 모바일 데이터로 바뀜 등): 받던 파일까지만 하고 멈춘다. 받은 파일은 남아 다음에 이어 받는다
const aborts = new Map();    // 받는 책 → 그 일의 AbortController(같은 책을 새로 청하면 받던 일을 바로 끊고 새 청으로 잇는다)

async function download(id, port, lite, coreOnly, hold) {
  const say = (m) => port ? port.postMessage(m) : null;
  running.add(id);   // 기록을 쓰기 전에: 그 사이 'list'가 이 책을 받다 만 것(part)으로 알리지 않게
  halt.delete(id);
  const ac = new AbortController(); aborts.set(id, ac);
  try {
    const res = await fetch(abs(`api/books/${id}`), { cache: 'no-store', signal: ac.signal });
    if (!res.ok) {
      // 403이고 본문이 {error:'pass'}일 때만 이용권 탓(서버가 책 글을 내주지 않는다). 다른 403(방화벽 등)을 이용권 안내로 잘못 알리지 않는다
      let pass = false;
      if (res.status === 403) try { pass = (await res.json()).error === 'pass'; } catch (_) {}
      throw new Error(pass ? 'pass' : '목록 ' + res.status);
    }
    const man = await res.json();
    const cache = await caches.open(BOOKS), meta = await caches.open(META);
    await meta.put(PART(id), new Response(JSON.stringify({ id, data: man.data, files: man.files })));
    return await fetchAll(id, man, cache, meta, say, lite, coreOnly, ac.signal, hold);
  } catch (err) { throw halt.has(id) ? new Error('stopped') : err; }
  finally { running.delete(id); halt.delete(id); if (aborts.get(id) === ac) aborts.delete(id); }
}

async function fetchAll(id, man, cache, meta, say, lite, coreOnly, signal, hold) {
  const list = Object.entries(man.files);
  const isMusic = (p) => p.startsWith('music/');
  const sum = (l) => l.reduce((s, [, f]) => s + f[1], 0);
  const core = list.filter(([p]) => !isMusic(p)), music = list.filter(([p]) => isMusic(p));
  const total = sum(list), ctotal = sum(core);
  let done = 0, got = 0, skipped = 0, fail = null, queue = [];
  const tell = () => say({ type: 'progress', id, done, total, ctotal });
  async function one() {
    for (;;) {
      if (fail) return;
      if (halt.has(id)) { fail = new Error('stopped'); return; }
      const it = queue.shift(); if (!it) return;
      try {
      const [path, [key, size, url]] = it;
      const have = await cache.match(abs(path));
      if (have && have.headers.get('ETag') === `"${key.slice(2, 34)}"`) { skipped++; done += size; tell(); continue; }
      const r = await fetch(abs(url ? url.replace(/^\//, '') : key), { cache: 'no-store', signal });
      if (!r.ok) throw new Error(path + ' ' + r.status);
      const buf = await r.arrayBuffer();
      if (buf.byteLength !== size || hex(await crypto.subtle.digest('SHA-256', buf)).slice(0, 32) !== key.slice(2, 34)) throw new Error('내용이 달라요: ' + path);
      const h = new Headers(r.headers); h.delete('X-Src');
      await cache.put(abs(path), new Response(buf, { status: 200, headers: h }));
      got++; done += size; tell();
      } catch (err) { fail = fail || err; return; }
    }
  }
  // 동시에 넷(읽는 동안 조용히 담을 때는 둘: 읽고 있는 장의 그림·음악이 밀리지 않게). 하나가 실패하면 나머지도 받던 파일까지만 하고 멈춘다
  const run = async (items) => { queue = items.slice(); await Promise.all(lite ? [one(), one()] : [one(), one(), one(), one()]); if (fail) throw fail; };
  /* 기록 남기기. part = 음악이 아직 남았는가(글·그림은 다 있어 읽을 수 있다). 받다 만 기록(__part)은 다 받았을 때만 지운다 */
  const commit = async (part) => {
    // 책 데이터는 앱이 내용 주소(/f/<열쇠>)로 부르므로 그 주소로도 담는다(끊긴 채로 책을 열 수 있게)
    const dk = man.files[man.data] && man.files[man.data][0];
    if (dk) { const d = await cache.match(abs(man.data)); if (d) await cache.put(abs(dk), d); }
    const prev = await meta.match(BOOK(id));
    await meta.put(BOOK(id), new Response(JSON.stringify({ id, ver: man.ver, data: man.data, files: man.files, at: Date.now(), ...(part ? { part: 1 } : {}) })));
    if (!part) await meta.delete(PART(id));
    if (prev) {   // 새 판에 없는 옛 파일 지우기
      const old = await prev.json();
      if (old.ver !== man.ver) { const keep = await usedPaths([]); for (const u of fileUrls(old)) if (!keep.has(u)) await cache.delete(u); }
    }
  };
  const out = (o) => ({ id, ver: man.ver, files: list.length, bytes: total, fetched: got, skipped, ...o });
  await run(core);   // ① 글·그림: 여기까지 받으면 읽을 수 있다
  if (hold) hold(fillShell(lite ? 1 : 2).catch(() => 0));   // 받은 책을 연결 없이 앱을 새로 켜서도 읽게: 앱 틀의 책 목록·글꼴도 기기에 둔다(책 받기와 따로 — 기다리게 하지 않고, 실패해도 책은 그대로)
  if (!music.length) { await commit(false); return out({}); }
  await commit(true);
  say({ type: 'core', id, ver: man.ver });
  if (coreOnly) return out({ core: true });
  await run(music);  // ② 음악
  await commit(false);
  return out({});
}

/* 내려받은 책 하나가 캐시에 둔 주소들: 원래 경로들 + 책 데이터의 내용 주소 */
const fileUrls = (o) => [...Object.keys(o.files).map(abs), ...(o.data && o.files[o.data] ? [abs(o.files[o.data][0])] : [])];
const isBook = (u) => u.startsWith(abs('__books/')), isPart = (u) => u.startsWith(abs('__part/'));
/* 기록(다 받은 책·받다 만 책)들이 쓰는 주소. skip = 빼고 셀 기록 주소들 */
async function usedPaths(skip) {
  const meta = await caches.open(META), keep = new Set();
  for (const req of await meta.keys()) {
    if (skip.includes(req.url)) continue;
    fileUrls(await (await meta.match(req)).json()).forEach((u) => keep.add(u));
  }
  return keep;
}
/* 받다 만 기록 치우기: 그 판의 파일 가운데 다른 기록이 쓰지 않는 것을 지운다(같은 책의 옛 판을 다 받아 두었으면 그 파일은 남는다) */
async function dropPart(id) {
  const meta = await caches.open(META), cache = await caches.open(BOOKS), part = await meta.match(PART(id));
  if (!part) return 0;
  const keep = await usedPaths([PART(id)]);
  let n = 0;
  for (const u of fileUrls(await part.json())) if (!keep.has(u) && (await cache.delete(u))) n++;
  await meta.delete(PART(id));
  return n;
}

async function remove(id) {
  const meta = await caches.open(META), cache = await caches.open(BOOKS);
  const dropped = await dropPart(id);
  const mine = await meta.match(BOOK(id));
  if (!mine) return { id, removed: dropped };
  const keep = await usedPaths([BOOK(id)]);
  let removed = 0;
  for (const u of fileUrls(await mine.json())) if (!keep.has(u) && (await cache.delete(u))) removed++;
  await meta.delete(BOOK(id));
  return { id, removed, kept: keep.size };
}

async function listDownloaded() {
  const meta = await caches.open(META), out = [];
  for (const req of await meta.keys()) {
    const part = isPart(req.url);
    if (!part && !isBook(req.url)) continue;
    const o = await (await meta.match(req)).json();
    if (part) { if (!running.has(o.id)) out.push({ id: o.id, part: true }); continue; }   // 받다 만 책: 앱이 이어 받거나 drop
    out.push({ id: o.id, ver: o.ver, files: Object.keys(o.files).length, ...(o.part ? { core: true } : {}) });   // core: 글·그림만 있음(음악이 남음)
  }
  return out;
}

/* 같은 책의 일은 차례로(받는 중에 지우기가 끼어들어 반쯤 지워진 책이 ‘내려받음’으로 남지 않게) */
const locks = new Map();
function lock(id, fn) {
  const p = (locks.get(id) || Promise.resolve()).catch(() => {}).then(fn);
  locks.set(id, p); p.finally(() => { if (locks.get(id) === p) locks.delete(id); }).catch(() => {});
  return p;
}

self.addEventListener('message', (e) => {
  const d = e.data || {}, port = e.ports && e.ports[0];
  /* 같은 책을 다시 청하면(받는 중에 앱을 새로 고침 → 다시 ‘읽기’) 받던 일을 바로 끊는다: 앞의 일이 음악까지 다 받기를 기다리지 않고,
     새 청이 받은 파일은 건너뛰며 이어 받아 글·그림이 다 있으면 곧바로 알린다. 끊긴 일은 'stopped'로 끝난다 */
  if (d.type === 'download' && running.has(d.id)) { halt.add(d.id); const a = aborts.get(d.id); if (a) a.abort(); }
  const job = d.type === 'download' ? lock(d.id, () => download(d.id, port, d.lite, d.core, (p) => { try { e.waitUntil(p); } catch (err) {} })) : d.type === 'remove' ? lock(d.id, () => remove(d.id))
    : d.type === 'drop' ? lock(d.id, () => running.has(d.id) ? 0 : dropPart(d.id)) : d.type === 'list' ? listDownloaded()
    : d.type === 'stop' ? Promise.resolve(running.has(d.id) ? (halt.add(d.id), 1) : 0)   // stop은 차례를 기다리지 않는다(받는 일이 끝나기를 기다리면 뜻이 없다)
    : d.type === 'ver' ? Promise.resolve(2) : null;   // ver: 이 워커가 아는 내려받기 방식(2 = 글·그림 먼저, 음악은 뒤에). 옛 워커는 답하지 않는다
  if (!job) return;
  const hb = port && setInterval(() => port.postMessage({ type: 'alive' }), 2e4);   // 큰 파일 하나를 오래 받거나 차례를 기다려도 앱이 워커가 살아 있음을 안다
  e.waitUntil(job.then((r) => port && port.postMessage({ type: 'done', result: r }), (err) => port && port.postMessage({ type: 'error', error: String(err && err.message || err) }))
    .finally(() => clearInterval(hb)));
});

// 캐시에 있는 전체 파일에서 Range 조각을 잘라 206으로
async function ranged(req, full) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
  if (!m) return full;   // 읽기 전에 돌려준다(읽은 몸통은 다시 못 쓴다)
  const buf = await full.arrayBuffer(), size = buf.byteLength;
  let a, b;
  if (m[1] === '') { a = Math.max(0, size - +m[2]); b = size - 1; } else { a = +m[1]; b = m[2] === '' ? size - 1 : Math.min(+m[2], size - 1); }
  if (a >= size || a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  const h = new Headers(full.headers);
  h.set('Content-Range', `bytes ${a}-${b}/${size}`); h.set('Content-Length', String(b - a + 1));
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}

// 임시 보관(rt)은 300개까지: 워커가 깨어난 뒤 첫 저장 때와 그 뒤 25번마다 오래된 것부터 지운다.
// (12-16: 예전에는 25번째마다만 지웠는데, 세는 수가 워커가 잠들 때마다 0으로 돌아가 조금씩 읽으면 영영 지워지지 않을 수 있었다 → 많아야 324개가 되게)
let rtCount = 0;
async function trimRT() {
  if (rtCount++ % 25) return;
  const c = await caches.open(RT), ks = await c.keys();
  for (const k of ks.slice(0, Math.max(0, ks.length - 300))) await c.delete(k);
}

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== scope.origin) return;
  const path = url.pathname.slice(scope.pathname.length);
  if (path.startsWith('api/') || path === 'sw.js') return;   // 목록·후기는 늘 네트워크
  if (req.mode === 'navigate' || path === '' || path === 'index.html') {
    // 네트워크 먼저(새 배포 반영). 다만 저장해 둔 앱 틀이 있으면 3초까지만 기다린다: 연결이 붙은 듯 느릴 때 앱이 흰 화면에 서 있지 않게
    // (그때도 네트워크 응답은 끝까지 받아 다음 실행을 위해 저장한다)
    const net = fetch(req);
    // 앱 틀로 저장하는 것은 진짜 앱 문서뿐(주소창에 그림 주소를 쳐서 연 것 같은 다른 문서를 앱 틀 자리에 넣지 않는다)
    const isShell = (path === '' || path === 'index.html');
    e.waitUntil(net.then((r) => { if (!r.ok || !isShell || !/text\/html/i.test(r.headers.get('Content-Type') || '')) return null; const c = r.clone(); return caches.open(SHELL).then((s) => s.put(abs('./'), c)).then(() => fillShell(0)); }).catch(() => {}));   // 새 앱 틀을 두면 그 틀이 부르는 책 목록도 함께(늦게 온 새 틀만 저장되고 목록은 옛것인 채 끊기지 않게)
    e.respondWith((async () => {
      const kept = await caches.match(abs('./'), { cacheName: SHELL });
      const none = () => new Response('오프라인이에요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      if (!kept) return net.catch(none);
      let t;
      const late = new Promise((ok) => { t = setTimeout(() => ok(null), 3000); });
      try { return (await Promise.race([net, late])) || kept; } catch (err) { return kept; } finally { clearTimeout(t); }
    })());
    return;
  }
  if (path.startsWith('f/')) {   // 내용 주소: 바뀌지 않으니 캐시 먼저
    if (req.headers.has('Range')) return;
    e.respondWith((async () => {
      const hit = (await caches.match(req.url, { cacheName: BOOKS })) || (await caches.match(req.url, { cacheName: SHELL }));
      if (hit) return hit;
      const r = await fetch(req);
      if (r.status === 200 && /\.js$/.test(path)) {
        const c = r.clone();
        e.waitUntil(caches.open(SHELL).then(async (s) => {
          await s.put(req.url, c);
          // 최근 8개만 두되, 저장된 앱 껍데기(index.html)가 부르는 파일(카탈로그)은 지우지 않는다: 끊긴 채로 앱을 열 수 있게
          const home = await s.match(abs('./')), html = home ? await home.text() : '';
          const ks = (await s.keys()).filter((k) => { const p = new URL(k.url).pathname; return p.includes('/f/') && !html.includes(p.slice(scope.pathname.length)); });
          for (const k of ks.slice(0, Math.max(0, ks.length - 8))) await s.delete(k);
        }));
      }
      return r;
    })());
    return;
  }
  e.respondWith((async () => {
    const own = await caches.match(req.url, { cacheName: BOOKS });   // 내려받은 책: 기기에 있는 것
    if (own) return req.headers.has('Range') ? ranged(req, own) : own;
    try {
      const r = await fetch(req);
      if (r.status === 200 && !path.startsWith('music/')) {
        const c = r.clone();
        e.waitUntil(caches.open(/^fonts\//.test(path) ? SHELL : RT).then((x) => x.put(req.url, c)).then(trimRT));
      }
      return r;
    } catch (err) {
      const hit = (await caches.match(req.url, { cacheName: RT })) || (await caches.match(req.url, { cacheName: SHELL }));
      if (hit) return hit;
      throw err;
    }
  })());
});
