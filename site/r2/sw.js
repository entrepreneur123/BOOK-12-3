/* 오래된 문장 — 서비스 워커(시험용). 큰 책 앱의 '내려받기 → 비행기 모드에서도 읽기'를 웹에서 흉내 낸다.
   - 앱 껍데기(index.html·글꼴)는 'shell' 캐시: index.html은 네트워크 먼저(새 배포 반영), 끊기면 캐시.
   - 책 내려받기: 페이지가 postMessage({type:'download', id})를 보내면 /api/books/<id> 목록대로 모든 파일을 /f/<열쇠>에서 받아
     내용 해시(열쇠 앞 32자 = sha256)를 확인한 뒤 원래 경로(img/…·music/…·book-*.js)로 'books' 캐시에 넣는다. 진행은 {type:'progress'}로 알린다.
   - 지우기: {type:'remove', id} — 다른 내려받은 책도 쓰는 파일(같은 음악 등)은 남긴다.
   - 음악은 Range 요청으로 오므로 캐시의 파일에서 206 조각을 잘라 준다(오프라인 재생·건너뛰기).
   - 내려받지 않은 그림·글꼴은 네트워크 먼저(브라우저 HTTP 캐시를 거침) → 끊기면 'rt'·'shell' 캐시(음악 제외, 최근 300개).
     같은 이름으로 내용이 바뀌는 파일(글꼴 서브셋·다시 그린 그림)이 옛것으로 남지 않게 캐시를 먼저 보지 않는다.
   - /f/<열쇠>(내용 주소: 카탈로그·책 데이터)는 영원히 같은 내용이라 캐시 먼저. .js는 'shell'에 최근 8개만 둬 끊겨도 앱이 열린다.
   - 같은 책을 새 판으로 다시 받으면(바뀐 파일만 받음) 새 판에 없는 옛 파일은 지운다(다른 내려받은 책이 쓰면 남김).
   12-14: 앱(서재의 ‘내려받기’)에 붙임. */
const SHELL = 'shell-v1', BOOKS = 'books-v1', RT = 'rt-v1', META = 'meta-v1';
const scope = new URL(self.registration.scope);
const abs = (p) => new URL(p, scope).href;

