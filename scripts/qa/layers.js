// 겹침·잘림 점검(12-16, 사용자: “맨 위가 잘리는 버그 같은 것들도 다 수정”).
// 앱의 모든 화면을 여러 화면 크기에서 위에서 아래까지 훑으며 잰다.
//  ① 앱 머리(#top) 자리와 폰의 아래 탭 자리에 다른 것이 올라타지 않는가(그 자리의 맨 위 요소가 머리·탭 안의 것인가)
//  ② 허용 목록에 없는 고정·끈끈이(position fixed·sticky) 요소나 높은 z-index가 없는가(클래스 이름이 겹치면 여기서 걸린다)
//  ③ 가로 넘침·화면 밖으로 나간 글자와 단추가 없는가
//  ④ 배지·단추·글자가 부모의 overflow에 잘리지 않는가
//  ⑤ 시트(목차·설정·저장 관리·이용권·읽어주기·묻는 창)가 화면 안에 다 들어오는가, 리더의 위·아래 단추가 덮이지 않는가
//  ⑥ 노치 흉내(안전 영역 위 47·아래 34): 머리의 로고·탭, 리더의 단추가 안전 영역 안에 있는가
//  ⑦ 글자 표지(그림 없는 책) 전부를 앱에 나오는 너비들로 그려: 제목·지은이가 표지 밖으로 넘치지 않는가, 원어 제목과 붙지 않는가, 순위 왕관과 글이 겹치지 않는가
// 사용: (cd app && python3 -m http.server 8770) 를 띄우고
//   BASE=http://localhost:8770 node scripts/qa/layers.js [기기,…] [--self]   → 어김 0이면 exit 0
//   --self: 일부러 네 가지 흠(머리와 같은 끈끈이·잘린 글자·넘치는 표지 글·노치를 무시한 머리)을 넣어 이 점검이 넷 다 잡는지 본다(자가 시험, 기본 기기는 폰)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8770';
const DEV = {
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  small: { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true },
  'phone-land': { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
  ipad: { viewport: { width: 820, height: 1180 }, hasTouch: true },
  land: { viewport: { width: 1180, height: 820 }, hasTouch: true },
  desk: { viewport: { width: 1440, height: 900 } },
};
const args = process.argv.slice(2), SELF = args.includes('--self');
const devs = (args.find((a) => !a.startsWith('--')) || (SELF ? 'phone' : Object.keys(DEV).join(','))).split(',');
const RANK = () => { try { const ids = ['demian', 'gatsby', 'ningen', 'siddhartha', 'hamlet', 'kafka'];
  localStorage.setItem('ob-rank', JSON.stringify({ d: ids.map((b, i) => ({ b, n: 40 - i * 5 })), w: ids.map((b, i) => ({ b, n: 90 - i * 9 })), m: ids.map((b, i) => ({ b, n: 300 - i * 20 })), t: Date.now() })); } catch (e) {} };

/* 화면 안에서 도는 점검(브라우저 쪽). 돌려주는 것: 어김 글귀의 배열 */
function probe(opt) {
  const out = [], vw = innerWidth, vh = innerHeight;
  const name = (e) => { if (!e) return 'null'; const c = (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) || '';
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (c ? '.' + String(c).trim().split(/\s+/).slice(0, 3).join('.') : ''); };
  const path = (e) => { const a = []; for (let x = e, i = 0; x && x !== document.body && i < 4; x = x.parentElement, i++) a.push(name(x)); return a.join(' < '); };
  const shown = (e) => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const reader = document.querySelector('#v-read'), inRead = reader && !reader.hidden;
  const sheetOpen = document.querySelector('.sheet.open');
  /* ① 머리·아래 탭 자리 */
  const strip = (box, label) => { if (!box || !shown(box)) return; const r = box.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= vh) return;
    const ys = [r.top + 3, (r.top + r.bottom) / 2, r.bottom - 3], bad = new Set();
    for (const y of ys) for (let k = 0; k <= 8; k++) { const x = Math.min(vw - 3, Math.max(3, r.left + r.width * k / 8)); if (y < 0 || y >= vh) continue;
      const e = document.elementFromPoint(x, y); if (!e || box.contains(e)) continue; if (e.closest('.toast,#launch')) continue; bad.add(path(e)); }
    for (const b of bad) out.push(`${label} 자리에 올라탐: ${b}`); };
  if (!inRead && !sheetOpen) { strip(document.querySelector('#top'), '앱 머리');
    const tabs = document.querySelector('nav.tabs'); if (tabs && getComputedStyle(tabs).position === 'fixed') strip(tabs, '아래 탭'); }
  /* ② 고정·끈끈이·높은 z-index */
  const OK = '#top,nav.tabs,.etab,#launch,#mpf,#v-read,.sheet,.toast,#v-read *,.sheet *';
  for (const e of document.body.querySelectorAll('*')) { if (e.matches(OK)) continue; const s = getComputedStyle(e);
    if ((s.position === 'fixed' || s.position === 'sticky') && shown(e)) out.push(`뜻밖의 ${s.position}: ${path(e)}`);
    else if (s.zIndex !== 'auto' && +s.zIndex >= 5 && s.position !== 'static' && shown(e) && !e.closest('#top,nav.tabs,.cover,.banner')) out.push(`높은 z-index ${s.zIndex}: ${path(e)}`); }
  /* ③ 가로 넘침 */
  if (document.documentElement.scrollWidth > vw + 1) out.push(`가로 넘침: 문서 폭 ${document.documentElement.scrollWidth} > 화면 ${vw}`);
  /* ④ 잘림: 글자·단추·그림(svg)이 조상의 overflow 상자 밖으로 나가 가려지는가 */
  const root = sheetOpen || (inRead ? reader : document.body);
  const hid = (v) => v === 'hidden' || v === 'clip', scr = (v) => v === 'auto' || v === 'scroll';
  const seen = new Set(), flagged = new Set();
  for (const e of root.querySelectorAll('*')) { const tag = e.tagName.toLowerCase(); if (e.closest('svg') && tag !== 'svg') continue;
    if (!inRead && !sheetOpen && e.closest('#v-read,.sheet')) continue;
    const text = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!(text || tag === 'svg' || tag === 'button' || tag === 'input')) continue; if (!shown(e)) continue;
    if (e.closest(opt.skip)) continue;
    const s0 = getComputedStyle(e); if (+s0.opacity === 0) continue;
    const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh || r.width < 2 || r.height < 2) continue;
    /* 조상을 거슬러 오르며 자르는 상자를 찾는다. 고정(fixed) 요소는 화면만이 자르고, 절대(absolute) 요소는 제 기준 상자(가장 가까운 positioned 조상)부터 잘린다.
       가로·세로로 밀 수 있는 상자 안에 든 것은 그 방향으로는 바깥 조상에 잘려도 밀어서 볼 수 있으니 세지 않는다 */
    let rail = false, railY = false, done = false;
    if ([...flagged].some((f) => f.contains(e))) continue;
    for (let cur = e; cur && cur !== document.documentElement && !done;) { const ps = getComputedStyle(cur).position; if (ps === 'fixed') break;
      let a = cur.parentElement;
      if (ps === 'absolute') while (a && a !== document.documentElement) { const q = getComputedStyle(a); if (q.position !== 'static' || q.transform !== 'none') break; a = a.parentElement; }
      if (!a || a === document.documentElement) break; cur = a;
      const s = getComputedStyle(a), ox = s.overflowX, oy = s.overflowY; if (ox === 'visible' && oy === 'visible') continue;
      const ar = a.getBoundingClientRect(), L = ar.left + a.clientLeft, T = ar.top + a.clientTop, R = L + a.clientWidth, B = T + a.clientHeight, cut = [];
      const canX = scr(ox) && a.scrollWidth > a.clientWidth + 1, canY = scr(oy) && a.scrollHeight > a.clientHeight + 1;
      if (!rail) { if (hid(ox) || (scr(ox) && !canX)) { if (r.left < L - 1.5) cut.push('왼쪽 ' + (L - r.left).toFixed(1)); if (r.right > R + 1.5) cut.push('오른쪽 ' + (r.right - R).toFixed(1)); }
        else if (canX && r.left < L - 1.5 && a.scrollLeft <= 0) cut.push('왼쪽(더 밀 수 없음) ' + (L - r.left).toFixed(1)); }
      if (!railY) { if (hid(oy) || (scr(oy) && !canY)) { if (r.top < T - 1.5) cut.push('위 ' + (T - r.top).toFixed(1)); if (r.bottom > B + 1.5) cut.push('아래 ' + (r.bottom - B).toFixed(1)); }
        else if (canY && r.top < T - 1.5 && a.scrollTop <= 0) cut.push('위(더 올릴 수 없음) ' + (T - r.top).toFixed(1)); }
      if (canX) rail = true; if (canY) railY = true;
      if (cut.length) { flagged.add(e); const k = path(e) + ' ⟂ ' + name(a); if (!seen.has(k)) { seen.add(k); out.push(`잘림 ${cut.join('·')}px: ${path(e)}  (자르는 곳 ${name(a)})`); } done = true; } }
    if (!rail && (r.right > vw + 1.5 || r.left < -1.5) && s0.position !== 'fixed') { const k = 'vw ' + path(e); if (!seen.has(k)) { seen.add(k); out.push(`화면 밖(가로) ${r.left.toFixed(0)}~${r.right.toFixed(0)} / ${vw}: ${path(e)}`); } }
    /* 제 상자 안에서 잘린 글자(줄임표·줄 수 제한은 뜻한 것이라 뺀다) */
    if (text && (hid(s0.overflowY) || hid(s0.overflowX)) && s0.textOverflow !== 'ellipsis' && !/^\d+$/.test(s0.webkitLineClamp || '') && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)) out.push(`글자 잘림: ${path(e)} ${e.scrollWidth}x${e.scrollHeight} > ${e.clientWidth}x${e.clientHeight}`); }
  return out;
}

