// 읽어주기 시험(12-16): 소리를 내지 않는 가짜 음성으로 앱의 읽어주기 흐름을 본다.
//   ① 브라우저(Web Speech API) 길  ② 앱 다리(SemperApp.tts*: android/…/Tts.java와 같은 약속) 길
// 쓰는 법: python3 -m http.server 8770 --directory app  →  BASE=http://localhost:8770 node scripts/qa/voice.js
//   (playwright가 있는 곳에서: NODE_PATH=/opt/node-tools/node_modules). FAIL이 있으면 고칠 것. 진짜 소리·화면 꺼짐은 기기에서만 볼 수 있다(android 에뮬레이터 시험)
const { chromium } = require('playwright');
const BASE = (process.env.BASE || 'http://localhost:8770') + '/index.html';
const R = []; const ok = (n, c, i = '') => { R.push(!!c); console.log(c ? 'PASS' : 'FAIL', n, typeof i === 'string' ? i : JSON.stringify(i)); };

/* 가짜 Web Speech: 문장마다 5ms 뒤 시작, __ttsMs(기본 25ms) 뒤 끝. 빈 말(누른 자리에서 말하기를 여는 한 마디)은 세어만 두고 기록하지 않는다.
   __stall = 1이면 다음 문장 하나는 시작 소식만 주고 끝 소식을 주지 않는다(말하다 멎는 엔진) */
const fakeWeb = () => {
  const st = { cur: null, t: 0, log: [], rates: [], voices: [] };
  class U { constructor(s) { this.text = s; this.rate = 1; this.lang = ''; this.voice = null; } }
  const sy = { speaking: false, pending: false,
    getVoices: () => (window.__noKo ? [] : [{ lang: 'ko-KR', name: '가짜 한국어 (test)', voiceURI: 'fake-ko', localService: true }, { lang: 'ko-KR', name: '가짜 둘', voiceURI: 'fake-ko2', localService: false }]).concat([{ lang: 'en-US', name: 'En', voiceURI: 'en', localService: true }]),
    addEventListener() {},
    speak(u) { if (!String(u.text).trim()) { st.primes = (st.primes || 0) + 1; return; } if (window.__mute) return;
      if (window.__stall === 1) { window.__stall = 2; st.stalled = u.text; st.log.push(u.text); sy.speaking = true; st.cur = u; st.t = setTimeout(() => { if (st.cur === u) u.onstart && u.onstart({}); }, 5); return; }
      st.log.push(u.text); st.rates.push(u.rate); st.voices.push(u.voice && u.voice.voiceURI || ''); sy.speaking = true; st.cur = u; const my = u;
      st.t = setTimeout(() => { if (st.cur !== my) return; u.onstart && u.onstart({}); st.t = setTimeout(() => { if (st.cur !== my) return; sy.speaking = false; st.cur = null; u.onend && u.onend({}); }, window.__ttsMs || 25); }, 5); },
    cancel() { clearTimeout(st.t); st.cur = null; sy.speaking = false; }, pause() {}, resume() {} };
  Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true }); window.SpeechSynthesisUtterance = U; window.__tts = st;
};
/* 가짜 앱 다리: Tts.java처럼 목록을 통째로 받아 문장마다 start·done, 다 읽으면 end. ttsSpeak·ttsStop이 다시 오면 하던 것을 버린다 */
const fakeApp = () => {
  const st = { job: null, t: 0, calls: [], stops: [], said: [], inits: 0 };
  const emit = (o) => window.__semperTts && window.__semperTts(o);
  window.__ttsApp = st; window.__emit = emit;
  window.SemperApp = { setReading() {}, setDark() {}, ready() {}, haptic() {}, version: () => '0.3-test',
    ttsInfo: () => '{"v":1}',
    ttsLive: () => true,
    ttsInit() { st.inits++; setTimeout(() => emit(window.__noKo ? { t: 'init', ok: false, err: 'lang', engine: 'fake', voices: [], def: null }
      : { t: 'init', ok: true, engine: 'fake', voices: [{ id: 'ko-kr-x-aaa-local', name: 'ko-kr-x-aaa-local', lang: 'ko-KR', net: false, q: 400 }, { id: 'ko-kr-x-bbb-network', name: 'ko-kr-x-bbb-network', lang: 'ko-KR', net: true, q: 400 }], def: 'ko-kr-x-aaa-local' }), window.__initMs || 30); },   // __initMs: 엔진이 늦게 깨어나는 기기
    ttsSpeak(json) { const o = JSON.parse(json); st.calls.push({ seq: o.seq, n: o.list.length, first: o.list[0] && o.list[0].i, rate: o.rate, voice: o.voice, title: o.title, sub: o.sub }); clearTimeout(st.t); st.job = o; let k = 0;
      const step = () => { if (st.job !== o) return; if (k >= o.list.length) { st.job = null; emit({ t: 'end', seq: o.seq }); return; }
        const it = o.list[k]; st.said.push(it.s); emit({ t: 'start', seq: o.seq, i: it.i });
        st.t = setTimeout(() => { if (st.job !== o) return; emit({ t: 'done', seq: o.seq, i: it.i }); k++; step(); }, window.__ttsMs || 25); };
      st.t = setTimeout(step, 5); },
    ttsStop(keep) { st.stops.push(!!keep); clearTimeout(st.t); st.job = null; },
    ttsSettings() { st.settings = (st.settings || 0) + 1; } };
};

