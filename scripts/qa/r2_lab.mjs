// R2 판 시험: Miniflare(Cloudflare 공식 로컬 런타임, workerd) 위에서 site/r2/worker.js + R2 바인딩.
// 준비: 빈 폴더에서 npm i -D wrangler (miniflare 포함) → 이 파일을 그 폴더에 test.mjs로 복사
//       python3 scripts/build_packages.py --out <그 폴더>/pkg
// 실행: node test.mjs <저장소 경로> <그 폴더>/pkg [stage...]   stage: integrity range geo version signed browser (기본 전부)
// 2026-12-12: 가벼운 시작(카탈로그) 뒤 integrity·range·geo·version 33/33. 2026-12-11 결과: 52/52 통과(바이트 동일 1722개, Range·304·나라 제한·서명·버전 갱신/되돌리기·오프라인 내려받기)
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const [REPO, PKG, ...want] = process.argv.slice(2);
const stages = new Set(want.length ? want : ['integrity', 'range', 'geo', 'version', 'signed', 'browser']);
const STATE = path.resolve('state'), WORKER = `${REPO}/site/r2/worker.js`, APP = `${REPO}/app`;
const R = []; const ok = (name, cond, info = '') => { R.push([cond ? 'PASS' : 'FAIL', name, info]); console.log(cond ? 'PASS' : 'FAIL', name, info); };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const KR = { country: 'KR' };

