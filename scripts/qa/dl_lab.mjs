// 바로 읽기·기기에 저장 시험: Miniflare(https, 실제 _worker = site/api.js + site/r2/worker.js, R2·D1) 위에 운영 주소를 흉내 내고 앱의 바로 읽기·서재·기기에 저장·오프라인·랭킹 알림·캡처 막기 신호를 본다
// 쓰는 법: miniflare·playwright가 설치된 폴더에 이 파일을 복사해 그 폴더에서 `node dl_lab.mjs <저장소> <build_packages.py가 만든 꾸러미 폴더>` (ESM import는 파일이 있는 폴더 기준이라 복사해야 함. FAIL이 있으면 고칠 것. INFO 줄은 점검이 아니라 본 것을 적어 둔 것)
// 12-16 밤(사용자: “다운받기는 약간 진입장벽있으니 그냥 웹툰처럼 누르면 바로 볼수있게 예전형식처럼”): 책은 누르면 바로 열린다(책 소개·홈의 ‘읽기’, 리더 주소 — 묻지 않고, 책 소개로 돌리지 않고, 읽는다고 기기에 저장하지 않는다).
//   기기에 저장은 고르는 것: 책 소개의 상태 줄([data-dl])을 누르면 글·그림을 먼저 받고(알림) 음악은 이어서(Wi-Fi), 모바일 데이터·연결 종류를 모르는 폰은 저장하기 전에 묻는다. 이용권(월정액) 잠금은 끝의 ‘이용권’ 묶음(서버를 유료 모드로 바꿔 시험)
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const [REPO, PKG] = process.argv.slice(2);
const PORT = +process.env.LAB_PORT || 8791;   // 다른 시험(r2_lab)과 함께 돌릴 때는 LAB_PORT로 바꾼다
const FAST = +process.env.LAB_FAST || 4000;   // ‘읽기’를 누른 뒤 리더가 다 보이기까지 넘으면 안 되는 시간(ms). 이 시험 기계에서 잰 값의 몇 배로 넉넉히 둔다
const R = []; const ok = (n, c, i = '') => { R.push(c); console.log(c ? 'PASS' : 'FAIL', n, i); };
const info = (n, i = '') => console.log('INFO', n, typeof i === 'string' ? i : JSON.stringify(i));   // 점검이 아닌 것: 잰 시간·그대로 두기로 한 동작을 적어 둔다
const walk = (d, b = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name), b) : [path.relative(b, path.join(d, e.name))]);
const CT = { json: 'application/json', webp: 'image/webp', mp4: 'audio/mp4', js: 'text/javascript', html: 'text/html', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg', txt: 'text/plain' };
const STATE = path.resolve('state-dl'); fs.rmSync(STATE, { recursive: true, force: true });
const script = fs.readFileSync(`${REPO}/site/api.js`, 'utf8') + '\n' + fs.readFileSync(`${REPO}/site/r2/worker.js`, 'utf8');
// opts(더할 바인딩): 같은 저장소(R2·D1)를 둔 채 서버 설정만 바꿔 다시 띄울 수 있게(이용권 유료 모드 시험)
const opts = (more = {}) => { const o = convertV4MiniflareOptions({ modules: true, script, compatibilityDate: '2026-12-01', r2Buckets: ['BOOKS'], d1Databases: ['DB'],
  r2Persist: STATE + '/r2', d1Persist: STATE + '/d1', cachePersist: STATE + '/cache', bindings: { ALLOW: '*', CUR_TTL: '0', SALT: 'lab', ...more }, cf: { country: 'KR' }, port: PORT, host: '127.0.0.1', https: true });
  o.resourcePersistencePath = STATE; return o; };
const mf = new Miniflare(opts()); await mf.ready;
const bucket = await mf.getR2Bucket('BOOKS');
for (const k of walk(PKG)) await bucket.put(k, fs.readFileSync(path.join(PKG, k)), { httpMetadata: { contentType: CT[k.split('.').pop()] || 'application/octet-stream' } });
await bucket.put('sw.js', fs.readFileSync(`${REPO}/site/r2/sw.js`), { httpMetadata: { contentType: CT.js } });
const db = await mf.getD1Database('DB');
for (const st of fs.readFileSync(`${REPO}/schema.sql`, 'utf8').replace(/--[^\n]*/g, '').split(';').map((x) => x.trim()).filter(Boolean)) await db.prepare(st).run();
console.log('lab ready');
const { chromium } = require('playwright');
const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
let OFF = false, FAIL = null, SLOW = 0, LAG = 0, MLAG = 0, MCUT = false;   // MLAG = n: 음악 파일 하나마다 n밀리초 늦춘다(글·그림 다음에 오는 음악 단계를 붙잡아 보려고)   // MCUT: 음악 파일은 오다가 끊긴 것처럼
//   // SLOW = n: 문서(앱 틀) 요청을 n밀리초 늦춘다   // FAIL = n: 앞으로 n개 파일만 받고 그 뒤 요청은 끊긴 것처럼   // LAG = n: 내용 파일(/f/) 하나마다 n밀리초 늦춘다
const GATE = { id: null, n: 0 };   // GATE.id = 책: 그 책의 목록(/api/books/<id>)에 서버가 늘 ‘이용권 없음’(403 pass)으로 답하는 것처럼. n = 그렇게 답한 횟수
// 운영 주소로 가는 요청(서비스 워커가 보내는 것 포함)을 로컬 Miniflare로 돌린다. OFF면 연결 끊김처럼
// wire(컨텍스트, { nosw: sw.js를 404로(서비스 워커를 못 쓰는 곳), hits: 책 목록(/api/books/…) 요청을 적을 배열 })
const wire = (c, o = {}) => c.route('https://oraedoen-munjang.pages.dev/**', async (route) => { try {
  if (OFF) return await route.abort('internetdisconnected');
  if (o.nosw && /\/sw\.js(?:\?|$)/.test(route.request().url())) return await route.fulfill({ status: 404, contentType: 'text/plain', body: 'no sw' });
  if (o.hits && /\/api\/books\//.test(route.request().url())) o.hits.push(route.request().url());
  if (GATE.id && new RegExp(`/api/books/${GATE.id}(?:\\?|$)`).test(route.request().url())) { GATE.n++; return await route.fulfill({ status: 403, contentType: 'application/json', body: '{"error":"pass"}' }); }
  if (FAIL !== null && !/\/api\//.test(route.request().url()) && /\/f\//.test(route.request().url()) && FAIL-- <= 0) return await route.abort('connectionreset');
  if (SLOW && /pages\.dev\/(?:$|\?|#)/.test(route.request().url())) await new Promise((r) => setTimeout(r, SLOW));
  if (LAG && /\/f\//.test(route.request().url())) await new Promise((r) => setTimeout(r, LAG));
  const h = { ...(await route.request().allHeaders()) }; if (h.origin) h.origin = `https://127.0.0.1:${PORT}`;   // allHeaders: 쿠키(이용권)도 함께 넘긴다
  const resp = await route.fetch({ url: route.request().url().replace('https://oraedoen-munjang.pages.dev', `https://127.0.0.1:${PORT}`), headers: h });
  const au = /^audio\//.test(resp.headers()['content-type'] || '');
  if (MLAG && au) await new Promise((r) => setTimeout(r, MLAG));
  if (MCUT && au) return await route.abort('connectionreset');
  await route.fulfill({ response: resp });
} catch (_) { try { await route.abort(); } catch (__) {} } });   // 서비스 워커가 받던 일을 끊으면(같은 책을 새로 청함) 그 요청은 이미 버려져 있다
await wire(ctx);
// 앱 다리 흉내. lab-met(0·1)을 적어 두면 연결 종류를 아는 앱처럼(metered), 없으면 연결 종류를 모르는 곳처럼 군다
// + 지켜보기(window.__w): ‘읽기’를 누른 때(t0)부터 리더가 보이기까지(open 감춤이 풀림 · clear 떠오르기 시작 · full 다 보임), 그 사이 주소가 거친 곳(h)·묻는 창이 떴는지(ask)·‘읽기’ 단추의 글(cta)과 busy 표시.
//   ‘읽기’ 단추의 글은 문서가 바뀌어도 남게 lab-cta(본 글 모두)·lab-busy에도 적는다
const boot = (c) => c.addInitScript(() => { window.__sec = []; window.__hap = []; window.SemperApp = { setReading: (v) => window.__sec.push(v), setDark: () => {}, haptic: (k) => window.__hap.push(k), ready: () => { window.__ready = true; } };
  try { const m = localStorage.getItem('lab-met'); if (m !== null) window.SemperApp.metered = () => localStorage.getItem('lab-met') === '1'; } catch (e) {}
  const W = window.__w = { t0: 0, open: 0, clear: 0, full: 0, h: [], ask: false, cta: [], busy: false }; let all = null;
  W.reset = () => { Object.assign(W, { t0: 0, open: 0, clear: 0, full: 0, h: [location.hash], ask: false, cta: [], busy: false }); };
  setInterval(() => { try {
    const h = location.hash; if (W.h[W.h.length - 1] !== h) W.h.push(h);
    const a = document.getElementById('sAsk'); if (a && a.classList.contains('open')) W.ask = true;
    for (const x of document.querySelectorAll('[data-cta]')) { const t = x.textContent, b = x.getAttribute('aria-busy') === 'true' || x.classList.contains('busy');
      if (!W.cta.includes(t)) W.cta.push(t); if (b) W.busy = true;
      if (!all) all = JSON.parse(localStorage.getItem('lab-cta') || '[]');
      if (!all.includes(t)) { all.push(t); localStorage.setItem('lab-cta', JSON.stringify(all)); } if (b) localStorage.setItem('lab-busy', '1'); }
    const r = document.getElementById('v-read');
    if (r && !r.hidden) { const n = performance.now(); if (!W.open) W.open = n; if (!r.classList.contains('fadein')) { if (!W.clear) W.clear = n; if (!W.full && getComputedStyle(r).opacity === '1') W.full = n; } }
  } catch (e) {} }, 16);
  document.addEventListener('click', (e) => { try { if (e.target.closest('a[href^="#read-"]')) W.t0 = performance.now(); } catch (_) {} }, true); });
await boot(ctx);
// 새 기기처럼(저장소가 빈 다른 창): Wi-Fi인 앱으로 시작한다
const fresh = async (o, b = br) => { const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
  await wire(c, o); await c.addInitScript(() => { try { if (localStorage.getItem('lab-met') === null) localStorage.setItem('lab-met', '0'); } catch (e) {} }); await boot(c); return c; };
const pg = await ctx.newPage(); const errs = [];
pg.on('pageerror', (e) => errs.push('PE ' + e.message)); pg.on('console', (m) => m.type() === 'error' && !OFF && errs.push(m.text()));
const S = 'https://oraedoen-munjang.pages.dev';
const sleep = (ms) => pg.waitForTimeout(ms);
const shot = async (n) => { if (process.env.SHOTS) await pg.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }).catch(() => {}); };   // SHOTS=<폴더>: 눈으로 볼 화면을 남긴다
const line = (p = pg) => p.evaluate(() => document.querySelector('[data-dl]')?.textContent || '');
const ctaT = () => pg.evaluate(() => document.querySelector('[data-cta]')?.textContent || '');
const hashOf = () => pg.evaluate(() => location.hash);
const libOf = (p = pg) => p.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}'));
const toastT = (p = pg) => p.evaluate(() => document.getElementById('toast').textContent);
const toastClr = (p = pg) => p.evaluate(() => { document.getElementById('toast').textContent = ''; });   // 알림 글은 사라진 뒤에도 남아 있다 → ‘새 알림이 없음’을 보려면 먼저 비운다
const inReader = () => pg.evaluate(() => !document.getElementById('v-read').hidden);
const askOf = () => pg.evaluate(() => ({ open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent, d: document.querySelector('#askD').hidden ? '' : document.querySelector('#askD').textContent, ok: document.querySelector('#sAsk [data-ask="1"]').textContent }));
const metaK = () => pg.evaluate(async () => (await (await caches.open('meta-v1')).keys()).map((k) => new URL(k.url).pathname));
const nbk = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
const musK = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname).filter((p) => p.startsWith('/music/')));
const swList = (p = pg) => p.evaluate(() => new Promise((res) => { const w = navigator.serviceWorker.controller; if (!w) return res(null); const ch = new MessageChannel(); ch.port1.onmessage = (e) => res(e.data.result); w.postMessage({ type: 'list' }, [ch.port2]); }));
const until = async (fn, ms = 30000, step = 150) => { const t = Date.now(); for (;;) { const v = await fn(); if (v) return v; if (Date.now() - t > ms) return v; await sleep(step); } };
const manOf = (id) => { const rel = JSON.parse(fs.readFileSync(path.join(PKG, 'releases', JSON.parse(fs.readFileSync(path.join(PKG, 'current.json'), 'utf8')).rel + '.json'), 'utf8')); const b = rel.books.find((x) => x.id === id); return JSON.parse(fs.readFileSync(path.join(PKG, 'books', id, b.ver + '.json'), 'utf8')); };
const musicOf = (id) => Object.keys(manOf(id).files).filter((p) => p.startsWith('music/')).map((p) => '/' + p);
const setMet = async (v) => { await pg.evaluate((x) => { x === null ? localStorage.removeItem('lab-met') : localStorage.setItem('lab-met', x); }, v); };
// 그 책이 기기에 저장된 흔적: 서재 기록(lib) · books-v1에 든 그 책의 파일 수(목록의 경로들 + 책 데이터의 내용 주소) · meta-v1의 기록(다 받음 __books · 받다 맒 __part)
const savedOf = (id, p = pg) => { const man = manOf(id), paths = [...Object.keys(man.files).map((x) => '/' + x), '/' + man.files[man.data][0]];
  return p.evaluate(async ([id, paths]) => { const keys = async (k) => (await caches.has(k)) ? (await (await caches.open(k)).keys()).map((r) => new URL(r.url).pathname) : [];
    return { lib: JSON.parse(localStorage.getItem('ob-lib') || '{}')[id] || null, files: (await keys('books-v1')).filter((x) => paths.includes(x)).length, meta: (await keys('meta-v1')).filter((x) => x === `/__books/${id}.json` || x === `/__part/${id}.json`) }; }, [id, paths]); };
const unsaved = (s) => !!s.lib && !!(s.lib.a || s.lib.r) && !s.lib.off && !s.lib.mu && s.files === 0 && !s.meta.length;   // 서재에는 담겼지만(a·r) 기기에는 아무것도 저장되지 않음
const cachesOf = (p = pg) => p.evaluate(async () => { const n = async (k) => (await caches.has(k)) ? (await (await caches.open(k)).keys()).length : 0; let mb = null; try { mb = +((await navigator.storage.estimate()).usage / 1e6).toFixed(1); } catch (e) {}
  return { books: await n('books-v1'), meta: await n('meta-v1'), rt: await n('rt-v1'), shell: await n('shell-v1'), usedMB: mb, dlAny: localStorage.getItem('ob-dlAny') }; });
// 지켜보기 읽기: ms = 누른 때(주소를 바꾼 때·앱을 연 때)부터 리더가 다 보이기까지, start = 떠오르기 시작하기까지
const wOf = (p = pg) => p.evaluate(() => { const w = window.__w, d = (x) => x ? Math.round(x - w.t0) : null; return { ms: d(w.full), start: d(w.clear), h: w.h, ask: w.ask, cta: w.cta, busy: w.busy }; });
const wReset = (p = pg) => p.evaluate(() => window.__w.reset());
const shown = (p = pg, ms = 20000) => p.waitForFunction(() => window.__w && window.__w.full > 0, null, { timeout: ms, polling: 20 }).then(() => true, () => false);
const hashGo = (h, p = pg) => p.evaluate((h) => { window.__w.reset(); window.__w.t0 = performance.now(); location.hash = h; }, h);   // 주소를 바꿔 들어가기(링크·서재의 이어 읽기)
const TM = []; const tm = (n, w) => TM.push(`${n} ${w.ms}ms(떠오르기 시작 ${w.start}ms)`);
const READ = ['읽기 시작', '이어 읽기'], plain = (w) => !w.ask && !w.busy && w.cta.every((t) => READ.includes(t));   // 읽는 길: 묻지 않고, ‘읽기’ 단추에 진행률·busy가 없다
const SAVE = /^연결 없이 읽으려면글·그림 [\d.]+MB, 음악 [\d.]+MB기기에 저장$/, SAVED = '기기에 저장됨연결 없이도 읽어요';   // 상태 줄: 저장하지 않은 책 · 다 저장한 책
const mbT = (x) => x ? `${x < 10 ? x.toFixed(1) : Math.round(x)}MB` : '';
const NEVER = 'goriot';   // 이 창에서 한 번도 열지 않는 책(오늘의 고전·대표 책·홈 랭킹에 나오지 않는 책이어야 미리 받기에도 걸리지 않는다)

const r0 = await pg.goto(S + '/'); await sleep(2500); console.log('home', r0.status(), errs);
const home = await pg.evaluate(() => ({ cap: document.querySelector('.rkhd small')?.textContent, books: Object.keys(window.BOOKS).length, ver: window.BOOKS.animal._ver, mb: window.BOOKS.animal._mb, cmb: window.BOOKS.animal._cmb, pass: JSON.parse(localStorage.getItem('ob-pass') || 'null') }));
ok('홈·랭킹(빈 기록 → 새로 나온 순 안내)', /기록이 아직 없어/.test(home.cap || ''), JSON.stringify(home));
ok('이용권: 열어 둔 동안은 잠그지 않음(mode open)', home.pass && home.pass.mode === 'open' && home.pass.ok === true, JSON.stringify(home.pass));
ok('카탈로그에 글·그림 용량(_cmb)과 전체 용량(_mb)', home.cmb > 0 && home.mb > home.cmb, `${home.cmb} / ${home.mb}`);
const hb = await pg.evaluate(() => document.querySelector('#v-home .banner a[href^="#read-"]').getAttribute('href')), HB = hb.split('-')[1];   // 오늘의 고전(날마다 바뀐다)
{
  await pg.goto(S + '/#shelf'); await sleep(800);
  const e0 = await pg.evaluate(() => ({ t: document.querySelector('#v-shelf .empty p')?.innerText || '', n: document.querySelectorAll('.grid.lib .bk').length, lib: localStorage.getItem('ob-lib') }));
  ok('빈 서재: ‘읽기 시작한 책이 여기에 차례로 쌓여요’', /읽기 시작한 책이 여기에 차례로 쌓여요\./.test(e0.t) && e0.n === 0 && e0.lib === '{}', JSON.stringify(e0)); await shot('00-shelf-empty');
}

// ---- ① 책 소개: 단추는 ‘읽기’ 하나(바로 열린다), 그 아래 상태 줄은 연결 없이 읽으려는 사람만 쓰는 ‘기기에 저장’ ----
await pg.goto(S + '/#book-animal'); await sleep(1500);
const b0 = await pg.evaluate(() => ({ dl: document.querySelector('[data-dl]').textContent, small: document.querySelector('[data-dl] small')?.textContent || '', b: document.querySelector('[data-dl] b')?.textContent || '', n: document.querySelectorAll('#v-book .bi .btn').length, cta: document.querySelector('[data-cta]').textContent,
  busy: document.querySelector('[data-cta]').getAttribute('aria-busy') === 'true' || document.querySelector('[data-cta]').classList.contains('busy'), page: document.querySelector('#v-book').innerText }));
ok('상태 줄: 연결 없이 읽으려면 + 글·그림·음악 용량 + ‘기기에 저장’', SAVE.test(b0.dl) && b0.small === `글·그림 ${mbT(home.cmb)}, 음악 ${mbT(Math.round((home.mb - home.cmb) * 10) / 10)}` && b0.b === '기기에 저장', b0.dl);
ok('단추는 ‘읽기 시작’ 하나(진행률·busy 없음)', b0.n === 1 && b0.cta === '읽기 시작' && !b0.busy, b0.cta); await shot('01-book');
ok('남은 시간·읽는 시간 표시 없음', !/\d+\s*분/.test(b0.page) && !/읽는 시간|남음/.test(b0.page), (b0.page.match(/[^\n]*\d+\s*분[^\n]*/) || [''])[0]);
{
  // 연결 종류를 알 수 없는 폰(브라우저): ‘기기에 저장’을 누르면 받기 전에 용량을 알리고 한 번 묻는다
  await pg.click('[data-dl]'); await sleep(600);
  const u = await askOf();
  await shot('02-ask-unsure'); await pg.click('#sAsk [data-ask="0"]'); await sleep(900);
  const u2 = { lib: (await libOf()).animal || null, meta: await metaK(), n: await nbk(), h: await hashOf(), dl: await line() };
  ok('연결 종류를 모르는 폰: ‘기기에 저장’을 누르면 용량·요금을 알리고 묻는다(‘저장’), 취소하면 저장하지 않음', u.open && u.t === '기기에 저장할까요?' && /^글과 그림 [\d.]+MB, 음악 [\d.]+MB를 기기에 담아요\. Wi-Fi가 아니면 데이터 요금이 들 수 있어요\.$/.test(u.d) && u.ok === '저장'
    && !u2.lib && !u2.meta.length && u2.n === 0 && u2.h === '#book-animal' && SAVE.test(u2.dl), JSON.stringify({ u, u2 }));
}
// ---- ② 바로 읽기: 책 소개의 ‘읽기’·홈의 ‘읽기’·리더 주소(주소 바꿈, 앱을 새로 엶) 어디서든 묻지 않고, 책 소개로 돌리지 않고 리더가 열린다. 읽는다고 기기에 저장하지 않는다 ----
{
  const st = () => pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, where: document.getElementById('where').textContent, text: document.querySelector('#txt')?.innerText.length || 0 }));
  // (가) 책 소개의 ‘읽기 시작’ — 아직 연결 종류를 모르는 폰(저장은 묻는 곳)에서도 읽기는 묻지 않는다
  await wReset(); await pg.click('[data-cta]'); const o1 = await shown(); const w1 = await wOf(), s1 = await st(); tm('책 소개의 ‘읽기 시작’', w1); await shot('03-reader-now');
  ok('바로 읽기: 책 소개의 ‘읽기 시작’ → 묻지 않고 바로 리더(연결 종류를 몰라도)', o1 && w1.ms !== null && w1.ms < FAST && w1.h.join() === '#book-animal,#read-animal-0' && plain(w1) && s1.r && s1.where === '표지', JSON.stringify({ w1, s1 }));
  // (나) 홈(오늘의 고전)의 ‘읽기 시작’
  await pg.goto(S + '/#home'); await sleep(1200);
  await wReset(); await pg.click('#v-home .banner a[href^="#read-"]'); const o2 = await shown(); const w2 = await wOf(), s2 = await st(); tm('홈의 ‘읽기 시작’', w2);
  ok('바로 읽기: 홈의 ‘읽기 시작’ → 책 소개를 거치지 않고 바로 리더', o2 && w2.ms !== null && w2.ms < FAST && w2.h.join() === '#home,' + hb && plain(w2) && s2.r && s2.h === hb, JSON.stringify({ hb, w2, s2 }));
  // (다) 리더 주소로 바꿈(링크·서재의 이어 읽기)
  await pg.goto(S + '/#home'); await sleep(1200);
  await hashGo('#read-kafka-1'); const o3 = await shown(); const w3 = await wOf(), s3 = await st(); tm('리더 주소로 바꿈', w3);
  ok('바로 읽기: 리더 주소로 바꿈 → 책 소개를 거치지 않고 그 장', o3 && w3.ms !== null && w3.ms < FAST && w3.h.join() === '#home,#read-kafka-1' && plain(w3) && s3.r && /^1 \/ \d+장$/.test(s3.where) && s3.text > 500, JSON.stringify({ w3, s3 }));
  // (라) 리더 주소로 앱을 새로 엶(주소창·새로 고침). 여기부터는 Wi-Fi인 앱처럼
  await setMet('0'); await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-2'); const o4 = await shown(); const w4 = await wOf(), s4 = await st(); tm('리더 주소로 앱을 새로 엶(문서를 받기 시작한 때부터)', w4);
  const sec4 = await pg.evaluate(() => window.__sec);
  ok('바로 읽기: 리더 주소로 앱을 새로 엶 → 책 소개를 거치지 않고 그 장이 열림(리더가 보이기 전에 캡처 막기)', o4 && w4.ms !== null && w4.ms < FAST * 2 && w4.h.join() === '#read-hamlet-2' && plain(w4) && s4.r && /^2 \/ \d+장$/.test(s4.where) && s4.text > 500 && sec4[0] === true, JSON.stringify({ w4, s4, sec4 }));
  // 리더 20초 → 읽음 알림 한 번. 그리고 그만큼 읽어도 기기에 저장하지 않는다(예전에는 앱·Wi-Fi에서 20초 읽으면 스스로 저장했다)
  await sleep(22000);
  const rows = (await db.prepare('SELECT book, day FROM reads').all()).results;
  ok('리더 20초 → 읽음 알림 한 번(D1)', rows.length === 1 && rows[0].book === 'hamlet', JSON.stringify(rows));
  const ids = [...new Set(['animal', HB, 'kafka', 'hamlet'])], ns = {}; for (const id of ids) ns[id] = await savedOf(id);
  const cs = await cachesOf(), sl = await swList(), lib = await libOf();
  ok('읽기는 기기에 저장하지 않는다: 네 갈래로 열고 한 권은 20초 넘게 읽은 뒤에도 서재에만 담김(off·mu 없음) · meta-v1·books-v1 비어 있음 · 워커의 저장 목록 없음', ids.every((id) => unsaved(ns[id])) && Object.keys(lib).sort().join() === ids.slice().sort().join()
    && cs.books === 0 && cs.meta === 0 && cs.dlAny === null && Array.isArray(sl) && sl.length === 0, JSON.stringify({ lib, files: ids.map((id) => ns[id].files), caches: cs, sl }));
  info('읽기만 한 기기에 남는 것(작은 돌림 캐시: rt-v1 최근 그림 · shell-v1 앱 틀·책 데이터·글꼴)', cs);
}
// ---- ③ 기기에 저장(Wi-Fi): 상태 줄을 누르면 묻지 않고 받는다. 글·그림을 다 받으면 알림, 음악은 이어서. 리더는 스스로 열리지 않고 ‘읽기’ 단추는 그대로 ----
{
  await pg.goto(S + '/#book-animal'); await pg.reload(); await sleep(1800);   // 앱을 다시 엶(Wi-Fi인 앱)
  const c0 = await ctaT();
  LAG = 20; MLAG = 1200; await toastClr(); await wReset(); const t0 = Date.now(); await pg.click('[data-dl]');
  const seen = { dl: '', bar: false, cls: false, stay: true, ask: false };
  for (let i = 0; i < 500; i++) { await sleep(60);
    const s = await pg.evaluate(() => ({ h: location.hash, d: document.querySelector('[data-dl]')?.textContent || '', bar: !!document.querySelector('[data-dl] .svp i'), cls: !!document.querySelector('[data-dl]')?.classList.contains('busy'), ask: document.querySelector('#sAsk').classList.contains('open'),
      r: !document.getElementById('v-read').hidden, off: !!(JSON.parse(localStorage.getItem('ob-lib') || '{}').animal || {}).off }));
    if (/^기기에 저장하는 중 \d+%$/.test(s.d)) { if (!seen.dl) await shot('04-saving'); seen.dl = s.d; seen.bar = seen.bar || s.bar; seen.cls = seen.cls || s.cls; }
    if (s.h !== '#book-animal' || s.r) seen.stay = false; if (s.ask) seen.ask = true;
    if (s.off) break; }
  const dt = Date.now() - t0;
  const a1 = await pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, lib: JSON.parse(localStorage.getItem('ob-lib')).animal, toast: document.getElementById('toast').textContent }));
  const mid = { mu: a1.lib && a1.lib.mu, list: (await swList()).find((x) => x.id === 'animal' && !x.part) };
  await sleep(1500); const a1b = { h: await hashOf(), r: await inReader(), cta: await ctaT() }, ws = await wOf();   // 조금 더 지켜본다: 리더가 스스로 열리지 않아야 한다
  ok('저장하는 동안: 상태 줄에 진행률·막대, 책 소개에 머묾, ‘읽기’ 단추는 그대로(진행률·busy 없음), Wi-Fi에서는 묻지 않음', /^기기에 저장하는 중 \d+%$/.test(seen.dl) && seen.bar && seen.cls && seen.stay && !seen.ask && ws.cta.join() === c0 && !ws.busy && READ.includes(c0), JSON.stringify({ seen, cta: ws.cta }));
  ok('글·그림을 다 받으면: ‘기기에 저장했어요’ 알림 + off·mu, 리더는 스스로 열리지 않음(음악을 기다리지 않음)', a1.lib && a1.lib.off === home.ver && a1.lib.mu === 1 && a1.toast === '『동물농장』을 기기에 저장했어요. 연결이 없어도 읽을 수 있어요' && a1.h === '#book-animal' && !a1.r && a1b.h === '#book-animal' && !a1b.r && a1b.cta === c0,
    `${(dt / 1000).toFixed(1)}s ${JSON.stringify({ a1, a1b })}`);
  LAG = 0;
  const mus = await until(async () => { const t = await line(); return /^음악을 받는 중 \d+%$/.test(t) ? t : (await libOf()).animal.mu ? '' : 'done'; }, 8000, 60); MLAG = 0;
  await until(async () => !(await libOf()).animal.mu, 90000, 250);
  const a2 = { lib: (await libOf()).animal, meta: await metaK(), dl: await line(), have: (await musK()).length, want: musicOf('animal').length, list: (await swList()).find((x) => x.id === 'animal' && !x.part) };
  ok('음악은 이어서 받음(상태 줄에 진행) → 다 받으면 ‘기기에 저장됨 · 연결 없이도 읽어요’', mid.mu === 1 && mid.list && mid.list.core === true && /^음악을 받는 중 \d+%$/.test(mus) && !a2.lib.mu && a2.lib.off === home.ver && a2.meta.includes('/__books/animal.json') && !a2.meta.includes('/__part/animal.json') && a2.dl === SAVED && a2.have === a2.want && !a2.list.core,
    JSON.stringify({ mid, mus, dl: a2.dl, have: a2.have, want: a2.want })); await shot('05-saved');
  // 저장하는 중에 ‘읽기’를 누르면: 기다리지 않고 바로 열리고, 저장은 뒤에서 이어져 끝나면 알린다
  await pg.goto(S + '/#book-hamlet'); await sleep(1500);
  const hc = await ctaT();
  LAG = 150; await toastClr(); await pg.click('[data-dl]');
  const pr = await until(async () => { const m = /^기기에 저장하는 중 (\d+)%$/.exec(await line()); return !!m && +m[1] >= 3; }, 30000, 40);
  await wReset(); await pg.click('[data-cta]'); const o5 = await shown(); const w5 = await wOf(); tm('기기에 저장하는 중에 ‘이어 읽기’', w5);
  const during = await pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, off: !!(JSON.parse(localStorage.getItem('ob-lib')).hamlet || {}).off, dl: document.querySelector('[data-dl="hamlet"]')?.textContent || '' }));
  const fin = await until(async () => !!((await libOf()).hamlet || {}).off, 90000, 100); LAG = 0;
  const after = await pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, toast: document.getElementById('toast').textContent }));
  ok('저장하는 중에 ‘읽기’를 누르면: 기다리지 않고 바로 리더, 저장은 뒤에서 이어져 끝나면 알림', pr && hc === '이어 읽기' && o5 && w5.ms !== null && w5.ms < FAST && w5.h.join() === '#book-hamlet,#read-hamlet-2' && plain(w5) && during.r && !during.off && /^기기에 저장하는 중 \d+%$/.test(during.dl)
    && fin && after.r && after.h === '#read-hamlet-2' && after.toast === '『햄릿』을 기기에 저장했어요. 연결이 없어도 읽을 수 있어요', JSON.stringify({ pr, hc, w5, during, fin, after }));
  await until(async () => !(await libOf()).hamlet.mu, 90000, 250);
}
await pg.goto(S + '/#shelf'); await sleep(800);
const sec = await pg.evaluate(() => window.__sec);
ok('캡처 막기: 리더 들어가면 켜고 나가면 끔', JSON.stringify(sec.slice(-2)) === '[true,false]' && sec[0] === false, JSON.stringify(sec));
// 서재: 책마다 { id: 표시 }. ⤓ = 기기에 저장됨(.offm), ☁ = 예전의 ‘기기에 없음’ 구름(.offm.need, 이제는 없어야 한다)
const shelfOf = () => pg.evaluate(() => ({ shn: document.querySelector('#v-shelf .shn')?.textContent || '', need: document.querySelectorAll('.offm.need').length,
  m: Object.fromEntries([...document.querySelectorAll('.grid.lib .bk')].map((x) => [x.querySelector('a[href^="#book-"]').getAttribute('href').slice(6), x.querySelector('.offm.need') ? '☁' : x.querySelector('.offm') ? '⤓' : ''])) }));
{
  const sh = await shelfOf(), lib = await libOf(), idsL = Object.keys(lib), kf = await savedOf('kafka');   // kafka: 읽기만 한 책. 그 뒤 앱을 다시 열었고(Wi-Fi인 앱) 다른 책 둘을 저장했다 → 그래도 저장되지 않은 채여야 한다
  ok('서재: 기기에 저장한 책에만 표시(읽기만 한 책은 표시 없음 — 앱을 다시 연 뒤에도 저장되지 않음, 구름 표시는 없어짐) · ‘N권 · 최근에 읽거나 저장한 순’', sh.m.animal === '⤓' && sh.m.hamlet === '⤓' && sh.m.kafka === '' && unsaved(kf) && idsL.every((id) => sh.m[id] === (lib[id].off ? '⤓' : '')) && Object.keys(sh.m).length === idsL.length && sh.need === 0
    && sh.shn === `${idsL.length}권 · 최근에 읽거나 저장한 순`, JSON.stringify({ ...sh, kafka: kf })); await shot('06-shelf');
}
// ---- ④ 비행기 모드: 기기에 저장한 책은 열리고, 연 적도 저장한 적도 없는 책은 열리지 않는다 ----
OFF = true; await ctx.setOffline(true);
await pg.goto(S + '/#read-animal-2'); await sleep(3000);
const off = await pg.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth) }));
ok('비행기 모드: 기기에 저장한 책 2장 글·그림', off.h === '#read-animal-2' && off.text > 500 && off.imgs.length && off.imgs.every((w) => w > 0), JSON.stringify(off));
await pg.goto(S + '/#home'); await sleep(1500);
ok('비행기 모드: 홈도 열림', await pg.evaluate(() => !!document.querySelector('.banner')));
{
  await toastClr(); await pg.evaluate((id) => { location.hash = `#read-${id}-1`; }, NEVER); await sleep(2500);
  const o2 = await pg.evaluate((id) => ({ h: location.hash, r: !document.getElementById('v-read').hidden, toast: document.getElementById('toast').textContent, lib: JSON.parse(localStorage.getItem('ob-lib'))[id] || null }), NEVER);
  ok('비행기 모드: 연 적도 저장한 적도 없는 책은 열리지 않고 알림, 주소는 홈으로', !o2.r && o2.h === '#home' && o2.toast === '연결이 없어요. 기기에 저장한 책만 읽을 수 있어요' && !o2.lib, JSON.stringify(o2));
  // 연결해서 읽기만 한 책(저장하지 않음): 앱 틀·돌림 캐시에 남은 만큼은 열릴 수 있다(그대로 두기로 한 동작) → 본 것을 적어 둔다. 1장은 아까 연 장, 3장은 연 적 없는 장
  const peek = async (h) => { await toastClr(); await pg.evaluate((h) => { location.hash = h; }, h); await sleep(3000);
    return pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth), toast: document.getElementById('toast').textContent })); };
  const k1 = await peek('#read-kafka-1'); await shot('07-offline-unsaved'); const k3 = await peek('#read-kafka-3');
  info('비행기 모드: 연결해서 읽기만 한(저장하지 않은) 책 — 아까 연 1장 / 연 적 없는 3장', { k1, k3 });
  // 끊긴 채 ‘기기에 저장’을 누르면: 받으려 들지 않고 알린다
  await pg.evaluate(() => { location.hash = '#book-kafka'; }); await sleep(1500);
  const kd0 = await line(); let kd = { toast: '', ask: false, lib: null };
  if (kd0) { await toastClr(); await pg.click('[data-dl]'); await sleep(600); kd = { toast: await toastT(), ask: (await askOf()).open, lib: (await libOf()).kafka || null }; }
  ok('비행기 모드: ‘기기에 저장’을 누르면 연결이 없다고 알림(묻지도 받지도 않음)', SAVE.test(kd0) && kd.toast === '연결이 없어요. 연결된 뒤에 다시 눌러 주세요' && !kd.ask && kd.lib && !kd.lib.off && !(await metaK()).some((x) => /kafka/.test(x)), JSON.stringify({ kd0, kd }));
}
OFF = false; await ctx.setOffline(false); await pg.goto(S + '/#home'); await sleep(800);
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
  const r = await pg.evaluate(() => new Promise((res) => { const ch = new MessageChannel(); const seen = []; ch.port1.onmessage = (e) => { if (e.data.type === 'progress' || e.data.type === 'alive') return; if (e.data.type === 'core') { seen.push('core'); return; } res({ ...e.data, seen }); }; navigator.serviceWorker.controller.postMessage({ type: 'download', id: 'animal' }, [ch.port2]); }));
  const gone = await pg.evaluate(async (p) => !(await (await caches.open('books-v1')).match(new URL(p, location.origin).href)), drop);
  ok('새 판 다시 받기: 바뀐 것만(0개) + 빠진 그림 지움 + 글·그림 끝 알림(core)', r.type === 'done' && r.result.fetched === 0 && r.result.ver === 'f0f0f0f0f0f0' && gone && r.seen.join() === 'core' && !r.result.core, JSON.stringify(r.result) + ' ' + drop);
  await pg.evaluate(() => { const L = JSON.parse(localStorage.getItem('ob-lib')); L.animal.off = 'f0f0f0f0f0f0'; localStorage.setItem('ob-lib', JSON.stringify(L)); });
}
// ---- ⑤ 기기에서 지우기 → 서재에 남고, 누르면 다시 받지 않고 연결해서 바로 읽는다 ----
let dialogs = 0; pg.on('dialog', (d) => { dialogs++; d.accept(); });
{
  await pg.goto(S + '/#book-animal'); await pg.reload(); await sleep(1500);
  await until(async () => (await line()) === SAVED, 20000, 150); await sleep(300);   // 앱을 열면 새 판을 조용히 맞춘다(그동안은 눌러도 듣지 않는다)
  await pg.click('[data-dl]'); await sleep(500);
  const q = await askOf();
  await pg.click('#sAsk [data-ask="0"]'); await sleep(500);
  const kept = await pg.evaluate(() => !!JSON.parse(localStorage.getItem('ob-lib')).animal.off);
  ok('지우기는 앱 안의 묻는 창으로(브라우저 confirm 없음), 취소하면 그대로', q.open && q.t === '『동물농장』을 기기에서 지울까요?' && q.ok === '지우기' && q.d === '서재와 읽은 자리, 밑줄은 그대로 남아요. 연결되어 있으면 그대로 읽을 수 있어요.' && kept && dialogs === 0, JSON.stringify(q));
  const nA = await nbk();
  await toastClr(); await pg.click('[data-dl]'); await sleep(500); await pg.click('#sAsk [data-ask="1"]'); await sleep(1500);
  const rm = { t: await line(), lib: (await libOf()).animal, n: await nbk(), list: (await swList()).map((x) => x.id), cta: await ctaT(), toast: await toastT() };
  ok('기기에서 지우기(서재·읽은 자리는 남음, 파일은 비움) → 상태 줄은 다시 ‘기기에 저장’', SAVE.test(rm.t) && rm.lib && !rm.lib.off && !rm.lib.mu && rm.n < nA && !rm.list.includes('animal') && rm.list.includes('hamlet') && rm.toast === '기기에서 지웠어요' && READ.includes(rm.cta), JSON.stringify({ ...rm, nA }));
  await pg.goto(S + '/#shelf'); await sleep(800);
  const sh2 = await shelfOf();
  await shot('08-shelf-removed');
  ok('서재: 기기에서 지운 책은 표시 없이 그대로 남음(구름 표시 없음)', sh2.m.animal === '' && sh2.m.hamlet === '⤓' && sh2.need === 0 && Object.values(sh2.m).filter((x) => x === '⤓').length === 1, JSON.stringify(sh2));
  // 서재에서 그 책의 ‘이어 읽기’ 주소로, 그리고 책 소개의 ‘읽기’로 → 다시 받지 않고 바로 열린다
  const bf = { n: await nbk(), s: await savedOf('animal') };
  await hashGo('#read-animal-1'); const o6 = await shown(); const w6 = await wOf(); tm('기기에서 지운 책(리더 주소)', w6); await sleep(2500);
  await pg.goto(S + '/#book-animal'); await sleep(1200); const dl6 = await line();
  await wReset(); await pg.click('[data-cta]'); const o7 = await shown(); const w7 = await wOf(); tm('기기에서 지운 책(책 소개의 ‘읽기’)', w7); await sleep(2500);
  const af = { n: await nbk(), s: await savedOf('animal'), list: (await swList()).map((x) => x.id) };
  ok('지운 책을 누르면 다시 받지 않고 바로 열림(연결해서 읽음)', o6 && w6.ms !== null && w6.ms < FAST && w6.h.join() === '#shelf,#read-animal-1' && plain(w6) && o7 && w7.ms !== null && w7.ms < FAST && /^#book-animal,#read-animal-\d+$/.test(w7.h.join()) && plain(w7) && SAVE.test(dl6)
    && af.n === bf.n && unsaved(af.s) && bf.s.files === 0 && !af.list.includes('animal'), JSON.stringify({ w6, w7, dl6, bf, af }));
}
// ---- ⑥ 저장하다 끊김 → 이어 받기(받은 파일 건너뜀) / 서재에 없는 책은 다음 시작 때 반쯤 받은 파일 치우기 ----
{
  await pg.goto(S + '/#book-kafka'); await sleep(1200);
  const kc = await ctaT();
  FAIL = 6; await toastClr(); await wReset(); await pg.click('[data-dl]');
  await until(async () => /저장하지 못했어요/.test(await toastT()) && !/저장하는 중/.test(await line()), 20000, 100);
  const f1 = { t: await line(), cta: await ctaT(), busy: await pg.evaluate(() => document.querySelector('[data-dl]').classList.contains('busy')), toast: await toastT(), lib: (await libOf()).kafka || null, h: await hashOf(), r: await inReader() };
  const m1 = await metaK(), wf = await wOf();
  ok('저장하다 끊기면 실패 안내·상태 줄 되돌림·받다 만 기록(‘읽기’ 단추는 그대로)', SAVE.test(f1.t) && f1.cta === kc && READ.includes(kc) && !f1.busy && plain(wf) && f1.toast === '저장하지 못했어요. 연결을 확인하고 다시 눌러 주세요' && f1.lib && !f1.lib.off && f1.h === '#book-kafka' && !f1.r && m1.includes('/__part/kafka.json'), JSON.stringify({ f1, m1 }));
  // 다시 누르면 이어 받는다. 그동안(저장하는 중) 서재에서 빼려 하면 막는다
  FAIL = null; LAG = 120; MLAG = 1500; await pg.click('[data-dl]');
  await until(async () => /^기기에 저장하는 중 \d+%$/.test(await line()), 15000, 50);
  await pg.goto(S + '/#shelf'); await sleep(700); await pg.click('[data-shedit]'); await sleep(300); await toastClr(); await pg.click('[data-librm="kafka"]'); await sleep(500);
  const bz = { toast: await toastT(), lib: (await libOf()).kafka || null, ask: (await askOf()).open };
  await pg.click('[data-shedit]'); LAG = 0; MLAG = 0;
  ok('저장하는 중인 책은 서재에서 뺄 수 없음(알림)', bz.toast === '기기에 저장하는 중이에요. 끝난 뒤에 빼 주세요' && !!bz.lib && !bz.ask, JSON.stringify(bz));
  await until(async () => { const e = (await libOf()).kafka; return !!(e && e.off && !e.mu); }, 120000, 250);
  const m2 = await metaK();
  ok('다시 누르면 끝까지 저장(받다 만 기록 없어짐)', !!(await libOf()).kafka.off && !m2.includes('/__part/kafka.json') && m2.includes('/__books/kafka.json'), JSON.stringify(m2));
  // 서재에 없던 책이 끊김 → 저장하기 시작한 책은 서재에 남는다(다시 누르면 이어 받는다). 그 책을 서재에서 빼면 반쯤 받은 파일은 다음 시작 때 치운다
  const before = await nbk();
  await pg.goto(S + '/#book-huck'); await sleep(1200);
  FAIL = 5; await toastClr(); await pg.click('[data-dl]');
  await until(async () => /저장하지 못했어요/.test(await toastT()) && !/저장하는 중/.test(await line()), 20000, 100);
  FAIL = null; const mid2 = await nbk(), m3 = await metaK();
  await pg.goto(S + '/#shelf'); await sleep(800);
  const hk0 = (await libOf()).huck || null, hkM = (await shelfOf()).m.huck;
  await pg.click('[data-shedit]'); await sleep(300); await toastClr(); await pg.click('[data-librm="huck"]'); await sleep(700);
  const hk1 = { lib: (await libOf()).huck || null, meta: await metaK(), toast: await toastT(), ask: (await askOf()).open };
  await pg.click('[data-shedit]');
  ok('저장하다 끊긴 책은 서재에 남고(표시 없음), 묻지 않고 서재에서 뺄 수 있다', hk0 && !hk0.off && hkM === '' && !hk1.lib && !hk1.ask && hk1.toast === '『허클베리 핀의 모험』을 서재에서 뺐어요' && hk1.meta.includes('/__part/huck.json'), JSON.stringify({ hk0, hkM, hk1: { lib: hk1.lib, toast: hk1.toast } }));
  await pg.goto(S + '/#home'); await pg.reload(); await sleep(4000);
  const m4 = await metaK(), after = await nbk();
  ok('서재에 없는 받다 만 책은 다음 시작 때 치움', m3.includes('/__part/huck.json') && !m4.includes('/__part/huck.json') && mid2 > before && after === before, JSON.stringify({ before, mid2, after, m4 }));
  // 음악을 받다 끊김(Wi-Fi): 글·그림은 이미 있으니 조용히 ‘음악을 아직 다 받지 못했어요 · 이어 받기’ → 누르면 묻지 않고 이어 받는다
  const want = musicOf('huck'), haveN = async () => (await musK()).filter((p) => want.includes(p)).length;
  await pg.goto(S + '/#book-huck'); await sleep(1200);
  MLAG = 1500; await toastClr(); await pg.click('[data-dl]');
  await until(async () => !!((await libOf()).huck || {}).off, 60000, 40); MCUT = true;
  const cut = await until(async () => (await line()) === '음악을 아직 다 받지 못했어요이어 받기', 30000, 100);
  const c1 = { t: await line(), lib: (await libOf()).huck, toast: await toastT(), have: await haveN() }; await shot('09-music-left');
  MCUT = false; MLAG = 0; await pg.click('[data-dl]'); await sleep(300); const asked = (await askOf()).open;
  await until(async () => !(await libOf()).huck.mu, 120000, 250); await sleep(300);
  const c2 = { t: await line(), lib: (await libOf()).huck, have: await haveN() };
  ok('음악을 받다 끊기면(Wi-Fi): 조용히 ‘음악을 아직 다 받지 못했어요 · 이어 받기’ → 누르면 묻지 않고 이어 받아 ‘기기에 저장됨’', cut && c1.lib.off && c1.lib.mu === 1 && c1.toast === '『허클베리 핀의 모험』을 기기에 저장했어요. 연결이 없어도 읽을 수 있어요' && c1.have < want.length && !asked && !c2.lib.mu && c2.t === SAVED && c2.have === want.length,
    JSON.stringify({ cut, c1, asked, c2, want: want.length }));
  const lib = await libOf();
  ok('저장한 책들 서재 기록', !!(lib.hamlet && lib.hamlet.off) && !!(lib.kafka && lib.kafka.off) && !!(lib.huck && lib.huck.off) && !!lib.animal && !lib.animal.off, JSON.stringify(Object.keys(lib).map((id) => id + (lib[id].off ? '⤓' : ''))));
}
// ---- ⑦ 모바일 데이터: 읽기는 묻지 않고 바로. 저장은 받기 전에 묻고 글·그림만 받는다. 음악은 Wi-Fi에서 ----
{
  await setMet('1'); await pg.goto(S + '/#home'); await pg.reload(); await sleep(1500);
  await pg.goto(S + '/#book-oldman'); await sleep(1500);
  const oc = await ctaT(); await pg.click('[data-dl]'); await sleep(600);
  const q = await askOf();
  await shot('10-ask-cell'); await pg.click('#sAsk [data-ask="0"]'); await sleep(1200);
  const no = { lib: (await libOf()).oldman || null, dl: await line(), cta: await ctaT(), h: await hashOf(), meta: (await metaK()).filter((x) => /oldman/.test(x)) };
  ok('모바일 데이터: 저장하기 전에 묻는다(용량 안내), 취소하면 저장하지 않음', q.open && q.t === '모바일 데이터로 저장할까요?' && /^글과 그림 [\d.]+MB를 기기에 담아요\. 음악은 Wi-Fi에서 이어 받아요\.$/.test(q.d) && q.ok === '저장' && !(no.lib && no.lib.off) && SAVE.test(no.dl) && no.cta === oc && READ.includes(oc) && no.h === '#book-oldman' && !no.meta.length, JSON.stringify({ q, no }));
  await wReset(); await pg.click('[data-cta]'); const o8 = await shown(); const w8 = await wOf(); tm('모바일 데이터에서 ‘읽기 시작’', w8); await sleep(800);
  const s8 = await savedOf('oldman');
  ok('모바일 데이터: ‘읽기’는 묻지 않고 바로 열림(저장하지 않음)', o8 && w8.ms !== null && w8.ms < FAST && /^#book-oldman,#read-oldman-\d+$/.test(w8.h.join()) && plain(w8) && unsaved(s8), JSON.stringify({ w8, s8 }));
  await pg.goto(S + '/#book-oldman'); await sleep(1200);
  await toastClr(); await pg.click('[data-dl]'); await sleep(600); await pg.click('#sAsk [data-ask="1"]');
  const sv = await until(async () => !!((await libOf()).oldman || {}).off, 60000, 100); const tsv = await toastT(); await sleep(2500);
  const want = musicOf('oldman'), have = (await musK()).filter((p) => want.includes(p));
  const c1 = { lib: (await libOf()).oldman, list: (await swList()).find((x) => x.id === 'oldman' && !x.part), meta: (await metaK()).filter((x) => /oldman/.test(x)), h: await hashOf(), r: await inReader() };
  const s1 = await line(); await shot('11-music-wifi'); await sleep(3000); const still = (await libOf()).oldman;
  ok('모바일 데이터: 글·그림만 저장(알림), 음악은 받지 않고 Wi-Fi를 기다림, 리더는 스스로 열리지 않음', sv && c1.lib.off && c1.lib.mu === 1 && c1.list && c1.list.core === true && have.length === 0 && s1 === '음악은 Wi-Fi에서 받아요지금 받기' && still.mu === 1
    && tsv === '『노인과 바다』를 기기에 저장했어요. 연결이 없어도 읽을 수 있어요' && c1.h === '#book-oldman' && !c1.r, JSON.stringify({ c1, have: have.length, s1, tsv }));
  // 음악이 없는 채로 읽기(끊긴 채): 글·그림은 열린다
  OFF = true; await ctx.setOffline(true);
  await pg.goto(S + '/#read-oldman-1'); await sleep(2500);
  const o3 = await pg.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth) }));
  ok('음악을 아직 못 받은 책도 끊긴 채로 글·그림은 열림', o3.h === '#read-oldman-1' && o3.text > 500 && o3.imgs.length && o3.imgs.every((w) => w > 0), JSON.stringify(o3));
  OFF = false; await ctx.setOffline(false);
  await pg.goto(S + '/#book-oldman'); await sleep(800);
  // Wi-Fi가 되면 남은 음악을 스스로 이어 받는다(알림 없이)
  await toastClr(); await pg.evaluate(() => { localStorage.setItem('lab-met', '0'); window.dispatchEvent(new Event('online')); });
  await until(async () => !(await libOf()).oldman.mu, 120000, 250); await sleep(400);
  const c2 = { lib: (await libOf()).oldman, s: await line(), have: (await musK()).filter((p) => want.includes(p)).length, list: (await swList()).find((x) => x.id === 'oldman' && !x.part), toast: await toastT() };
  ok('Wi-Fi가 되면 남은 음악을 스스로 이어 받음(알림 없음)', !c2.lib.mu && c2.s === SAVED && c2.have === want.length && !c2.list.core && c2.toast === '', JSON.stringify(c2));
}
// ⑧ 음악을 받는 중에 모바일 데이터로 바뀌면: 받던 파일까지만 하고 멈춤 → Wi-Fi에서 이어 받음
{
  const want = musicOf('demian');
  await pg.goto(S + '/#book-demian'); await sleep(1500);
  MLAG = 1500; await pg.click('[data-dl]');
  await until(async () => { const e = (await libOf()).demian; return !!(e && e.off); }, 60000, 40);
  await setMet('1');
  await until(async () => /^음악은 Wi-Fi에서 받아요/.test(await line()), 30000, 250);
  const nA = (await musK()).filter((p) => want.includes(p)).length; await sleep(3500); const nB = (await musK()).filter((p) => want.includes(p)).length;
  const d1 = { lib: (await libOf()).demian, meta: (await metaK()).filter((x) => /demian/.test(x)), s: await line(), h: await hashOf() };
  ok('음악을 받는 중에 모바일 데이터로 바뀌면 멈추고 Wi-Fi를 기다림(받은 파일은 남음)', d1.lib.off && d1.lib.mu === 1 && nA === nB && nA < want.length && d1.meta.includes('/__part/demian.json') && d1.meta.includes('/__books/demian.json') && d1.s === '음악은 Wi-Fi에서 받아요지금 받기' && d1.h === '#book-demian', JSON.stringify({ d1, nA, nB, want: want.length }));
  // ‘지금 받기’: 모바일 데이터로 음악을 받을지 묻고, 받는다
  MLAG = 0; await pg.click('[data-dl]'); await sleep(600);
  const q2 = await askOf();
  await pg.click('#sAsk [data-ask="1"]');
  await until(async () => !(await libOf()).demian.mu, 180000, 250);
  const d2 = { lib: (await libOf()).demian, meta: (await metaK()).filter((x) => /demian/.test(x)), have: (await musK()).filter((p) => want.includes(p)).length };
  ok('‘지금 받기’: 모바일 데이터로 음악을 받을지 묻고 끝까지 받음', q2.open && q2.t === '모바일 데이터로 음악을 받을까요?' && /^음악 [\d.]+MB를 받아요\.$/.test(q2.d) && q2.ok === '받기' && !d2.lib.mu && !d2.meta.includes('/__part/demian.json') && d2.have === want.length, JSON.stringify({ q2, d2 }));
}
// ⑨ 저장 관리: ‘모바일 데이터로도 저장’을 켜면 묻지 않고 음악까지 받는다 · 저장한 책을 서재에서 빼기 · 기기에 저장한 책 수와 용량 · 모두 지우기
{
  await pg.goto(S + '/#shelf'); await sleep(1000); await pg.click('[data-svset]'); await sleep(500);
  const tg0 = await pg.evaluate(() => ({ c: document.querySelector('[data-as="cell"]').getAttribute('aria-checked'), l: document.querySelector('[data-as="cell"] span').childNodes[0].nodeValue }));
  await pg.click('[data-as="cell"]'); await sleep(300);
  const tg1 = await pg.evaluate(() => ({ c: document.querySelector('[data-as="cell"]').getAttribute('aria-checked'), n: document.querySelectorAll('#saveP [data-as]').length, as: JSON.parse(localStorage.getItem('ob-as')) }));
  await pg.click('#sSave [data-close]'); await sleep(400);
  await pg.goto(S + '/#book-n1984'); await sleep(1500); await pg.click('[data-dl]'); await sleep(500);
  const asked = (await askOf()).open;
  const sv = await until(async () => { const e = (await libOf()).n1984; return !!(e && e.off && !e.mu); }, 120000, 250);
  const want = musicOf('n1984'), have = (await musK()).filter((p) => want.includes(p)).length, st = { h: await hashOf(), r: await inReader(), dl: await line() };
  ok('‘모바일 데이터로도 저장’을 켜면 묻지 않고 음악까지', tg0.c === 'false' && tg0.l === '모바일 데이터로도 저장' && tg1.c === 'true' && tg1.n === 1 && tg1.as.cell === true && !asked && sv && have === want.length && st.h === '#book-n1984' && !st.r && st.dl === SAVED, JSON.stringify({ tg0, tg1, asked, have, want: want.length, st }));
  // 저장한 책을 서재에서 빼기: 파일도 함께 지운다고 묻는다
  await pg.goto(S + '/#shelf'); await sleep(1000); await pg.click('[data-shedit]'); await sleep(300); await pg.click('[data-librm="n1984"]'); await sleep(500);
  const rq = await askOf(); await pg.click('#sAsk [data-ask="0"]'); await sleep(400); const keptN = !!((await libOf()).n1984 || {}).off;
  await toastClr(); await pg.click('[data-librm="n1984"]'); await sleep(500); await pg.click('#sAsk [data-ask="1"]'); await sleep(1500);
  const rr = { lib: (await libOf()).n1984 || null, list: (await swList()).map((x) => x.id), s: await savedOf('n1984'), toast: await toastT(), shelf: Object.keys((await shelfOf()).m) };
  await pg.click('[data-shedit]'); await sleep(300);
  ok('저장한 책을 서재에서 빼기: 파일도 함께 지운다고 묻고(취소하면 그대로) → 서재·파일 모두 없어짐', rq.open && rq.t === '『1984』를 서재에서 뺄까요?' && rq.d === '기기에 저장한 파일도 함께 지워요.' && rq.ok === '빼기' && keptN && !rr.lib && !rr.list.includes('n1984') && rr.s.files === 0 && !rr.s.meta.length
    && rr.toast === '『1984』를 서재에서 뺐어요' && !rr.shelf.includes('n1984'), JSON.stringify({ rq, keptN, rr }));
  await pg.click('[data-svset]'); await sleep(500);
  const pn = await pg.evaluate(() => ({ svs: document.querySelector('#saveP .svs')?.textContent, hd: [...document.querySelectorAll('#saveP .set > div > span')].map((x) => x.textContent), fine: document.querySelector('#saveP .fine')?.textContent || '' })); await shot('12-save-panel');
  const l4 = await libOf(), kept = Object.keys(l4).filter((id) => l4[id].off).sort(), nLib = kept.length;
  await pg.click('[data-as="cell"]'); await sleep(200);
  await pg.click('[data-svclear]'); await sleep(500);
  const cq = await askOf();
  await toastClr(); await pg.click('#sAsk [data-ask="1"]'); await sleep(3500);
  const l5 = await libOf(), nb2 = await nbk(), list2 = await swList(), t5 = await toastT();
  ok('저장 관리: 기기에 저장한 책 수·용량, 모두 지우기(서재에는 남음)', new RegExp(`^${nLib}권 · 약 [\\d.]+MB$`).test(pn.svs || '') && kept.join() === 'demian,hamlet,huck,kafka,oldman' && pn.hd.includes('기기에 저장한 책') && /^책은 누르면 바로 읽어요\. 연결 없이 읽고 싶은 책만 책 소개에서 기기에 저장해요\./.test(pn.fine)
    && cq.t === `기기에 저장한 책 ${nLib}권을 모두 지울까요?` && cq.ok === '모두 지우기' && !Object.values(l5).some((e) => e.off) && nb2 === 0 && !list2.length && Object.keys(l5).length === Object.keys(l4).length && t5 === '기기에서 지웠어요', `${pn.svs} · ${cq.t} · books-cache=${nb2} · ${t5}`);
}
// ⑨-2 연결 종류를 모르는 폰에서 ‘저장’을 고르면: 묻는 글이 알린 대로 글·그림에 이어 음악까지 받는다(①에서는 취소만 해 봤다)
{
  await setMet(null); await pg.goto(S + '/#home'); await pg.reload(); await sleep(1500);
  await pg.goto(S + '/#book-heart'); await sleep(1500);
  const want = musicOf('heart'), title = await pg.evaluate(() => window.BOOKS.heart.title); await toastClr(); await pg.click('[data-dl]'); await sleep(600);
  const q = await askOf(); await pg.click('#sAsk [data-ask="1"]');
  const sv = await until(async () => { const e = (await libOf()).heart; return !!(e && e.off && !e.mu); }, 120000, 200); await sleep(300);
  const u = { lib: (await libOf()).heart, dl: await line(), have: (await musK()).filter((p) => want.includes(p)).length, h: await hashOf(), r: await inReader(), toast: await toastT() };
  ok('연결 종류를 모르는 폰: 묻는 창에서 ‘저장’을 고르면 글·그림에 이어 음악까지 저장(알림, 리더는 열리지 않음)', q.open && q.t === '기기에 저장할까요?' && /^글과 그림 [\d.]+MB, 음악 [\d.]+MB를 기기에 담아요\. Wi-Fi가 아니면 데이터 요금이 들 수 있어요\.$/.test(q.d) && q.ok === '저장' && sv && u.dl === SAVED && want.length > 0 && u.have === want.length
    && u.h === '#book-heart' && !u.r && u.toast.startsWith(`『${title}』`) && /』[을를] 기기에 저장했어요\. 연결이 없어도 읽을 수 있어요$/.test(u.toast), JSON.stringify({ q, sv, u, want: want.length }));
}
await setMet('0');
// ⑩ 느린 연결: 저장해 둔 앱 틀이 있으면 3초 뒤 그것으로 연다
await pg.goto('about:blank');   // 같은 문서에서 #만 바꾸면 문서를 다시 받지 않는다
SLOW = 7000; const t1 = Date.now(); await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }); const dt1 = Date.now() - t1; SLOW = 0;
await sleep(1500);
ok('느린 연결: 3초 뒤 저장해 둔 앱 틀로 열림', dt1 > 2500 && dt1 < 6000 && await pg.evaluate(() => !!document.querySelector('.banner')), dt1 + 'ms');
await sleep(5000);
// ⑪ 앱 틀 자리에는 앱 문서만: 다른 문서(글꼴 라이선스 글)를 주소로 연 뒤에도, 끊긴 채 앱이 열린다
await pg.goto(S + '/fonts/OFL-MaruBuri.txt'); await sleep(1200);
OFF = true; await ctx.setOffline(true);
await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(2000);
ok('앱 틀 자리에는 앱 문서만(다른 문서를 연 뒤에도 끊긴 채 앱이 열림)', await pg.evaluate(() => !!document.querySelector('.tabs') && !!document.querySelector('.banner')));
OFF = false; await ctx.setOffline(false); await pg.goto(S + '/#home'); await sleep(1500);
ok('오류 없음(열어 둔 동안)', !errs.length, errs.slice(0, 5).join(' | '));
{
  const seenCta = await pg.evaluate(() => ({ cta: JSON.parse(localStorage.getItem('lab-cta') || '[]'), busy: localStorage.getItem('lab-busy') }));
  ok('‘읽기’ 단추의 글은 처음부터 끝까지 ‘읽기 시작’·‘이어 읽기’뿐(진행률·busy 없음)', seenCta.cta.length > 0 && seenCta.cta.every((t) => READ.includes(t)) && seenCta.busy === null, JSON.stringify(seenCta));
}
// 랭킹 API
const rk = await pg.evaluate(async () => (await fetch('/api/rank')).json());
ok('랭킹 API 모양', Array.isArray(rk.d) && Array.isArray(rk.w) && Array.isArray(rk.m), JSON.stringify(rk).slice(0, 120));
const bad = await pg.evaluate(async () => (await fetch('/api/read', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Dev': 'abcdefghijklmnop1234' }, body: JSON.stringify({ book: 'nope' }) })).status);
ok('없는 책 알림은 거절', bad === 400, String(bad));
// ---- ⑪-2 새 기기(빈 저장소)의 다른 창에서: 읽기만 해서는 저장되지 않음 · 독립 검토(12-16)에서 나온 경우들 ----
{
  // 새 기기(Wi-Fi인 앱)에 리더 주소로 바로 들어와 20초 넘게 읽는다: 예전(읽으면 스스로 저장)이라면 저장이 시작됐을 조건 → 아무것도 저장되지 않아야 한다
  {
    const c0 = await fresh(); const p0 = await c0.newPage(); const e0 = []; p0.on('pageerror', (e) => e0.push('PE ' + e.message));
    await p0.goto(S + '/#read-kafka-1'); const o0 = await shown(p0, 30000); const w0 = await wOf(p0); tm('새 기기: 리더 주소로 앱을 처음 엶(문서를 받기 시작한 때부터, 이용권 확인 포함)', w0);
    await p0.waitForTimeout(21500);
    const n0 = { s: await savedOf('kafka', p0), lib: Object.keys(await libOf(p0)), c: await cachesOf(p0), sl: await swList(p0), h: await p0.evaluate(() => location.hash), text: await p0.evaluate(() => document.querySelector('#txt')?.innerText.length || 0) };
    ok('새 기기(Wi-Fi인 앱): 리더 주소로 바로 열리고, 20초 넘게 읽어도 기기에 저장하지 않음(books-v1·meta-v1 비어 있음)', o0 && w0.ms !== null && w0.ms < FAST * 2 && w0.h.join() === '#read-kafka-1' && plain(w0) && n0.text > 500 && unsaved(n0.s) && n0.lib.join() === 'kafka'
      && n0.c.books === 0 && n0.c.meta === 0 && n0.c.dlAny === null && (n0.sl === null || n0.sl.length === 0) && !e0.length, JSON.stringify({ w0, n0, e0 }));
    // 기기에 저장할 공간이 모자람 · 서버가 거듭 이용권 탓을 함(기기가 아는 이용권은 멀쩡): 까닭을 알리고 상태 줄은 제자리로
    await p0.evaluate(() => { location.hash = '#book-kafka'; }); await p0.waitForSelector('[data-dl="kafka"]'); await p0.waitForTimeout(1000);
    await p0.evaluate(() => { navigator.storage.estimate = () => Promise.resolve({ quota: 3e6, usage: 2e6 }); }); await toastClr(p0);
    await p0.click('[data-dl]'); await p0.waitForTimeout(900);
    const f0 = { toast: await toastT(p0), dl: await line(p0), s: await savedOf('kafka', p0), any: (await cachesOf(p0)).dlAny };
    await p0.evaluate(() => { delete navigator.storage.estimate; });
    ok('저장할 공간이 모자라면: ‘기기에 저장할 공간이 부족해요’(받지 않음, 상태 줄 제자리)', f0.toast === '기기에 저장할 공간이 부족해요' && SAVE.test(f0.dl) && unsaved(f0.s) && f0.any === null, JSON.stringify(f0));
    GATE.id = 'kafka'; GATE.n = 0; await toastClr(p0); await p0.click('[data-dl]');
    await p0.waitForFunction(() => /저장하지 못했어요/.test(document.getElementById('toast').textContent), null, { timeout: 30000 }).catch(() => {}); await p0.waitForTimeout(500);
    const g0 = { toast: await toastT(p0), dl: await line(p0), s: await savedOf('kafka', p0), n: GATE.n, wall: await p0.evaluate(() => document.querySelector('#sPass').classList.contains('open')) }; GATE.id = null;
    ok('서버가 거듭 이용권이 없다고 하면(기기의 이용권은 멀쩡): 한 번만 다시 해 보고 ‘잠시 뒤에 다시 눌러 주세요’(벽 없음)', g0.toast === '저장하지 못했어요. 잠시 뒤에 다시 눌러 주세요' && g0.n === 2 && SAVE.test(g0.dl) && unsaved(g0.s) && !g0.wall && !e0.length, JSON.stringify({ g0, e0 }));
    await c0.close();
  }
  // 서비스 워커를 등록할 수 없는 곳(sw.js를 못 받음): 읽기는 그대로 바로 열리고, 저장은 할 수 없다고 알린 뒤 ‘서재에 담기’ 꼴이 된다
  const c2 = await fresh({ nosw: true }); const p2 = await c2.newPage(); const e2 = []; p2.on('pageerror', (e) => e2.push('PE ' + e.message));
  await p2.goto(S + '/#book-animal'); await p2.waitForSelector('[data-cta]'); await p2.waitForTimeout(1200);
  await wReset(p2); await p2.click('[data-cta]');
  const op = await shown(p2, 40000); const wn = await wOf(p2); tm('서비스 워커를 쓸 수 없는 곳의 ‘읽기 시작’', wn);
  const n2 = await p2.evaluate(async () => ({ h: location.hash, lib: JSON.parse(localStorage.getItem('ob-lib') || '{}').animal || null, reg: (await navigator.serviceWorker.getRegistrations()).length }));
  await p2.evaluate(() => { location.hash = '#read-animal-1'; }); await p2.waitForTimeout(2500);
  const n3 = await p2.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0 }));
  await p2.evaluate(() => { location.hash = '#book-animal'; }); await p2.waitForTimeout(1200);
  const n4a = await line(p2); await toastClr(p2); await p2.click('[data-dl]');
  await p2.waitForFunction(() => document.getElementById('toast').textContent !== '', null, { timeout: 30000 }).catch(() => {}); await p2.waitForTimeout(400);
  const n4 = { before: n4a, toast: await toastT(p2), dl: await line(p2), lib: (await libOf(p2)).animal || null };
  await p2.evaluate(() => { location.hash = '#book-hamlet'; }); await p2.waitForSelector('[data-cta="hamlet"]'); await p2.waitForTimeout(800);
  const n5a = await line(p2); await toastClr(p2); await p2.click('[data-dl]'); await p2.waitForTimeout(600);
  const n5 = { before: n5a, toast: await toastT(p2), dl: await line(p2), lib: (await libOf(p2)).hamlet || null };
  await toastClr(p2); await p2.click('[data-dl]'); await p2.waitForTimeout(500); const n6 = await toastT(p2);
  ok('서비스 워커를 쓸 수 없는 곳(sw.js 404): 읽기는 그대로 바로 열리고, ‘기기에 저장’을 누르면 저장할 수 없다고 알린 뒤 줄이 ‘서재에 담기’ 꼴로 바뀜', op && wn.ms !== null && wn.ms < FAST && wn.h.join() === '#book-animal,#read-animal-0' && plain(wn) && n2.reg === 0 && n2.lib && !n2.lib.off && n3.h === '#read-animal-1' && n3.text > 500
    && SAVE.test(n4.before) && n4.toast === '이 브라우저에서는 기기에 저장할 수 없어요. 연결해서 읽어요' && n4.dl === '서재에 있어요' && n4.lib && !n4.lib.off
    && n5.before === '읽기 시작하면 서재에 담겨요서재에 담기' && n5.toast === '『햄릿』을 서재에 담았어요' && n5.dl === '서재에 있어요' && n5.lib && !n5.lib.off && n6 === '이미 서재에 있어요' && !e2.length, JSON.stringify({ op, wn, n2, n3, n4, n5, n6, e2 }));
  await c2.close();
  // 저장하는 중에 새로 고침 → 다시 ‘기기에 저장’: 받던 책은 서재에 남아 있고, 버려진 앞의 일이 음악까지 다 받기를 기다리지 않고 글·그림 저장이 끝난다
  const hits = []; const c3 = await fresh({ hits }); const p3 = await c3.newPage(); const e3 = []; p3.on('pageerror', (e) => e3.push('PE ' + e.message));
  const lib3 = () => p3.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}'));
  const mus3 = async (id) => { const want = musicOf(id); return (await p3.evaluate(async () => (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname))).filter((x) => want.includes(x)).length; };
  await p3.goto(S + '/#book-gatsby'); await p3.waitForSelector('[data-dl]'); await p3.waitForTimeout(1500);
  LAG = 120; MLAG = 9000; await p3.click('[data-dl]');   // 글·그림을 천천히: 새로 고친 뒤에도 버려진 앞의 일이 아직 받는 중이게
  const pr = await p3.waitForFunction(() => { const m = /기기에 저장하는 중 (\d+)%/.exec(document.querySelector('[data-dl]')?.textContent || ''); return m && +m[1] >= 15; }, null, { timeout: 60000, polling: 40 }).then(() => true, () => false);
  await p3.reload(); await p3.waitForSelector('[data-dl]'); await p3.waitForTimeout(700);
  const r1 = { lib: (await lib3()).gatsby || null, dl: await line(p3), cta: await p3.evaluate(() => document.querySelector('[data-cta]').textContent) };   // off가 없으면 앞의 일이 아직 글·그림을 받는 중(새 청이 그 일을 끊고 잇는 길), 있으면 그 사이 글·그림이 다 온 것
  const t3 = Date.now(); await p3.click('[data-dl]');
  const op3 = await p3.waitForFunction(() => !!(JSON.parse(localStorage.getItem('ob-lib') || '{}').gatsby || {}).off, null, { timeout: 90000, polling: 50 }).then(() => true, () => false);
  const dt3 = Date.now() - t3; const r2 = { lib: (await lib3()).gatsby, have: await mus3('gatsby'), want: musicOf('gatsby').length, h: await p3.evaluate(() => location.hash), r: await p3.evaluate(() => !document.getElementById('v-read').hidden) };
  LAG = 0; MLAG = 0;
  const fin = await (async () => { const t = Date.now(); for (;;) { const e = (await lib3()).gatsby; if (e && e.off && !e.mu) return true; if (Date.now() - t > 120000) return false; await p3.waitForTimeout(250); } })();
  const r3 = { have: await mus3('gatsby'), toast: await toastT(p3), dl: await line(p3) };
  ok('저장하는 중에 새로 고친 뒤 다시 ‘기기에 저장’: 서재에 남아 있고, 앞의 일(음악)을 기다리지 않고 글·그림 저장이 끝난 뒤 음악을 이어 받음', pr && r1.lib && r1.cta === '읽기 시작' && op3 && r2.lib.off && r2.lib.mu === 1 && r2.have < r2.want && r2.h === '#book-gatsby' && !r2.r && fin && r3.have === r2.want && !/저장하지 못했어요/.test(r3.toast) && r3.dl === SAVED,
    JSON.stringify({ pr, r1, dt3, r2, fin, r3 }));
  // 열어 둔 앱 틀보다 서버의 판이 새것일 때: 받은 판이 앱 틀이 아는 판과 달라도, 연결이 바뀔 때마다 다시 받지 않는다
  const cur = JSON.parse(await (await bucket.get('current.json')).text()).rel;
  const rel = JSON.parse(await (await bucket.get(`releases/${cur}.json`)).text());
  const wb = rel.books.find((x) => x.id === 'werther'); const pagever = wb.ver;
  const wman = JSON.parse(await (await bucket.get(`books/werther/${wb.ver}.json`)).text());
  wman.ver = 'e1e1e1e1e1e1'; wb.ver = wman.ver; rel.rel = cur + 'y';
  await bucket.put('books/werther/e1e1e1e1e1e1.json', JSON.stringify(wman));
  await bucket.put(`releases/${rel.rel}.json`, JSON.stringify(rel)); await bucket.put(`paths/${rel.rel}.json`, await (await bucket.get(`paths/${cur}.json`)).text()); await bucket.put('current.json', JSON.stringify({ rel: rel.rel }));
  await p3.evaluate(() => { location.hash = '#book-werther'; }); await p3.waitForSelector('[data-dl="werther"]'); await p3.waitForTimeout(800);
  await p3.click('[data-dl="werther"]');
  await (async () => { const t = Date.now(); for (;;) { const e = (await lib3()).werther; if (e && e.off && !e.mu) return; if (Date.now() - t > 120000) return; await p3.waitForTimeout(250); } })();
  const w1 = { off: ((await lib3()).werther || {}).off, page: await p3.evaluate(() => window.BOOKS.werther._ver), pagever };
  hits.length = 0;
  for (let i = 0; i < 5; i++) { await p3.evaluate(() => window.dispatchEvent(new Event('online'))); await p3.waitForTimeout(500); }
  await p3.waitForTimeout(1500);
  const again = hits.filter((u) => /\/api\/books\/werther/.test(u)).length;
  ok('서버의 판이 열어 둔 앱 틀보다 새것일 때: 연결이 바뀔 때마다 되풀이해 받지 않음', w1.off === 'e1e1e1e1e1e1' && w1.page === pagever && w1.page !== w1.off && again === 0, JSON.stringify({ w1, again }));
  const cta3 = await p3.evaluate(() => ({ cta: JSON.parse(localStorage.getItem('lab-cta') || '[]'), busy: localStorage.getItem('lab-busy') }));
  ok('오류 없음(다른 창들) · ‘읽기’ 단추에 진행률·busy 없음', !e3.length && cta3.cta.every((t) => READ.includes(t)) && cta3.busy === null, e3.slice(0, 4).join(' | ') + ' ' + JSON.stringify(cta3));
  await c3.close();
  // 새 앱 틀 + 옛 서비스 워커(배포 직후): 옛 워커는 ‘글·그림 먼저’를 몰라 음악까지 다 받아야 답한다 → 받기 전에 워커의 판을 묻고 새 워커가 넘겨받은 뒤에 받는다
  let oldSw = null; try { oldSw = execFileSync('git', ['-C', REPO, 'show', 'ee2a829:site/r2/sw.js'], { encoding: 'utf8' }); } catch (_) {}
  if (oldSw && !/type === 'ver'/.test(oldSw)) {
    const newSw = fs.readFileSync(`${REPO}/site/r2/sw.js`);
    await bucket.put('sw.js', oldSw, { httpMetadata: { contentType: CT.js } });
    // 서비스 워커 갱신 확인(브라우저가 스스로 sw.js를 다시 받는 요청)은 route()에 걸리지 않고 밖으로 나간다 → 이 시험만 운영 주소를 로컬 Miniflare로 풀어 주는 브라우저에서 돈다
    //   (프록시 환경 변수가 있으면 이름 풀이를 프록시가 맡아 --host-resolver-rules가 듣지 않으므로 그 변수들을 뺀다. 12-16: 이것 없이는 갱신 요청이 진짜 운영 서버에 닿아 451을 받았다)
    const br2 = await chromium.launch({ args: [`--host-resolver-rules=MAP oraedoen-munjang.pages.dev 127.0.0.1:${PORT}`, '--ignore-certificate-errors'], env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !/proxy/i.test(k))) });
    const c4 = await fresh(undefined, br2); const p4 = await c4.newPage(); const e4 = []; p4.on('pageerror', (e) => e4.push('PE ' + e.message));
    await p4.goto(S + '/#book-siddhartha'); await p4.waitForSelector('[data-dl]'); await p4.waitForTimeout(2500);   // 앱(다리 있음)은 시작할 때 서비스 워커를 둔다 → 옛 워커가 자리를 잡는다
    const sw0 = await p4.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); const ask = () => new Promise((res) => { const w = navigator.serviceWorker.controller || (r && r.active); if (!w) return res('none'); const ch = new MessageChannel(); const t = setTimeout(() => res('old'), 1200); ch.port1.onmessage = (e) => { clearTimeout(t); res(e.data && e.data.result >= 2 ? 'new' : 'old'); }; w.postMessage({ type: 'ver' }, [ch.port2]); }); return ask(); });
    await bucket.put('sw.js', newSw, { httpMetadata: { contentType: CT.js } });   // 이제 서버에는 새 워커가 있다(앱은 아직 옛 워커)
    LAG = 0; MLAG = 9000; const t4 = Date.now(); await p4.click('[data-dl]');
    const op4 = await p4.waitForFunction(() => !!(JSON.parse(localStorage.getItem('ob-lib') || '{}').siddhartha || {}).off, null, { timeout: 90000, polling: 50 }).then(() => true, () => false);
    const dt4 = Date.now() - t4; const want4 = musicOf('siddhartha');
    const r4 = await p4.evaluate(async (want) => ({ lib: JSON.parse(localStorage.getItem('ob-lib') || '{}').siddhartha || null, have: (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname).filter((x) => want.includes(x)).length, toast: document.getElementById('toast').textContent }), want4);
    MLAG = 0;
    ok('새 앱 틀 + 옛 서비스 워커: 새 워커가 넘겨받은 뒤에 받아, 음악을 기다리지 않고 글·그림 저장이 끝남(알림)', sw0 === 'old' && op4 && r4.lib && r4.lib.off && r4.lib.mu === 1 && r4.have < want4.length && want4.length > 0 && r4.toast === '『싯다르타』를 기기에 저장했어요. 연결이 없어도 읽을 수 있어요' && !e4.length, JSON.stringify({ sw0, dt4, r4, want: want4.length, e4 }));
    await (async () => { const t = Date.now(); for (;;) { const e = await p4.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}').siddhartha); if (e && e.off && !e.mu) return; if (Date.now() - t > 120000) return; await p4.waitForTimeout(250); } })();
    await c4.close(); await br2.close();
  } else console.log('SKIP 옛 서비스 워커 시험(옛 판을 읽을 수 없음)');
  // 처음 켠 날(서비스 워커가 자리 잡기 전에 페이지가 책 목록·글꼴을 받아 간 날) 책을 저장하고, 다시 켠 적 없이 연결이 끊긴 채 앱을 새로 켠다.
  // 앱 틀(index.html)만 저장돼 있고 그 틀이 부르는 책 목록(.js)이 없어 앱이 서지 못하던 것(12-16 운영 점검에서 찾음) → 워커가 책 목록·글꼴도 함께 둔다(fillShell)
  {
    const c5 = await fresh(); const p5 = await c5.newPage();
    await p5.goto(S + '/#book-heart'); await p5.waitForSelector('[data-dl]'); await p5.waitForTimeout(1500);
    const sh0 = await p5.evaluate(async () => (await (await caches.open('shell-v1')).keys()).map((k) => new URL(k.url).pathname));
    ok('앱을 처음 켜면 앱 틀과 책 목록이 기기에 저장됨(책을 저장하기 전에도)', sh0.includes('/') && sh0.some((x) => /^\/f\/[0-9a-f]+\.js$/.test(x)), JSON.stringify(sh0));
    await p5.click('[data-dl]');
    await p5.waitForFunction(() => { const e = JSON.parse(localStorage.getItem('ob-lib') || '{}').heart; return e && e.off && !e.mu; }, null, { timeout: 120000 }).catch(() => {});
    const nf = () => p5.evaluate(async () => (await (await caches.open('shell-v1')).keys()).filter((k) => /\/fonts\//.test(k.url)).length);
    let fonts5 = -1; { const t = Date.now(); let same = 0; for (;;) { const n = await nf(); if (n === fonts5) same++; else { same = 0; fonts5 = n; } if (same >= 6 || Date.now() - t > 90000) break; await p5.waitForTimeout(500); } }   // 글꼴 채우기가 가라앉을 때까지
    const h5 = { lib: (await libOf(p5)).heart || null, h: await p5.evaluate(() => location.hash), r: await p5.evaluate(() => !document.getElementById('v-read').hidden) };
    OFF = true; await c5.setOffline(true); await p5.close();
    const p6 = await c5.newPage(); const e6 = []; p6.on('pageerror', (e) => e6.push('PE ' + e.message));   // 앱을 새로 켬(연결 없음)
    await p6.goto(S + '/#read-heart-1').catch(() => {});
    await p6.waitForFunction(() => window.__app && window.__app.cur === 1 && !document.getElementById('v-read').hidden, null, { timeout: 20000 }).catch(() => {});
    await p6.waitForTimeout(2500);
    const cold = await p6.evaluate(() => ({ books: window.BOOKS ? Object.keys(window.BOOKS).length : 0, hash: location.hash, reader: !!document.getElementById('v-read') && !document.getElementById('v-read').hidden, text: (document.querySelector('#txt') || {}).innerText?.length || 0,
      buri: document.fonts.check('16px "Munjang Buri"', '가나다'), loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')).filter((v, i, a) => a.indexOf(v) === i), bad: [...document.fonts].filter((f) => f.status === 'error').length }));
    ok('처음 켠 날 저장한 책: 연결 없이 앱을 새로 켜도 책 목록·리더·글꼴이 모두 섬', h5.lib && h5.lib.off && h5.h === '#book-heart' && !h5.r && cold.books >= 30 && cold.hash === '#read-heart-1' && cold.reader && cold.text > 500 && cold.buri && cold.loaded.includes('Munjang Buri') && cold.loaded.includes('Pretendard Variable') && !cold.bad && fonts5 > 3 && !e6.length, JSON.stringify({ h5, cold, fonts5, e6 }));
    await p6.evaluate(() => { location.hash = '#home'; }); await p6.waitForTimeout(1200);
    ok('연결 없이 새로 켠 앱: 홈도 열림', await p6.evaluate(() => !!document.querySelector('.banner') && document.getElementById('v-read').hidden));
    OFF = false; await c5.setOffline(false); await c5.close();
  }
}
info('‘읽기’를 누른 뒤 리더가 다 보이기까지(이 시험 기계에서 잰 값, 로컬 Miniflare)', TM.join(' · '));
// ---- ⑫ 이용권(월정액 대비): 서버를 유료 모드로 바꾼 뒤. 이용권이 없거나 끝난 기기는 읽지도 저장하지도 못하고, 기기에 저장한 책도 열 수 없다 ----
{
  const ADM = 'a'.repeat(40), X1 = 'faust1', X2 = 'iphigenie', X3 = 'werther';   // X1~X3: 이 창에서 아직 한 번도 열지 않은 책(책 데이터가 기기 어디에도 없어 서버가 내줘야 열린다)
  await mf.setOptions(opts({ PAYWALL: '1', PASS_KEY: 'k'.repeat(40), ADMIN_KEY: ADM, PASS_TTL: '600' }));
  const admin = (p, body) => pg.evaluate(async ([p, body, k]) => { const r = await fetch('/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin': k }, body: JSON.stringify(body) }); return { s: r.status, j: await r.json().catch(() => null) }; }, [p, body, ADM]);
  const passOf = () => pg.evaluate(() => JSON.parse(localStorage.getItem('ob-pass') || 'null'));
  const sheetOf = () => pg.evaluate(() => ({ open: document.querySelector('#sPass').classList.contains('open'), t: document.querySelector('#passP h3')?.textContent || '', d: document.querySelector('#passP .pwd')?.textContent || '', e: document.querySelector('#passE') && !document.querySelector('#passE').hidden ? document.querySelector('#passE').textContent : '' }));
  const closeSheet = async () => { if ((await sheetOf()).open) { await pg.click('#sPass [data-close]'); await sleep(400); } };
  // 유료로 바뀜을 앱이 알게: 새로 연다. (위에서 기기에 저장한 책을 모두 지웠다. 서재의 책은 그대로)
  await pg.goto('about:blank'); await pg.goto(S + '/#home'); await sleep(3000);
  const p0 = await passOf();
  ok('유료 모드: 이용권 없는 기기는 잠김으로 답함', p0 && p0.mode === 'paid' && p0.ok === false && p0.until === 0 && p0.ttl === 600, JSON.stringify(p0));
  await pg.goto(S + '/#shelf'); await sleep(900);
  const s0 = await pg.evaluate(() => ({ b: document.querySelector('.lockb')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk'), n: document.querySelectorAll('.grid.lib .bk').length })), nL = Object.keys(await libOf()).length;
  await shot('20-shelf-locked');
  ok('서재: 잠김 알림 + 책이 흐려짐(서재의 책은 그대로 남음)', /이용권이 있어야 책을 열 수 있어요코드 등록/.test(s0.b) && s0.lk && s0.n === nL && nL >= 6, JSON.stringify({ s0, nL }));
  await pg.goto(S + '/#book-hamlet'); await sleep(1500);
  const c0 = await ctaT(); await pg.click('[data-cta]'); await sleep(700);
  const w0 = { ...(await sheetOf()), h0: await hashOf(), r: await inReader() }; await shot('21-wall-need');
  ok('책 소개: 단추 ‘이용권으로 읽기’ → 누르면 이용권 안내(리더는 열리지 않음)', c0 === '이용권으로 읽기' && w0.open && /이용권이 필요해요/.test(w0.t) && w0.d === '이용권이 있으면 모든 책을 읽을 수 있어요.' && w0.h0 === '#book-hamlet' && !w0.r, JSON.stringify({ c0, w0 }));
  await closeSheet(); const d0 = await line(); await pg.click('[data-dl]'); await sleep(700);
  const w1 = { ...(await sheetOf()), ask: (await askOf()).open }; await closeSheet();
  ok('잠긴 책의 상태 줄: 저장을 권하지 않고(‘이용권이 있으면 …’) 눌러도 이용권 안내로(묻지도 받지도 않음)', /이용권이 있으면/.test(d0) && !/연결 없이 읽으려면/.test(d0) && w1.open && !w1.ask && !(await libOf()).hamlet.off && !(await metaK()).some((x) => /hamlet/.test(x)), JSON.stringify({ d0, w1 }));
  // 홈의 ‘읽기’·리더 주소로도 리더가 아니라 이용권 안내
  await pg.goto(S + '/#home'); await sleep(900);
  await pg.click('#v-home .banner a[href^="#read-"]'); await sleep(900);
  const hw = { ...(await sheetOf()), h: await hashOf(), r: await inReader() }; await closeSheet();
  await pg.evaluate(() => { location.hash = '#read-hamlet-1'; }); await sleep(1800);
  const dw = { ...(await sheetOf()), h: await hashOf(), r: await inReader() }; await closeSheet();
  ok('잠긴 채: 홈의 ‘읽기’는 그 자리에서, 리더 주소는 책 소개로 돌려 이용권 안내(리더는 열리지 않음)', hw.open && hw.h === '#home' && !hw.r && /이용권이 필요해요/.test(hw.t) && dw.open && dw.h === '#book-hamlet' && !dw.r && /이용권이 필요해요/.test(dw.t), JSON.stringify({ hw, dw }));
  // 책 데이터가 기기 어디에도 없는 책(한 번도 연 적 없음)을 잠긴 채 열려 하면(12-17): 서버가 책 데이터를 내주지 않는다 → 리더는 열리지 않는다.
  //   그래도 책 소개는 보인다(본문 없는 소개 자료 _pre로 그림 — 둘러보기는 열어 둠). 리더 주소로 왔으면 책 소개 위에 이용권 안내, 책 소개 주소로 왔으면 안내 없이 책 소개만. ‘읽기’·목차를 누르면 그때 안내
  const bkOf = () => pg.evaluate(() => { const v = document.getElementById('v-book'); const cta = v.querySelector('[data-cta]'); return { page: !v.hidden, cta: cta ? cta.textContent.trim() : null, intro: (v.querySelector('.prose') || {}).textContent || '', toc: v.querySelectorAll('.toc li').length, sub: [...v.querySelectorAll('.toc small')].every((x) => / · \S/.test(x.textContent)), stub: !!window.BOOKS[location.hash.slice(6)]._src, about: /원문 판본: \S/.test((v.querySelector('.about') || {}).textContent || '') }; });
  await toastClr(); await pg.evaluate((id) => { location.hash = `#read-${id}-1`; }, NEVER); await sleep(2500);
  const nw1 = { ...(await sheetOf()), h: await hashOf(), r: await inReader(), toast: await toastT(), bk: await bkOf() }; await shot('20b-locked-never-read'); await closeSheet();
  await toastClr(); await pg.goto(S + '/#home'); await sleep(900); await pg.evaluate((id) => { location.hash = '#book-' + id; }, NEVER); await sleep(2500);
  const nw2 = { ...(await sheetOf()), h: await hashOf(), r: await inReader(), toast: await toastT(), bk: await bkOf() }; await shot('20c-locked-never-book');
  ok('잠긴 채 한 번도 연 적 없는 책, 리더 주소로: 리더는 열리지 않고 책 소개 위에 이용권 안내(연결 탓 없음)', nw1.open && !nw1.r && /이용권이 필요해요/.test(nw1.t) && !nw1.toast && nw1.h === '#book-' + NEVER && nw1.bk.page, JSON.stringify(nw1));
  ok('잠긴 채 한 번도 연 적 없는 책, 책 소개 주소로: 책 소개가 보인다(소개 글·목차·판본, 안내는 띄우지 않음) · 단추는 ‘이용권으로 읽기’', !nw2.open && !nw2.r && !nw2.toast && nw2.h === '#book-' + NEVER && nw2.bk.page && nw2.bk.cta === '이용권으로 읽기' && nw2.bk.intro.length > 80 && nw2.bk.toc >= 3 && nw2.bk.sub && nw2.bk.about && nw2.bk.stub, JSON.stringify(nw2));
  await pg.click('[data-cta]'); await sleep(900); const nw3 = { ...(await sheetOf()), h: await hashOf(), r: await inReader() }; await closeSheet();
  await pg.evaluate(() => document.querySelector('#v-book .toc a').scrollIntoView({ block: 'center' })); await sleep(300); await pg.click('#v-book .toc li:nth-child(2) a'); await sleep(900); const nw4 = { ...(await sheetOf()), h: await hashOf(), r: await inReader() }; await closeSheet();
  ok('그 책 소개에서 ‘이용권으로 읽기’·목차를 누르면 이용권 안내(리더는 열리지 않음)', nw3.open && !nw3.r && /이용권이 필요해요/.test(nw3.t) && nw3.h === '#book-' + NEVER && nw4.open && !nw4.r && nw4.h === '#book-' + NEVER, JSON.stringify({ nw3, nw4 }));
  const preG = await pg.evaluate(async (id) => { const b = window.BOOKS[id]; const r = await fetch(b._pre, { cache: 'no-store' }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (_) {} return { st: r.status, keys: j ? Object.keys(j).sort().join(',') : null, bytes: t.length, body: /"p":|⟦|⟪/.test(t) }; }, NEVER);
  ok('책 소개 자료(_pre): 이용권 없이 200, 본문·원문 표시는 들어 있지 않음(소개 글·주의·판본·장 부제·연주자뿐)', preG.st === 200 && preG.keys === 'artNote,intro,perf,source,sub,warn' && !preG.body && preG.bytes < 20000, JSON.stringify(preG));
  // ‘후기 남기기·모두 보기’(#end-)도 제자리에서 안내한다(홈으로 튕기지 않음) · 잠긴 책 소개의 저장 줄은 저장을 권하지 않는다
  const endA = await pg.evaluate((id) => { const a = document.querySelector(`#v-book a[href^="#end-${id}"]`); if (a) a.scrollIntoView({ block: 'center' }); return { link: !!a, svl: (document.querySelector('#v-book .svl') || {}).textContent || '' }; }, NEVER);
  let nw5 = null; if (endA.link) { await sleep(300); await pg.click(`#v-book a[href^="#end-${NEVER}"]`); await sleep(900); nw5 = { ...(await sheetOf()), h: await hashOf(), bk: (await bkOf()).page }; await closeSheet(); }
  await pg.evaluate((id) => { location.hash = '#end-' + id; }, NEVER); await sleep(1800); const nw6 = { ...(await sheetOf()), h: await hashOf(), bk: (await bkOf()).page, end: await pg.evaluate(() => !document.getElementById('v-end').hidden) }; await closeSheet();
  ok('잠긴 책 소개의 ‘후기’ 링크(#end-)·‘책을 덮으며’ 주소: 책 소개에 머문 채 이용권 안내(홈으로 튕기지 않음) · 저장 줄은 저장을 권하지 않음', endA.link && nw5 && nw5.open && nw5.h === '#book-' + NEVER && nw5.bk && nw6.open && nw6.h === '#book-' + NEVER && nw6.bk && !nw6.end && /이용권이 있으면/.test(endA.svl) && !/연결 없이 읽으려면/.test(endA.svl), JSON.stringify({ endA, nw5, nw6 }));
  // 잠긴 동안에는 책 링크에 닿아도 책 데이터를 미리 청하지 않는다(받을 수 없는 것을 닿을 때마다 청하지 않게)
  { const seen = []; const on = (r) => { if (/\/f\/[0-9a-f]+\.js(?:\?|$)/.test(r.url()) || /\/book-[a-z0-9]+\.js/.test(r.url())) seen.push(r.url().split('/').pop()); }; pg.on('request', on);
    await pg.evaluate(() => { for (const a of [...document.querySelectorAll('#v-book .toc a')].slice(0, 6)) { a.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); a.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); } }); await sleep(900); pg.off('request', on);
    ok('잠긴 동안: 책 링크에 닿아도 책 데이터를 청하지 않음', seen.length === 0, JSON.stringify(seen.slice(0, 4))); }
  // 처음 온 기기(이용권 상태를 아직 모름)가 잠긴 책 소개 주소로 바로 온다: 홈으로 튕기거나 연결 탓을 하지 않고 책 소개가 선다
  { const c5 = await fresh({}), p5 = await c5.newPage(), e5 = []; p5.on('pageerror', (e) => e5.push('PE ' + e.message));
    await p5.goto(S + '/#book-' + NEVER); await until(() => p5.evaluate(() => !!document.querySelector('#v-book:not([hidden]) [data-cta]') || (location.hash === '#home' && !!document.querySelector('#v-home:not([hidden])'))), 15000, 100); await sleep(1800);
    const f1 = await p5.evaluate(() => { const v = document.getElementById('v-book'), cta = v.querySelector('[data-cta]'); return { h: location.hash, page: !v.hidden, cta: cta ? cta.textContent.trim() : null, toast: document.getElementById('toast').textContent, sheet: !!document.querySelector('.sheet.open'), intro: (v.querySelector('.prose') || {}).textContent ? v.querySelector('.prose').textContent.length : 0, toc: v.querySelectorAll('.toc li').length, pass: JSON.parse(localStorage.getItem('ob-pass') || 'null') }; });
    if (process.env.SHOTS) await p5.screenshot({ path: path.join(process.env.SHOTS, '20d-fresh-locked-book.png') }).catch(() => {});
    ok('처음 온 기기가 잠긴 책 소개 주소로 바로: 홈으로 튕기지 않고 책 소개(연결 탓 없음) · ‘이용권으로 읽기’', f1.h === '#book-' + NEVER && f1.page && f1.cta === '이용권으로 읽기' && !/연결|열지 못/.test(f1.toast) && !f1.sheet && f1.intro > 80 && f1.toc >= 3 && !e5.length, JSON.stringify({ ...f1, e5 }));
    // 같은 새 기기가 리더 주소로 바로: 책 소개 위에 이용권 안내
    const c6 = await fresh({}), p6 = await c6.newPage(); await p6.goto(S + '/#read-' + NEVER + '-1'); await until(() => p6.evaluate(() => !!document.querySelector('#sPass.open') || (location.hash === '#home' && !!document.querySelector('#v-home:not([hidden])'))), 15000, 100); await sleep(1200);
    const f2 = await p6.evaluate(() => ({ h: location.hash, page: !document.getElementById('v-book').hidden, wall: document.querySelector('#sPass').classList.contains('open'), r: !document.getElementById('v-read').hidden, toast: document.getElementById('toast').textContent }));
    ok('처음 온 기기가 잠긴 리더 주소로 바로: 책 소개 위에 이용권 안내(리더는 열리지 않음, 연결 탓 없음)', f2.h === '#book-' + NEVER && f2.page && f2.wall && !f2.r && !/연결|열지 못/.test(f2.toast), JSON.stringify(f2));
    await c5.close(); await c6.close(); }
  // 서버 관문: 책 목록·책 데이터는 403(앱을 고쳐도 받을 수 없다). 책 데이터는 ① 기기 어디에도 없는 책(X3)의 내용 주소 ② 아까 읽은 책(햄릿)의 경로 이름(book-hamlet.js) ③ 햄릿의 내용 주소를 서버에 바로(srv: 서비스 워커·브라우저 캐시를 거치지 않음) 청해 본다
  //   앱 안에서 햄릿의 내용 주소를 청하면(dev) 서비스 워커가 앱 틀 캐시(shell-v1: 최근에 연 책 데이터 8권)에 남은 것을 내줄 수 있다 → 그것은 적어만 둔다
  const hk = '/' + manOf('hamlet').files[manOf('hamlet').data][0];
  const gate = await pg.evaluate(async ([x, hk]) => { const a = await fetch('/api/books/hamlet', { cache: 'no-store' }); const b = await fetch(window.BOOKS[x]._src, { cache: 'no-store' }); const c = await fetch('/api/reviews?book=hamlet'); const d = await fetch('book-hamlet.js', { cache: 'no-store' }); const e = await fetch(hk, { cache: 'no-store' });
    return { man: a.status, body: await a.json().catch(() => null), data: b.status, reviews: c.status, path: d.status, dev: e.status }; }, [X3, hk]);
  gate.srv = (await pg.request.get(`https://127.0.0.1:${PORT}${hk}`)).status();
  ok('서버 관문: 이용권 없이 책 목록·책 데이터 403(읽은 적 있는 책의 데이터도 서버는 내주지 않음), 후기 같은 다른 API는 그대로', gate.man === 403 && gate.body && gate.body.error === 'pass' && gate.data === 403 && gate.path === 403 && gate.srv === 403 && gate.reviews === 200, JSON.stringify(gate));
  info('잠긴 채 앱 안에서 아까 읽은 책(햄릿)의 책 데이터(내용 주소)를 청하면(403 = 서버까지 가서 막힘 · 200 = 서비스 워커가 기기의 앱 틀 캐시에 남은 것을 내줌)', String(gate.dev));
  const sw403 = await pg.evaluate(() => new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => (e.data.type === 'error' || e.data.type === 'done') && res(e.data); navigator.serviceWorker.controller.postMessage({ type: 'download', id: 'hamlet' }, [ch.port2]); }));
  ok('서비스 워커 내려받기도 이용권 없으면 거절(pass)', sw403.type === 'error' && sw403.error === 'pass' && !(await metaK()).some((x) => /hamlet/.test(x)), JSON.stringify(sw403));
  // 코드 등록: 틀린 코드 → 안내, 맞는 코드 → 풀림
  await pg.goto(S + '/#shelf'); await sleep(800); await pg.click('[data-passopen]'); await sleep(600);
  await pg.fill('#passC', 'abc'); await pg.click('#passF button[type=submit]'); await sleep(400);
  const e1 = (await sheetOf()).e;
  await pg.fill('#passC', '2222-3333-4444'); await pg.click('#passF button[type=submit]'); await sleep(1200);
  const e2 = (await sheetOf()).e; await shot('22-wall-wrong-code');
  ok('틀린 코드: 안내만 하고 잠긴 채', /코드를 다시 확인/.test(e1) && /코드를 다시 확인/.test(e2) && (await passOf()).ok === false, `${e1} | ${e2}`);
  const mk = await admin('pass/codes', { days: 30, n: 2, note: 'lab' });
  const noAdm = await pg.evaluate(async () => (await fetch('/api/pass/codes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ days: 30, n: 1 }) })).status);
  ok('운영: 코드 만들기(열쇠가 없으면 없는 주소처럼 404)', mk.s === 200 && mk.j.codes.length === 2 && /^[2-9A-HJKMNP-Z]{12}$/.test(mk.j.codes[0]) && noAdm === 404, JSON.stringify({ s: mk.s, noAdm }));
  const code = mk.j.codes[0];
  await pg.fill('#passC', code.toLowerCase().replace(/(.{4})(.{4})/, '$1-$2 ')); await pg.click('#passF button[type=submit]');
  await until(async () => !(await sheetOf()).open, 8000, 100); await sleep(500);
  const p1 = await passOf(), t1 = await toastT();
  const s1 = await pg.evaluate(() => ({ b: document.querySelector('.lockb')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk') }));
  ok('코드 등록(소문자·줄표·빈칸 허용) → 잠김이 풀리고 끝나는 날 안내', p1.ok === true && p1.until > Date.now() + 29 * 864e5 && /이용권을 등록했어요\. \d+년 \d+월 \d+일까지 읽을 수 있어요/.test(t1) && !s1.b && !s1.lk, JSON.stringify({ p1, t1, s1 }));
  // 이용권이 있으면 누르는 대로 바로 읽는다(쿠키가 관문을 지난다). 읽는다고 저장하지는 않는다
  await pg.goto(S + '/#book-hamlet'); await sleep(1200);
  const c1 = await ctaT(); await wReset(); await pg.click('[data-cta]'); const o9 = await shown(); const w9 = await wOf(); tm('유료 모드(이용권 있음)의 ‘이어 읽기’', w9); await sleep(1500);
  const s9 = await savedOf('hamlet'), st9 = { h: await hashOf(), r: await inReader() };
  ok('이용권이 있으면: 바로 열림(읽던 책은 ‘이어 읽기’), 읽는다고 저장하지 않음', c1 === '이어 읽기' && o9 && w9.ms !== null && w9.ms < FAST && /^#book-hamlet,#read-hamlet-\d+$/.test(w9.h.join()) && !w9.ask && !w9.busy && st9.r && /^#read-hamlet-\d+$/.test(st9.h) && unsaved(s9), JSON.stringify({ c1, w9, s9 }));
  // 기기에 저장도 된다(서비스 워커의 요청에도 쿠키가 실린다) → 뒤의 ‘끝난 뒤에는 저장한 책도 열리지 않음’을 보려고 한 권 저장해 둔다
  await pg.goto(S + '/#book-hamlet'); await sleep(1200); await toastClr(); await pg.click('[data-dl]');
  const sv9 = await until(async () => { const e = (await libOf()).hamlet; return !!(e && e.off && !e.mu); }, 120000, 250);
  ok('이용권이 있으면: 기기에 저장도 됨', sv9 && (await line()) === SAVED && (await metaK()).includes('/__books/hamlet.json'), await line());
  await pg.goto(S + '/#shelf'); await sleep(600); await pg.click('[data-svset]'); await sleep(500);
  const pl = await pg.evaluate(() => [...document.querySelectorAll('#saveP .set > div')].map((x) => x.textContent).find((x) => /^이용권/.test(x)) || ''); await shot('23-save-pass');
  await pg.click('#sSave [data-close]'); await sleep(300);
  ok('저장 관리에 이용권 끝나는 날', /^이용권\d+년 \d+월 \d+일까지$/.test(pl), pl);
  // 이용권은 멀쩡한데 기기의 표(쿠키)만 사라졌을 때: ‘끝났어요’ 벽이나 연결 탓 안내 없이, 서버에 다시 확인해 그대로 책 소개·리더가 열리고 기기에 저장도 된다
  {
    let wallSeen = false, badToast = '';
    const watch = async () => { const s = await pg.evaluate(() => ({ w: document.querySelector('#sPass').classList.contains('open'), t: document.getElementById('toast').textContent })); if (s.w) wallSeen = true; if (/못했어요|끝났어요|연결이 없어요/.test(s.t)) badToast = s.t; };
    const ckOf = async () => (await ctx.cookies(S)).some((c) => c.name === 'sp');
    await pg.goto(S + '/#home'); await sleep(800); await toastClr();
    await ctx.clearCookies();   // ① 책 소개를 여는 길(책 데이터를 받는다)
    await pg.evaluate((id) => { location.hash = '#book-' + id; }, X1);
    const intro = await until(async () => { await watch(); return (await hashOf()) === '#book-' + X1 && await pg.evaluate((id) => !!document.querySelector(`[data-cta="${id}"]`) && !document.getElementById('v-book').hidden, X1); }, 15000, 100);
    await sleep(600); await watch(); const ck1 = await ckOf();
    await ctx.clearCookies();   // ② 리더 주소로 바로 들어오는 길(다른 책의 책 데이터를 받는다)
    await pg.evaluate((id) => { location.hash = `#read-${id}-1`; }, X2);
    const rd = await until(async () => { await watch(); return (await hashOf()) === `#read-${X2}-1` && await inReader(); }, 30000, 100);
    await sleep(500); await watch(); const ck2 = await ckOf();
    await pg.evaluate((id) => { location.hash = '#book-' + id; }, X1); await sleep(1200);
    await ctx.clearCookies();   // ③ 기기에 저장하는 길(서비스 워커가 책 목록을 받는다)
    await pg.click(`[data-dl="${X1}"]`);
    const sv = await until(async () => { await watch(); const e = (await libOf())[X1]; return !!(e && e.off); }, 60000, 100);
    await sleep(500); await watch(); const ck3 = await ckOf();
    ok('이용권은 있는데 기기의 표(쿠키)만 사라졌을 때: 벽·틀린 안내 없이 다시 확인해 책 소개·리더가 열리고 기기에 저장도 됨', intro && rd && sv && !wallSeen && !badToast && ck1 && ck2 && ck3, JSON.stringify({ intro, rd, sv, wallSeen, badToast, ck1, ck2, ck3 }));
    await until(async () => { const e = (await libOf())[X1]; return !!(e && e.off && !e.mu); }, 120000, 250);
  }
  // 끝나기 사흘 전부터 서재에 알림
  await admin('pass/set', { code, until: Date.now() + 2 * 864e5 - 60000 });
  await pg.goto('about:blank'); await pg.goto(S + '/#shelf'); await sleep(2500);
  const soon = await pg.evaluate(() => ({ b: document.querySelector('.lockb.soon')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk') }));
  await shot('24-shelf-soon');
  ok('끝나기 사흘 전부터 서재에 ‘곧 끝나요’(잠그지는 않음)', /이용권이 2일 뒤에 끝나요\d+년 \d+월 \d+일까지/.test(soon.b) && !soon.lk, JSON.stringify(soon));
  // 읽는 중에 이용권이 끝남 → 1분 안에 리더가 닫히고 까닭을 알린다. 기기에 저장한 책·서재는 그대로
  await admin('pass/set', { code, until: Date.now() + 9000 });
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1'); await sleep(2500);
  const in0 = { r: await inReader(), p: await passOf() };
  const out = await until(async () => !(await inReader()) && (await sheetOf()).open, 80000, 500);
  const w2 = { ...(await sheetOf()), h: await hashOf(), lib: (await libOf()).hamlet, list: (await swList()).map((x) => x.id) }; await shot('25-wall-ended');
  ok('읽는 중에 끝나면 리더가 닫히고 ‘이용권이 끝났어요’(기기에 저장한 파일·서재는 남음)', in0.r && in0.p.ok && out && /이용권이 끝났어요/.test(w2.t) && /^\d+년 \d+월 \d+일에 끝났어요\. 서재와 읽은 자리, 밑줄, 기기에 저장한 책은 그대로 남아 있어요\./.test(w2.d) && !/내려받/.test(w2.d) && w2.h === '#book-hamlet' && !!w2.lib.off && w2.list.includes('hamlet'), JSON.stringify({ in0: in0.r, w2 }));
  await closeSheet();
  // 끝난 뒤: 기기에 저장한 책도 열리지 않는다(주소로 바로 들어와도, 끊긴 채로도)
  await pg.evaluate(() => { location.hash = '#read-hamlet-1'; }); await sleep(1500);
  const l1 = { r: await inReader(), h: await hashOf(), ...(await sheetOf()) }; await closeSheet();
  OFF = true; await ctx.setOffline(true);
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3500);
  const l2 = { r: await inReader(), h: await hashOf(), ...(await sheetOf()) }; await closeSheet();
  OFF = false; await ctx.setOffline(false);
  ok('끝난 뒤: 기기에 저장한 책도 열리지 않음(주소로 바로·끊긴 채로도)', !l1.r && l1.h === '#book-hamlet' && l1.open && !l2.r && l2.h === '#book-hamlet' && l2.open && /이용권이 끝났어요/.test(l2.t), JSON.stringify({ l1, l2 }));
  await pg.goto(S + '/#shelf'); await sleep(2500);
  const s3 = await pg.evaluate(() => ({ b: document.querySelector('.lockb')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk') }));
  ok('서재: ‘이용권이 끝나 지금은 책을 열 수 없어요’', /이용권이 끝나 지금은 책을 열 수 없어요코드 등록/.test(s3.b) && s3.lk, JSON.stringify(s3));
  // 새 코드를 넣으면 다시 열린다(저장해 둔 책은 다시 받지 않고)
  await pg.click('[data-passopen]'); await sleep(600);
  await pg.fill('#passC', mk.j.codes[1]); await pg.click('#passF button[type=submit]');
  await until(async () => !(await sheetOf()).open, 8000, 100); await sleep(400);
  const n0 = await nbk();
  await pg.evaluate(() => { location.hash = '#read-hamlet-1'; }); await sleep(1800);
  ok('이용권을 다시 시작하면 저장해 둔 책이 바로 열림', await inReader() && (await hashOf()) === '#read-hamlet-1' && (await nbk()) === n0);
  // 기기 시계를 되돌려 끝난 이용권을 살리려는 경우 · 오래 확인하지 못한 경우(끊긴 채): 확인을 청한다
  OFF = true; await ctx.setOffline(true);
  await pg.evaluate(() => { const P = JSON.parse(localStorage.getItem('ob-pass')); P.seen += 3600e3; localStorage.setItem('ob-pass', JSON.stringify(P)); });
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3500);
  const k1 = { r: await inReader(), ...(await sheetOf()) }; await shot('26-wall-clock');
  await pg.click('[data-passre]'); await sleep(1500); const k1t = await toastT(); await closeSheet();
  await pg.evaluate(() => { const P = JSON.parse(localStorage.getItem('ob-pass')); P.seen = P.at; P.at -= 601e3; P.seen = P.at; localStorage.setItem('ob-pass', JSON.stringify(P)); });
  await pg.goto('about:blank'); await pg.goto(S + '/#shelf', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3000);
  const k2 = await pg.evaluate(() => document.querySelector('.lockb')?.textContent || '');
  await pg.click('[data-passopen]'); await sleep(600); const k2s = await sheetOf();
  OFF = false; await ctx.setOffline(false);
  await pg.click('[data-passre]'); await until(async () => !(await sheetOf()).open, 8000, 100); const k3t = await toastT();
  ok('시계를 되돌렸거나 오래 확인 못 했으면(끊긴 채) 확인을 청하고, 연결되면 풀림', !k1.r && k1.open && /날짜와 시간이 맞지 않아요/.test(k1.d) && /확인하지 못했어요/.test(k1t) && /이용권을 확인해야 책을 열 수 있어요확인/.test(k2) && /확인한 지 오래됐어요/.test(k2s.d) && /이용권을 확인했어요/.test(k3t) && (await passOf()).ok === true, JSON.stringify({ k1, k1t, k2, k2s: k2s.d, k3t }));
  const seenCta = await pg.evaluate(() => ({ cta: JSON.parse(localStorage.getItem('lab-cta') || '[]'), busy: localStorage.getItem('lab-busy') }));
  ok('‘읽기’ 단추의 글: 유료 모드에서는 ‘이용권으로 읽기’가 더해질 뿐(진행률·busy 없음)', seenCta.cta.includes('이용권으로 읽기') && seenCta.cta.every((t) => [...READ, '이용권으로 읽기'].includes(t)) && seenCta.busy === null, JSON.stringify(seenCta));
  // 일부러 낸 거절(틀린 코드 400 · 관문 403 · 열쇠 없는 운영 주소 404)은 뺀다.
  //   관문이 <script>로 청한 책 데이터를 거절하면(403, JSON) 브라우저가 ‘Refused to execute script … MIME type ('application/json')’도 함께 적는다 → 이 시험이 일부러 그렇게 만든 세 권(쿠키를 지우고 연 X1·X2, 잠긴 채 연 NEVER)의 책 데이터에 한해서만 뺀다
  const gated = [X1, X2, NEVER].map((id) => { const m = manOf(id); return m.files[m.data][0]; });
  const real = errs.filter((x) => !/Failed to load resource: the server responded with a status of (400|403|404)/.test(x) && !gated.some((k) => x.startsWith(`Refused to execute script from '${S}/${k}' because its MIME type ('application/json') is not executable`)));
  info('일부러 낸 관문 거절로 브라우저가 적은 스크립트 거절 알림 수(위 세 권)', String(errs.length - errs.filter((x) => !gated.some((k) => x.includes(`${S}/${k}`))).length));
  ok('오류 없음(유료 모드)', !real.length, real.slice(0, 5).join(' | '));
}
await br.close(); await mf.dispose();
const bad_ = R.filter((x) => !x).length;
console.log(`${R.length - bad_}/${R.length}`);
process.exit(bad_ ? 1 : 0);
