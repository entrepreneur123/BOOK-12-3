// 내려받기 시험: Miniflare(https, 실제 _worker = site/api.js + site/r2/worker.js, R2·D1) 위에 운영 주소를 흉내 내고 앱의 서재·내려받기·오프라인·랭킹 알림·캡처 막기 신호를 본다
// 쓰는 법: miniflare·playwright가 설치된 폴더에 이 파일을 복사해 그 폴더에서 `node dl_lab.mjs <저장소> <build_packages.py가 만든 꾸러미 폴더>` (ESM import는 파일이 있는 폴더 기준이라 복사해야 함. 29가지 점검, FAIL이 있으면 고칠 것)
// 12-16: 단추는 ‘읽기’ 하나, 책 소개의 상태 줄([data-dl])이 저장 상태를 알린다. 읽으면 스스로 저장(앱·Wi-Fi), 모바일 데이터는 Wi-Fi까지 기다림, 지운 책은 다시 받지 않음, 묻는 창은 앱 안의 시트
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
let OFF = false, FAIL = null, SLOW = 0, LAG = 0;   // SLOW = n: 문서(앱 틀) 요청을 n밀리초 늦춘다   // FAIL = n: 앞으로 n개 파일만 받고 그 뒤 요청은 끊긴 것처럼   // LAG = n: 내용 파일(/f/) 하나마다 n밀리초 늦춘다
// 운영 주소로 가는 요청(서비스 워커가 보내는 것 포함)을 로컬 Miniflare로 돌린다. OFF면 연결 끊김처럼
await ctx.route('https://oraedoen-munjang.pages.dev/**', async (route) => {
  if (OFF) return route.abort('internetdisconnected');
  if (FAIL !== null && !/\/api\//.test(route.request().url()) && /\/f\//.test(route.request().url()) && FAIL-- <= 0) return route.abort('connectionreset');
  if (SLOW && /pages\.dev\/(?:$|\?|#)/.test(route.request().url())) await new Promise((r) => setTimeout(r, SLOW));
  if (LAG && /\/f\//.test(route.request().url())) await new Promise((r) => setTimeout(r, LAG));
  const h = { ...route.request().headers() }; if (h.origin) h.origin = 'https://127.0.0.1:8791';
  const resp = await route.fetch({ url: route.request().url().replace('https://oraedoen-munjang.pages.dev', 'https://127.0.0.1:8791'), headers: h });
  await route.fulfill({ response: resp });
});
// 앱 다리 흉내. lab-met(0·1)을 적어 두면 연결 종류를 아는 앱처럼(metered), 없으면 연결 종류를 모르는 곳처럼 군다
await ctx.addInitScript(() => { window.__sec = []; window.__hap = []; window.SemperApp = { setReading: (v) => window.__sec.push(v), setDark: () => {}, haptic: (k) => window.__hap.push(k), ready: () => { window.__ready = true; } };
  try { const m = localStorage.getItem('lab-met'); if (m !== null) window.SemperApp.metered = () => localStorage.getItem('lab-met') === '1'; } catch (e) {} });
const pg = await ctx.newPage(); const errs = [];
pg.on('pageerror', (e) => errs.push('PE ' + e.message)); pg.on('console', (m) => m.type() === 'error' && !OFF && errs.push(m.text()));
const S = 'https://oraedoen-munjang.pages.dev';
const r0 = await pg.goto(S + '/'); await pg.waitForTimeout(2500); console.log('home', r0.status(), (await pg.content()).slice(0, 200), errs);
const home = await pg.evaluate(() => ({ cap: document.querySelector('.rkhd small')?.textContent, books: Object.keys(window.BOOKS).length, ver: window.BOOKS.animal._ver, mb: window.BOOKS.animal._mb }));
ok('홈·랭킹(빈 기록 → 새로 나온 순 안내)', /기록이 아직 없어/.test(home.cap || ''), JSON.stringify(home));
await pg.goto(S + '/#book-animal'); await pg.waitForTimeout(1500);
const b0 = await pg.evaluate(() => document.querySelector('[data-dl]').textContent);
ok('상태 줄에 용량(연결 종류를 모르면 스스로 받지 않고 ‘기기에 저장’만)', /기기에 저장 · [\d.]+MB/.test(b0) && !/읽으면/.test(b0), b0);
ok('단추는 읽기 하나', await pg.evaluate(() => document.querySelectorAll('#v-book .bi .btn').length === 1 && /읽기/.test(document.querySelector('#v-book .bi .btn').textContent)));
const t0 = Date.now(); await pg.click('[data-dl]');
let mid = '';
for (let i = 0; i < 200; i++) { await pg.waitForTimeout(150); const t = await pg.evaluate(() => document.querySelector('[data-dl]').textContent); if (/저장하는 중/.test(t)) mid = t; if (/저장됨/.test(t)) break; }
const b1 = await pg.evaluate(() => ({ t: document.querySelector('[data-dl]').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')), toast: document.getElementById('toast').textContent }));
ok('저장 진행률 → 기기에 저장됨', /저장하는 중 \d+%/.test(mid) && /기기에 저장됨/.test(b1.t) && b1.lib.animal && b1.lib.animal.off === home.ver, `${mid} → ${b1.t} ${((Date.now() - t0) / 1000).toFixed(1)}s ${b1.toast}`);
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
let dialogs = 0; pg.on('dialog', (d) => { dialogs++; d.accept(); });
await pg.goto(S + '/#book-animal'); await pg.waitForTimeout(1200); await pg.click('[data-dl]'); await pg.waitForTimeout(500);
const askOpen = await pg.evaluate(() => document.querySelector('#sAsk').classList.contains('open') && document.querySelector('#askT').textContent);
await pg.click('#sAsk [data-ask="0"]'); await pg.waitForTimeout(500);
const kept = await pg.evaluate(() => !!JSON.parse(localStorage.getItem('ob-lib')).animal.off);
ok('지우기는 앱 안의 묻는 창으로(브라우저 confirm 없음), 취소하면 그대로', /기기에서 지울까요/.test(askOpen || '') && kept && dialogs === 0, String(askOpen));
await pg.click('[data-dl]'); await pg.waitForTimeout(500); await pg.click('#sAsk [data-ask="1"]'); await pg.waitForTimeout(1500);
const rm = await pg.evaluate(async () => ({ t: document.querySelector('[data-dl]').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')), n: (await (await caches.open('books-v1')).keys()).length }));
ok('기기에서 지우기(서재에는 남음, 캐시 비움, 다시 스스로 받지 않게 표시)', /기기에 저장/.test(rm.t) && !/저장됨/.test(rm.t) && rm.lib.animal && !rm.lib.animal.off && rm.lib.animal.no === 1 && rm.n === 0, JSON.stringify(rm));
// 받다 끊김 → 이어 받기(받은 파일 건너뜀) / 서재에 없는 책은 다음 시작 때 반쯤 받은 파일 치우기
{
  const meta = () => pg.evaluate(async () => (await (await caches.open('meta-v1')).keys()).map((k) => new URL(k.url).pathname));
  const nb = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
  await pg.goto(S + '/#book-hamlet'); await pg.waitForTimeout(1200);
  FAIL = 6; await pg.click('[data-dl]');
  for (let i = 0; i < 100; i++) { await pg.waitForTimeout(150); if (!/저장하는 중/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  const f1 = await pg.evaluate(() => ({ t: document.querySelector('[data-dl]').textContent, toast: document.getElementById('toast').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')) }));
  const m1 = await meta(), n1 = await nb();
  ok('끊기면 실패 안내·상태 줄 되돌림·받다 만 기록', /기기에 저장 ·/.test(f1.t) && /저장하지 못했어요/.test(f1.toast) && !f1.lib.hamlet && m1.includes('/__part/hamlet.json') && n1 > 0, JSON.stringify({ t: f1.t, m1, n1 }));
  FAIL = null; await pg.click('[data-dl]');
  for (let i = 0; i < 200; i++) { await pg.waitForTimeout(150); if (/저장됨/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  const m2 = await meta();
  ok('다시 누르면 끝까지(받다 만 기록 없어짐)', !m2.includes('/__part/hamlet.json') && m2.includes('/__books/hamlet.json'), JSON.stringify(m2));
  // 서재에 없는 책이 끊김 → 새로 열면 치움
  const before = await nb();
  await pg.goto(S + '/#book-kafka'); await pg.waitForTimeout(1200);
  FAIL = 5; await pg.click('[data-dl]');
  for (let i = 0; i < 100; i++) { await pg.waitForTimeout(150); if (!/저장하는 중/.test(await pg.evaluate(() => document.querySelector('[data-dl]').textContent))) break; }
  FAIL = null; const mid2 = await nb(), m3 = await meta();
  await pg.goto(S + '/#home'); await pg.reload(); await pg.waitForTimeout(4000);
  const m4 = await meta(), after = await nb();
  ok('서재에 없는 받다 만 책은 다음 시작 때 치움', m3.includes('/__part/kafka.json') && !m4.includes('/__part/kafka.json') && mid2 > before && after === before, JSON.stringify({ before, mid2, after, m4 }));
  // 받는 중에 서재에서 빼기 막기
  const lib = await pg.evaluate(() => JSON.parse(localStorage.getItem('ob-lib')));
  ok('받은 책들 서재 기록', !!(lib.hamlet && lib.hamlet.off) && !lib.kafka, JSON.stringify(Object.keys(lib)));
}
// ---- 12-16: 읽으면 스스로 저장 ----
{
  const libOf = () => pg.evaluate(() => JSON.parse(localStorage.getItem('ob-lib')));
  const line = () => pg.evaluate(() => document.querySelector('[data-dl]')?.textContent || '');
  // ① 지운 책(animal, no=1)은 Wi-Fi에서 20초 넘게 읽어도 다시 받지 않는다
  await pg.evaluate(() => localStorage.setItem('lab-met', '0'));
  await pg.goto(S + '/#home'); await pg.reload(); await pg.waitForTimeout(2500);
  ok('앱: 시작할 때 서비스 워커를 둔다(다음부터 앱 틀이 기기에서 열림) + 첫 화면 뒤 ready()', await pg.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()) && window.__ready === true));
  await pg.goto(S + '/#read-animal-1'); await pg.waitForTimeout(23000);
  const l1 = await libOf();
  ok('기기에서 지운 책은 읽어도 다시 받지 않음', !l1.animal.off && l1.animal.no === 1, JSON.stringify(l1.animal));
  // ② 모바일 데이터: 읽어도 받지 않고 Wi-Fi를 기다린다 → Wi-Fi가 되면 스스로 저장
  await pg.evaluate(() => localStorage.setItem('lab-met', '1'));
  await pg.goto(S + '/#home'); await pg.reload(); await pg.waitForTimeout(1500);
  await pg.goto(S + '/#book-oldman'); await pg.waitForTimeout(1500);
  const s0 = await line();
  await pg.goto(S + '/#read-oldman-1'); await pg.waitForTimeout(23000);
  const l2 = await libOf();
  await pg.goto(S + '/#book-oldman'); await pg.waitForTimeout(1200);
  const s1 = await line();
  ok('모바일 데이터: 읽어도 받지 않고 Wi-Fi를 기다림', /읽으면 기기에 저장돼요/.test(s0) && l2.oldman && !l2.oldman.off && l2.oldman.w === 1 && /Wi-Fi에 연결되면/.test(s1), `${s0} → ${s1} ${JSON.stringify(l2.oldman)}`);
  await pg.evaluate(() => { localStorage.setItem('lab-met', '0'); window.dispatchEvent(new Event('online')); });
  let s2 = ''; for (let i = 0; i < 240; i++) { await pg.waitForTimeout(250); s2 = await line(); if (/저장됨/.test(s2)) break; }
  const l3 = await libOf();
  ok('Wi-Fi가 되면 기다리던 책을 스스로 저장', /기기에 저장됨/.test(s2) && l3.oldman.off && !l3.oldman.w, `${s2} ${JSON.stringify(l3.oldman)}`);
  // ③ Wi-Fi: 20초 넘게 읽으면 누르지 않아도 저장(알림 없이)
  await pg.goto(S + '/#read-huck-1'); await pg.waitForTimeout(21000);
  let l4 = {}; for (let i = 0; i < 400; i++) { await pg.waitForTimeout(250); l4 = await libOf(); if (l4.huck && l4.huck.off) break; }
  const quiet = await pg.evaluate(() => document.getElementById('toast').textContent);
  ok('Wi-Fi: 읽기만 해도 기기에 저장(알림 없음)', !!(l4.huck && l4.huck.off) && !/저장했어요/.test(quiet), JSON.stringify(l4.huck) + ' toast=' + quiet);
  // ③-2 스스로 받던 중에 모바일 데이터로 바뀌면: 받던 파일까지만 하고 멈춤(받은 파일·받다 만 기록은 남음) → Wi-Fi를 기다렸다가 이어 받는다
  {
    const metaK = () => pg.evaluate(async () => (await (await caches.open('meta-v1')).keys()).map((k) => new URL(k.url).pathname));
    const nbk = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
    const n0 = await nbk(); LAG = 200;
    await pg.goto(S + '/#read-demian-1');
    let started = false; for (let i = 0; i < 140; i++) { await pg.waitForTimeout(250); if ((await metaK()).includes('/__part/demian.json')) { started = true; break; } }
    await pg.waitForTimeout(1200);
    await pg.evaluate(() => localStorage.setItem('lab-met', '1'));   // 모바일 데이터로 바뀜
    let l6 = {}; for (let i = 0; i < 60; i++) { await pg.waitForTimeout(250); l6 = await libOf(); if (l6.demian && l6.demian.w) break; }
    const nA = await nbk(); await pg.waitForTimeout(2500); const nB = await nbk(), mA = await metaK();
    ok('받는 중에 모바일 데이터로 바뀌면 멈추고 Wi-Fi를 기다림(받은 파일은 남음)', started && l6.demian && l6.demian.w === 1 && !l6.demian.off && nA > n0 && nA === nB && nA - n0 < 240 && mA.includes('/__part/demian.json'), JSON.stringify({ started, lib: l6.demian, got: nA - n0, later: nB - n0 }));
    LAG = 0; await pg.evaluate(() => { localStorage.setItem('lab-met', '0'); window.dispatchEvent(new Event('online')); });
    let l7 = {}; for (let i = 0; i < 400; i++) { await pg.waitForTimeout(250); l7 = await libOf(); if (l7.demian && l7.demian.off) break; }
    const mB = await metaK();
    ok('Wi-Fi가 되면 받다 만 책을 이어 받아 끝냄', !!(l7.demian && l7.demian.off && !l7.demian.w) && !mB.includes('/__part/demian.json') && mB.includes('/__books/demian.json'), JSON.stringify(l7.demian));
  }
  // ④ 저장 관리: 모두 지우기
  await pg.goto(S + '/#shelf'); await pg.waitForTimeout(1000); await pg.click('[data-svset]'); await pg.waitForTimeout(500);
  const pn = await pg.evaluate(() => document.querySelector('#saveP .svs')?.textContent);
  await pg.click('[data-svclear]'); await pg.waitForTimeout(500); await pg.click('#sAsk [data-ask="1"]'); await pg.waitForTimeout(3000);
  const l5 = await libOf(), nb2 = await pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
  ok('저장 관리: 저장한 책 수·용량, 모두 지우기', /\d+권 · 약 [\d.]+MB/.test(pn || '') && !Object.values(l5).some((e) => e.off) && nb2 === 0 && Object.keys(l5).length >= 4, `${pn} books-cache=${nb2}`);
  // ⑤ 느린 연결: 저장해 둔 앱 틀이 있으면 3초 뒤 그것으로 연다
  await pg.goto('about:blank');   // 같은 문서에서 #만 바꾸면 문서를 다시 받지 않는다
  SLOW = 7000; const t1 = Date.now(); await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }); const dt = Date.now() - t1; SLOW = 0;
  await pg.waitForTimeout(1500);
  ok('느린 연결: 3초 뒤 저장해 둔 앱 틀로 열림', dt > 2500 && dt < 6000 && await pg.evaluate(() => !!document.querySelector('.banner')), dt + 'ms');
  await pg.waitForTimeout(5000);
  // ⑥ 앱 틀 자리에는 앱 문서만: 다른 문서(글꼴 라이선스 글)를 주소로 연 뒤에도, 끊긴 채 앱이 열린다
  await pg.goto(S + '/fonts/OFL-MaruBuri.txt'); await pg.waitForTimeout(1200);
  OFF = true; await ctx.setOffline(true);
  await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }).catch(() => {}); await pg.waitForTimeout(2000);
  ok('앱 틀 자리에는 앱 문서만(다른 문서를 연 뒤에도 끊긴 채 앱이 열림)', await pg.evaluate(() => !!document.querySelector('.tabs') && !!document.querySelector('.banner')));
  OFF = false; await ctx.setOffline(false); await pg.goto(S + '/#home'); await pg.waitForTimeout(1500);
}
ok('오류 없음', !errs.length, errs.slice(0, 5).join(' | '));
// 랭킹 API
const rk = await pg.evaluate(async () => (await fetch('/api/rank')).json());
ok('랭킹 API 모양', Array.isArray(rk.d) && Array.isArray(rk.w) && Array.isArray(rk.m), JSON.stringify(rk).slice(0, 120));
const bad = await pg.evaluate(async () => (await fetch('/api/read', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Dev': 'abcdefghijklmnop1234' }, body: JSON.stringify({ book: 'nope' }) })).status);
ok('없는 책 알림은 거절', bad === 400, String(bad));
await br.close(); await mf.dispose();
console.log(`${R.filter(Boolean).length}/${R.length}`);