self.addEventListener('install', (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(['./'].map(abs))).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function download(id, port) {
  const say = (m) => port ? port.postMessage(m) : null;
  const res = await fetch(abs(`api/books/${id}`), { cache: 'no-store' });
  if (!res.ok) throw new Error('목록 ' + res.status);
  const man = await res.json();
  const cache = await caches.open(BOOKS);
  const list = Object.entries(man.files);
  const total = list.reduce((s, [, f]) => s + f[1], 0);
  let done = 0, got = 0, skipped = 0;
  const queue = list.slice();
  async function one() {
    for (;;) {
      const it = queue.shift(); if (!it) return;
      const [path, [key, size, url]] = it;
      const have = await cache.match(abs(path));
      if (have && have.headers.get('ETag') === `"${key.slice(2, 34)}"`) { skipped++; done += size; say({ type: 'progress', id, done, total }); continue; }
      const r = await fetch(abs(url ? url.replace(/^\//, '') : key), { cache: 'no-store' });
      if (!r.ok) throw new Error(path + ' ' + r.status);
      const buf = await r.arrayBuffer();
      if (buf.byteLength !== size || hex(await crypto.subtle.digest('SHA-256', buf)).slice(0, 32) !== key.slice(2, 34)) throw new Error('내용이 달라요: ' + path);
      const h = new Headers(r.headers); h.delete('X-Src');
      await cache.put(abs(path), new Response(buf, { status: 200, headers: h }));
      got++; done += size; say({ type: 'progress', id, done, total });
    }
  }
  await Promise.all([one(), one(), one(), one()]);   // 동시에 넷
  // 책 데이터는 앱이 내용 주소(/f/<열쇠>)로 부르므로 그 주소로도 담는다(끊긴 채로 책을 열 수 있게)
  const dk = man.files[man.data] && man.files[man.data][0];
  if (dk) { const d = await cache.match(abs(man.data)); if (d) await cache.put(abs(dk), d); }
  const meta = await caches.open(META), prev = await meta.match(abs(`__books/${id}.json`));
  await meta.put(abs(`__books/${id}.json`), new Response(JSON.stringify({ id, ver: man.ver, data: man.data, files: man.files, at: Date.now() })));
  if (prev) {   // 새 판에 없는 옛 파일 지우기
    const old = await prev.json(), keep = await usedPaths();
    for (const u of fileUrls(old)) if (!keep.has(u)) await cache.delete(u);
  }
  return { id, ver: man.ver, files: list.length, bytes: total, fetched: got, skipped };
}

/* 내려받은 책 하나가 캐시에 둔 주소들: 원래 경로들 + 책 데이터의 내용 주소 */
const fileUrls = (o) => [...Object.keys(o.files).map(abs), ...(o.data && o.files[o.data] ? [abs(o.files[o.data][0])] : [])];
async function usedPaths(skipId) {
  const meta = await caches.open(META), keep = new Set();
  for (const req of await meta.keys()) {
    if (skipId && req.url === abs(`__books/${skipId}.json`)) continue;
    fileUrls(await (await meta.match(req)).json()).forEach((u) => keep.add(u));
  }
  return keep;
}

async function remove(id) {
  const meta = await caches.open(META), cache = await caches.open(BOOKS);
  const mine = await meta.match(abs(`__books/${id}.json`));
  if (!mine) return { id, removed: 0 };
  const keep = await usedPaths(id);
  let removed = 0;
  for (const u of fileUrls(await mine.json())) if (!keep.has(u) && (await cache.delete(u))) removed++;
  await meta.delete(abs(`__books/${id}.json`));
  return { id, removed, kept: keep.size };
}

async function listDownloaded() {
  const meta = await caches.open(META), out = [];
  for (const req of await meta.keys()) { const o = await (await meta.match(req)).json(); out.push({ id: o.id, ver: o.ver, files: Object.keys(o.files).length }); }
  return out;
}

self.addEventListener('message', (e) => {
  const d = e.data || {}, port = e.ports && e.ports[0];
  const job = d.type === 'download' ? download(d.id, port) : d.type === 'remove' ? remove(d.id) : d.type === 'list' ? listDownloaded() : null;
  if (!job) return;
  e.waitUntil(job.then((r) => port && port.postMessage({ type: 'done', result: r }), (err) => port && port.postMessage({ type: 'error', error: String(err && err.message || err) })));
});

// 캐시에 있는 전체 파일에서 Range 조각을 잘라 206으로
async function ranged(req, full) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
  const buf = await full.arrayBuffer(), size = buf.byteLength;
  let a, b;
  if (!m) return full;
  if (m[1] === '') { a = Math.max(0, size - +m[2]); b = size - 1; } else { a = +m[1]; b = m[2] === '' ? size - 1 : Math.min(+m[2], size - 1); }
  if (a >= size || a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  const h = new Headers(full.headers);
  h.set('Content-Range', `bytes ${a}-${b}/${size}`); h.set('Content-Length', String(b - a + 1));
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}

let rtCount = 0;
async function trimRT() {
  if (++rtCount % 25) return;
  const c = await caches.open(RT), ks = await c.keys();
  for (const k of ks.slice(0, Math.max(0, ks.length - 300))) await c.delete(k);
}

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== scope.origin) return;
  const path = url.pathname.slice(scope.pathname.length);
  if (path.startsWith('api/') || path === 'sw.js') return;   // 목록·후기는 늘 네트워크
  if (req.mode === 'navigate' || path === '' || path === 'index.html') {
    e.respondWith(fetch(req).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(SHELL).then((s) => s.put(abs('./'), c))); } return r; })
      .catch(async () => (await caches.match(abs('./'), { cacheName: SHELL })) || new Response('오프라인이에요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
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
          const ks = (await s.keys()).filter((k) => new URL(k.url).pathname.includes('/f/'));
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