/* ⑦ 글자 표지: #all 화면에 그려진 진짜 표지 마크업을 가져와 여러 너비로 다시 그려 잰다(CR = 진짜 왕관 마크업) */
async function covers(CR) {
  const out = [], H = {}; for (const e of document.querySelectorAll('main.view:not([hidden]) a[href^="#book-"] .cover.type')) H[e.closest('a').getAttribute('href').slice(6)] = e.outerHTML;
  const ids = Object.keys(H); if (!ids.length) return { n: 0, out };
  const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;width:1400px;padding:30px;background:#fff'; document.body.appendChild(host);
  const lines = (el) => { const R = document.createRange(); R.selectNodeContents(el); return [...R.getClientRects()].filter((q) => q.width > 1 && q.height > 1); };
  for (const rk of CR ? [0, 1] : [0]) for (const W of [72, 85, 92, 99, 109, 120, 141, 160, 181, 215, 246]) {   // 이어 읽기 카드 72 · 책을 덮으며 92·120 · 폰 3칸(320·360·390 → 85·99·109) · 모눈 141~ · 가로 패드·PC 3칸 181 · 세로 패드 3칸 246
    host.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,${W}px);gap:24px 12px">` + ids.map((id) => `<a class="rk${rk ? ' rkt' : ''}" data-id="${id}" style="display:block"><span class="rc" style="position:relative;display:block">${H[id]}${rk ? CR : ''}</span></a>`).join('') + '</div>';
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    for (const a of host.querySelectorAll('a')) { const e = a.querySelector('.cover'), cr = e.getBoundingClientRect(), I = e.querySelector('i'), i = I.getBoundingClientRect(), sp = e.querySelector(':scope>span').getBoundingClientRect(), S = e.querySelector('small'), sm = S.getBoundingClientRect(), bb = e.querySelector('b');
      const pb = parseFloat(getComputedStyle(e).paddingBottom), over = sm.bottom - (cr.bottom - pb), gap = getComputedStyle(I).display === 'none' ? 99 : sp.top - i.bottom,   /* 아주 작은 표지는 원어 제목을 뺀다 */
        wide = Math.max(bb.scrollWidth - bb.clientWidth, S.scrollWidth - S.clientWidth);
      const at = `${a.dataset.id} · 표지 너비 ${W}${rk ? ' · 왕관' : ''}`;
      if (over > 0.5) out.push(`글자 표지: 글이 표지 아래로 ${over.toFixed(1)}px 넘침 (${at})`);
      if (gap < 4) out.push(`글자 표지: 원어 제목과 제목 칸 사이 ${gap.toFixed(1)}px (${at})`);
      if (wide > 1) out.push(`글자 표지: 글이 옆으로 ${wide}px 넘침 (${at})`);
      const K = a.querySelector('.crw'); if (K) { const q = K.getBoundingClientRect(); let hit = 0; for (const el of [I, bb, S]) for (const t of lines(el)) if (t.left < q.right - .5 && t.right > q.left + .5 && t.top < q.bottom - .5 && t.bottom > q.top + .5) hit++;
        if (hit) out.push(`글자 표지: 왕관이 글을 가림 (${at})`); } } }
  host.remove(); return { n: ids.length, out };
}