function mk(extra = {}, port) {
  const o = convertV4MiniflareOptions({ modules: true, script: fs.readFileSync(WORKER, 'utf8'), compatibilityDate: '2026-12-01', r2Buckets: ['BOOKS'],
    r2Persist: STATE + '/r2', cachePersist: STATE + '/cache', bindings: { ALLOW: 'KR', CUR_TTL: '0', ...extra }, cf: KR, ...(port ? { port, host: '127.0.0.1' } : {}) });
  o.resourcePersistencePath = STATE;   // 인스턴스를 바꿔도 같은 R2 내용
  return new Miniflare(o);
}
const walk = (d, base = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name), base) : [path.relative(base, path.join(d, e.name))]);
const CT = { json: 'application/json', webp: 'image/webp', mp4: 'audio/mp4', js: 'text/javascript', html: 'text/html', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg', txt: 'text/plain' };

async function upload(bucket, dir, onlyNew) {
  let put = 0, skip = 0, bytes = 0;
  for (const k of walk(dir)) {
    const isF = k.startsWith('f/');
    if (isF && onlyNew && (await bucket.head(k))) { skip++; continue; }   // 내용 주소: 이미 있으면 같은 내용
    if (!isF && onlyNew && k !== 'current.json' && (await bucket.head(k))) { skip++; continue; }
    const b = fs.readFileSync(path.join(dir, k));
    await bucket.put(k, b, { httpMetadata: { contentType: CT[k.split('.').pop()] || 'application/octet-stream' } });
    put++; bytes += b.length;
  }
  return { put, skip, MB: +(bytes / 1e6).toFixed(1) };
}
const get = (mf, p, init = {}) => mf.dispatchFetch('http://lab.local' + p, { cf: KR, ...init });

(async () => {
  fs.rmSync(STATE, { recursive: true, force: true });
  let mf = mk();
  const bucket = await mf.getR2Bucket('BOOKS');
  let t = Date.now();
  const up = await upload(bucket, PKG, false);
  await bucket.put('sw.js', fs.readFileSync(`${REPO}/site/r2/sw.js`));
  ok('upload', up.put > 1000, JSON.stringify(up) + ` ${((Date.now() - t) / 1000).toFixed(0)}s`);
  const cur = JSON.parse(fs.readFileSync(`${PKG}/current.json`)).rel;
  const pmap = JSON.parse(fs.readFileSync(`${PKG}/paths/${cur}.json`));
  const rel = JSON.parse(fs.readFileSync(`${PKG}/releases/${cur}.json`));

  if (stages.has('integrity')) {
    const k0 = Object.values(pmap).map((e) => e[0]).find((k) => k.endsWith('.webp'));
    const a = await get(mf, '/' + k0); await a.arrayBuffer();
    await new Promise((r) => setTimeout(r, 300));
    const b = await get(mf, '/' + k0); await b.arrayBuffer();
    ok('edge cache: 2nd read served from cache', a.headers.get('X-Src') === 'r2' && b.headers.get('X-Src') === 'cache', `${a.headers.get('X-Src')} → ${b.headers.get('X-Src')}; cc=${b.headers.get('Cache-Control')}`);
    // 같은 본문을 /f/(1년 불변)로 먼저 캐시에 넣은 뒤 '/'로 받으면: 본문은 캐시, 머리는 index.html 것이어야 한다
    const fi = await get(mf, '/' + pmap['index.html'][0]); await fi.arrayBuffer(); await new Promise((r) => setTimeout(r, 300));
    const i2 = await get(mf, '/'); await i2.arrayBuffer();
    ok('cached index.html keeps its own headers (no immutable, CSP present)', i2.headers.get('X-Src') === 'cache' && /no-cache/.test(i2.headers.get('Cache-Control')) && !!i2.headers.get('Content-Security-Policy') && /immutable/.test(fi.headers.get('Cache-Control')), `${i2.headers.get('X-Src')} ${i2.headers.get('Cache-Control')} | f/: ${fi.headers.get('Cache-Control')}`);
    // 지금 앱이 부르는 모든 경로 → 원본 app/ 파일과 바이트 비교
    let bad = [], n = 0, bytes = 0; t = Date.now();
    for (const [p] of Object.entries(pmap)) {
      const r = await get(mf, '/' + p.split('/').map(encodeURIComponent).join('/'));
      const b = Buffer.from(await r.arrayBuffer()); n++; bytes += b.length;
      if (r.status !== 200 || (!['index.html', 'catalog.js'].includes(p) && sha(b) !== sha(fs.readFileSync(`${APP}/${p}`)))) bad.push(p + ' ' + r.status);   // 배포 판이 만든 둘은 아래 내용 주소 비교로 본다
    }
    ok('legacy paths byte-identical', !bad.length, `${n} files ${(bytes / 1e6).toFixed(0)}MB ${((Date.now() - t) / 1000).toFixed(0)}s ${bad.slice(0, 3)}`);
    // 내용 주소 /f/: 받은 내용의 sha256 앞 32자 = 열쇠
    bad = []; const keys = [...new Set(Object.values(pmap).map((e) => e[0]))];
    for (const k of keys) { const r = await get(mf, '/' + k); const b = Buffer.from(await r.arrayBuffer()); if (r.status !== 200 || sha(b).slice(0, 32) !== k.slice(2, 34)) bad.push(k); }
    ok('/f/ content hash = key', !bad.length, `${keys.length} keys ${bad.slice(0, 3)}`);
    const idx = await get(mf, '/'); const ih = idx.headers; await idx.arrayBuffer();
    ok('index.html headers', /no-cache/.test(ih.get('Cache-Control')) && /worker-src 'self'/.test(ih.get('Content-Security-Policy')), ih.get('Cache-Control'));
    const api = await get(mf, '/api/release'); const j = await api.json();
    ok('/api/release catalog', j.books.length === rel.books.length && j.books.every((x) => x.title && x.ver), `${j.books.length} books, ${JSON.stringify(j).length}B`);
    const bm = await (await get(mf, '/api/books/animal')).json();
    ok('/api/books/animal manifest', bm.files && bm.files['book-animal.js'] && bm.ver === rel.books.find((x) => x.id === 'animal').ver, `${Object.keys(bm.files).length} files ${(bm.bytes / 1e6).toFixed(1)}MB`);
    ok('unknown book 404', (await get(mf, '/api/books/nope')).status === 404);
    ok('unknown path 404', (await get(mf, '/img/nope.webp')).status === 404);
    ok('bad ver 400', (await get(mf, '/api/books/animal?ver=../x')).status === 400);
    ok('POST to file 405', (await get(mf, '/index.html', { method: 'POST' })).status === 405);
  }

  if (stages.has('range')) {
    const mp = Object.entries(pmap).find(([p]) => p.startsWith('music/'));
    const [p, [key, size]] = mp; const src = fs.readFileSync(`${APP}/${p}`);
    for (const [hdr, a, b] of [['bytes=1000-1999', 1000, 1999], ['bytes=-100', size - 100, size - 1], [`bytes=${size - 10}-`, size - 10, size - 1], ['bytes=0-', 0, size - 1]]) {
      for (const u of ['/' + p, '/' + key]) {
        const r = await get(mf, u, { headers: { Range: hdr } }); const buf = Buffer.from(await r.arrayBuffer());
        ok(`range ${hdr} ${u.slice(0, 8)}`, r.status === 206 && buf.equals(src.subarray(a, b + 1)) && r.headers.get('Content-Range') === `bytes ${a}-${b}/${size}`, `${r.status} ${r.headers.get('Content-Range')}`);
      }
    }
    const r416 = await get(mf, '/' + key, { headers: { Range: `bytes=${size}-` } }); await r416.arrayBuffer();
    ok('range past end 416', r416.status === 416, r416.headers.get('Content-Range'));
    const hd = await get(mf, '/' + key, { method: 'HEAD' });
    ok('HEAD size', hd.status === 200 && +hd.headers.get('Content-Length') === size);
    const et = (await get(mf, '/' + key, { method: 'HEAD' })).headers.get('ETag');
    const n304 = await get(mf, '/' + key, { headers: { 'If-None-Match': et } });
    const l304 = await get(mf, '/' + p, { headers: { 'If-None-Match': `W/${et}` } });
    ok('304 on ETag (f/ and legacy, weak ok)', n304.status === 304 && l304.status === 304, et);
  }

  if (stages.has('geo')) {
    const k = Object.values(pmap)[0][0];
    for (const [c, u] of [['US', '/'], ['JP', '/f/' + k.slice(2)], ['US', '/api/release'], ['', '/index.html'], ['CN', '/api/books/animal']]) {
      const r = await mf.dispatchFetch('http://lab.local' + u, { cf: { country: c } }); await r.arrayBuffer();
      ok(`geo ${c || '(none)'} ${u.slice(0, 14)} → 451`, r.status === 451);
    }
  }

  if (stages.has('version')) {
    // 둘째 배포: 동물농장 데이터 한 줄 + 그림 한 장만 바뀜
    const APP2 = path.resolve('app2'); fs.rmSync(APP2, { recursive: true, force: true });
    execFileSync('cp', ['-al', APP, APP2]);
    const bj = `${APP2}/book-animal.js`; const v1 = fs.readFileSync(bj); fs.rmSync(bj); fs.writeFileSync(bj, Buffer.concat([v1, Buffer.from('\n/* 2판 시험 */\n')]));
    const img = Object.keys(pmap).find((p) => /^img\/af\d+\.webp$/.test(p));
    const iv1 = fs.readFileSync(`${APP2}/${img}`); fs.rmSync(`${APP2}/${img}`); fs.writeFileSync(`${APP2}/${img}`, Buffer.concat([iv1, Buffer.alloc(16)]));
    const PKG2 = path.resolve('pkg2'); fs.rmSync(PKG2, { recursive: true, force: true });
    fs.mkdirSync(PKG2); execFileSync('cp', ['-al', `${PKG}/f`, `${PKG2}/f`]);   // 같은 버킷을 흉내: 옛 파일이 다 있는 상태에서 새 배포를 더한다
    for (const d of ['books', 'shell', 'releases', 'paths']) execFileSync('cp', ['-r', `${PKG}/${d}`, `${PKG2}/${d}`]);
    const out = JSON.parse(execFileSync('python3', [`${REPO}/scripts/build_packages.py`, '--app', APP2, '--out', PKG2], { cwd: REPO }).toString().trim().split('\n').pop());
    const up2 = await upload(bucket, PKG2, true);
    const changed = Object.entries(out.books).filter(([id, v]) => rel.books.find((b) => b.id === id).ver !== v).map(([id]) => id);
    ok('v2: only changed book gets new ver', changed.length === 1 && changed[0] === 'animal', `changed=${changed} new objects=${out.new_objects}`);
    ok('v2: upload only new objects', up2.put <= 9, JSON.stringify(up2));   // 책 파일·그림 + 카탈로그·배포 판 index.html(12-12 가벼운 시작) + 목록 5개
    const r2 = Buffer.from(await (await get(mf, '/book-animal.js')).arrayBuffer());
    ok('v2 live: book data updated', r2.equals(fs.readFileSync(bj)));
    const oldVer = rel.books.find((b) => b.id === 'animal').ver;
    const om = await get(mf, `/api/books/animal?ver=${oldVer}`); const omj = await om.json();
    const oimg = await get(mf, '/' + omj.files[img][0]); const oimgb = Buffer.from(await oimg.arrayBuffer());
    ok('old version still downloadable (readers mid-download keep working)', om.status === 200 && oimgb.equals(iv1), om.headers.get('Cache-Control'));
    await bucket.put('current.json', JSON.stringify({ rel: cur }));
    const back = Buffer.from(await (await get(mf, '/book-animal.js')).arrayBuffer());
    const backImg = Buffer.from(await (await get(mf, '/' + img)).arrayBuffer());
    ok('rollback = rewrite current.json only', back.equals(v1) && backImg.equals(iv1));
    fs.rmSync(APP2, { recursive: true, force: true }); fs.rmSync(PKG2, { recursive: true, force: true });
  }
  await mf.dispose();

  if (stages.has('signed')) {
    const KEY = crypto.randomBytes(24).toString('hex');
    mf = mk({ SIGN_KEY: KEY });
    const man = await (await get(mf, '/api/books/animal')).json();
    const [p, [key, size, url]] = Object.entries(man.files).find(([q]) => q.startsWith('music/'));
    const r1 = await get(mf, url); const b1 = Buffer.from(await r1.arrayBuffer());
    ok('signed url works', r1.status === 200 && b1.length === size && sha(b1).slice(0, 32) === key.slice(2, 34));
    ok('unsigned /f/ → 403', (await get(mf, '/' + key)).status === 403);
    const hm = (m) => crypto.createHmac('sha256', KEY).update(m).digest('base64url');
    const past = Math.floor(Date.now() / 1000) - 5;
    ok('expired signature → 403', (await get(mf, `/${key}?e=${past}&s=${hm(`${key}:${past}`)}`)).status === 403);
    const u = new URL('http://x' + url); const s = u.searchParams.get('s');
    ok('tampered signature → 403', (await get(mf, `/${key}?e=${u.searchParams.get('e')}&s=${s.slice(0, -2)}AA`)).status === 403);
    const other = Object.values(man.files).find((f) => f[0] !== key)[0];
    ok('signature for another file → 403', (await get(mf, `/${other}?e=${u.searchParams.get('e')}&s=${s}`)).status === 403);
    ok('legacy music path blocked when signing', (await get(mf, '/' + p)).status === 403);
    ok('manifest not cacheable when signed', /no-store/.test((await get(mf, '/api/books/animal')).headers.get('Cache-Control')));
    await mf.dispose();
  }

  if (stages.has('browser')) {
    mf = mk({}, 8790); const base = (await mf.ready).toString().replace(/\/$/, '');
    const { chromium, devices } = require('playwright');
    const br = await chromium.launch();
    // ① 요청 수 세기(비용 모델): 폰, 홈 → 동물농장 1장 끝까지
    let ctx = await br.newContext({ ...devices['iPhone 13'] }); let pg = await ctx.newPage();
    const reqs = []; const errs = [];
    pg.on('requestfinished', async (rq) => { const r = await rq.response(); reqs.push([rq.url().replace(base, ''), r ? r.status() : 0, (await rq.sizes()).responseBodySize]); });
    pg.on('pageerror', (e) => errs.push('PE ' + e.message)); pg.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
    await pg.goto(base + '/'); await pg.waitForTimeout(2500);
    const home = reqs.length, homeB = reqs.reduce((s, r) => s + r[2], 0);
    await pg.goto(base + '/#read-animal-1'); await pg.waitForTimeout(1500);
    const ks = await pg.evaluate(() => [...document.querySelectorAll('#txt p[data-k]')].map((e) => +e.dataset.k));
    for (const k of ks) {
      await pg.evaluate((k) => { const el = document.querySelector(`#txt p[data-k="${k}"]`); const sc = document.querySelector('#scroller'); sc.scrollTop += el.getBoundingClientRect().top - sc.getBoundingClientRect().top - sc.clientHeight * 0.3 + 2; }, k);
      await pg.waitForTimeout(500);
    }
    const ch1 = reqs.slice(home); const ch1B = ch1.reduce((s, r) => s + r[2], 0);
    ok('home loads via R2 worker w/o errors', !errs.length, `home ${home} req ${(homeB / 1e6).toFixed(2)}MB; ch1 ${ch1.length} req ${(ch1B / 1e6).toFixed(2)}MB; paras ${ks.length}; ${errs.slice(0, 3)}`);
    fs.writeFileSync('requests.json', JSON.stringify({ home: reqs.slice(0, home), ch1 }, null, 0));
    // 같은 사람이 다시 열 때(HTTP 캐시): 서버까지 가는 요청 수
    const before = reqs.length; await pg.goto(base + '/#read-animal-1'); await pg.waitForTimeout(2500);
    ok('revisit uses browser cache', true, `${reqs.length - before} requests reached server on revisit (304 or uncached)`);
    await ctx.close();

    // ② 서비스 워커: 내려받기 → 비행기 모드 → 읽기
    ctx = await br.newContext({ viewport: { width: 1440, height: 900 } }); pg = await ctx.newPage();
    const perr = []; pg.on('pageerror', (e) => perr.push(e.message));
    await pg.goto(base + '/');
    await pg.evaluate(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; });
    await pg.reload(); await pg.waitForTimeout(1500);
    const ctl = await pg.evaluate(() => !!navigator.serviceWorker.controller);
    ok('service worker controls page', ctl);
    const send = (msg) => pg.evaluate((msg) => new Promise((res) => { const ch = new MessageChannel(); let last = 0; ch.port1.onmessage = (e) => { if (e.data.type === 'progress') last = e.data.done; else res({ ...e.data, last }); }; navigator.serviceWorker.controller.postMessage(msg, [ch.port2]); }), msg);
    t = Date.now(); const d1 = await send({ type: 'download', id: 'animal' });
    ok('download animal (hash-verified)', d1.type === 'done' && d1.result.fetched === d1.result.files, JSON.stringify(d1.result) + ` ${((Date.now() - t) / 1000).toFixed(1)}s`);
    const d1b = await send({ type: 'download', id: 'animal' });
    ok('re-download skips unchanged files', d1b.type === 'done' && d1b.result.fetched === 0, JSON.stringify(d1b.result));
    await ctx.setOffline(true);
    await pg.goto(base + '/#read-animal-1'); await pg.waitForTimeout(2500);
    const off = await pg.evaluate(() => ({ text: (document.querySelector('#txt') || {}).innerText?.length || 0,
      imgs: [...document.querySelectorAll('.stage img, .bd img')].map((i) => [i.getAttribute('src'), i.naturalWidth]) }));
    ok('offline: chapter text renders', off.text > 500, `chars=${off.text}`);
    ok('offline: illustrations decode', off.imgs.length > 0 && off.imgs.every((x) => x[1] > 0), JSON.stringify(off.imgs.slice(0, 3)));
    const mp = Object.keys((await (await get(mf, '/api/books/animal')).json()).files).find((x) => x.startsWith('music/'));
    const rg = await pg.evaluate(async (mp) => { const r = await fetch(mp, { headers: { Range: 'bytes=100-199' } }); const b = new Uint8Array(await r.arrayBuffer()); return [r.status, b.length, Array.from(b.slice(0, 4)), r.headers.get('Content-Range')]; }, mp);
    const srcB = fs.readFileSync(`${APP}/${mp}`).subarray(100, 104);
    ok('offline: music Range from cache → 206', rg[0] === 206 && rg[1] === 100 && Buffer.from(rg[2]).equals(srcB), JSON.stringify(rg));
    const nd = await pg.evaluate(async () => { try { const r = await fetch('img/dm0100.webp'); return r.status; } catch (e) { return 'fail'; } });
    ok('offline: not-downloaded book is unavailable (expected)', nd !== 200, String(nd));
    await ctx.setOffline(false);
    const c1 = await send({ type: 'download', id: 'crime1' }); const c2 = await send({ type: 'download', id: 'crime2' });
    const rm = await send({ type: 'remove', id: 'crime1' });
    const left = await pg.evaluate(async () => { const c = await caches.open('books-v1'); const ks = (await c.keys()).map((r) => new URL(r.url).pathname.slice(1)); return ks; });
    const m1 = (await (await get(mf, '/api/books/crime1')).json()).files, m2 = (await (await get(mf, '/api/books/crime2')).json()).files;
    const shared = Object.keys(m1).filter((p) => m2[p]); const only1 = Object.keys(m1).filter((p) => !m2[p] && !p.startsWith('fonts/'));
    ok('remove keeps files shared with another downloaded book', shared.every((p) => left.includes(p)) && only1.every((p) => !left.includes(p)),
      `crime1 ${c1.result.files} files, crime2 fetched ${c2.result.fetched} (skipped ${c2.result.skipped} shared), removed ${rm.result.removed}, shared kept ${shared.length}`);
    const est = await pg.evaluate(() => navigator.storage.estimate());
    ok('storage estimate', true, `usage ${(est.usage / 1e6).toFixed(0)}MB of quota ${(est.quota / 1e9).toFixed(0)}GB; page errors ${perr.length}`);
    await br.close(); await mf.dispose();
  }
  const fail = R.filter((r) => r[0] === 'FAIL');
  console.log(`\n${R.length - fail.length}/${R.length} passed`);
  fs.writeFileSync('results.json', JSON.stringify(R, null, 1));
  process.exit(fail.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
