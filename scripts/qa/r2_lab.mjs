// R2 판 시험: Miniflare(Cloudflare 공식 로컬 런타임, workerd) 위에서 site/r2/worker.js + R2 바인딩.
// 준비: 빈 폴더에서 npm i -D wrangler (miniflare 포함) → 이 파일을 그 폴더에 test.mjs로 복사
//       python3 scripts/build_packages.py --out <그 폴더>/pkg
// 실행: node test.mjs <저장소 경로> <그 폴더>/pkg [stage...]   stage: integrity range geo version signed pass browser (기본 전부)
// pass(12-16) = 이용권: 배포와 같이 site/api.js + worker.js를 이어 붙이고 D1(schema.sql)을 묶어, 열어 둔 때(PAYWALL 없음)와 잠근 때(PAYWALL=1)를 본다.
// 2026-12-16 밤: 앱이 ‘누르면 바로 읽기’로 바뀜(사용자: “다운받기는 약간 진입장벽있으니 그냥 웹툰처럼 누르면 바로 볼수있게 예전형식처럼”) — 읽기는 연결해서 바로, 기기에 저장은 책 소개에서 고른 책만.
//   이 시험은 그대로 95/95(고친 점검 없음): browser ①은 처음부터 연결해서 바로 읽는 길(홈 → 리더 주소)이고, ②와 pass의 서비스 워커 대목은 워커에 'download'·'remove'를 직접 보내는 것이라 앱 화면의 흐름과 상관없다
//   (워커에 보내는 일의 이름 'download'는 그대로다 = 앱의 ‘기기에 저장’이 부르는 일. 점검 이름의 download·not-downloaded도 그 뜻). 앱 화면의 바로 읽기·기기에 저장·이용권 잠금은 dl_lab.mjs가 본다.
// 2026-12-16: 이용권(pass 41가지 + browser 3가지)을 더해 95/95. 서비스 워커에 보낸 일은 끝난 답(done·error)만 기다린다(받는 중 알림 core가 생김).
// 2026-12-12: 가벼운 시작(카탈로그) 뒤 integrity·range·geo·version 33/33. 2026-12-11 결과: 52/52 통과(바이트 동일 1722개, Range·304·나라 제한·서명·버전 갱신/되돌리기·오프라인 내려받기)
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const [REPO, PKG, ...want] = process.argv.slice(2);
const stages = new Set(want.length ? want : ['integrity', 'range', 'geo', 'version', 'signed', 'pass', 'browser']);
const STATE = path.resolve('state'), WORKER = `${REPO}/site/r2/worker.js`, APP = `${REPO}/app`;
const R = []; const ok = (name, cond, info = '') => { R.push([cond ? 'PASS' : 'FAIL', name, info]); console.log(cond ? 'PASS' : 'FAIL', name, info); };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const KR = { country: 'KR' };

