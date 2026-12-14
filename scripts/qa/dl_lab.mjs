// 내려받기 시험: Miniflare(https, 실제 _worker = site/api.js + site/r2/worker.js, R2·D1) 위에 운영 주소를 흉내 내고 앱의 서재·내려받기·오프라인·랭킹 알림·캡처 막기 신호를 본다
// 쓰는 법: miniflare·playwright가 설치된 폴더에 이 파일을 복사해 그 폴더에서 `node dl_lab.mjs <저장소> <build_packages.py가 만든 꾸러미 폴더>` (ESM import는 파일이 있는 폴더 기준이라 복사해야 함. 17가지 점검, FAIL이 있으면 고칠 것)
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url);
const [REPO, PKG] = process.argv.slice(2);
const R = []; const ok = (n, c, i = '') => { R.push(c); console.log(c ? 'PASS' : 'FAIL', n, i); };
const walk = (d, b = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name), b) : [path.relative(b, path.join(d, e.name))]);
const CT = { json: 'application/json', webp: 'image/webp', mp4: 'audio/mp4', js: 'text/javascript', html: 'text/html', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg', txt: 'text/plain' };
const STATE = path.resolve('state-dl'); fs.rmSync(STATE, { recursive: true, force: true });
const script = fs.readFileSync(`${REPO}/site/api.js`, 'utf8') + '\n' + fs.readFileSync(`${REPO}/site/r2/worker.js`, 'utf8');
const o = convertV4MiniflareOptions({ modules: true, script, compatibilityDate: '2026-12-01', r2Buckets: ['BOOKS'], d1Databases: ['DB'],
  r2Persist: STATE + '/r2', d1Persist: STATE + '/d1', cachePersist: STATE + '/cache', bindings: { ALLOW: '*', CUR_TTL: '0', SALT: 'lab' }, cf: { country: 'KR' }, port: 8791, host: '127.0.0.1', https: true });
o.resourcePersistencePath = STATE;
const mf = new Miniflare(o); await mf.ready;
const bucket = await mf.getR2Bucket('BOOKS');
for (const k of walk(PKG)) await bucket.put(k, fs.readFileSync(path.join(PKG, k)), { httpMetadata: { contentType: CT[k.split('.').pop()] || 'application/octet-stream' } });
await bucket.put('sw.js', fs.readFileSync(`${REPO}/site/r2/sw.js`), { httpMetadata: { contentType: CT.js } });
const db = await mf.getD1Database('DB');
for (const st of fs.readFileSync(`${REPO}/schema.sql`, 'utf8').replace(/--[^\n]*/g, '').split(';').map((x) => x.trim()).filter(Boolean)) await db.prepare(st).run();
console.log('lab ready');
const { chromium } = require('playwright');
const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
let OFF = false, FAIL = null;   // FAIL = n: 앞으로 n개 파일만 받고 그 뒤 요청은 끊긴 것처럼
// 운영 주소로 가는 요청(서비스 워커가 보내는 것 포함)을 로컬 Miniflare로 돌린다. OFF면 연결 끊김처럼
await ctx.route('https://oraedoen-munjang.pages.dev/**', async (route) => {
  if (OFF) return route.abort('internetdisconnected');
  if (FAIL !== null && !/\/api\//.test(route.request().url()) && /\/f\//.test(route.request().url()) && FAIL-- <= 0) return route.abort('connectionreset');
  const h = { ...route.request().headers() }; if (h.origin) h.origin = 'https://127.0.0.1:8791';
  const resp = await route.fetch({ url: route.request().url().replace('https://oraedoen-munjang.pages.dev', 'https://127.0.0.1:8791'), headers: h });
  await route.fulfill({ response: resp });
});
await ctx.addInitScript(() => { window.__sec = []; window.SemperApp = { setReading: (v) => window.__sec.push(v), setDark: () => {} }; });
const pg = await ctx.newPage(); const errs = [];
pg.on('pageerror', (e) => errs.push('PE ' + e.message)); pg.on('console', (m) => m.type() === 'error' && !OFF && errs.push(m.text()));
const S = 'https://oraedoen-munjang.pages.dev';
const r0 = await pg.goto(S + '/'); await pg.waitForTimeout(2500); console.log('home', r0.status(), (await pg.content()).slice(0, 200), errs);
const home = await pg.evaluate(() => ({ cap: document.querySelector('.rkhd small')?.textContent, books: Object.keys(window.BOOKS).length, ver: window.BOOKS.animal._ver, mb: window.BOOKS.animal._mb }));
ok('홈·랭킹(빈 기록 → 새로 나온 순 안내)', /기록이 아직 없어/.test(home.cap || ''), JSON.stringify(home));
await pg.goto(S + '/#book-animal'); await pg.waitForTimeout(1500);
const b0 = await pg.evaluate(() => document.querySelector('[data-dl]').textContent);
ok('내려받기 단추에 용량', /내려받기 · [\d.]+MB/.test(b0), b0);
const t0 = Date.now(); await pg.click('[data-dl]');
let mid = '';
for (let i = 0; i < 200; i++) { await pg.waitForTimeout(150); const t = await pg.evaluate(() => document.querySelector('[data-dl]').textContent); if (/내려받는 중/.test(t)) mid = t; if (/내려받음/.test(t)) break; }
const b1 = await pg.evaluate(() => ({ t: document.querySelector('[data-dl]').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')), toast: document.getElementById('toast').textContent }));
ok('내려받기 진행률 → 내려받음', /내려받음/.test(b1.t) && b1.lib.animal && b1.lib.animal.off === home.ver, `${mid} → ${b1.t} ${((Date.now() - t0) / 1000).toFixed(1)}s ${b1.toast}`);
// 리더: 캡처 막기 신호 + 20초 뒤 읽음 알림
await pg.goto(S + '/#read-animal-1'); await pg.waitForTimeout(22000);
const rows = (await db.prepare('SELECT book, day FROM reads').all()).results;
ok('리더 20초 → 읽음 알림 한 번(D1)', rows.length === 1 && rows[0].book === 'animal', JSON.stringify(rows));
await pg.goto(S + '/#shelf'); await pg.waitForTimeout(800);
const sec = await pg.evaluate(() => window.__sec);
ok('캡처 막기: 리더 들어가면 켜고 나가면 끔', JSON.stringify(sec.slice(-2)) === '[true,false]' && sec[0] === false, JSON.stringify(sec));
const sh = await pg.evaluate(() => [...document.querySelectorAll('.grid.lib .bk')].map((x) => x.querySelector('.meta b').textContent + (x.querySelector('.offm') ? '⤓' : '')));
ok('서재에 내려받은 표시', sh.length === 1 && sh[0].endsWith('⤓'), JSON.stringify(sh));
// 오프라인
OFF = true; await ctx.setOffline(true);
await pg.goto(S + '/#read-animal-2'); await pg.waitForTimeout(3000);
const off = await pg.evaluate(() => ({ text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth) }));
ok('비행기 모드: 앱이 열리고 2장 글·그림', off.text > 500 && off.imgs.length && off.imgs.every((w) => w > 0), JSON.stringify(off));
await pg.goto(S + '/#home'); await pg.waitForTimeout(1500);
ok('비행기 모드: 홈도 열림', await pg.evaluate(() => !!document.querySelector('.banner')));
OFF = false; await ctx.setOffline(false);
// 새 판: 그림 하나가 빠진 판을 운영에 올린 뒤 다시 받기 → 받은 파일 0개, 빠진 그림은 기기에서 지워짐
{
  const cur = JSON.parse(await (await bucket.get('current.json')).text()).rel;
  const rel = JSON.parse(await (await bucket.get(`releases/${cur}.json`)).text());
  const b = rel.books.find((x) => x.id === 'animal');
  const man = JSON.parse(await (await bucket.get(`books/animal/${b.ver}.json`)).text());
  const drop = Object.keys(man.files).find((p) => p.startsWith('img/') && !p.startsWith('img/b/'));
  delete man.files[drop]; man.ver = 'f0f0f0f0f0f0'; b.ver = man.ver;
  await bucket.put('books/animal/f0f0f0f0f0f0.json', JSON.stringify(man)); rel.rel = cur + 'x';
  await bucket.put(`releases/${rel.rel}.json`, JSON.stringify(rel)); await bucket.put(`paths/${rel.rel}.json`, await (await bucket.get(`paths/${cur}.json`)).text()); await bucket.put('current.json', JSON.stringify({ rel: rel.rel }));
  const r = await pg.evaluate(() => new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => e.data.type !== 'progress' && res(e.data); navigator.serviceWorker.controller.postMessage({ type: 'download', id: 'animal' }, [ch.port2]); }));
  const gone = await pg.evaluate(async (p) => !(await (await caches.open('books-v1')).match(new URL(p, location.origin).href)), drop);
  ok('새 판 다시 받기: 바뀐 것만(0개) + 빠진 그림 지움', r.type === 'done' && r.result.fetched === 0 && r.result.ver === 'f0f0f0f0f0f0' && gone, JSON.stringify(r.result) + ' ' + drop);
  await pg.evaluate(() => { const L = JSON.parse(localStorage.getItem('ob-lib')); L.animal.off = 'f0f0f0f0f0f0'; localStorage.setItem('ob-lib', JSON.stringify(L)); });
}
// 지우기
pg.on('dialog', (d) => d.accept());
await pg.goto(S + '/#book-animal'); await pg.waitForTimeout(1200); await pg.click('[data-dl]'); await pg.waitForTimeout(1500);
const rm = await pg.evaluate(async () => ({ t: document.querySelector('[data-dl]').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')), n: (await (await caches.open('books-v1')).keys()).length }));
ok('기기에서 지우기(서재에는 남음, 캐시 비움)', /내려받기/.test(rm.t) && rm.lib.animal && !rm.lib.animal.off && rm.n === 0, JSON.stringify(rm));
// 받다 끊김 → 이어 받기(받은 파일 건너뜀) / 서재에 없는 책은 다음 시작 때 반쯤 받은 파일 치우기
{
  const meta = () => pg.evaluate(async () => (await (await caches.open('meta-v1')).keys()).map((k) => new URL(k.url).pathname));
  const nb = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
  await pg.goto(S + '/#book-hamlet'); await pg.waitForTimeout(1200);
  FAIL = 6; await pg.click('[data-dl]');
  for (let i = 0; i < 100; i++) { await pg.waitForTimeout(150); if (!/내려받는 중/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  const f1 = await pg.evaluate(() => ({ t: document.querySelector('[data-dl]').textContent, toast: document.getElementById('toast').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')) }));
  const m1 = await meta(), n1 = await nb();
  ok('끊기면 실패 안내·단추 되돌림·받다 만 기록', /내려받기/.test(f1.t) && /내려받지 못했어요/.test(f1.toast) && !f1.lib.hamlet && m1.includes('/__part/hamlet.json') && n1 > 0, JSON.stringify({ t: f1.t, m1, n1 }));
  FAIL = null; await pg.click('[data-dl]');
  for (let i = 0; i < 200; i++) { await pg.waitForTimeout(150); if (/내려받음/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  const m2 = await meta();
  ok('다시 누르면 끝까지(받다 만 기록 없어짐)', !m2.includes('/__part/hamlet.json') && m2.includes('/__books/hamlet.json'), JSON.stringify(m2));
  // 서재에 없는 책이 끊김 → 새로 열면 치움
  const before = await nb();
  await pg.goto(S + '/#book-kafka'); await pg.waitForTimeout(1200);
  FAIL = 5; await pg.click('[data-dl]');
  for (let i = 0; i < 100; i++) { await pg.waitForTimeout(150); if (!/내려받는 중/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  FAIL = null; const mid2 = await nb(), m3 = await meta();
  await pg.goto(S + '/#home'); await pg.reload(); await pg.waitForTimeout(4000);
  const m4 = await meta(), after = await nb();
  ok('서재에 없는 받다 만 책은 다음 시작 때 치움', m3.includes('/__part/kafka.json') && !m4.includes('/__part/kafka.json') && mid2 > before && after === before, JSON.stringify({ before, mid2, after, m4 }));
  // 받는 중에 서재에서 빼기 막기
  const lib = await pg.evaluate(() => JSON.parse(localStorage.getItem('ob-lib')));
  ok('받은 책들 서재 기록', !!(lib.hamlet && lib.hamlet.off) && !lib.kafka, JSON.stringify(Object.keys(lib)));
}
ok('오류 없음', !errs.length, errs.slice(0, 5).join(' | '));
// 랭킹 API
const rk = await pg.evaluate(async () => (await fetch('/api/rank')).json());
ok('랭킹 API 모양', Array.isArray(rk.d) && Array.isArray(rk.w) && Array.isArray(rk.m), JSON.stringify(rk).slice(0, 120));
const bad = await pg.evaluate(async () => (await fetch('/api/read', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Dev': 'abcdefghijklmnop1234' }, body: JSON.stringify({ book: 'nope' }) })).status);
ok('없는 책 알림은 거절', bad === 400, String(bad));
await br.close(); await mf.dispose();
console.log(`${R.filter(Boolean).length}/${R.length}`);
