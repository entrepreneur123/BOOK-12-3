/* 오래된 문장 — 서비스 워커(시험용). 큰 책 앱의 '내려받기 → 비행기 모드에서도 읽기'를 웹에서 흉내 낸다.
   - 앱 껍데기(index.html·글꼴)는 'shell' 캐시: index.html은 네트워크 먼저(새 배포 반영), 끊기면 캐시.
   - 책 내려받기: 페이지가 postMessage({type:'download', id})를 보내면 /api/books/<id> 목록대로 모든 파일을 /f/<열쇠>에서 받아
     내용 해시(열쇠 앞 32자 = sha256)를 확인한 뒤 원래 경로(img/…·music/…·book-*.js)로 'books' 캐시에 넣는다. 진행은 {type:'progress'}로 알린다.
   - 지우기: {type:'remove', id} — 다른 내려받은 책도 쓰는 파일(같은 음악 등)은 남긴다.
   - 음악은 Range 요청으로 오므로 캐시의 파일에서 206 조각을 잘라 준다(오프라인 재생·건너뛰기).
   - 내려받지 않은 그림·책 데이터는 읽으면서 'rt' 캐시에 조금씩 쌓는다(음악 제외, 최근 300개). */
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
  await (await caches.open(META)).put(abs(`__books/${id}.json`), new Response(JSON.stringify({ id, ver: man.ver, files: man.files, at: Date.now() })));
  return { id, ver: man.ver, files: list.length, bytes: total, fetched: got, skipped };
}

async function remove(id) {
  const meta = await caches.open(META), cache = await caches.open(BOOKS);
  const mine = await meta.match(abs(`__books/${id}.json`));
  if (!mine) return { id, removed: 0 };
  const keep = new Set();
  for (const req of await meta.keys()) {
    if (req.url === abs(`__books/${id}.json`)) continue;
    const o = await (await meta.match(req)).json();
    Object.keys(o.files).forEach((p) => keep.add(p));
  }
  let removed = 0;
  for (const p of Object.keys((await mine.json()).files)) if (!keep.has(p) && (await cache.delete(abs(p)))) removed++;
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

async function fromCache(req) {
  const url = req.url;
  return (await caches.match(url, { cacheName: BOOKS })) || (await caches.match(url, { cacheName: RT })) || (await caches.match(url, { cacheName: SHELL }));
}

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
  if (path.startsWith('api/') || path.startsWith('f/') || path === 'sw.js') return;   // 목록·내용 주소는 브라우저 HTTP 캐시가 맡는다
  if (req.mode === 'navigate' || path === '' || path === 'index.html') {
    e.respondWith(fetch(req).then((r) => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then((s) => s.put(abs('./'), c)); } return r; })
      .catch(async () => (await caches.match(abs('./'), { cacheName: SHELL })) || new Response('오프라인이에요.', { status: 503 })));
    return;
  }
  e.respondWith((async () => {
    const hit = await fromCache(req);
    if (hit) return req.headers.has('Range') ? ranged(req, hit) : hit;
    const r = await fetch(req);
    if (r.status === 200 && !path.startsWith('music/')) {
      const c = r.clone();
      e.waitUntil(caches.open(/^fonts\//.test(path) ? SHELL : RT).then((x) => x.put(req.url, c)).then(trimRT));
    }
    return r;
  })());
});
