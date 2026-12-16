// 내려받기 시험: Miniflare(https, 실제 _worker = site/api.js + site/r2/worker.js, R2·D1) 위에 운영 주소를 흉내 내고 앱의 서재·내려받기·오프라인·랭킹 알림·캡처 막기 신호를 본다
// 쓰는 법: miniflare·playwright가 설치된 폴더에 이 파일을 복사해 그 폴더에서 `node dl_lab.mjs <저장소> <build_packages.py가 만든 꾸러미 폴더>` (ESM import는 파일이 있는 폴더 기준이라 복사해야 함. FAIL이 있으면 고칠 것)
// 12-16 저녁(사용자: “애초에 읽으려면 다운받는게 의무로 하자”): 책은 기기에 내려받아야 열린다. ‘읽기’를 누르면 글·그림(core)을 받고 바로 열며 음악은 뒤에서 이어 받는다.
//   모바일 데이터는 받기 전에 묻고 음악은 Wi-Fi에서, 리더 주소로 바로 들어와도 받은 뒤에 열린다. 이용권(월정액) 잠금은 끝의 ‘이용권’ 묶음(서버를 유료 모드로 바꿔 시험)
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const [REPO, PKG] = process.argv.slice(2);
const PORT = +process.env.LAB_PORT || 8791;   // 다른 시험(r2_lab)과 함께 돌릴 때는 LAB_PORT로 바꾼다
const R = []; const ok = (n, c, i = '') => { R.push(c); console.log(c ? 'PASS' : 'FAIL', n, i); };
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
let OFF = false, FAIL = null, SLOW = 0, LAG = 0, MLAG = 0;   // MLAG = n: 음악 파일 하나마다 n밀리초 늦춘다(글·그림 다음에 오는 음악 단계를 붙잡아 보려고)
//   // SLOW = n: 문서(앱 틀) 요청을 n밀리초 늦춘다   // FAIL = n: 앞으로 n개 파일만 받고 그 뒤 요청은 끊긴 것처럼   // LAG = n: 내용 파일(/f/) 하나마다 n밀리초 늦춘다
// 운영 주소로 가는 요청(서비스 워커가 보내는 것 포함)을 로컬 Miniflare로 돌린다. OFF면 연결 끊김처럼
// wire(컨텍스트, { nosw: sw.js를 404로(서비스 워커를 못 쓰는 곳), hits: 책 목록(/api/books/…) 요청을 적을 배열 })
const wire = (c, o = {}) => c.route('https://oraedoen-munjang.pages.dev/**', async (route) => { try {
  if (OFF) return await route.abort('internetdisconnected');
  if (o.nosw && /\/sw\.js(?:\?|$)/.test(route.request().url())) return await route.fulfill({ status: 404, contentType: 'text/plain', body: 'no sw' });
  if (o.hits && /\/api\/books\//.test(route.request().url())) o.hits.push(route.request().url());
  if (FAIL !== null && !/\/api\//.test(route.request().url()) && /\/f\//.test(route.request().url()) && FAIL-- <= 0) return await route.abort('connectionreset');
  if (SLOW && /pages\.dev\/(?:$|\?|#)/.test(route.request().url())) await new Promise((r) => setTimeout(r, SLOW));
  if (LAG && /\/f\//.test(route.request().url())) await new Promise((r) => setTimeout(r, LAG));
  const h = { ...(await route.request().allHeaders()) }; if (h.origin) h.origin = `https://127.0.0.1:${PORT}`;   // allHeaders: 쿠키(이용권)도 함께 넘긴다
  const resp = await route.fetch({ url: route.request().url().replace('https://oraedoen-munjang.pages.dev', `https://127.0.0.1:${PORT}`), headers: h });
  if (MLAG && /^audio\//.test(resp.headers()['content-type'] || '')) await new Promise((r) => setTimeout(r, MLAG));
  await route.fulfill({ response: resp });
} catch (_) { try { await route.abort(); } catch (__) {} } });   // 서비스 워커가 받던 일을 끊으면(같은 책을 새로 청함) 그 요청은 이미 버려져 있다
await wire(ctx);
// 앱 다리 흉내. lab-met(0·1)을 적어 두면 연결 종류를 아는 앱처럼(metered), 없으면 연결 종류를 모르는 곳처럼 군다
const boot = (c) => c.addInitScript(() => { window.__sec = []; window.__hap = []; window.SemperApp = { setReading: (v) => window.__sec.push(v), setDark: () => {}, haptic: (k) => window.__hap.push(k), ready: () => { window.__ready = true; } };
  try { const m = localStorage.getItem('lab-met'); if (m !== null) window.SemperApp.metered = () => localStorage.getItem('lab-met') === '1'; } catch (e) {} });
await boot(ctx);
// 새 기기처럼(저장소가 빈 다른 창): Wi-Fi인 앱으로 시작한다
const fresh = async (o, b = br) => { const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
  await wire(c, o); await c.addInitScript(() => { try { if (localStorage.getItem('lab-met') === null) localStorage.setItem('lab-met', '0'); } catch (e) {} }); await boot(c); return c; };
const pg = await ctx.newPage(); const errs = [];
pg.on('pageerror', (e) => errs.push('PE ' + e.message)); pg.on('console', (m) => m.type() === 'error' && !OFF && errs.push(m.text()));
const S = 'https://oraedoen-munjang.pages.dev';
const sleep = (ms) => pg.waitForTimeout(ms);
const shot = async (n) => { if (process.env.SHOTS) await pg.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }).catch(() => {}); };   // SHOTS=<폴더>: 눈으로 볼 화면을 남긴다
const line = () => pg.evaluate(() => document.querySelector('[data-dl]')?.textContent || '');
const ctaT = () => pg.evaluate(() => document.querySelector('[data-cta]')?.textContent || '');
const hashOf = () => pg.evaluate(() => location.hash);
const libOf = () => pg.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}'));
const toastT = () => pg.evaluate(() => document.getElementById('toast').textContent);
const inReader = () => pg.evaluate(() => !document.getElementById('v-read').hidden);
const metaK = () => pg.evaluate(async () => (await (await caches.open('meta-v1')).keys()).map((k) => new URL(k.url).pathname));
const nbk = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).length);
const musK = () => pg.evaluate(async () => (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname).filter((p) => p.startsWith('/music/')));
const swList = () => pg.evaluate(() => new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => res(e.data.result); navigator.serviceWorker.controller.postMessage({ type: 'list' }, [ch.port2]); }));
const until = async (fn, ms = 30000, step = 150) => { const t = Date.now(); for (;;) { const v = await fn(); if (v) return v; if (Date.now() - t > ms) return v; await sleep(step); } };
const manOf = (id) => { const rel = JSON.parse(fs.readFileSync(path.join(PKG, 'releases', JSON.parse(fs.readFileSync(path.join(PKG, 'current.json'), 'utf8')).rel + '.json'), 'utf8')); const b = rel.books.find((x) => x.id === id); return JSON.parse(fs.readFileSync(path.join(PKG, 'books', id, b.ver + '.json'), 'utf8')); };
const musicOf = (id) => Object.keys(manOf(id).files).filter((p) => p.startsWith('music/')).map((p) => '/' + p);
const setMet = async (v) => { await pg.evaluate((x) => { x === null ? localStorage.removeItem('lab-met') : localStorage.setItem('lab-met', x); }, v); };

const r0 = await pg.goto(S + '/'); await sleep(2500); console.log('home', r0.status(), errs);
const home = await pg.evaluate(() => ({ cap: document.querySelector('.rkhd small')?.textContent, books: Object.keys(window.BOOKS).length, ver: window.BOOKS.animal._ver, mb: window.BOOKS.animal._mb, cmb: window.BOOKS.animal._cmb, pass: JSON.parse(localStorage.getItem('ob-pass') || 'null') }));
ok('홈·랭킹(빈 기록 → 새로 나온 순 안내)', /기록이 아직 없어/.test(home.cap || ''), JSON.stringify(home));
ok('이용권: 열어 둔 동안은 잠그지 않음(mode open)', home.pass && home.pass.mode === 'open' && home.pass.ok === true, JSON.stringify(home.pass));
ok('카탈로그에 글·그림 용량(_cmb)과 전체 용량(_mb)', home.cmb > 0 && home.mb > home.cmb, `${home.cmb} / ${home.mb}`);