(async () => {
  const b = await chromium.launch(); let bad = 0, checks = 0; const got = []; const log = (dev, where, list) => { checks++; if (!list.length) return; bad += list.length; got.push(...list.map((m) => where + ': ' + m)); if (!SELF) for (const m of [...new Set(list)]) console.log(`✗ [${dev}] ${where}: ${m}`); };
  /* 뜻하고 만든 것(이유를 적는다): 대표 책 띠, 리더의 글·그림 층(스스로 스크롤·마스크). 표지 안의 글은 잰다(12-16: 긴 제목이 글자 표지 밖으로 넘쳐 잘리던 것) */
  const SKIP = '.banner,#txt,#stage,#bd,.vt,.sr';
  for (const dev of devs) { if (!DEV[dev]) { console.log('모르는 기기 ' + dev); process.exitCode = 2; continue; }
    const c = await b.newContext({ ...DEV[dev], deviceScaleFactor: 1 }), p = await c.newPage(), errs = [];
    p.on('pageerror', (e) => errs.push('PE ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/sw\.js|ServiceWorker|api\//.test(m.text() + (m.location().url || ''))) errs.push(m.text()); });
    await p.addInitScript(RANK);
    if (SELF) await p.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style');
      s.textContent = '.rk3>.rk{position:sticky;top:0;z-index:10;background:#fff}'          /* ㉮ 머리와 같은 끈끈이(클래스 이름이 겹쳤을 때의 모양) */
        + '.rkl .rt b{display:block;height:9px;overflow:hidden}'                              /* ㉯ 잘린 글자 */
        + '.cover.type b{font-size:34px!important}'                                           /* ㉰ 표지 밖으로 넘치는 제목 */
        + '.top>div{padding-top:0!important;height:56px!important}';                          /* ㉱ 노치를 무시한 머리 */
      document.head.append(s); }));
    const go = async (h, ms = 700) => { await p.goto(BASE + '/index.html#' + h); await p.waitForTimeout(ms); };
    /* 서재·밑줄에 담을 것을 만든다: 리더를 열고(서재에 담김) 인용 카드의 하트를 누른다 */
    await go('read-demian-1', 1800); await p.evaluate(() => { const h = document.querySelector('#txt [data-save]'); if (h) h.click(); });
    await go('read-ningen-1', 1500);
    const sweep = async (where) => { const H = await p.evaluate(() => document.documentElement.scrollHeight), vh = DEV[dev].viewport.height, all = [];
      for (let y = 0; ; y += Math.round(vh * 0.45)) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(90); all.push(...await p.evaluate(probe, { skip: SKIP })); if (y >= H - vh) break; }
      /* 머리 바로 아래로 지나가는 순간을 촘촘히: 화면의 모든 줄이 머리 밑을 한 번씩 지나게 8px씩 */
      for (let y = 0; y <= Math.min(H - vh, 1400); y += 8) { await p.evaluate((y) => window.scrollTo(0, y), y); all.push(...(await p.evaluate(probe, { skip: SKIP })).filter((m) => /자리에 올라탐/.test(m))); }
      log(dev, where, all); await p.evaluate(() => window.scrollTo(0, 0)); };
    const ids = await p.evaluate(() => { const k = Object.keys(window.BOOKS); return [...new Set(['demian', 'ningen', k[0], k[k.length >> 1], k[k.length - 1]])]; });
    for (const h of ['home', 'all', 'shelf', 'notes', ...ids.map((x) => 'book-' + x), 'end-demian']) { await go(h, 900);
      const v = await p.evaluate(() => [...document.querySelectorAll('main.view')].filter((m) => !m.hidden).map((m) => m.id).join()); if (!v) { log(dev, h, ['화면이 열리지 않음']); continue; }
      await sweep(h);
      /* 화면 안의 탭(책 소개·책을 덮으며·랭킹 기간)을 하나씩 눌러 다시 훑는다 */
      const n = await p.evaluate(() => document.querySelectorAll('main.view:not([hidden]) .etab button, main.view:not([hidden]) .etab a, main.view:not([hidden]) [data-rk]').length);
      for (let i = 1; i < n; i++) { const t = await p.evaluate((i) => { const e = document.querySelectorAll('main.view:not([hidden]) .etab button, main.view:not([hidden]) .etab a, main.view:not([hidden]) [data-rk]')[i]; e.click(); return e.textContent.trim().slice(0, 12); }, i); await p.waitForTimeout(450); await sweep(`${h} ▸ ${t}`); } }
    /* 서재의 편집·저장 관리, 묻는 창 */
    await go('shelf', 700);
    if (await p.$('[data-shedit]')) { await p.click('[data-shedit]'); await p.waitForTimeout(400); await sweep('shelf ▸ 편집'); if (await p.$('[data-shedit]')) await p.click('[data-shedit]'); await p.waitForTimeout(250); }
    else log(dev, 'shelf ▸ 편집', ['서재에 책이 담기지 않아 편집 단추가 없음']);
    if (await p.$('[data-svset]')) { await p.click('[data-svset]'); await p.waitForTimeout(450); log(dev, 'shelf ▸ 저장 관리', await p.evaluate(probe, { skip: SKIP })); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
    /* ⑦ 글자 표지 */
    await go('home', 900); const CR = await p.evaluate(() => { const k = document.querySelector('#rank .crw'); return k ? k.outerHTML : ''; });
    await go('all', 900); await p.evaluate(() => document.fonts.ready); const cv = await p.evaluate(covers, CR);
    log(dev, '글자 표지', [...(CR ? [] : ['홈 랭킹에 왕관이 없음(왕관과 글의 겹침을 재지 못함)']), ...(cv.n ? cv.out : [])]);
    /* 리더: 위·아래 단추가 덮이지 않는지, 시트가 화면 안에 드는지 */
    await go('read-demian-1', 1800);
    const rd = async (where) => { log(dev, where, await p.evaluate((skip) => { const out = [], vw = innerWidth, vh = innerHeight;
        for (const e of document.querySelectorAll('.rtop .ib,.rbar .ib,#where')) { const s = getComputedStyle(e); if (e.hidden || s.display === 'none' || s.visibility === 'hidden') continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
          if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) out.push(`리더 단추가 화면 밖: ${e.id || e.className} ${r.left.toFixed(0)},${r.top.toFixed(0)}~${r.right.toFixed(0)},${r.bottom.toFixed(0)}`);
          const t = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); if (t && !e.contains(t) && !t.contains(e) && !t.closest('.toast')) out.push(`리더 단추가 덮임: ${e.id || e.className} ← ${t.tagName.toLowerCase()}#${t.id}.${t.className}`); }
        return out; }, SKIP)); };
    await rd('reader');
    for (const [btn, sh] of [['#bToc', '#sToc'], ['#bSet', '#sSet']]) { await p.click(btn); await p.waitForTimeout(500);
      log(dev, 'reader ▸ ' + sh, await p.evaluate(({ sh, skip }) => { const out = [], s = document.querySelector(sh), pn = s.querySelector('.panel'), r = pn.getBoundingClientRect();
        if (!s.classList.contains('open')) return ['시트가 열리지 않음'];
        if (r.top < -0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5 || r.right > innerWidth + 0.5) out.push(`시트가 화면 밖: ${r.left.toFixed(0)},${r.top.toFixed(0)}~${r.right.toFixed(0)},${r.bottom.toFixed(0)} / ${innerWidth}x${innerHeight}`);
        if (pn.scrollHeight > pn.clientHeight + 1 && !/auto|scroll/.test(getComputedStyle(pn).overflowY)) out.push('시트 안이 넘치는데 스크롤이 안 됨');
        const x = pn.querySelector('[data-close]'); if (x) { const q = x.getBoundingClientRect(), t = document.elementFromPoint((q.left + q.right) / 2, (q.top + q.bottom) / 2); if (!t || !x.contains(t)) out.push('닫기 단추가 가려짐'); }
        return out; }, { sh, skip: SKIP }));
      log(dev, 'reader ▸ ' + sh + ' 잘림', await p.evaluate(probe, { skip: SKIP })); await p.keyboard.press('Escape'); await p.waitForTimeout(350); }
    /* 묻는 창(가운데 뜨는 창): 낮은 화면에서도 위가 잘리지 않는가 */
    await go('home', 600);
    const asked = await p.evaluate(() => { if (typeof ask !== 'function') return null; ask('이 책을 기기에서 지울까요?', '밑줄과 읽던 자리는 남아요. 다시 읽으려면 한 번 더 내려받아야 해요. 모바일 데이터에서는 받기 전에 다시 여쭤요.', '지우기'); return 1; });
    if (asked) { await p.waitForTimeout(450); log(dev, '묻는 창', await p.evaluate(() => { const pn = document.querySelector('#sAsk .panel'), r = pn.getBoundingClientRect(), out = [];
        if (!document.querySelector('#sAsk').classList.contains('open')) return ['묻는 창이 열리지 않음'];
        if (r.top < -0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5 || r.right > innerWidth + 0.5) out.push(`묻는 창이 화면 밖: ${r.top.toFixed(0)}~${r.bottom.toFixed(0)} / ${innerHeight}`); return out; })); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
    else log(dev, '묻는 창', ['ask()를 부를 수 없음']);
    log(dev, '콘솔 오류', errs.slice(0, 6));
    /* ⑥ 노치 흉내 */
    try { const s = await c.newCDPSession(p); await s.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, bottom: 34 } });
      await go('home', 900);
      const inset = await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;padding-top:env(safe-area-inset-top)'; document.body.append(d); const v = parseFloat(getComputedStyle(d).paddingTop) || 0; d.remove(); return v; });
      if (inset < 40) { console.log(`· [${dev}] 노치 흉내가 이 브라우저에서 먹지 않음(env ${inset}px) — 건너뜀`); if (SELF) got.push('노치 흉내 없음'); }
      else { log(dev, '노치: 머리', await p.evaluate(() => { const out = [], hd = document.querySelector('#top').getBoundingClientRect();
          for (const e of document.querySelectorAll('#top .logo svg, #top .tabs a')) { if (getComputedStyle(e.closest('nav') || e).position === 'fixed') continue; const r = e.getBoundingClientRect(); if (r.top < 47 - 0.5) out.push(`노치에 걸림: ${e.tagName.toLowerCase()} 위 ${r.top.toFixed(1)} < 47`); if (r.bottom > hd.bottom + 0.5) out.push(`머리 밖으로 나감: ${e.tagName.toLowerCase()} 아래 ${r.bottom.toFixed(1)} > ${hd.bottom.toFixed(1)}`); }
          const tb = document.querySelector('nav.tabs'); if (getComputedStyle(tb).position === 'fixed') for (const a of tb.querySelectorAll('a')) { const r = a.getBoundingClientRect(); if (r.bottom > innerHeight - 34 + 0.5) out.push(`아래 탭이 홈 막대에 걸림: ${r.bottom.toFixed(1)} > ${innerHeight - 34}`); }
          return out; }));
        await sweep('노치: home');
        await go('book-demian', 900); await sweep('노치: book-demian');
        await go('read-demian-1', 1800);
        log(dev, '노치: 리더', await p.evaluate(() => { const out = []; for (const e of document.querySelectorAll('.rtop .ib')) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (r.width && r.top < 47 - 0.5) out.push(`리더 위 단추가 노치에 걸림: ${e.id} ${r.top.toFixed(1)}`); }
          for (const e of document.querySelectorAll('.rbar .ib')) { const r = e.getBoundingClientRect(); if (r.width && r.bottom > innerHeight - 34 + 0.5) out.push(`리더 아래 단추가 홈 막대에 걸림: ${e.id} ${r.bottom.toFixed(1)}`); } return out; })); }
    } catch (e) { console.log(`· [${dev}] 노치 흉내를 쓸 수 없음: ${String(e.message).slice(0, 80)}`); }
    await c.close(); }
  await b.close();
  if (SELF) { const want = [['머리와 같은 끈끈이', /뜻밖의 sticky|자리에 올라탐/], ['잘린 글자', /글자 잘림/], ['넘치는 표지 글', /글자 표지: 글이/], ['노치를 무시한 머리', /노치에 걸림/]];
    const miss = want.filter(([, re]) => !got.some((m) => re.test(m))).map(([n]) => n);
    console.log(miss.length ? `자가 시험 실패: 일부러 넣은 흠 가운데 못 잡은 것 — ${miss.join(', ')}` : `자가 시험 통과: 일부러 넣은 흠 네 가지를 모두 잡음(어김 ${bad}건)`); process.exit(miss.length ? 1 : 0); }
  console.log(`겹침·잘림 점검: 기기 ${devs.length} · 점검 ${checks} · 어김 ${bad}`); process.exit(bad ? 1 : 0);
})();