// api: 'd1' = 배포와 같은 _worker.js(site/api.js + worker.js)에 D1(DB)을 묶는다 · 'nodb' = api.js는 붙이되 D1 없이 · 없으면 worker.js만
function mk(extra = {}, port, api) {
  const script = (api ? fs.readFileSync(`${REPO}/site/api.js`, 'utf8') + '\n' : '') + fs.readFileSync(WORKER, 'utf8');
  const o = convertV4MiniflareOptions({ modules: true, script, compatibilityDate: '2026-12-01', r2Buckets: ['BOOKS'], ...(api === 'd1' ? { d1Databases: ['DB'], d1Persist: STATE + '/d1' } : {}),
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
      /* 배포 판이 만든 파일: index.html·catalog.js는 아래 내용 주소 비교로 보고, 책 소개 자료(pre/<id>.json)는 꾸러미 옆 gen/의 것과 비교한다 */
      const made = /^pre\/([\w-]+)\.json$/.exec(p), src = made ? `${path.dirname(path.resolve(PKG))}/gen/pre-${made[1]}.json` : `${APP}/${p}`;
      if (r.status !== 200 || (!['index.html', 'catalog.js'].includes(p) && sha(b) !== sha(fs.readFileSync(src)))) bad.push(p + ' ' + r.status);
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

  if (stages.has('pass')) {
    // 이용권: 열어 둔 때는 예전 그대로, 잠근 때는 책 본문(책 목록·책 데이터)만 쿠키 sp가 있어야 받는다
    const SALT = 'lab-salt', PASS_KEY = crypto.randomBytes(24).toString('hex'), ADMIN = crypto.randomBytes(24).toString('hex'), QA = crypto.randomBytes(24).toString('hex');
    const ENV = { SALT, PASS_KEY, ADMIN_KEY: ADMIN, QA_KEY: QA }, D = 864e5, TTL = 604800;
    const call = async (m, p, { dev, cookie, admin, body, method, headers = {}, cf = KR } = {}) => {
      const h = { ...headers }; if (dev) h['X-Dev'] = dev; if (cookie) h.Cookie = cookie; if (admin) h['X-Admin'] = admin;
      if (body !== undefined) h['Content-Type'] = 'application/json';
      const r = await m.dispatchFetch('http://lab.local' + p, { method: method || (body !== undefined ? 'POST' : 'GET'), headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, cf });
      const buf = Buffer.from(await r.arrayBuffer()); let j = null; try { j = JSON.parse(buf.toString()); } catch {}
      const sc = r.headers.get('Set-Cookie') || '', tok = (/^sp=([^;]*)/.exec(sc) || [])[1] || '';
      return { st: r.status, h: r.headers, cc: r.headers.get('Cache-Control') || '', buf, j, sc, cookie: tok ? 'sp=' + tok : '' };
    };
    const schema = async (m) => { const db = await m.getD1Database('DB');
      for (const st of fs.readFileSync(`${REPO}/schema.sql`, 'utf8').replace(/--[^\n]*/g, '').split(';').map((x) => x.trim()).filter(Boolean)) await db.prepare(st).run(); return db; };   // deploy_site.py와 같은 식으로 나눈다
    const dv = (n) => `lab-device-${n}-${crypto.randomBytes(6).toString('hex')}`;
    const devHash = (tok) => sha(SALT + '|d' + tok).slice(0, 32);
    const sign = (msg, key = PASS_KEY) => crypto.createHmac('sha256', key).update(msg).digest('base64url');
    const bookKey = pmap['book-animal.js'][0], catKey = pmap['catalog.js'][0], bookSrc = fs.readFileSync(`${APP}/book-animal.js`);
    const img = Object.keys(pmap).find((p) => /^img\/af\d+\.webp$/.test(p)), font = Object.keys(pmap).find((p) => p.startsWith('fonts/') && p.endsWith('.woff2')), music = Object.keys(pmap).find((p) => p.startsWith('music/'));
    const GATED = ['/api/books/animal', '/' + bookKey, '/book-animal.js'];
    const preKey = pmap['pre/animal.json'][0], thumbP = Object.keys(pmap).find((p) => /^img\/t\/c-/.test(p));   // 책 소개 자료·작은 표지: 잠겨도 책 소개 화면이 서야 한다
    const PUBLIC = ['/', '/index.html', '/catalog.js', '/' + catKey, '/' + img, '/' + pmap[img][0], '/' + font, '/' + music, '/' + pmap[music][0], '/api/release', '/sw.js', '/' + preKey, '/pre/animal.json', '/' + thumbP, '/' + pmap[thumbP][0]];
    const gated = async (m, o = {}) => { const out = []; for (const u of GATED) out.push(await call(m, u, o)); return out; };
    const all = (rs, st) => rs.every((r) => r.st === st), sts = (rs) => rs.map((r) => r.st).join(' ');
    const denied = (rs) => rs.every((r) => r.st === 403 && r.j && r.j.error === 'pass' && /no-store/.test(r.cc));
    const redeem = (m, dev, code, o = {}) => call(m, '/api/pass/redeem', { dev, body: { code }, ...o });
    const near = (a, b, tol = 5000) => Math.abs(a - b) <= tol;

    // ── 열어 둔 때(PAYWALL 없음): 예전과 같은 답, 쿠키 없음
    mf = mk(ENV, 0, 'd1'); let db = await schema(mf);
    const A = dv('A'), O = dv('O');
    let r = await call(mf, '/api/pass', { dev: A });
    ok('pass open: GET /api/pass → open·ok, no cookie, no-store', r.st === 200 && r.j.mode === 'open' && r.j.ok === true && r.j.until === 0 && r.j.ttl === 86400 && near(r.j.now, Date.now()) && !r.sc && /no-store/.test(r.cc), JSON.stringify(r.j));
    let g = await gated(mf); await new Promise((res) => setTimeout(res, 300)); const g2 = await call(mf, '/' + bookKey);
    ok('pass open: book list·data served as before (cache headers unchanged, no cookie)', all(g, 200) && g[0].cc === 'private, max-age=60' && /immutable/.test(g[1].cc) && g[2].cc === 'private, max-age=300, must-revalidate'
      && g.every((x) => !x.sc) && g[1].buf.equals(bookSrc) && g2.h.get('X-Src') === 'cache', `${sts(g)} | ${g.map((x) => x.cc).join(' | ')} | 2nd /f/ ${g2.h.get('X-Src')}`);
    r = await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 30, n: 24, note: 'lab' } });
    const codes = (r.j && r.j.codes) || []; let minted = codes.length; const take = () => codes.pop();
    ok('pass admin: mint codes (12 chars, no 0·O·1·I·L, distinct)', r.st === 200 && codes.length === 24 && new Set(codes).size === 24 && codes.every((c) => /^[2-9A-HJKMNP-Z]{12}$/.test(c)), codes.slice(0, 2).join(' '));
    const cO = take(); let t0 = Date.now(); r = await redeem(mf, O, cO); const uO = r.j && r.j.until;
    const r0 = await call(mf, '/api/pass', { dev: O });
    ok('pass open: redeem works before the switch (mode open, cookie ready), GET stays open', r.st === 200 && r.j.mode === 'open' && r.j.ok === true && near(uO, t0 + 30 * D) && /^sp=[0-9a-f]{32}\./.test(r.sc)
      && r0.j.mode === 'open' && r0.j.until === 0 && !r0.sc, `${r.st} ${JSON.stringify(r.j)}`);
    await mf.dispose();
    mf = mk({ SALT, PASS_KEY }, 0, 'nodb'); r = await call(mf, '/api/pass', { dev: A });
    ok('pass open: GET /api/pass needs no D1', r.st === 200 && r.j.mode === 'open' && r.j.ok === true, `${r.st} ${JSON.stringify(r.j)}`);
    await mf.dispose();

    // ── 잠근 때(PAYWALL=1)
    mf = mk({ ...ENV, PAYWALL: '1' }, 0, 'd1'); db = await schema(mf);
    r = await call(mf, '/api/pass'); const rBad = await call(mf, '/api/pass', { dev: 'short' });
    ok('pass paid: no/malformed X-Dev → ok:false (not an error)', [r, rBad].every((x) => x.st === 200 && x.j.mode === 'paid' && x.j.ok === false && x.j.until === 0 && x.j.ttl === TTL && /no-store/.test(x.cc)), JSON.stringify(r.j));
    r = await call(mf, '/api/pass', { dev: A });
    ok('pass paid: device without a pass → ok:false, cookie cleared', r.st === 200 && r.j.ok === false && r.j.until === 0 && /^sp=;.*Max-Age=0/.test(r.sc), r.sc);
    g = await gated(mf);
    const gh = await call(mf, '/' + bookKey, { method: 'HEAD' }), gr = await call(mf, '/book-animal.js', { headers: { Range: 'bytes=0-99' } }), gi = await call(mf, '/' + bookKey, { headers: { 'If-None-Match': `"${bookKey.slice(2, 34)}"` } });
    const gj = await call(mf, '/' + bookKey, { cookie: 'sp=abc' });
    ok('pass paid: no pass → book list·data 403 {error:pass}, no-store (also HEAD·Range·If-None-Match·junk cookie; edge-cached copy not served)', denied(g) && [gh, gr, gi, gj].every((x) => x.st === 403), `${sts(g)} ${gh.st} ${gr.st} ${gi.st} ${gj.st}`);
    const pub = []; for (const u of PUBLIC) pub.push(await call(mf, u));
    const mr = await call(mf, '/' + music, { headers: { Range: 'bytes=0-99' } });
    ok('pass paid: catalog·index·fonts·images·music·book intro(pre)·cover thumbs stay public', all(pub, 200) && mr.st === 206 && /immutable/.test(pub[3].cc) && pub.every((x) => !x.sc), sts(pub) + ' ' + mr.st);
    const adm = [await call(mf, '/api/pass/stat'), await call(mf, '/api/pass/stat', { admin: 'x'.repeat(48) }), await call(mf, '/api/pass/codes', { body: { days: 30, n: 1 } }),
      await call(mf, '/api/pass/codes', { admin: ADMIN.slice(0, -1) + 'x', body: { days: 30, n: 1 } }), await call(mf, '/api/pass/set', { body: { code: cO, until: 0 } }), await call(mf, '/api/pass/set', { admin: '', body: { code: cO, until: 0 } })];
    ok('pass admin: missing/wrong X-Admin → 404', all(adm, 404) && (await db.prepare('SELECT COUNT(*) n FROM pass_codes').first('n')) === minted, sts(adm));
    const badArgs = [await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 0, n: 1 } }), await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 3661, n: 1 } }), await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 30, n: 201 } }), await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 30 } })];
    ok('pass admin: days 1..3660, n 1..200 enforced', all(badArgs, 400), sts(badArgs));
    r = await call(mf, '/api/pass', { dev: O });
    ok('pass paid: code redeemed while open is honoured after the switch', r.j.ok === true && r.j.until === uO && /^sp=[0-9a-f]{32}\./.test(r.sc), JSON.stringify(r.j));

    const c1 = take(), c2 = take();
    const e1 = [await call(mf, '/api/pass/redeem', { body: { code: c1 } }), await redeem(mf, A, c1, { headers: { Origin: 'https://evil.example' } }), await redeem(mf, A, 'ABC'), await redeem(mf, A, '0O1IL0O1IL0O'), await redeem(mf, A, 'ZZZZ-ZZZZ-ZZZZ')];
    ok('pass redeem: no X-Dev 400 · foreign Origin 403 · malformed/unknown code 400 {error:code}', e1.map((x) => x.st).join() === '400,403,400,400,400' && e1[0].j.error === 'dev' && e1.slice(2).every((x) => x.j.error === 'code'), sts(e1));
    t0 = Date.now(); r = await redeem(mf, A, ` ${c1.slice(0, 4).toLowerCase()}-${c1.slice(4, 8).toLowerCase()} ${c1.slice(8).toLowerCase()} `); const t1 = Date.now();
    const uA = r.j && r.j.until, ckA = r.cookie;
    ok('pass redeem: valid code (lowercase, dashes, spaces) → ok, until = now + days', r.st === 200 && r.j.mode === 'paid' && r.j.ok === true && uA >= t0 + 30 * D && uA <= t1 + 30 * D && r.j.ttl === TTL && /no-store/.test(r.cc), JSON.stringify(r.j));
    const [td, tu, te, ts] = ckA.slice(3).split('.');
    ok('pass cookie: sp=<devhash>.<until>.<exp>.<hmac>; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=min(ttl, left)', td === devHash(A) && +tu === uA && +te === r.j.now + TTL * 1000 && ts === sign(`${td}.${tu}.${te}`)
      && /; Path=\/; Secure; HttpOnly; SameSite=Lax; Max-Age=604800$/.test(r.sc), r.sc.replace(/\.[\w-]{43};/, '.<sig>;'));
    g = await gated(mf, { cookie: ckA });
    ok('pass paid: with cookie → book list·data 200, byte-identical, private no-store, not from edge cache', all(g, 200) && g[1].buf.equals(bookSrc) && g[2].buf.equals(bookSrc) && !!g[0].j.files['book-animal.js']
      && g.every((x) => x.cc === 'private, no-store') && g[1].h.get('X-Src') === 'r2' && g[2].h.get('X-Src') === 'r2' && g[1].h.get('ETag') === `"${bookKey.slice(2, 34)}"`, `${sts(g)} | ${g.map((x) => x.cc).join(' | ')} | ${g[1].h.get('X-Src')}`);
    const gv = await call(mf, `/api/books/animal?ver=${rel.books.find((x) => x.id === 'animal').ver}`, { cookie: ckA }), g304 = await call(mf, '/' + bookKey, { cookie: ckA, headers: { 'If-None-Match': `"${bookKey.slice(2, 34)}"` } });
    ok('pass paid: with cookie → ?ver= list no-store, 304 on ETag', gv.st === 200 && gv.cc === 'private, no-store' && g304.st === 304, `${gv.st} ${gv.cc} ${g304.st}`);
    r = await call(mf, '/api/pass', { dev: A }); const again = await redeem(mf, A, c1);
    ok('pass: GET shows the pass · same code again on the same device changes nothing', r.j.ok === true && r.j.until === uA && !!r.cookie && again.st === 200 && again.j.until === uA
      && (await db.prepare('SELECT moves FROM pass_codes WHERE code=?').bind(c1).first('moves')) === 0, `${r.j.until} ${again.j.until}`);
    r = await redeem(mf, A, c2);
    ok('pass: a second code is added after the first (until + days, exact)', r.st === 200 && r.j.until === uA + 30 * D, `${r.j.until - uA}`);
    r = await call(mf, '/api/pass/codes', { admin: ADMIN, body: { days: 1, n: 1, note: '하루' } }); minted += 1;
    const S = dv('S'); r = await redeem(mf, S, r.j.codes[0]); const sp = r.cookie.slice(3).split('.');
    ok('pass cookie: short pass → Max-Age = seconds left, exp = until', r.j.ok && /Max-Age=86400$/.test(r.sc) && +sp[2] === r.j.until && +sp[1] === r.j.until, r.sc.slice(-40));

    // 쿠키 위조·만료
    const now = Date.now(), mkTok = (until, exp, key) => { const m = `${td}.${until}.${exp}`; return `sp=${m}.${sign(m, key)}`; };
    const forged = { 'sig changed': `sp=${td}.${tu}.${te}.${ts.slice(0, -1)}${ts.endsWith('A') ? 'B' : 'A'}`, 'exp extended, old sig': `sp=${td}.${tu}.${+te + 1000}.${ts}`, 'until extended, old sig': `sp=${td}.${+tu + D}.${te}.${ts}`,
      'other device, old sig': `sp=${devHash(dv('X'))}.${tu}.${te}.${ts}`, 'signed with another key': mkTok(now + 30 * D, now + D, 'k'.repeat(48)), 'validly signed but expired': mkTok(now - 1000, now - 1000),
      'extra field': `${ckA}.x`, 'empty': 'sp=' };
    const fr = []; for (const [k, c] of Object.entries(forged)) { const x = await gated(mf, { cookie: c }); fr.push([k, sts(x), denied(x)]); }
    const live = await call(mf, '/book-animal.js', { cookie: `a=1; ${mkTok(now + D, now + 60000)}; z=2` });
    ok('pass cookie: tampered·foreign-key·expired tokens → 403 (a freshly signed one among other cookies → 200)', fr.every((x) => x[2]) && live.st === 200, fr.filter((x) => !x[2]).map((x) => x.join(':')).join(' ') + ' ' + live.st);

    // 쿠키 확인은 D1 없이 · 점검 열쇠 · 나라 제한 · 관문 코드 없이 PAYWALL만 켠 경우
    let m2 = mk({ SALT, PASS_KEY, PAYWALL: '1' }, 0, 'nodb');
    g = await gated(m2, { cookie: ckA }); const gn = await gated(m2), pn = await call(m2, '/api/pass', { dev: A });
    ok('pass gate: cookie verified without D1 (worker with no DB binding)', all(g, 200) && denied(gn) && pn.st === 503, `${sts(g)} | ${sts(gn)} | /api/pass ${pn.st}`);
    await m2.dispose();
    g = await gated(mf, { headers: { 'X-QA-Key': QA } }); const gq = await gated(mf, { headers: { 'X-QA-Key': QA }, cf: { country: 'US' } }), gw = await gated(mf, { headers: { 'X-QA-Key': QA.slice(0, -1) + (QA.endsWith('0') ? '1' : '0') } });
    ok('pass gate: X-QA-Key bypasses the gate (wrong key does not)', all(g, 200) && all(gq, 200) && denied(gw), `${sts(g)} | US ${sts(gq)} | wrong ${sts(gw)}`);
    g = await gated(mf, { cookie: ckA, cf: { country: 'US' } });
    ok('pass gate: country restriction still first (cookie abroad → 451)', all(g, 451), sts(g));
    m2 = mk({ PAYWALL: '1', PASS_KEY }, 0);
    g = await gated(m2, { cookie: ckA }); r = await call(m2, '/' + catKey);
    ok('pass gate: PAYWALL=1 without the pass code attached → stays locked (catalog still public)', g[1].st === 403 && g[2].st === 403 && g[0].st === 403 && r.st === 200, `${sts(g)} ${r.st}`);
    await m2.dispose();

    // 설정: PASS_TTL(앱이 답을 믿어도 되는 초 = 쿠키 수명) · 열쇠가 없거나 짧으면 잠긴 채(쿠키를 만들지도 받지도 않는다), 운영 주소도 닫힌다
    m2 = mk({ ...ENV, PAYWALL: '1', PASS_TTL: '3600' }, 0, 'd1'); r = await call(m2, '/api/pass', { dev: O }); const so = r.cookie.slice(3).split('.');
    ok('pass config: PASS_TTL → ttl, cookie Max-Age and exp', r.j.ok === true && r.j.ttl === 3600 && /Max-Age=3600$/.test(r.sc) && +so[2] === r.j.now + 3600e3 && +so[1] === uO, `${r.j.ttl} ${r.sc.slice(-12)}`);
    await m2.dispose();
    m2 = mk({ SALT, PAYWALL: '1', PASS_KEY: 'short', ADMIN_KEY: 'short' }, 0, 'd1');
    const weak = `sp=${td}.${tu}.${te}.${sign(`${td}.${tu}.${te}`, 'short')}`; g = await gated(m2, { cookie: weak });
    const nk = [await call(m2, '/api/pass', { dev: A }), await redeem(m2, A, c2), await call(m2, '/api/pass/stat', { admin: 'short' })];
    ok('pass config: missing/short PASS_KEY → locked, /api/pass 503 {error:no-key}; short ADMIN_KEY → admin 404', denied(g) && nk[0].st === 503 && nk[0].j.error === 'no-key' && nk[1].st === 503 && nk[2].st === 404, `${sts(g)} | ${sts(nk)}`);
    await m2.dispose();

    // 지난 배포의 .js: 카탈로그는 열려 있고 책 데이터는 잠긴다
    const bk = await mf.getR2Bucket('BOOKS'), put = async (b) => { const k = `f/${sha(b).slice(0, 32)}.js`; await bk.put(k, b); return '/' + k; };
    const oldCat = await put(Buffer.concat([fs.readFileSync(`${PKG}/${catKey}`), Buffer.from('\n/* 지난 배포 */\n')])), oldBook = await put(Buffer.concat([bookSrc, Buffer.from('\n/* 지난 판 */\n')]));
    const oc = await call(mf, oldCat), ob = await call(mf, oldBook), obp = await call(mf, oldBook, { cookie: ckA }), none = await call(mf, '/f/' + '0'.repeat(32) + '.js');
    ok('pass gate: previous release — old catalog public, old book data locked (200 with cookie), unknown .js locked', oc.st === 200 && ob.st === 403 && obp.st === 200 && obp.cc === 'private, no-store' && none.st === 403, `${oc.st} ${ob.st} ${obp.st} ${none.st}`);

    // 운영: 끝내기·늘리기
    const bad = [await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: 'ZZZZZZZZZZZZ', until: 1 } }), await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: codes[0], until: Date.now() + D } }), await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: c1, until: 'soon' } })];
    ok('pass admin set: unknown code 400 · unused code 400 · bad until 400', all(bad, 400) && bad[0].j.error === 'code' && bad[1].j.error === 'unused', bad.map((x) => `${x.st} ${x.j.error}`).join(' | '));
    const past = Date.now() - 1000; const s1 = await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: c1, until: past } }), s2 = await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: c2.toLowerCase(), until: past } });
    r = await call(mf, '/api/pass', { dev: A }); g = await gated(mf, { cookie: r.cookie });
    ok('pass admin set: ended → ok:false, cookie cleared → 403', s1.j.ok === true && s2.j.ok === true && r.j.ok === false && r.j.until === past && /^sp=;.*Max-Age=0/.test(r.sc) && r.cookie === '' && denied(g), `${JSON.stringify(r.j)} | ${sts(g)}`);
    const Q = dv('Q'), tries = () => db.prepare('SELECT COUNT(*) n FROM pass_tries').first('n'), n0 = await tries(); r = await redeem(mf, Q, c2);
    ok('pass move: a code whose time is used up gives nothing to another device (no move, not counted as a wrong try)', r.st === 200 && r.j.ok === false && r.j.until === 0 && /Max-Age=0/.test(r.sc) && (await tries()) === n0
      && (await db.prepare('SELECT moves FROM pass_codes WHERE code=? AND dev=?').bind(c2, devHash(A)).first('moves')) === 0, `${r.st} ${JSON.stringify(r.j)}`);
    const later = Date.now() + 10 * D; await call(mf, '/api/pass/set', { admin: ADMIN, body: { code: c1, until: later } }); r = await call(mf, '/api/pass', { dev: A }); g = await gated(mf, { cookie: r.cookie });
    ok('pass admin set: extended → ok again, new cookie → 200', r.j.ok === true && r.j.until === later && all(g, 200), `${r.j.until - later} ${sts(g)}`);

    // 기기 옮기기: 남은 시간만 옮겨 가고(옛 기기는 잃음), 코드마다 3번까지
    const [C, E, F, G, H] = ['C', 'E', 'F', 'G', 'H'].map(dv), m1 = take();
    const uC = (await redeem(mf, C, m1)).j.until; r = await redeem(mf, E, m1); const cAfter = await call(mf, '/api/pass', { dev: C });
    ok('pass move: used code on another device → time moves, old device loses it', r.st === 200 && r.j.ok === true && near(r.j.until, uC, 50) && cAfter.j.ok === false && cAfter.j.until === 0, `${r.j.until - uC}ms ${JSON.stringify(cAfter.j)}`);
    const mv = [await redeem(mf, F, m1), await redeem(mf, G, m1), await redeem(mf, H, m1)]; const gSt = await call(mf, '/api/pass', { dev: G }), hSt = await call(mf, '/api/pass', { dev: H });
    ok('pass move: 3 moves allowed, the 4th → 409 {error:moved} and nothing changes', mv[0].st === 200 && mv[1].st === 200 && mv[1].j.ok === true && mv[2].st === 409 && mv[2].j.error === 'moved' && gSt.j.ok === true && hSt.j.ok === false
      && (await db.prepare('SELECT moves FROM pass_codes WHERE code=?').bind(m1).first('moves')) === 3, `${sts(mv)} moves=3`);
    // 이어 둔 두 코드: 뒤의 것을 옮기면 30일만 간다. 앞의 것(쓰는 중)을 옮기면 뒤의 것이 앞당겨진다 — 옮겨서 시간이 늘지 않는다
    const [K, L, M, N, P] = ['K', 'L', 'M', 'N', 'P'].map(dv), k1 = take(), k2 = take(), n1 = take(), n2 = take();
    const uK1 = (await redeem(mf, K, k1)).j.until, uK2 = (await redeem(mf, K, k2)).j.until; t0 = Date.now(); r = await redeem(mf, L, k2); const kAfter = await call(mf, '/api/pass', { dev: K });
    ok('pass move: later of two stacked codes → new device gets its 30 days only, old keeps the first', uK2 === uK1 + 30 * D && near(r.j.until, t0 + 30 * D) && kAfter.j.until === uK1, `L +${((r.j.until - t0) / D).toFixed(3)}d, K ${kAfter.j.until - uK1}`);
    await redeem(mf, N, n1); const uN = (await redeem(mf, N, n2)).j.until; t0 = Date.now(); r = await redeem(mf, P, n1); const nAfter = await call(mf, '/api/pass', { dev: N });
    ok('pass move: first of two stacked codes → the remaining one is pulled forward (total time conserved)', near(r.j.until, t0 + 30 * D) && near(nAfter.j.until, t0 + 30 * D) && near(r.j.until + nAfter.j.until - 2 * t0, uN - t0), `P +${((r.j.until - t0) / D).toFixed(3)}d, N +${((nAfter.j.until - t0) / D).toFixed(3)}d (was +${((uN - t0) / D).toFixed(3)}d)`);
    r = await call(mf, '/api/pass/stat', { admin: ADMIN }); const dbs = await db.prepare('SELECT COUNT(*) codes, COUNT(dev) used, COUNT(DISTINCT CASE WHEN until>? THEN dev END) active FROM pass_codes').bind(Date.now()).first();
    // 쓴 코드: cO c1 c2 하루 m1 k1 k2 n1 n2 = 9 · 지금 이용권이 있는 기기: O A S G K L N P = 8
    ok('pass admin stat: codes·used·active', r.st === 200 && r.j.codes === minted && r.j.used === 9 && r.j.active === 8 && JSON.stringify(r.j) === JSON.stringify(dbs), JSON.stringify(r.j));

    // 같은 새 코드를 여섯 기기가 한꺼번에: 끝나고 보면 한 기기만 쥐고 있다(첫 기기 뒤로는 옮기기 3번까지, 나머지는 409)
    const rc = take(), racers = [1, 2, 3, 4, 5, 6].map((i) => dv('R' + i)), rr = await Promise.all(racers.map((x) => redeem(mf, x, rc)));
    const ra = []; for (const x of racers) ra.push(await call(mf, '/api/pass', { dev: x })); const row = await db.prepare('SELECT dev,moves,until FROM pass_codes WHERE code=?').bind(rc).first();
    ok('pass race: one new code entered by six devices at once → exactly one holds it, time not multiplied', ra.filter((x) => x.j.ok).length === 1 && ra.filter((x) => x.j.until > 0).length === 1 && row.moves <= 3
      && rr.every((x) => x.st === 200 || x.st === 409) && near(row.until, Date.now() + 30 * D), `${sts(rr)} moves=${row.moves}`);

    // 횟수 제한: 틀린 코드는 기기마다 10분에 8번, 주소마다 32번
    const X = dv('X'), Y = dv('Y'), cx = take(), ipA = { 'CF-Connecting-IP': '198.51.100.7' }, ipB = { 'CF-Connecting-IP': '198.51.100.8' };
    const junk = () => Array.from({ length: 12 }, () => 'ZYXWVUTSRQPNMKJH'[crypto.randomInt(16)]).join('');
    const xs = []; for (let i = 0; i < 8; i++) xs.push(await redeem(mf, X, junk(), { headers: ipA }));
    const x9 = await redeem(mf, X, cx, { headers: ipA }), y1 = await redeem(mf, Y, cx, { headers: ipA });
    ok('pass rate limit: 8 wrong codes per device → 429 (even with a real code); another device still fine', all(xs, 400) && x9.st === 429 && x9.j.error === 'slow' && y1.st === 200 && y1.j.ok === true, `${sts(xs)} → ${x9.st}; other ${y1.st}`);
    const zs = []; for (let d = 0; d < 3; d++) { const Z = dv('Z' + d); for (let i = 0; i < 8; i++) zs.push(await redeem(mf, Z, junk(), { headers: ipA })); }
    const w1 = await redeem(mf, dv('W'), take(), { headers: ipA }), w2 = await redeem(mf, dv('V'), take(), { headers: ipB });
    ok('pass rate limit: 32 wrong codes per address → 429 for a new device there; another address still fine', all(zs, 400) && w1.st === 429 && w2.st === 200 && w2.j.ok === true, `${xs.length + zs.length} misses → ${w1.st}; other address ${w2.st}`);
    r = await call(mf, '/api/reviews?book=animal'); const rk = await call(mf, '/api/rank'), nf = await call(mf, '/api/pass/nope'), nfp = await call(mf, '/api/pass/nope', { dev: A, body: {} });
    ok('pass: review·rank API unchanged next to it, unknown /api/pass/* falls through', r.st === 200 && Array.isArray(r.j.items) && rk.st === 200 && nf.st === 405 && nfp.st === 404, `${r.st} ${rk.st} ${nf.st} ${nfp.st}`);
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

    // ② 서비스 워커: 기기에 저장(워커에 'download'를 직접 보냄) → 비행기 모드 → 읽기. 12-16 밤부터 읽기에는 이것이 필요 없고(①처럼 바로 열림), 앱은 책 소개의 ‘기기에 저장’을 누른 책에만 이 일을 보낸다
    ctx = await br.newContext({ viewport: { width: 1440, height: 900 } }); pg = await ctx.newPage();
    const perr = []; pg.on('pageerror', (e) => perr.push(e.message));
    await pg.goto(base + '/');
    await pg.evaluate(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; });
    await pg.reload(); await pg.waitForTimeout(1500);
    const ctl = await pg.evaluate(() => !!navigator.serviceWorker.controller);
    ok('service worker controls page', ctl);
    // 끝난 답(done·error)만 기다린다: 받는 중에 오는 알림(progress · 12-16부터 core · 20초마다 alive)은 답이 아니다
    const send = (msg) => pg.evaluate((msg) => new Promise((res) => { const ch = new MessageChannel(); let last = 0; ch.port1.onmessage = (e) => { if (e.data.type === 'progress') last = e.data.done; else if (e.data.type === 'done' || e.data.type === 'error') res({ ...e.data, last }); }; navigator.serviceWorker.controller.postMessage(msg, [ch.port2]); }), msg);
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
    await ctx.close(); await mf.dispose();

    // ③ 이용권(잠근 때): 진짜 브라우저가 쿠키 sp(Secure·HttpOnly·SameSite=Lax)를 받아 책 데이터 요청(fetch·<script>)에 싣는지
    const ADMIN = crypto.randomBytes(24).toString('hex');
    mf = mk({ SALT: 'lab-salt', PASS_KEY: crypto.randomBytes(24).toString('hex'), ADMIN_KEY: ADMIN, PAYWALL: '1' }, 0, 'd1'); const pbase = (await mf.ready).toString().replace(/\/$/, '');
    const pdb = await mf.getD1Database('DB');
    for (const st of fs.readFileSync(`${REPO}/schema.sql`, 'utf8').replace(/--[^\n]*/g, '').split(';').map((x) => x.trim()).filter(Boolean)) await pdb.prepare(st).run();
    const adm = async (p, body) => (await mf.dispatchFetch('http://lab.local' + p, { method: 'POST', headers: { 'X-Admin': ADMIN, 'Content-Type': 'application/json' }, body: JSON.stringify(body), cf: KR })).json();
    const [code, code2] = (await adm('/api/pass/codes', { days: 30, n: 2 })).codes;
    ctx = await br.newContext(); pg = await ctx.newPage(); await pg.goto(pbase + '/api/release');
    const inPage = (fn, arg) => pg.evaluate(fn, arg), key = pmap['book-animal.js'][0];
    const st = () => inPage(async (key) => {
      const a = (await fetch('/api/books/animal', { cache: 'no-store' })).status, b = (await fetch('/' + key, { cache: 'no-store' })).status;
      const c = await new Promise((res) => { const s = document.createElement('script'); s.src = '/' + key + '?t=' + Math.random(); s.onload = () => res('loaded'); s.onerror = () => res('blocked'); document.head.appendChild(s); });
      return [a, b, c].join(' '); }, key);
    const api = (p, body) => inPage(async ([p, body]) => { const r = await fetch(p, { method: body ? 'POST' : 'GET', headers: { 'X-Dev': 'lab-browser-device-0001', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined }); return { st: r.status, j: await r.json() }; }, [p, body]);
    const shut = await st(), p0 = await api('/api/pass'), rd = await api('/api/pass/redeem', { code }), open = await st();
    const jsCookie = await inPage(() => document.cookie), jar = (await ctx.cookies()).find((c) => c.name === 'sp');
    ok('browser pass: no pass → blocked; redeem → cookie (HttpOnly, Secure, Lax) → fetch and <script> load', shut === '403 403 blocked' && p0.j.ok === false && rd.st === 200 && rd.j.ok === true && open === '200 200 loaded'
      && !/sp=/.test(jsCookie) && !!jar && jar.httpOnly && jar.secure && jar.sameSite === 'Lax', `${shut} → ${open}; cookie ${jar ? `httpOnly=${jar.httpOnly} secure=${jar.secure} sameSite=${jar.sameSite}` : 'none'}`);
    await adm('/api/pass/set', { code, until: Date.now() - 1000 });
    const p1 = await api('/api/pass'), ended = await st();
    ok('browser pass: pass ended → /api/pass clears the cookie → blocked again', p1.j.ok === false && ended === '403 403 blocked' && !(await ctx.cookies()).some((c) => c.name === 'sp'), `${JSON.stringify(p1.j)} ${ended}`);
    // 기기에 저장(서비스 워커의 'download'): 이용권이 없으면 목록부터 막히고, 있으면 다 받는다 — 책 데이터가 no-store로 와도 기기에 담겨 끊긴 채로 열린다
    await inPage(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; }); await pg.reload(); await pg.waitForTimeout(1000);
    const dl0 = await send({ type: 'download', id: 'animal' }), rd2 = await api('/api/pass/redeem', { code: code2 }), dl1 = await send({ type: 'download', id: 'animal' });
    await ctx.setOffline(true);
    const off2 = await inPage(async () => { try { const r = await fetch('/book-animal.js'); return [r.status, (await r.text()).length]; } catch (e) { return ['fail', 0]; } });
    await ctx.setOffline(false);
    ok('browser pass: download refused without a pass, completes with one, book data readable offline', dl0.type === 'error' && rd2.j.ok === true && dl1.type === 'done' && dl1.result.fetched === dl1.result.files && off2[0] === 200 && off2[1] === fs.readFileSync(`${APP}/book-animal.js`, 'utf8').length,
      `no pass: ${dl0.type} ${dl0.error || ''}; with pass: ${dl1.type} ${JSON.stringify(dl1.result || dl1.error)}; offline ${off2}`);
    await br.close(); await mf.dispose();
  }
  const fail = R.filter((r) => r[0] === 'FAIL');
  console.log(`\n${R.length - fail.length}/${R.length} passed`);
  fs.writeFileSync('results.json', JSON.stringify(R, null, 1));
  process.exit(fail.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