// ---- ① 내려받아야 읽기: ‘읽기’를 누르면 글·그림을 받고 바로 열린다. 음악은 뒤에서 ----
await pg.goto(S + '/#book-animal'); await sleep(1500);
const b0 = await pg.evaluate(() => ({ dl: document.querySelector('[data-dl]').textContent, n: document.querySelectorAll('#v-book .bi .btn').length, cta: document.querySelector('[data-cta]').textContent, page: document.querySelector('#v-book').innerText }));
ok('상태 줄: 기기에 내려받아 읽어요 + 글·그림 용량 + 음악은 이어서', /기기에 내려받아 읽어요[\d.]+MB, 음악 [\d.]+MB는 이어서내려받기/.test(b0.dl), b0.dl);
ok('단추는 ‘읽기 시작’ 하나', b0.n === 1 && b0.cta === '읽기 시작', b0.cta); await shot('01-book');
ok('남은 시간·읽는 시간 표시 없음', !/\d+\s*분/.test(b0.page) && !/읽는 시간|남음/.test(b0.page), (b0.page.match(/[^\n]*\d+\s*분[^\n]*/) || [''])[0]);
{
  // 연결 종류를 알 수 없는 폰(브라우저): 받기 전에 용량을 알리고 한 번 묻는다
  await pg.click('[data-cta]'); await sleep(600);
  const u = await pg.evaluate(() => ({ open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent, d: document.querySelector('#askD').textContent }));
  await shot('02-ask-unsure'); await pg.click('#sAsk [data-ask="0"]'); await sleep(900);
  const u2 = { lib: (await libOf()).animal || null, meta: await metaK(), h: await hashOf() };
  ok('연결 종류를 모르는 폰: 받기 전에 용량·요금을 알리고 묻는다, 취소하면 받지 않음', u.open && /기기에 내려받을까요/.test(u.t) && /글과 그림 [\d.]+MB, 음악 [\d.]+MB를 받아요\. Wi-Fi가 아니면 데이터 요금이 들 수 있어요\./.test(u.d) && !u2.lib && !u2.meta.length && u2.h === '#book-animal', JSON.stringify({ u, u2 }));
  // 책 소개가 아닌 곳에서 시작해도(홈의 ‘읽기 시작’, 리더 주소로 바로) 책 소개로 옮긴 뒤 물음이 남아 있어야 한다(화면이 바뀌며 닫히지 않게)
  const askSt = () => pg.evaluate(() => ({ h: location.hash, open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent }));
  const askNo = async () => { if ((await askSt()).open) { await pg.click('#sAsk [data-ask="0"]'); await sleep(500); } };
  await pg.goto(S + '/#home'); await sleep(1200);
  const hb = await pg.evaluate(() => document.querySelector('#v-home a[href^="#read-"]').getAttribute('href'));
  await pg.click('#v-home a[href^="#read-"]'); await sleep(1800);
  const g1 = await askSt(); await askNo();
  await pg.goto(S + '/#home'); await sleep(800); await pg.evaluate(() => { location.hash = '#read-kafka-1'; }); await sleep(2200);
  const g2 = await askSt(); await askNo();
  await pg.goto('about:blank'); await pg.goto(S + '/#read-kafka-1'); await sleep(3000);   // 주소창에 바로(앱을 새로 엶)
  const g3 = await askSt(); await askNo();
  const g4 = { lib: await libOf(), meta: await metaK() };
  ok('연결 종류를 모르는 폰: 홈의 ‘읽기 시작’·리더 주소로 와도 책 소개에서 물음이 남아 있음(취소하면 받지 않음)', /^#book-/.test(g1.h) && g1.h === '#book-' + hb.split('-')[1] && g1.open && /기기에 내려받을까요/.test(g1.t) && g2.h === '#book-kafka' && g2.open && g3.h === '#book-kafka' && g3.open && !Object.keys(g4.lib).length && !g4.meta.length, JSON.stringify({ hb, g1, g2, g3, g4 }));
  await pg.goto(S + '/#book-animal'); await sleep(1200);
  await setMet('0'); await pg.reload(); await sleep(1800);   // 여기부터는 Wi-Fi인 앱처럼
  LAG = 20; MLAG = 1200; const t0 = Date.now(); await pg.click('[data-cta]');
  const seen = { cta: '', dl: '', stay: true, busy: false };
  for (let i = 0; i < 400; i++) { await sleep(80);
    const s = await pg.evaluate(() => ({ h: location.hash, c: document.querySelector('[data-cta]')?.textContent || '', d: document.querySelector('[data-dl]')?.textContent || '', b: document.querySelector('[data-cta]')?.getAttribute('aria-busy') === 'true', r: !document.getElementById('v-read').hidden, lib: JSON.parse(localStorage.getItem('ob-lib') || '{}').animal }));
    if (/내려받는 중 \d+%/.test(s.c)) { if (!seen.cta) await shot('03-downloading'); seen.cta = s.c; seen.busy = seen.busy || s.b; if (s.h !== '#book-animal' || s.r) seen.stay = false; }
    if (/기기에 내려받는 중 \d+%/.test(s.d)) seen.dl = s.d;
    if (s.h === '#read-animal-0') break; }
  const dt = Date.now() - t0; await sleep(700);
  const a1 = await pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, lib: JSON.parse(localStorage.getItem('ob-lib')).animal, toast: document.getElementById('toast').textContent, where: document.getElementById('where').textContent }));
  ok('받는 동안: 단추·상태 줄에 진행률, 책 소개에 머묾(리더는 닫힌 채)', /내려받는 중 \d+%/.test(seen.cta) && seen.busy && /기기에 내려받는 중 \d+%/.test(seen.dl) && seen.stay, JSON.stringify(seen));
  ok('글·그림을 다 받으면 스스로 리더가 열림(음악을 기다리지 않음)', a1.h === '#read-animal-0' && a1.r && a1.lib && a1.lib.off === home.ver && !/내려받았어요/.test(a1.toast), `${(dt / 1000).toFixed(1)}s ${JSON.stringify(a1)}`);
  const mid = { mu: a1.lib && a1.lib.mu, list: (await swList()).find((x) => x.id === 'animal' && !x.part) };
  LAG = 0; await pg.goto(S + '/#book-animal');
  const mus = await until(async () => { const t = await line(); return /음악을 받는 중 \d+%/.test(t) ? t : (await libOf()).animal.mu ? '' : 'done'; }, 8000, 60); MLAG = 0;
  await until(async () => !(await libOf()).animal.mu, 90000, 250);
  const a2 = { lib: (await libOf()).animal, meta: await metaK(), dl: await line(), have: (await musK()).length, want: musicOf('animal').length, list: (await swList()).find((x) => x.id === 'animal' && !x.part) };
  ok('음악은 뒤에서 이어 받음(읽는 동안 상태 줄에 진행) → 다 받으면 ‘기기에 내려받음’', mid.mu === 1 && mid.list && mid.list.core === true && /음악을 받는 중 \d+%/.test(mus) && !a2.lib.mu && a2.lib.off === home.ver && a2.meta.includes('/__books/animal.json') && !a2.meta.includes('/__part/animal.json') && /기기에 내려받음연결 없이도 읽어요/.test(a2.dl) && a2.have === a2.want && !a2.list.core,
    JSON.stringify({ mid, mus, dl: a2.dl, have: a2.have, want: a2.want }));
}
// ② 리더 주소로 바로 들어와도(링크·새로 고침) 받은 뒤에 열린다
{
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-2');
  const h1 = await until(async () => (await hashOf()) === '#book-hamlet', 6000, 50);
  const mid = await pg.evaluate(() => ({ r: !document.getElementById('v-read').hidden, c: document.querySelector('[data-cta]')?.textContent || '' }));
  const h2 = await until(async () => (await hashOf()) === '#read-hamlet-2', 60000, 100); await sleep(900);
  const st = await pg.evaluate(() => ({ r: !document.getElementById('v-read').hidden, where: document.getElementById('where').textContent, text: document.querySelector('#txt')?.innerText.length || 0, lib: JSON.parse(localStorage.getItem('ob-lib')).hamlet }));
  ok('리더 주소로 바로 들어옴 → 책 소개에서 받고 → 그 장이 열림', h1 && !mid.r && h2 && st.r && /^2 \/ \d+장$/.test(st.where) && st.text > 500 && !!st.lib.off, JSON.stringify({ h1, mid, h2, st }));
  // 리더 20초 → 읽음 알림 한 번
  await sleep(22000);
  const rows = (await db.prepare('SELECT book, day FROM reads').all()).results;
  ok('리더 20초 → 읽음 알림 한 번(D1)', rows.length === 1 && rows[0].book === 'hamlet', JSON.stringify(rows));
  await until(async () => !(await libOf()).hamlet.mu, 90000, 250);
}
await pg.goto(S + '/#shelf'); await sleep(800);
const sec = await pg.evaluate(() => window.__sec);
ok('캡처 막기: 리더 들어가면 켜고 나가면 끔', JSON.stringify(sec.slice(-2)) === '[true,false]' && sec[0] === false, JSON.stringify(sec));
const sh = await pg.evaluate(() => [...document.querySelectorAll('.grid.lib .bk')].map((x) => x.querySelector('.meta b').textContent + (x.querySelector('.offm.need') ? '☁' : x.querySelector('.offm') ? '⤓' : '')));
ok('서재에 내려받은 표시', sh.length === 2 && sh.every((x) => x.endsWith('⤓')), JSON.stringify(sh)); await shot('04-shelf');
// ③ 비행기 모드: 내려받은 책은 열리고, 받지 않은 책은 받을 수 없다고 알린다
OFF = true; await ctx.setOffline(true);
await pg.goto(S + '/#read-animal-2'); await sleep(3000);
const off = await pg.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth) }));
ok('비행기 모드: 내려받은 책 2장 글·그림', off.h === '#read-animal-2' && off.text > 500 && off.imgs.length && off.imgs.every((w) => w > 0), JSON.stringify(off));
await pg.goto(S + '/#home'); await sleep(1500);
ok('비행기 모드: 홈도 열림', await pg.evaluate(() => !!document.querySelector('.banner')));
{
  await pg.evaluate(() => { location.hash = '#read-kafka-1'; }); await sleep(2500);
  const o2 = await pg.evaluate(() => ({ h: location.hash, r: !document.getElementById('v-read').hidden, toast: document.getElementById('toast').textContent, lib: JSON.parse(localStorage.getItem('ob-lib')).kafka || null }));
  ok('비행기 모드: 받지 않은 책은 열리지 않고 알림', !o2.r && !/^#read-/.test(o2.h) && /연결이 없어요\. 내려받은 책만 읽을 수 있어요/.test(o2.toast) && !o2.lib, JSON.stringify(o2));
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
// ④ 기기에서 지우기 → 다시 읽으려면 다시 내려받는다
let dialogs = 0; pg.on('dialog', (d) => { dialogs++; d.accept(); });
{
  await pg.goto(S + '/#book-animal'); await pg.reload(); await sleep(1500); await pg.click('[data-dl]'); await sleep(500);
  const askOpen = await pg.evaluate(() => document.querySelector('#sAsk').classList.contains('open') && document.querySelector('#askT').textContent);
  await pg.click('#sAsk [data-ask="0"]'); await sleep(500);
  const kept = await pg.evaluate(() => !!JSON.parse(localStorage.getItem('ob-lib')).animal.off);
  ok('지우기는 앱 안의 묻는 창으로(브라우저 confirm 없음), 취소하면 그대로', /기기에서 지울까요/.test(askOpen || '') && kept && dialogs === 0, String(askOpen));
  const nA = await nbk();
  await pg.click('[data-dl]'); await sleep(500); await pg.click('#sAsk [data-ask="1"]'); await sleep(1500);
  const rm = { t: await line(), lib: (await libOf()).animal, n: await nbk(), list: (await swList()).map((x) => x.id), cta: await ctaT() };
  ok('기기에서 지우기(서재·읽은 자리는 남음, 파일은 비움)', /기기에 내려받아 읽어요/.test(rm.t) && /내려받기/.test(rm.t) && rm.lib && !rm.lib.off && rm.n < nA && !rm.list.includes('animal') && rm.list.includes('hamlet'), JSON.stringify({ ...rm, nA }));
  await pg.goto(S + '/#shelf'); await sleep(800);
  const sh2 = await pg.evaluate(() => [...document.querySelectorAll('.grid.lib .bk')].map((x) => x.querySelector('.meta b').textContent + (x.querySelector('.offm.need') ? '☁' : x.querySelector('.offm') ? '⤓' : '')));
  await shot('05-shelf-cloud');
  ok('서재: 기기에 없는 책은 구름 표시', sh2.filter((x) => x.endsWith('☁')).length === 1 && sh2.filter((x) => x.endsWith('⤓')).length === 1, JSON.stringify(sh2));
  // 서재에서 그 책의 ‘이어 읽기’ 주소로 → 다시 받아야 열린다
  await pg.evaluate(() => { location.hash = '#read-animal-1'; });
  const back = await until(async () => (await hashOf()) === '#book-animal', 4000, 40);
  const open2 = await until(async () => (await hashOf()) === '#read-animal-1', 60000, 100);
  ok('지운 책을 다시 열면 다시 내려받은 뒤 열림', back && open2 && !!(await libOf()).animal.off);
  await until(async () => !(await libOf()).animal.mu, 90000, 250);
}
// ⑤ 받다 끊김 → 이어 받기(받은 파일 건너뜀) / 서재에 없는 책은 다음 시작 때 반쯤 받은 파일 치우기
{
  await pg.goto(S + '/#book-kafka'); await sleep(1200);
  FAIL = 6; await pg.click('[data-cta]');
  await until(async () => /내려받지 못했어요/.test(await toastT()), 20000, 100);
  const f1 = { t: await line(), cta: await ctaT(), busy: await pg.evaluate(() => document.querySelector('[data-cta]').classList.contains('busy')), toast: await toastT(), lib: (await libOf()).kafka || null, h: await hashOf() };
  const m1 = await metaK();
  ok('끊기면 실패 안내·단추와 상태 줄 되돌림·받다 만 기록', /내려받기/.test(f1.t) && f1.cta === '읽기 시작' && !f1.busy && /내려받지 못했어요/.test(f1.toast) && f1.lib && !f1.lib.off && f1.h === '#book-kafka' && m1.includes('/__part/kafka.json'), JSON.stringify({ f1, m1 }));
  FAIL = null; await pg.click('[data-cta]');
  const h = await until(async () => (await hashOf()) === '#read-kafka-0', 60000, 100);
  await until(async () => !(await libOf()).kafka.mu, 90000, 250);
  const m2 = await metaK();
  ok('다시 누르면 끝까지 받고 열림(받다 만 기록 없어짐)', h && !m2.includes('/__part/kafka.json') && m2.includes('/__books/kafka.json'), JSON.stringify(m2));
  // 서재에 없는 책이 끊김 → 새로 열면 치움
  const before = await nbk();
  await pg.goto(S + '/#book-huck'); await sleep(1200);
  FAIL = 5; await pg.click('[data-cta]');
  await until(async () => /내려받지 못했어요/.test(await toastT()) && !/내려받는 중/.test(await ctaT()), 20000, 100);
  FAIL = null; const mid2 = await nbk(), m3 = await metaK();
  // 받기 시작한 책은 서재에 남는다(다시 누르면 이어 받는다). 그 책을 서재에서 빼면 반쯤 받은 파일은 다음 시작 때 치운다
  await pg.goto(S + '/#shelf'); await sleep(800);
  const hk0 = (await libOf()).huck || null;
  await pg.click('[data-shedit]'); await sleep(300); await pg.click('[data-librm="huck"]'); await sleep(700);
  const hk1 = { lib: (await libOf()).huck || null, meta: await metaK() };
  ok('받다 끊긴 책은 서재에 남고(구름), 서재에서 뺄 수 있다', hk0 && !hk0.off && !hk1.lib && hk1.meta.includes('/__part/huck.json'), JSON.stringify({ hk0, hk1: hk1.lib }));
  await pg.goto(S + '/#home'); await pg.reload(); await sleep(4000);
  const m4 = await metaK(), after = await nbk();
  ok('서재에 없는 받다 만 책은 다음 시작 때 치움', m3.includes('/__part/huck.json') && !m4.includes('/__part/huck.json') && mid2 > before && after === before, JSON.stringify({ before, mid2, after, m4 }));
  const lib = await libOf();
  ok('받은 책들 서재 기록', !!(lib.hamlet && lib.hamlet.off) && !!(lib.kafka && lib.kafka.off) && !lib.huck, JSON.stringify(Object.keys(lib)));
}
// ---- ⑥ 모바일 데이터: 받기 전에 묻고, 글·그림만 받는다. 음악은 Wi-Fi에서 ----
{
  await setMet('1'); await pg.goto(S + '/#home'); await pg.reload(); await sleep(1500);
  await pg.goto(S + '/#book-oldman'); await sleep(1500);
  await pg.click('[data-cta]'); await sleep(600);
  const q = await pg.evaluate(() => ({ open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent, d: document.querySelector('#askD').textContent, ok: document.querySelector('#sAsk [data-ask="1"]').textContent }));
  await shot('06-ask-cell'); await pg.click('#sAsk [data-ask="0"]'); await sleep(1200);
  const no = { lib: (await libOf()).oldman || null, cta: await ctaT(), h: await hashOf(), meta: (await metaK()).filter((x) => /oldman/.test(x)) };
  ok('모바일 데이터: 받기 전에 묻는다(용량 안내), 취소하면 받지 않음', q.open && /모바일 데이터로 내려받을까요/.test(q.t) && /글과 그림 [\d.]+MB를 받아요\. 음악은 Wi-Fi에서 이어 받아요/.test(q.d) && q.ok === '내려받기' && !no.lib && no.cta === '읽기 시작' && no.h === '#book-oldman' && !no.meta.length, JSON.stringify({ q, no }));
  await pg.click('[data-cta]'); await sleep(600); await pg.click('#sAsk [data-ask="1"]');
  const h = await until(async () => (await hashOf()) === '#read-oldman-0', 60000, 100); await sleep(2500);
  const want = musicOf('oldman'), have = (await musK()).filter((p) => want.includes(p));
  const c1 = { lib: (await libOf()).oldman, list: (await swList()).find((x) => x.id === 'oldman' && !x.part), meta: (await metaK()).filter((x) => /oldman/.test(x)) };
  await pg.goto(S + '/#book-oldman'); await sleep(1200);
  const s1 = await line(); await shot('07-music-wifi'); await sleep(3000); const still = (await libOf()).oldman;
  ok('모바일 데이터: 글·그림만 받고 열림, 음악은 받지 않고 Wi-Fi를 기다림', h && c1.lib.off && c1.lib.mu === 1 && c1.list && c1.list.core === true && have.length === 0 && /음악은 Wi-Fi에서 받아요지금 받기/.test(s1) && still.mu === 1, JSON.stringify({ c1, have: have.length, s1 }));
  // 음악이 없는 채로 읽기(끊긴 채): 글·그림은 열린다
  OFF = true; await ctx.setOffline(true);
  await pg.goto(S + '/#read-oldman-1'); await sleep(2500);
  const o3 = await pg.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0, imgs: [...document.querySelectorAll('.stage img')].map((i) => i.naturalWidth) }));
  ok('음악을 아직 못 받은 책도 끊긴 채로 글·그림은 열림', o3.h === '#read-oldman-1' && o3.text > 500 && o3.imgs.length && o3.imgs.every((w) => w > 0), JSON.stringify(o3));
  OFF = false; await ctx.setOffline(false);
  await pg.goto(S + '/#book-oldman'); await sleep(800);
  // Wi-Fi가 되면 남은 음악을 스스로 이어 받는다(알림 없이)
  await pg.evaluate(() => { localStorage.setItem('lab-met', '0'); window.dispatchEvent(new Event('online')); });
  await until(async () => !(await libOf()).oldman.mu, 120000, 250); await sleep(400);
  const c2 = { lib: (await libOf()).oldman, s: await line(), have: (await musK()).filter((p) => want.includes(p)).length, list: (await swList()).find((x) => x.id === 'oldman' && !x.part), toast: await toastT() };
  ok('Wi-Fi가 되면 남은 음악을 스스로 이어 받음(알림 없음)', !c2.lib.mu && /기기에 내려받음/.test(c2.s) && c2.have === want.length && !c2.list.core && !/내려받았어요/.test(c2.toast), JSON.stringify(c2));
}
// ⑦ 음악을 받는 중에 모바일 데이터로 바뀌면: 받던 파일까지만 하고 멈춤 → Wi-Fi에서 이어 받음. 책은 그동안에도 읽을 수 있다
{
  const want = musicOf('demian');
  await pg.goto(S + '/#book-demian'); await sleep(1500);
  MLAG = 1500; await pg.click('[data-cta]');
  await until(async () => { const e = (await libOf()).demian; return !!(e && e.off); }, 60000, 40);
  await setMet('1');
  await until(async () => /음악은 Wi-Fi에서 받아요/.test(await pg.evaluate(() => { location.hash = '#book-demian'; return document.querySelector('[data-dl="demian"]')?.textContent || ''; })), 30000, 250);
  const nA = (await musK()).filter((p) => want.includes(p)).length; await sleep(3500); const nB = (await musK()).filter((p) => want.includes(p)).length;
  const d1 = { lib: (await libOf()).demian, meta: (await metaK()).filter((x) => /demian/.test(x)), s: await line() };
  ok('음악을 받는 중에 모바일 데이터로 바뀌면 멈추고 Wi-Fi를 기다림(받은 파일은 남음)', d1.lib.off && d1.lib.mu === 1 && nA === nB && nA < want.length && d1.meta.includes('/__part/demian.json') && d1.meta.includes('/__books/demian.json') && /음악은 Wi-Fi에서 받아요지금 받기/.test(d1.s), JSON.stringify({ d1, nA, nB, want: want.length }));
  // ‘지금 받기’: 모바일 데이터로 음악을 받을지 묻고, 받는다
  MLAG = 0; await pg.click('[data-dl]'); await sleep(600);
  const q2 = await pg.evaluate(() => ({ open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent, d: document.querySelector('#askD').textContent }));
  await pg.click('#sAsk [data-ask="1"]');
  await until(async () => !(await libOf()).demian.mu, 180000, 250);
  const d2 = { lib: (await libOf()).demian, meta: (await metaK()).filter((x) => /demian/.test(x)), have: (await musK()).filter((p) => want.includes(p)).length };
  ok('‘지금 받기’: 모바일 데이터로 음악을 받을지 묻고 끝까지 받음', q2.open && /모바일 데이터로 음악을 받을까요/.test(q2.t) && /음악 [\d.]+MB를 받아요/.test(q2.d) && !d2.lib.mu && !d2.meta.includes('/__part/demian.json') && d2.have === want.length, JSON.stringify({ q2, d2 }));
}
// ⑧ 저장 관리: ‘모바일 데이터로도 내려받기’를 켜면 묻지 않고 음악까지 받는다 · 내려받은 책 수와 용량 · 모두 지우기
{
  await pg.goto(S + '/#shelf'); await sleep(1000); await pg.click('[data-svset]'); await sleep(500);
  const tg0 = await pg.evaluate(() => document.querySelector('[data-as="cell"]').getAttribute('aria-checked'));
  await pg.click('[data-as="cell"]'); await sleep(300);
  const tg1 = await pg.evaluate(() => ({ c: document.querySelector('[data-as="cell"]').getAttribute('aria-checked'), n: document.querySelectorAll('#saveP [data-as]').length, as: JSON.parse(localStorage.getItem('ob-as')) }));
  await pg.click('#sSave [data-close]'); await sleep(400);
  await pg.goto(S + '/#book-n1984'); await sleep(1500); await pg.click('[data-cta]'); await sleep(500);
  const asked = await pg.evaluate(() => document.querySelector('#sAsk').classList.contains('open'));
  const h = await until(async () => (await hashOf()) === '#read-n1984-0', 60000, 100);
  await until(async () => { const e = (await libOf()).n1984; return e && e.off && !e.mu; }, 120000, 250);
  const want = musicOf('n1984'), have = (await musK()).filter((p) => want.includes(p)).length;
  ok('‘모바일 데이터로도 내려받기’를 켜면 묻지 않고 음악까지', tg0 === 'false' && tg1.c === 'true' && tg1.n === 1 && tg1.as.cell === true && !asked && h && have === want.length, JSON.stringify({ tg0, tg1, asked, have, want: want.length }));
  await pg.goto(S + '/#shelf'); await sleep(1000); await pg.click('[data-svset]'); await sleep(500);
  const pn = await pg.evaluate(() => document.querySelector('#saveP .svs')?.textContent); await shot('08-save-panel');
  const nLib = Object.values(await libOf()).filter((e) => e.off).length;
  await pg.click('[data-as="cell"]'); await sleep(200);
  await pg.click('[data-svclear]'); await sleep(500);
  const askT = await pg.evaluate(() => document.querySelector('#askT').textContent);
  await pg.click('#sAsk [data-ask="1"]'); await sleep(3500);
  const l5 = await libOf(), nb2 = await nbk(), list2 = await swList();
  ok('저장 관리: 내려받은 책 수·용량, 모두 지우기', new RegExp(`^${nLib}권 · 약 [\\d.]+MB$`).test(pn || '') && nLib === 6 && new RegExp(`${nLib}권을 모두 지울까요`).test(askT) && !Object.values(l5).some((e) => e.off) && nb2 === 0 && !list2.length && Object.keys(l5).length === 6, `${pn} · ${askT} · books-cache=${nb2}`);
}
await setMet('0');
// ⑨ 느린 연결: 저장해 둔 앱 틀이 있으면 3초 뒤 그것으로 연다
await pg.goto('about:blank');   // 같은 문서에서 #만 바꾸면 문서를 다시 받지 않는다
SLOW = 7000; const t1 = Date.now(); await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }); const dt1 = Date.now() - t1; SLOW = 0;
await sleep(1500);
ok('느린 연결: 3초 뒤 저장해 둔 앱 틀로 열림', dt1 > 2500 && dt1 < 6000 && await pg.evaluate(() => !!document.querySelector('.banner')), dt1 + 'ms');
await sleep(5000);
// ⑩ 앱 틀 자리에는 앱 문서만: 다른 문서(글꼴 라이선스 글)를 주소로 연 뒤에도, 끊긴 채 앱이 열린다
await pg.goto(S + '/fonts/OFL-MaruBuri.txt'); await sleep(1200);
OFF = true; await ctx.setOffline(true);
await pg.goto(S + '/#home', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(2000);
ok('앱 틀 자리에는 앱 문서만(다른 문서를 연 뒤에도 끊긴 채 앱이 열림)', await pg.evaluate(() => !!document.querySelector('.tabs') && !!document.querySelector('.banner')));
OFF = false; await ctx.setOffline(false); await pg.goto(S + '/#home'); await sleep(1500);
ok('오류 없음(열어 둔 동안)', !errs.length, errs.slice(0, 5).join(' | '));
// 랭킹 API
const rk = await pg.evaluate(async () => (await fetch('/api/rank')).json());
ok('랭킹 API 모양', Array.isArray(rk.d) && Array.isArray(rk.w) && Array.isArray(rk.m), JSON.stringify(rk).slice(0, 120));
const bad = await pg.evaluate(async () => (await fetch('/api/read', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Dev': 'abcdefghijklmnop1234' }, body: JSON.stringify({ book: 'nope' }) })).status);
ok('없는 책 알림은 거절', bad === 400, String(bad));
// ---- ⑩-2 독립 검토(12-16)에서 나온 경우들: 새 기기(빈 저장소)의 다른 창에서 ----
{
  // 서비스 워커를 등록할 수 없는 곳(sw.js를 못 받음): 내려받지 못해도 책은 연결해서 열려야 한다
  const c2 = await fresh({ nosw: true }); const p2 = await c2.newPage(); const e2 = []; p2.on('pageerror', (e) => e2.push('PE ' + e.message));
  await p2.goto(S + '/#book-animal'); await p2.waitForSelector('[data-cta]'); await p2.waitForTimeout(1200);
  await p2.click('[data-cta]');
  const op = await p2.waitForFunction(() => location.hash === '#read-animal-0' && !document.getElementById('v-read').hidden, null, { timeout: 40000 }).then(() => true, () => false);
  await p2.waitForTimeout(600);
  const n2 = await p2.evaluate(async () => ({ lib: JSON.parse(localStorage.getItem('ob-lib') || '{}').animal || null, toast: document.getElementById('toast').textContent, reg: (await navigator.serviceWorker.getRegistrations()).length }));
  await p2.evaluate(() => { location.hash = '#read-animal-1'; }); await p2.waitForTimeout(2500);
  const n3 = await p2.evaluate(() => ({ h: location.hash, text: document.querySelector('#txt')?.innerText.length || 0 }));
  await p2.evaluate(() => { location.hash = '#book-animal'; }); await p2.waitForTimeout(1200);
  const n4 = await p2.evaluate(() => document.querySelector('[data-dl]')?.textContent || '');
  ok('서비스 워커를 쓸 수 없는 곳(sw.js 404): 내려받지 못해도 연결해서 열리고, 그 뒤로는 내려받기를 권하지 않음', op && n2.reg === 0 && n2.lib && !n2.lib.off && n3.h === '#read-animal-1' && n3.text > 500 && /서재에 있어요/.test(n4) && !e2.length, JSON.stringify({ op, n2, n3, n4, e2 }));
  await c2.close();
  // 받는 중에 새로 고침 → 다시 ‘읽기’: 받던 책은 서재에 남아 있고, 버려진 앞의 일이 음악까지 다 받기를 기다리지 않고 열린다
  const hits = []; const c3 = await fresh({ hits }); const p3 = await c3.newPage(); const e3 = []; p3.on('pageerror', (e) => e3.push('PE ' + e.message));
  const lib3 = () => p3.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}'));
  const mus3 = async (id) => { const want = musicOf(id); return (await p3.evaluate(async () => (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname))).filter((x) => want.includes(x)).length; };
  await p3.goto(S + '/#book-gatsby'); await p3.waitForSelector('[data-cta]'); await p3.waitForTimeout(1500);
  LAG = 120; MLAG = 9000; await p3.click('[data-cta]');   // 글·그림을 천천히: 새로 고친 뒤에도 버려진 앞의 일이 아직 받는 중이게
  const pr = await p3.waitForFunction(() => { const m = /내려받는 중 (\d+)%/.exec(document.querySelector('[data-cta]')?.textContent || ''); return m && +m[1] >= 15; }, null, { timeout: 60000, polling: 40 }).then(() => true, () => false);
  await p3.reload(); await p3.waitForSelector('[data-cta]'); await p3.waitForTimeout(700);
  const r1 = { lib: (await lib3()).gatsby || null, cta: await p3.evaluate(() => document.querySelector('[data-cta]').textContent) };   // off가 없으면 앞의 일이 아직 글·그림을 받는 중(새 청이 그 일을 끊고 잇는 길), 있으면 그 사이 글·그림이 다 온 것
  const t3 = Date.now(); await p3.click('[data-cta]');
  const op3 = await p3.waitForFunction(() => location.hash === '#read-gatsby-0' && !document.getElementById('v-read').hidden, null, { timeout: 90000 }).then(() => true, () => false);
  const dt3 = Date.now() - t3; const r2 = { lib: (await lib3()).gatsby, have: await mus3('gatsby'), want: musicOf('gatsby').length };
  LAG = 0; MLAG = 0;
  const fin = await (async () => { const t = Date.now(); for (;;) { const e = (await lib3()).gatsby; if (e && e.off && !e.mu) return true; if (Date.now() - t > 120000) return false; await p3.waitForTimeout(250); } })();
  const r3 = { have: await mus3('gatsby'), toast: await p3.evaluate(() => document.getElementById('toast').textContent) };
  ok('받는 중에 새로 고친 뒤 다시 ‘읽기’: 서재에 남아 있고, 앞의 일(음악)을 기다리지 않고 열린 뒤 음악을 이어 받음', pr && r1.lib && op3 && r2.lib.off && r2.lib.mu === 1 && r2.have < r2.want && fin && r3.have === r2.want && !/내려받지 못했어요/.test(r3.toast), JSON.stringify({ pr, r1, dt3, r2, fin, r3 }));
  // 열어 둔 앱 틀보다 서버의 판이 새것일 때: 받은 판이 앱 틀이 아는 판과 달라도, 연결이 바뀔 때마다 다시 받지 않는다
  const cur = JSON.parse(await (await bucket.get('current.json')).text()).rel;
  const rel = JSON.parse(await (await bucket.get(`releases/${cur}.json`)).text());
  const wb = rel.books.find((x) => x.id === 'werther'); const pagever = wb.ver;
  const wman = JSON.parse(await (await bucket.get(`books/werther/${wb.ver}.json`)).text());
  wman.ver = 'e1e1e1e1e1e1'; wb.ver = wman.ver; rel.rel = cur + 'y';
  await bucket.put('books/werther/e1e1e1e1e1e1.json', JSON.stringify(wman));
  await bucket.put(`releases/${rel.rel}.json`, JSON.stringify(rel)); await bucket.put(`paths/${rel.rel}.json`, await (await bucket.get(`paths/${cur}.json`)).text()); await bucket.put('current.json', JSON.stringify({ rel: rel.rel }));
  await p3.evaluate(() => { location.hash = '#book-werther'; }); await p3.waitForSelector('[data-cta="werther"]'); await p3.waitForTimeout(800);
  await p3.click('[data-cta="werther"]');
  await p3.waitForFunction(() => /^#read-werther-/.test(location.hash) && !document.getElementById('v-read').hidden, null, { timeout: 90000 }).catch(() => {});
  await (async () => { const t = Date.now(); for (;;) { const e = (await lib3()).werther; if (e && e.off && !e.mu) return; if (Date.now() - t > 120000) return; await p3.waitForTimeout(250); } })();
  const w1 = { off: ((await lib3()).werther || {}).off, page: await p3.evaluate(() => window.BOOKS.werther._ver), pagever };
  hits.length = 0;
  for (let i = 0; i < 5; i++) { await p3.evaluate(() => window.dispatchEvent(new Event('online'))); await p3.waitForTimeout(500); }
  await p3.waitForTimeout(1500);
  const again = hits.filter((u) => /\/api\/books\/werther/.test(u)).length;
  ok('서버의 판이 열어 둔 앱 틀보다 새것일 때: 연결이 바뀔 때마다 되풀이해 받지 않음', w1.off === 'e1e1e1e1e1e1' && w1.page === pagever && w1.page !== w1.off && again === 0, JSON.stringify({ w1, again }));
  ok('오류 없음(다른 창들)', !e3.length, e3.slice(0, 4).join(' | '));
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
    await p4.goto(S + '/#book-siddhartha'); await p4.waitForSelector('[data-cta]'); await p4.waitForTimeout(2500);   // 앱(다리 있음)은 시작할 때 서비스 워커를 둔다 → 옛 워커가 자리를 잡는다
    const sw0 = await p4.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); const ask = () => new Promise((res) => { const w = navigator.serviceWorker.controller || (r && r.active); if (!w) return res('none'); const ch = new MessageChannel(); const t = setTimeout(() => res('old'), 1200); ch.port1.onmessage = (e) => { clearTimeout(t); res(e.data && e.data.result >= 2 ? 'new' : 'old'); }; w.postMessage({ type: 'ver' }, [ch.port2]); }); return ask(); });
    await bucket.put('sw.js', newSw, { httpMetadata: { contentType: CT.js } });   // 이제 서버에는 새 워커가 있다(앱은 아직 옛 워커)
    LAG = 0; MLAG = 9000; const t4 = Date.now(); await p4.click('[data-cta]');
    const op4 = await p4.waitForFunction(() => location.hash === '#read-siddhartha-0' && !document.getElementById('v-read').hidden, null, { timeout: 90000 }).then(() => true, () => false);
    const dt4 = Date.now() - t4; const want4 = musicOf('siddhartha');
    const r4 = await p4.evaluate(async (want) => ({ lib: JSON.parse(localStorage.getItem('ob-lib') || '{}').siddhartha || null, have: (await (await caches.open('books-v1')).keys()).map((k) => new URL(k.url).pathname).filter((x) => want.includes(x)).length }), want4);
    MLAG = 0;
    ok('새 앱 틀 + 옛 서비스 워커: 새 워커가 넘겨받은 뒤에 받아, 음악을 기다리지 않고 열림', sw0 === 'old' && op4 && r4.lib && r4.lib.off && r4.lib.mu === 1 && r4.have < want4.length && want4.length > 0 && !e4.length, JSON.stringify({ sw0, dt4, r4, want: want4.length, e4 }));
    await (async () => { const t = Date.now(); for (;;) { const e = await p4.evaluate(() => JSON.parse(localStorage.getItem('ob-lib') || '{}').siddhartha); if (e && e.off && !e.mu) return; if (Date.now() - t > 120000) return; await p4.waitForTimeout(250); } })();
    await c4.close(); await br2.close();
  } else console.log('SKIP 옛 서비스 워커 시험(옛 판을 읽을 수 없음)');
  // 처음 켠 날(서비스 워커가 자리 잡기 전에 페이지가 책 목록·글꼴을 받아 간 날) 책을 받고, 다시 켠 적 없이 연결이 끊긴 채 앱을 새로 켠다.
  // 앱 틀(index.html)만 저장돼 있고 그 틀이 부르는 책 목록(.js)이 없어 앱이 서지 못하던 것(12-16 운영 점검에서 찾음) → 워커가 책 목록·글꼴도 함께 둔다(fillShell)
  {
    const c5 = await fresh(); const p5 = await c5.newPage();
    await p5.goto(S + '/#book-heart'); await p5.waitForSelector('[data-cta]'); await p5.waitForTimeout(1500);
    const sh0 = await p5.evaluate(async () => (await (await caches.open('shell-v1')).keys()).map((k) => new URL(k.url).pathname));
    ok('앱을 처음 켜면 앱 틀과 책 목록이 기기에 저장됨(책을 받기 전에도)', sh0.includes('/') && sh0.some((x) => /^\/f\/[0-9a-f]+\.js$/.test(x)), JSON.stringify(sh0));
    await p5.click('[data-cta]');
    await p5.waitForFunction(() => location.hash === '#read-heart-0' && !document.getElementById('v-read').hidden, null, { timeout: 60000 }).catch(() => {});
    await p5.waitForFunction(() => { const e = JSON.parse(localStorage.getItem('ob-lib') || '{}').heart; return e && e.off && !e.mu; }, null, { timeout: 120000 }).catch(() => {});
    const nf = () => p5.evaluate(async () => (await (await caches.open('shell-v1')).keys()).filter((k) => /\/fonts\//.test(k.url)).length);
    let fonts5 = -1; { const t = Date.now(); let same = 0; for (;;) { const n = await nf(); if (n === fonts5) same++; else { same = 0; fonts5 = n; } if (same >= 6 || Date.now() - t > 90000) break; await p5.waitForTimeout(500); } }   // 글꼴 채우기가 가라앉을 때까지
    OFF = true; await c5.setOffline(true); await p5.close();
    const p6 = await c5.newPage(); const e6 = []; p6.on('pageerror', (e) => e6.push('PE ' + e.message));   // 앱을 새로 켬(연결 없음)
    await p6.goto(S + '/#read-heart-1').catch(() => {});
    await p6.waitForFunction(() => window.__app && window.__app.cur === 1 && !document.getElementById('v-read').hidden, null, { timeout: 20000 }).catch(() => {});
    await p6.waitForTimeout(2500);
    const cold = await p6.evaluate(() => ({ books: window.BOOKS ? Object.keys(window.BOOKS).length : 0, hash: location.hash, reader: !!document.getElementById('v-read') && !document.getElementById('v-read').hidden, text: (document.querySelector('#txt') || {}).innerText?.length || 0,
      buri: document.fonts.check('16px "Munjang Buri"', '가나다'), loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')).filter((v, i, a) => a.indexOf(v) === i), bad: [...document.fonts].filter((f) => f.status === 'error').length }));
    ok('처음 켠 날 받은 책: 연결 없이 앱을 새로 켜도 책 목록·리더·글꼴이 모두 섬', cold.books >= 30 && cold.hash === '#read-heart-1' && cold.reader && cold.text > 500 && cold.buri && cold.loaded.includes('Munjang Buri') && cold.loaded.includes('Pretendard Variable') && !cold.bad && fonts5 > 3 && !e6.length, JSON.stringify({ cold, fonts5, e6 }));
    await p6.evaluate(() => { location.hash = '#home'; }); await p6.waitForTimeout(1200);
    ok('연결 없이 새로 켠 앱: 홈도 열림', await p6.evaluate(() => !!document.querySelector('.banner') && document.getElementById('v-read').hidden));
    OFF = false; await c5.setOffline(false); await c5.close();
  }
}
// ---- ⑪ 이용권(월정액 대비): 서버를 유료 모드로 바꾼 뒤. 이용권이 없거나 끝난 기기는 내려받은 책도 열 수 없다 ----
{
  const ADM = 'a'.repeat(40);
  await mf.setOptions(opts({ PAYWALL: '1', PASS_KEY: 'k'.repeat(40), ADMIN_KEY: ADM, PASS_TTL: '600' }));
  const admin = (p, body) => pg.evaluate(async ([p, body, k]) => { const r = await fetch('/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin': k }, body: JSON.stringify(body) }); return { s: r.status, j: await r.json().catch(() => null) }; }, [p, body, ADM]);
  const passOf = () => pg.evaluate(() => JSON.parse(localStorage.getItem('ob-pass') || 'null'));
  const sheetOf = () => pg.evaluate(() => ({ open: document.querySelector('#sPass').classList.contains('open'), t: document.querySelector('#passP h3')?.textContent || '', d: document.querySelector('#passP .pwd')?.textContent || '', e: document.querySelector('#passE') && !document.querySelector('#passE').hidden ? document.querySelector('#passE').textContent : '' }));
  const closeSheet = async () => { if ((await sheetOf()).open) { await pg.click('#sPass [data-close]'); await sleep(400); } };
  // 열어 둔 동안 한 권 받아 둔다 → 유료로 바뀐 뒤 그 책도 잠기는지 본다. (위에서 모두 지웠으므로 다시 받음)
  // 유료로 바뀜을 앱이 알게: 새로 연다
  await pg.goto('about:blank'); await pg.goto(S + '/#home'); await sleep(3000);
  const p0 = await passOf();
  ok('유료 모드: 이용권 없는 기기는 잠김으로 답함', p0 && p0.mode === 'paid' && p0.ok === false && p0.until === 0 && p0.ttl === 600, JSON.stringify(p0));
  await pg.goto(S + '/#shelf'); await sleep(900);
  const s0 = await pg.evaluate(() => ({ b: document.querySelector('.lockb')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk'), n: document.querySelectorAll('.grid.lib .bk').length }));
  await shot('10-shelf-locked');
  ok('서재: 잠김 알림 + 책이 흐려짐(서재의 책은 그대로 남음)', /이용권이 있어야 책을 열 수 있어요코드 등록/.test(s0.b) && s0.lk && s0.n === 6, JSON.stringify(s0));
  await pg.goto(S + '/#book-hamlet'); await sleep(1500);
  const c0 = await ctaT(); await pg.click('[data-cta]'); await sleep(700);
  const w0 = { ...(await sheetOf()), h0: await hashOf(), r: await inReader() }; await shot('11-wall-need');
  ok('책 소개: 단추 ‘이용권으로 읽기’ → 누르면 이용권 안내(리더는 열리지 않음)', c0 === '이용권으로 읽기' && w0.open && /이용권이 필요해요/.test(w0.t) && w0.h0 === '#book-hamlet' && !w0.r, JSON.stringify({ c0, w0 }));
  await closeSheet(); await pg.click('[data-dl]'); await sleep(700);
  const w1 = await sheetOf(); await closeSheet();
  ok('상태 줄 ‘내려받기’도 이용권 안내로', w1.open && !(await libOf()).hamlet.off);
  // 서버 관문: 책 목록·책 데이터는 403(앱을 고쳐도 받을 수 없다)
  const gate = await pg.evaluate(async () => { const a = await fetch('/api/books/hamlet', { cache: 'no-store' }); const b = await fetch(window.BOOKS.hamlet._src || 'book-hamlet.js', { cache: 'no-store' }); const c = await fetch('/api/reviews?book=hamlet'); return { man: a.status, body: await a.json().catch(() => null), data: b.status, reviews: c.status }; });
  ok('서버 관문: 이용권 없이 책 목록·책 데이터 403, 후기 같은 다른 API는 그대로', gate.man === 403 && gate.body && gate.body.error === 'pass' && gate.data === 403 && gate.reviews === 200, JSON.stringify(gate));
  const sw403 = await pg.evaluate(() => new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => (e.data.type === 'error' || e.data.type === 'done') && res(e.data); navigator.serviceWorker.controller.postMessage({ type: 'download', id: 'hamlet' }, [ch.port2]); }));
  ok('서비스 워커 내려받기도 이용권 없으면 거절(pass)', sw403.type === 'error' && sw403.error === 'pass' && !(await metaK()).some((x) => /hamlet/.test(x)), JSON.stringify(sw403));
  // 코드 등록: 틀린 코드 → 안내, 맞는 코드 → 풀림
  await pg.goto(S + '/#shelf'); await sleep(800); await pg.click('[data-passopen]'); await sleep(600);
  await pg.fill('#passC', 'abc'); await pg.click('#passF button[type=submit]'); await sleep(400);
  const e1 = (await sheetOf()).e;
  await pg.fill('#passC', '2222-3333-4444'); await pg.click('#passF button[type=submit]'); await sleep(1200);
  const e2 = (await sheetOf()).e; await shot('12-wall-wrong-code');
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
  // 이용권이 있으면 내려받아 읽는다(쿠키가 관문을 지난다)
  await pg.goto(S + '/#book-hamlet'); await sleep(1200);
  const c1 = await ctaT(); await pg.click('[data-cta]');
  const h1 = await until(async () => /^#read-hamlet-\d+$/.test(await hashOf()), 60000, 100);
  await until(async () => { const e = (await libOf()).hamlet; return e && e.off && !e.mu; }, 120000, 250);
  ok('이용권이 있으면: 내려받아 열림(읽던 책은 ‘이어 읽기’)', c1 === '이어 읽기' && h1 && await inReader() && !!(await libOf()).hamlet.off, c1);
  await pg.goto(S + '/#shelf'); await sleep(600); await pg.click('[data-svset]'); await sleep(500);
  const pl = await pg.evaluate(() => [...document.querySelectorAll('#saveP .set > div')].map((x) => x.textContent).find((x) => /^이용권/.test(x)) || ''); await shot('13-save-pass');
  await pg.click('#sSave [data-close]'); await sleep(300);
  ok('저장 관리에 이용권 끝나는 날', /^이용권\d+년 \d+월 \d+일까지$/.test(pl), pl);
  // 이용권은 멀쩡한데 기기의 표(쿠키)만 사라졌을 때: ‘끝났어요’ 벽이나 연결 탓 안내 없이, 서버에 다시 확인해 그대로 책 소개가 열리고 내려받아 읽는다
  {
    let wallSeen = false, badToast = '';
    const watch = async () => { const s = await pg.evaluate(() => ({ w: document.querySelector('#sPass').classList.contains('open'), t: document.getElementById('toast').textContent })); if (s.w) wallSeen = true; if (/받지 못했어요|끝났어요/.test(s.t)) badToast = s.t; };
    await pg.goto(S + '/#home'); await sleep(800);
    await ctx.clearCookies();
    await pg.evaluate(() => { location.hash = '#book-kafka'; });
    const intro = await until(async () => { await watch(); return (await hashOf()) === '#book-kafka' && await pg.evaluate(() => !!document.querySelector('[data-cta="kafka"]')); }, 15000, 100);
    await sleep(600); await watch();
    await ctx.clearCookies();   // 책 소개까지는 왔다. 이번에는 내려받는 길(서비스 워커)에서 표가 없는 경우
    await pg.click('[data-cta="kafka"]');
    const rd = await until(async () => { await watch(); return /^#read-kafka-\d+$/.test(await hashOf()) && await inReader(); }, 60000, 100);
    await sleep(500); await watch();
    const ck = (await ctx.cookies(S)).some((c) => c.name === 'sp');
    ok('이용권은 있는데 기기의 표(쿠키)만 사라졌을 때: 벽·틀린 안내 없이 다시 확인해 책 소개가 열리고 내려받아 읽음', intro && rd && !wallSeen && !badToast && ck && !!(await libOf()).kafka.off, JSON.stringify({ intro, rd, wallSeen, badToast, ck }));
    await until(async () => { const e = (await libOf()).kafka; return e && e.off && !e.mu; }, 120000, 250);
  }
  // 끝나기 사흘 전부터 서재에 알림
  await admin('pass/set', { code, until: Date.now() + 2 * 864e5 - 60000 });
  await pg.goto('about:blank'); await pg.goto(S + '/#shelf'); await sleep(2500);
  const soon = await pg.evaluate(() => ({ b: document.querySelector('.lockb.soon')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk') }));
  await shot('14-shelf-soon');
  ok('끝나기 사흘 전부터 서재에 ‘곧 끝나요’(잠그지는 않음)', /이용권이 2일 뒤에 끝나요\d+년 \d+월 \d+일까지/.test(soon.b) && !soon.lk, JSON.stringify(soon));
  // 읽는 중에 이용권이 끝남 → 1분 안에 리더가 닫히고 까닭을 알린다. 내려받은 책·서재는 그대로
  await admin('pass/set', { code, until: Date.now() + 9000 });
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1'); await sleep(2500);
  const in0 = { r: await inReader(), p: await passOf() };
  const out = await until(async () => !(await inReader()) && (await sheetOf()).open, 80000, 500);
  const w2 = { ...(await sheetOf()), h: await hashOf(), lib: (await libOf()).hamlet, list: (await swList()).map((x) => x.id) }; await shot('15-wall-ended');
  ok('읽는 중에 끝나면 리더가 닫히고 ‘이용권이 끝났어요’(내려받은 파일·서재는 남음)', in0.r && in0.p.ok && out && /이용권이 끝났어요/.test(w2.t) && /\d+년 \d+월 \d+일에 끝났어요/.test(w2.d) && w2.h === '#book-hamlet' && !!w2.lib.off && w2.list.includes('hamlet'), JSON.stringify({ in0: in0.r, w2 }));
  await closeSheet();
  // 끝난 뒤: 내려받은 책도 열리지 않는다(주소로 바로 들어와도, 끊긴 채로도)
  await pg.evaluate(() => { location.hash = '#read-hamlet-1'; }); await sleep(1500);
  const l1 = { r: await inReader(), h: await hashOf(), ...(await sheetOf()) }; await closeSheet();
  OFF = true; await ctx.setOffline(true);
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3500);
  const l2 = { r: await inReader(), h: await hashOf(), ...(await sheetOf()) }; await closeSheet();
  OFF = false; await ctx.setOffline(false);
  ok('끝난 뒤: 내려받은 책도 열리지 않음(주소로 바로·끊긴 채로도)', !l1.r && l1.h === '#book-hamlet' && l1.open && !l2.r && l2.h === '#book-hamlet' && l2.open && /이용권이 끝났어요/.test(l2.t), JSON.stringify({ l1, l2 }));
  await pg.goto(S + '/#shelf'); await sleep(2500);
  const s3 = await pg.evaluate(() => ({ b: document.querySelector('.lockb')?.textContent || '', lk: !!document.querySelector('.grid.lib.lk') }));
  ok('서재: ‘이용권이 끝나 지금은 책을 열 수 없어요’', /이용권이 끝나 지금은 책을 열 수 없어요코드 등록/.test(s3.b) && s3.lk, JSON.stringify(s3));
  // 새 코드를 넣으면 다시 열린다(받아 둔 책은 다시 받지 않고)
  await pg.click('[data-passopen]'); await sleep(600);
  await pg.fill('#passC', mk.j.codes[1]); await pg.click('#passF button[type=submit]');
  await until(async () => !(await sheetOf()).open, 8000, 100); await sleep(400);
  const n0 = await nbk();
  await pg.evaluate(() => { location.hash = '#read-hamlet-1'; }); await sleep(1800);
  ok('이용권을 다시 시작하면 받아 둔 책이 바로 열림', await inReader() && (await hashOf()) === '#read-hamlet-1' && (await nbk()) === n0);
  // 기기 시계를 되돌려 끝난 이용권을 살리려는 경우 · 오래 확인하지 못한 경우(끊긴 채): 확인을 청한다
  OFF = true; await ctx.setOffline(true);
  await pg.evaluate(() => { const P = JSON.parse(localStorage.getItem('ob-pass')); P.seen += 3600e3; localStorage.setItem('ob-pass', JSON.stringify(P)); });
  await pg.goto('about:blank'); await pg.goto(S + '/#read-hamlet-1', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3500);
  const k1 = { r: await inReader(), ...(await sheetOf()) }; await shot('16-wall-clock');
  await pg.click('[data-passre]'); await sleep(1500); const k1t = await toastT(); await closeSheet();
  await pg.evaluate(() => { const P = JSON.parse(localStorage.getItem('ob-pass')); P.seen = P.at; P.at -= 601e3; P.seen = P.at; localStorage.setItem('ob-pass', JSON.stringify(P)); });
  await pg.goto('about:blank'); await pg.goto(S + '/#shelf', { waitUntil: 'domcontentloaded' }).catch(() => {}); await sleep(3000);
  const k2 = await pg.evaluate(() => document.querySelector('.lockb')?.textContent || '');
  await pg.click('[data-passopen]'); await sleep(600); const k2s = await sheetOf();
  OFF = false; await ctx.setOffline(false);
  await pg.click('[data-passre]'); await until(async () => !(await sheetOf()).open, 8000, 100); const k3t = await toastT();
  ok('시계를 되돌렸거나 오래 확인 못 했으면(끊긴 채) 확인을 청하고, 연결되면 풀림', !k1.r && k1.open && /날짜와 시간이 맞지 않아요/.test(k1.d) && /확인하지 못했어요/.test(k1t) && /이용권을 확인해야 책을 열 수 있어요확인/.test(k2) && /확인한 지 오래됐어요/.test(k2s.d) && /이용권을 확인했어요/.test(k3t) && (await passOf()).ok === true, JSON.stringify({ k1, k1t, k2, k2s: k2s.d, k3t }));
  // 일부러 낸 거절(틀린 코드 400 · 관문 403 · 열쇠 없는 운영 주소 404)은 뺀다
  const real = errs.filter((x) => !/Failed to load resource: the server responded with a status of (400|403|404)/.test(x));
  ok('오류 없음(유료 모드)', !real.length, real.slice(0, 5).join(' | '));
}
await br.close(); await mf.dispose();
const bad_ = R.filter((x) => !x).length;
console.log(`${R.length - bad_}/${R.length}`);
process.exit(bad_ ? 1 : 0);