async function run(br, kind) {
  const tag = kind === 'app' ? '[앱 다리] ' : '[브라우저] ';
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await ctx.addInitScript(kind === 'app' ? fakeApp : fakeWeb);
  const p = await ctx.newPage(); const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PE ' + e.message));
  const V = () => p.evaluate(() => window.__V());
  const said = () => p.evaluate((k) => k === 'app' ? window.__ttsApp.said : window.__tts.log, kind);
  const where = () => p.$eval('#where', (e) => e.textContent);
  const toast = () => p.$eval('#toast', (e) => e.textContent);
  await p.goto(BASE + '#book-demian'); await p.waitForSelector('.bi .btn');
  await p.click('[data-cta]'); await p.waitForSelector('#v-read:not([hidden])'); await p.waitForTimeout(900);
  ok(tag + '리더 머리에 듣기 단추', !(await p.$eval('#bTts', (e) => e.hidden)) && await p.$eval('#ttsB', (e) => e.hidden));
  // 표지에서 듣기 → 1장으로 넘어가 처음부터
  await p.click('#bTts'); await p.waitForFunction(() => window.__V().on && window.__V().playing, null, { timeout: 8000 }); await p.waitForTimeout(250);
  const s1 = { v: await V(), where: await where(), hl: await p.evaluate(() => (window.CSS && CSS.highlights && CSS.highlights.get('tts') ? CSS.highlights.get('tts').size : -1)), bar: !(await p.$eval('#ttsB', (e) => e.hidden)), pressed: await p.$eval('#bTts', (e) => e.getAttribute('aria-pressed')), first: (await said()).slice(0, 3) };
  ok(tag + '표지에서 누르면 1장 첫머리부터 읽고, 읽는 문장 표시·조작 줄이 뜬다', /^1 \/ \d+장$/.test(s1.where) && s1.v.n > 20 && s1.hl === 1 && s1.bar && s1.pressed === 'true' && /^1장\. .+\.$/.test(s1.first[0]), s1);
  const all = await said();
  ok(tag + '원문(외국어)·그림 설명은 읽지 않는다', all.length > 3 && !all.some((x) => /[A-Za-zÀ-ÿ]{4,} [A-Za-zÀ-ÿ]{4,} [A-Za-zÀ-ÿ]{4,}/.test(x)), all.find((x) => /[A-Za-zÀ-ÿ]{4,} [A-Za-zÀ-ÿ]{4,} [A-Za-zÀ-ÿ]{4,}/.test(x)) || '');
  // 멈춤 → 그 자리에서 이어서
  await p.click('[data-tts="toggle"]'); const i1 = (await V()).idx; await p.waitForTimeout(250); const v2 = await V();
  const stopped = kind === 'app' ? await p.evaluate(() => window.__ttsApp.stops.slice(-1)[0] === true && window.__ttsApp.job === null) : await p.evaluate(() => !speechSynthesis.speaking);
  ok(tag + '멈춤: 그 문장에 머물고 말이 끊긴다', !v2.playing && v2.on && v2.idx === i1 && stopped, { i1, idx: v2.idx });
  await p.click('[data-tts="next"]'); const n1 = (await V()).idx; await p.click('[data-tts="prev"]'); const n2 = (await V()).idx;
  ok(tag + '멈춘 채 다음·이전 문장', n1 === i1 + 1 && n2 === i1, { i1, n1, n2 });
  // 설정: 속도·목소리·종료 예약
  await p.click('[data-tts="opt"]'); await p.waitForSelector('#sTts.open');
  const panel = await p.$eval('#ttsP', (e) => e.innerText.replace(/\n+/g, ' | '));
  const vid = kind === 'app' ? 'ko-kr-x-bbb-network' : 'fake-ko2';
  await p.click('[data-ttsrate="1.5"]'); await p.click(`[data-ttsvoice="${vid}"]`); await p.click('[data-ttssleep="-1"]');
  const o1 = await p.evaluate(() => ({ ...window.__V(), label: document.querySelector('.ttsr').textContent, tm: document.querySelector('.ttsr').classList.contains('tm'), saved: JSON.parse(localStorage.getItem('ob-tts')) }));
  ok(tag + '설정 시트: 속도 7단계·목소리·종료 예약(끔·15·30·60분·이 장까지), 녹음 낭독이 아님을 밝힘', /0\.7×.*0\.9×.*1\.0×.*1\.2×.*1\.5×.*2\.0×.*2\.5×/.test(panel) && /목소리/.test(panel) && /끔 \| 15분 \| 30분 \| 60분 \| 이 장까지/.test(panel) && /녹음한 낭독이 아니에요/.test(panel), panel);
  ok(tag + '고른 속도·목소리·예약이 반영되고 기억된다', o1.rate === 1.5 && o1.voice === vid && o1.sleep === -1 && o1.label === '1.5×' && o1.tm && o1.saved.rate === 1.5 && o1.saved.voice === vid, o1);
  await p.click('#sTts [data-close]'); await p.waitForTimeout(300);
  await p.click('[data-tts="toggle"]'); await p.waitForFunction(() => window.__V().playing); await p.waitForTimeout(120);
  const used = kind === 'app' ? await p.evaluate(() => window.__ttsApp.calls.slice(-1)[0]) : await p.evaluate(() => ({ rate: window.__tts.rates.slice(-1)[0], voice: window.__tts.voices.slice(-1)[0] }));
  ok(tag + '엔진에 속도·목소리가 넘어간다' + (kind === 'app' ? '(책·장 이름도)' : ''), used.rate === 1.5 && used.voice === vid && (kind !== 'app' || (used.title === '데미안' && /^1장 · /.test(used.sub) && used.first === i1)), used);
  // ‘이 장까지’: 장 끝에서 멈춘다
  await p.waitForFunction(() => !window.__V().on, null, { timeout: 90000 });
  const e1 = { where: await where(), toast: await toast(), bar: await p.$eval('#ttsB', (e) => e.hidden), hl: await p.evaluate(() => (window.CSS && CSS.highlights && CSS.highlights.get('tts') ? CSS.highlights.get('tts').size : -1)) };
  const tail = (await said()).slice(-1)[0];
  ok(tag + '‘이 장까지’: 장 끝에서 멈추고 알림, 표시를 거둔다', /^1 \/ /.test(e1.where) && /이 장까지 읽어 드렸어요/.test(e1.toast) && e1.bar && e1.hl === 0, { ...e1, tail });
  ok(tag + '장 끝의 「지금, 나에게」는 편집자의 글이라고 밝히고 읽는다', (await said()).includes('지금, 나에게. 편집자의 글.'));
  // 글 끝에서 다시 듣기 → 장이 끝나면 다음 장으로 이어 읽는다
  await p.evaluate(() => { document.querySelector('#scroller').scrollTop = 1e9; }); await p.waitForTimeout(400);
  await p.click('#bTts'); await p.waitForFunction(() => window.__V().on && window.__V().playing);
  const st2 = await V();
  await p.waitForFunction(() => document.querySelector('#where').textContent.startsWith('2 /'), null, { timeout: 30000 });
  await p.waitForFunction(() => window.__V().playing && window.__V().idx >= 1, null, { timeout: 10000 });
  const c2 = { where: await where(), n: (await said()).filter((x) => /^2장\. /.test(x)).length, from: st2.idx, of: st2.n };
  ok(tag + '화면에 보이는 문장부터 읽기 시작하고, 장이 끝나면 다음 장으로 넘어가 이어 읽는다', c2.from > c2.of * 0.6 && /^2 \/ /.test(c2.where) && c2.n === 1, c2);
  if (kind === 'web') {
    ok(tag + '누른 그 자리에서 말하기를 연다(빈 한 마디, 한 번만)', await p.evaluate(() => window.__tts.primes) === 1, await p.evaluate(() => window.__tts.primes));
    const hl = () => p.evaluate(() => { const h = CSS.highlights.get('tts'); const r = h && [...h][0]; return r ? r.toString().replace(/\s+/g, ' ').trim() : null; });
    // 읽어주는 중에 문장 경계를 넘는 밑줄을 그어도 읽는 문장 표시가 어긋나지 않는다(글 마디가 쪼개져도 자리를 다시 잡는다)
    await p.click('[data-tts="toggle"]'); await p.waitForFunction(() => !window.__V().playing); await p.waitForTimeout(150);
    let pt = null;
    for (let k = 0; k < 60 && !pt; k++) {
      pt = await p.evaluate(() => { const h = CSS.highlights.get('tts'), r = h && [...h][0]; if (!r) return null; const n = r.endContainer, P = n.parentElement && n.parentElement.closest('#txt p[data-k]');
        if (!P || n.nodeType !== 3 || r.startContainer !== n || P.querySelector('.ul') || n.parentElement !== P) return null;
        const o = r.endOffset; if (o - r.startOffset < 12 || n.nodeValue.length < o + 14) return null;
        const at = (i) => { const q = document.createRange(); q.setStart(n, i); q.setEnd(n, i + 1); const b = q.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
        const a = at(o - 7), b = at(o + 9), sc = document.querySelector('#scroller').getBoundingClientRect(); if (a[1] < sc.top + 60 || b[1] > sc.bottom - 80) return null; return { a, b }; });
      if (!pt) { await p.click('[data-tts="next"]'); await p.waitForTimeout(350); }
    }
    if (pt) {
      const i0 = (await V()).idx, s0 = (await V()).s;
      await p.mouse.move(pt.a[0], pt.a[1]); await p.mouse.down(); await p.mouse.move((pt.a[0] + pt.b[0]) / 2, (pt.a[1] + pt.b[1]) / 2, { steps: 4 }); await p.mouse.move(pt.b[0], pt.b[1], { steps: 4 }); await p.mouse.up();
      await p.waitForSelector('.ulb [data-ul="add"]', { timeout: 4000 }).catch(() => {}); await p.waitForTimeout(450);   // 끌고 난 직후 0.35초의 누름은 앱이 받지 않는다
      await p.click('.ulb [data-ul="add"]').catch(() => {}); await p.waitForTimeout(250);
      const u1 = { n: await p.evaluate(() => document.querySelectorAll('#txt .ul').length), idx: (await V()).idx, hl: await hl(), s: (await V()).s };
      await p.click('[data-tts="next"]'); await p.waitForTimeout(200);
      const u2 = { idx: (await V()).idx, hl: await hl(), s: (await V()).s };
      ok(tag + '읽어주는 중에 문장 경계를 넘는 밑줄을 그어도 읽는 문장 표시가 그대로 맞는다', u1.n >= 1 && u1.idx === i0 && u1.s === s0 && u1.hl === u1.s && u2.idx === i0 + 1 && u2.hl === u2.s, { u1, u2 });
      // 밑줄을 지워도(글 마디가 다시 합쳐져도) 맞는다
      await p.waitForTimeout(900);   // 따라 내려가는 스크롤이 멎은 뒤에(스크롤 직후 0.35초의 누름은 받지 않는다) 밑줄의 자리를 잰다
      const up = await p.evaluate(() => { const b = document.querySelector('#txt .ul').getClientRects()[0]; return [b.left + Math.min(12, b.width / 2), b.top + b.height / 2]; });
      await p.mouse.click(up[0], up[1]);
      await p.waitForSelector('.ulb [data-ul="del"]', { timeout: 4000 }).catch(() => {}); await p.click('.ulb [data-ul="del"]').catch(() => {}); await p.waitForTimeout(250);
      const u3 = { n: await p.evaluate(() => document.querySelectorAll('#txt .ul').length), hl: await hl(), s: (await V()).s, idx: (await V()).idx };
      ok(tag + '밑줄을 지운 뒤에도 표시가 맞는다', u3.n === 0 && u3.idx === i0 + 1 && u3.hl === u3.s, u3);
    } else ok(tag + '읽어주는 중에 문장 경계를 넘는 밑줄(시험할 문장을 찾지 못함)', false);
    // 말하다 멎는 엔진: 시작한 문장의 끝 소식이 오지 않아도 ‘읽는 중’에 굳지 않고, 한 문장만 넘어가 이어 읽는다
    await p.click('[data-tts="opt"]'); await p.waitForSelector('#sTts.open'); await p.click('[data-ttsrate="2.5"]'); await p.click('#sTts [data-close]'); await p.waitForTimeout(300);
    await p.evaluate(() => { window.__ttsMs = 500; window.__stall = 1; });
    await p.click('[data-tts="toggle"]'); await p.waitForFunction(() => window.__stall === 2, null, { timeout: 8000 });
    const k0 = (await V()).idx, len = (await V()).s.length, lim = len * 350 / 2.5 + 5000;
    await p.waitForTimeout(1500); const held = (await V()).idx;
    const seen = []; const tEnd = Date.now() + lim + 6000;
    while (Date.now() < tEnd) { const v = await V(); if (v.idx !== k0 && !seen.includes(v.idx)) seen.push(v.idx); if (seen.length >= 2) break; await p.waitForTimeout(60); }
    const logN = await p.evaluate(() => { const L = window.__tts.log, i = L.lastIndexOf(window.__tts.stalled); return L.length - 1 - i; });
    ok(tag + '말하다 멎는 엔진: 끝 소식이 없어도 굳지 않고 다음 문장으로(한 문장만 건너감)', held === k0 && seen[0] === k0 + 1 && seen[1] === k0 + 2 && logN >= 2 && (await V()).playing, { k0, len, lim: Math.round(lim), held, seen, logN });
    await p.evaluate(() => { window.__ttsMs = 25; });
    // 시간 예약(15분): 때가 되면 멈추고 알린다(화면이 꺼져 타이머가 늦어도 다음 문장이 시작될 때 본다)
    await p.click('[data-tts="opt"]'); await p.waitForSelector('#sTts.open'); await p.click('[data-ttssleep="15"]'); await p.click('[data-ttsrate="1.5"]'); await p.click('#sTts [data-close]'); await p.waitForTimeout(200);
    const z0 = await V();
    await p.evaluate(() => { const D = Date.now.bind(Date); window.__now0 = D; Date.now = () => D() + 16 * 6e4; });
    await p.waitForFunction(() => !window.__V().playing, null, { timeout: 8000 }).catch(() => {});
    const z1 = { ...(await V()), toast: await toast() }; await p.evaluate(() => { Date.now = window.__now0; });
    ok(tag + '시간 예약: 때가 되면 멈추고 알림, 예약은 풀림', z0.sleep === 15 && z0.playing && !z1.playing && z1.on && z1.sleep === 0 && /예약한 시간이 되어 읽어주기를 멈췄어요/.test(z1.toast), { z0: z0.sleep, z1: { playing: z1.playing, on: z1.on, sleep: z1.sleep, toast: z1.toast } });
    await p.click('[data-tts="toggle"]'); await p.waitForFunction(() => window.__V().playing);
    // 띠의 닫기 단추: 읽어주기가 꺼지고 초점이 듣기 단추로 간다
    await p.click('[data-tts="stop"]'); await p.waitForTimeout(150);
    ok(tag + '띠의 닫기: 꺼지고 초점이 듣기 단추로', !(await V()).on && await p.evaluate(() => document.activeElement && document.activeElement.id === 'bTts'));
    await p.click('#bTts'); await p.waitForFunction(() => window.__V().on && window.__V().playing);
  }
  if (kind === 'app') {
    // 알림·이어폰 단추(cmd)와 낡은 소식
    await p.evaluate(() => window.__emit({ t: 'cmd', c: 'pause' })); const a = await V();
    await p.evaluate(() => window.__emit({ t: 'cmd', c: 'toggle' })); await p.waitForTimeout(80); const b = await V();
    const i0 = b.idx; await p.evaluate(() => window.__emit({ t: 'cmd', c: 'next' })); await p.waitForTimeout(40); const c = await V();
    await p.evaluate((s) => window.__emit({ t: 'start', seq: s - 1, i: 0 }), c.seq); const d = await V();   // 옛 낭독의 소식은 버린다
    ok(tag + '알림·이어폰 단추(멈춤·이어서·다음), 옛 낭독의 소식은 버림', !a.playing && b.playing && c.idx >= i0 + 1 && d.idx >= c.idx, { a: a.playing, b: b.playing, i0, c: c.idx, d: d.idx });
    // 화면이 꺼졌거나 앱이 뒤에 있을 때(document.hidden): 장이 끝나면 넘기는 연출 없이 바로 다음 장을 이어 읽는다
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { get: () => true, configurable: true }); window.__ttsMs = 4; });
    const t0 = Date.now();
    await p.waitForFunction(() => document.querySelector('#where').textContent.startsWith('3 /') && window.__V().playing && window.__V().idx >= 1, null, { timeout: 60000 });
    const hid = { where: await where(), ms: Date.now() - t0, n3: (await said()).filter((x) => /^3장\. /.test(x)).length };
    await p.evaluate(() => { delete document.hidden; window.__ttsMs = 25; });
    ok(tag + '화면이 꺼진 채(뒤에서) 장이 끝나도 다음 장으로 넘어가 이어 읽는다', /^3 \/ /.test(hid.where) && hid.n3 === 1 && await p.evaluate(() => document.hidden === false), hid);
    await p.evaluate(() => window.__emit({ t: 'cmd', c: 'stop' })); const e = await V();
    ok(tag + '알림의 닫기: 읽어주기가 꺼지고 앱에도 알림을 걷으라고 알린다', !e.on && await p.evaluate(() => window.__ttsApp.stops.slice(-1)[0] === false), e.on);
    await p.click('#bTts'); await p.waitForFunction(() => window.__V().on && window.__V().playing);
  }
  if (kind === 'app') {   // 엔진을 깨우는 데 오래 걸리는 기기(12-16 에뮬레이터: 첫 연결이 8초를 넘겨 첫 누름이 실패 안내로 끝났다) → 준비 중임을 알리고 20초까지 기다려 읽는다
    await p.click('#bTts'); await p.waitForFunction(() => !window.__V().on);
    await p.reload(); await p.waitForSelector('#v-read:not([hidden])'); await p.waitForTimeout(700);
    await p.evaluate(() => { window.__initMs = 9500; });
    await p.click('#bTts'); await p.waitForTimeout(1200);
    const w1 = await p.evaluate(() => ({ busy: document.querySelector('#bTts').getAttribute('aria-busy'), toast: document.getElementById('toast').textContent, on: window.__V().on }));
    const st9 = await p.waitForFunction(() => window.__V().on && window.__V().playing, null, { timeout: 15000 }).then(() => true, () => false);
    const w2 = await p.evaluate(() => ({ busy: document.querySelector('#bTts').getAttribute('aria-busy'), ask: !!document.querySelector('#sAsk.open') }));
    ok(tag + '엔진이 늦게 깨어나도(9.5초) 준비 중임을 알리고 기다려 읽는다', w1.busy === 'true' && /준비/.test(w1.toast) && !w1.on && st9 && w2.busy === null && !w2.ask, { w1, st9, w2 });
    await p.evaluate(() => { window.__initMs = 0; });
  }
  // 리더를 떠나면 멈춘다
  await p.click('#rback'); await p.waitForSelector('#v-read[hidden]', { state: 'attached' });
  const left = kind === 'app' ? await p.evaluate(() => ({ on: window.__V().on, quiet: window.__ttsApp.job === null && window.__ttsApp.stops.slice(-1)[0] === false })) : await p.evaluate(() => ({ on: window.__V().on, quiet: !speechSynthesis.speaking }));
  ok(tag + '리더를 떠나면 멈춘다', !left.on && left.quiet, left);
  // 한국어 음성이 없는 기기
  await p.evaluate(() => { window.__noKo = true; window.__mute = true; });
  if (kind === 'app') { await p.reload(); await p.evaluate(() => { window.__noKo = true; }); }
  await p.goto(BASE + '#read-demian-1'); await p.waitForSelector('#v-read:not([hidden])'); await p.waitForTimeout(700);
  await p.click('#bTts');
  if (kind === 'app') {   // 앱: 기기의 음성 설정을 열어 주는 길을 준다
    await p.waitForSelector('#sAsk.open', { timeout: 12000 }).catch(() => {});
    const q = await p.evaluate(() => ({ open: document.querySelector('#sAsk').classList.contains('open'), t: document.querySelector('#askT').textContent, d: document.querySelector('#askD').textContent, ok: document.querySelector('#sAsk [data-ask="1"]').textContent }));
    await p.click('#sAsk [data-ask="1"]'); await p.waitForTimeout(300);
    const nk = { ...q, on: (await V()).on, bar: await p.$eval('#ttsB', (e) => e.hidden), settings: await p.evaluate(() => window.__ttsApp.settings || 0) };
    ok(tag + '한국어 음성이 없으면: 켜지지 않고 기기의 음성 설정을 열어 준다', nk.open && /한국어 음성이 없어요/.test(nk.t) && /음성 합성\(TTS\)에서 한국어 음성을 받으면/.test(nk.d) && nk.ok === '설정 열기' && !nk.on && nk.bar && nk.settings === 1, nk);
  } else {
    await p.waitForFunction(() => /한국어 음성을 찾지 못했어요/.test(document.querySelector('#toast').textContent), null, { timeout: 12000 }).catch(() => {});
    const nk = { toast: await toast(), on: (await V()).on, bar: await p.$eval('#ttsB', (e) => e.hidden) };
    ok(tag + '한국어 음성이 없으면: 켜지지 않고 설정에서 받으라고 알린다', /한국어 음성을 찾지 못했어요/.test(nk.toast) && !nk.on && nk.bar, nk);
  }
  ok(tag + '오류 없음', !errs.length, errs.slice(0, 4).join(' | '));
  await ctx.close();
}

(async () => {
  const br = await chromium.launch();
  await run(br, 'web'); await run(br, 'app');
  await br.close();
  const bad = R.filter((x) => !x).length; console.log(`${R.length - bad}/${R.length}`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('FAIL', e); process.exit(1); });
