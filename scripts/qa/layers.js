// 겹침·잘림 점검(12-16, 사용자: “맨 위가 잘리는 버그 같은 것들도 다 수정”).
// 앱의 모든 화면을 여러 화면 크기에서 위에서 아래까지 훑으며 잰다.
//  ① 앱 머리(#top) 자리와 폰의 아래 탭 자리에 다른 것이 올라타지 않는가(그 자리의 맨 위 요소가 머리·탭 안의 것인가)
//  ② 허용 목록에 없는 고정·끈끈이(position fixed·sticky) 요소나 높은 z-index가 없는가(클래스 이름이 겹치면 여기서 걸린다)
//  ③ 가로 넘침·화면 밖으로 나간 글자와 단추가 없는가
//  ④ 배지·단추·글자가 부모의 overflow에 잘리지 않는가
//  ⑤ 시트(목차·설정·저장 관리·이용권·묻는 창)가 화면 안에 다 들어오는가, 리더의 위·아래 단추가 덮이지 않는가
//  ⑥ 노치 흉내(안전 영역 위 47·아래 34): 머리의 로고·탭, 리더의 단추가 안전 영역 안에 있는가
//  ⑦ 글자 표지(그림 없는 책) 전부를 앱에 나오는 너비들로 그려: 제목·지은이가 표지 밖으로 넘치지 않는가, 원어 제목과 붙지 않는가, 순위 왕관과 글이 겹치지 않는가
//  ⑧ 랭킹의 다섯 경우(그림 표지 여섯 · 글자 표지가 1~3위 · 기록 0·1·2권)마다 홈을 다시 훑는다(왕관 단 글자 표지를 제자리에서 잰다)
//  ⑨ 사이트 판 흉내: 운영 주소를 이 서버로 돌려(서비스 워커는 막음) ‘기기에 저장’ 상태 줄·저장 관리 시트를, 이용권이 끝난 답을 주어 잠금 알림·이용권 시트를 잰다
//     (개발 판에는 저장도 이용권도 없어 이 화면들이 나오지 않는다 — 나오지 않으면 어김으로 센다: 조용히 건너뛰지 않는다)
//  ⑩ 폰의 책 소개: ‘읽기’ 단추 막대가 아래 탭 바로 위에 붙어 늘 보이는가(뜨거나 겹치지 않는가, 단추가 가려지지 않는가)
//  ⑪ 옆 노치 흉내(가로로 든 노치 폰: 안전 영역 왼·오른 47): 홈·책 소개·서재·밑줄·전체·책을 덮으며·리더(가장 큰 글자)·목차와 설정 시트에서
//     글과 누를 것이 옆 안전 영역에 들지 않는가(그림·바탕은 끝까지 펴도 됨. 옆으로 미는 줄 안의 것은 빼고 그 줄의 테두리를 봄).
//     ⑥·⑪은 흉내를 켜는 호출이 실패할 때만 건너뛴다(어느 기기에서도 못 켜면 실패). 점검 도중 멈추면 어김으로 센다
// 사용: (cd app && python3 -m http.server 8770) 를 띄우고
//   BASE=http://localhost:8770 node scripts/qa/layers.js [기기,…] [--self]   → 어김 0이면 exit 0
//   --self: 일부러 여덟 가지 흠(머리와 같은 끈끈이·잘린 글자·넘치는 표지 글·노치를 무시한 머리·글을 가리는 왕관·옆 노치를 무시한 리더 단추·옆 노치를 무시한 리더 글·머리 위로 올라온 왕관)을 넣어
//           이 점검이 기기마다 잡는 길 하나하나로 다 잡는지 본다(자가 시험, 기본 기기는 폰과 PC)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8770';
/* ⑪ 옆 안전 영역(왼·오른 I px)에 든 글과 누를 것을 찾는다(브라우저 안에서 돈다) */
const SIDE = (I) => { const W = innerWidth, H = innerHeight, out = [], seen = new Set();
  const nm = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const vis = (e) => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom <= 0 || r.top >= H || r.right <= 0 || r.left >= W) return null;
    for (let x = e; x && x.nodeType === 1; x = x.parentElement) { if (x.hidden) return null; const g = getComputedStyle(x); if (g.display === 'none' || g.visibility === 'hidden' || +g.opacity < 0.05) return null; } return r; };
  /* 옆으로 미는 줄(레일) 안의 것은 가장자리로 흘러 들어가는 것이 정상: 건너뛰고 줄 자체가 화면 폭을 넘지 않는지만 본다 */
  const rail = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const g = getComputedStyle(x); if (/(auto|scroll)/.test(g.overflowX) && x.scrollWidth > x.clientWidth + 1) return x; } return null; };
  const add = (kind, e, r, t) => { const k = kind + nm(e) + Math.round(r.left / 6); if (seen.has(k)) return; seen.add(k); out.push(`옆 노치에 걸림(${kind}): ${nm(e)} 왼 ${r.left.toFixed(0)} · 오른 ${r.right.toFixed(0)} (안전 ${I}~${W - I})${t ? ' “' + t + '”' : ''}`); };
  const rails = new Set(), inRail = (e) => { const x = rail(e); if (x) rails.add(x); return !!x; };
  for (const e of document.querySelectorAll('a,button,[role=button],input,select,textarea')) { const r = vis(e); if (!r || inRail(e)) continue; if (r.left < I - 0.5 || r.right > W - I + 0.5) add('누름', e, r, (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 12)); }
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange(); let n;
  while ((n = tw.nextNode())) { if (!n.nodeValue.trim()) continue; const pe = n.parentElement; if (!pe || !vis(pe) || inRail(pe)) continue; rg.selectNodeContents(n);
    for (const r of rg.getClientRects()) { if (!r.width || r.bottom <= 0 || r.top >= H) continue; if (r.left < I - 0.5 || r.right > W - I + 0.5) { add('글', pe, r, n.nodeValue.trim().slice(0, 12)); break; } } }
  for (const x of rails) { const r = vis(x); if (r && (r.left < I - 0.5 || r.right > W - I + 0.5)) add('옆으로 미는 줄', x, r, ''); }
  return out; };
const DEV = {
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  small: { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true },
  tiny: { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true },
  'phone-land': { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
  ipad: { viewport: { width: 820, height: 1180 }, hasTouch: true },
  land: { viewport: { width: 1180, height: 820 }, hasTouch: true },
  desk: { viewport: { width: 1440, height: 900 } },
};
const args = process.argv.slice(2), SELF = args.includes('--self');
const devs = (args.find((a) => !a.startsWith('--')) || (SELF ? 'phone,desk' : Object.keys(DEV).join(','))).split(',');
const SITE = 'https://oraedoen-munjang.pages.dev';   // app/index.html의 SITE와 같아야 한다(다르면 ⑨가 ‘사이트 판이 아님’으로 어김을 낸다)
/* 랭킹 씨앗: 화면이 새로 뜰 때마다 넣는다. 다른 경우를 보려면 localStorage 'qa-rank'에 [책 id…]를 적고 새로 고친다(⑧) */
const RANK = () => { try { let ids = ['demian', 'gatsby', 'ningen', 'siddhartha', 'hamlet', 'kafka']; const q = localStorage.getItem('qa-rank'); if (q) ids = JSON.parse(q);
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
  /* 누를 수 없게 해 둔 것(pointer-events:none — 왕관·장식)도 그려지기는 하니 함께 본다: 재는 동안만 모두 누를 수 있게 하고, 보이지 않는 것(투명·닫힌 시트)은 건너 그 아래 것을 본다 */
  const seeThrough = (e) => { for (let x = e; x && x !== document.documentElement; x = x.parentElement) { const s = getComputedStyle(x); if (+s.opacity === 0 || s.visibility === 'hidden') return true; } return false; };
  const strip = (box, label) => { if (!box || !shown(box)) return; const r = box.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= vh) return;
    const ys = [r.top + 3, (r.top + r.bottom) / 2, r.bottom - 3], bad = new Set();
    for (const y of ys) for (let k = 0; k <= 8; k++) { const x = Math.min(vw - 3, Math.max(3, r.left + r.width * k / 8)); if (y < 0 || y >= vh) continue;
      const e = document.elementsFromPoint(x, y).find((q) => !seeThrough(q)); if (!e || box.contains(e)) continue; if (e.closest('.toast,#launch')) continue; bad.add(path(e)); }
    for (const b of bad) out.push(`${label} 자리에 올라탐: ${b}`); };
  if (!inRead && !sheetOpen) { const pe = document.createElement('style'); pe.textContent = '*{pointer-events:auto!important}'; document.head.append(pe);
    try { strip(document.querySelector('#top'), '앱 머리');
      const tabs = document.querySelector('nav.tabs'); if (tabs && getComputedStyle(tabs).position === 'fixed') strip(tabs, '아래 탭'); } finally { pe.remove(); } }
  /* ⑩ 폰의 책 소개: ‘읽기’ 막대 */
  { const vb = document.querySelector('#v-book'), tabs = document.querySelector('nav.tabs');
    if (vb && !vb.hidden && !sheetOpen && tabs && getComputedStyle(tabs).position === 'fixed') { const bar = vb.querySelector('.bi .acts'), cta = bar && bar.querySelector('[data-cta]');
      if (!bar || !cta) out.push('책 소개에 ‘읽기’ 단추가 없음');
      else if (getComputedStyle(bar).position !== 'fixed') out.push('폰인데 ‘읽기’ 단추가 아래 탭 위에 붙어 있지 않음(스크롤해야 보임)');
      else { const r = bar.getBoundingClientRect(), t = tabs.getBoundingClientRect(), q = cta.getBoundingClientRect();
        if (Math.abs(r.bottom - t.top) > 1) out.push(`‘읽기’ 막대와 아래 탭 사이가 ${r.bottom < t.top ? '뜸' : '겹침'}: 막대 아래 ${r.bottom.toFixed(1)} · 탭 위 ${t.top.toFixed(1)}`);
        if (q.left < -0.5 || q.right > vw + 0.5 || q.top < 0 || q.bottom > t.top + 0.5) out.push(`‘읽기’ 단추가 화면 밖: ${q.left.toFixed(0)},${q.top.toFixed(0)}~${q.right.toFixed(0)},${q.bottom.toFixed(0)}`);
        const e = document.elementFromPoint((q.left + q.right) / 2, (q.top + q.bottom) / 2); if (e && !cta.contains(e) && !e.closest('.toast')) out.push(`‘읽기’ 단추가 가려짐: ${path(e)}`); } } }
  /* ② 고정·끈끈이·높은 z-index */
  const OK = '#top,nav.tabs,.etab,#launch,#mpf,#v-read,.sheet,.toast,#v-read *,.sheet *,#v-book .bi>div>.acts';   /* 마지막 = 폰의 ‘읽기’ 막대(⑩) */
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
  const ids = Object.keys(H), have = Object.values(window.BOOKS).filter((b) => !(b.cover && b.cover.img)).length; if (!ids.length) return { n: 0, have, out };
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
  host.remove(); return { n: ids.length, have, out };
}

/* 시트(아래에서 올라오는 창)가 화면 안에 다 드는가, 닫기 단추가 가려지지 않는가 */
function sheetIn(sh) { const out = [], s = document.querySelector(sh), pn = s && s.querySelector('.panel'); if (!s || !pn) return ['시트가 없음'];
  if (!s.classList.contains('open')) return ['시트가 열리지 않음'];
  const r = pn.getBoundingClientRect();
  if (r.top < -0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5 || r.right > innerWidth + 0.5) out.push(`시트가 화면 밖: ${r.left.toFixed(0)},${r.top.toFixed(0)}~${r.right.toFixed(0)},${r.bottom.toFixed(0)} / ${innerWidth}x${innerHeight}`);
  if (pn.scrollHeight > pn.clientHeight + 1 && !/auto|scroll/.test(getComputedStyle(pn).overflowY)) out.push('시트 안이 넘치는데 스크롤이 안 됨');
  const x = pn.querySelector('[data-close]'); if (x) { const q = x.getBoundingClientRect(), t = document.elementFromPoint((q.left + q.right) / 2, (q.top + q.bottom) / 2); if (!t || !x.contains(t)) out.push('닫기 단추가 가려짐'); }
  return out; }

/* ⑧ 홈 랭킹을 제자리에서: 왕관 수가 맞는가, 왕관이 표지의 글(글자 표지의 원어 제목·제목·지은이)을 가리지 않는가, 왕관이 표지 밖으로 너무 나가 옆 카드에 닿지 않는가 */
function rankInSitu(want) { const out = [], K = [...document.querySelectorAll('#rank .crw')];
  if (K.length !== want) out.push(`왕관 ${K.length}개(기대 ${want}개)`);
  const lines = (el) => { const R = document.createRange(); R.selectNodeContents(el); return [...R.getClientRects()].filter((q) => q.width > 1 && q.height > 1); };
  const cards = [...document.querySelectorAll('#rank .rk')];
  for (const k of K) { const a = k.closest('.rk'), q = k.getBoundingClientRect(), cov = a.querySelector('.cover'), id = (a.getAttribute('href') || '').slice(6);
    let hit = 0; if (cov.classList.contains('type')) for (const el of cov.querySelectorAll('i,b,small')) { if (getComputedStyle(el).display === 'none') continue; for (const t of lines(el)) if (t.left < q.right - .5 && t.right > q.left + .5 && t.top < q.bottom - .5 && t.bottom > q.top + .5) hit++; }
    if (hit) out.push(`왕관이 표지의 글을 가림(${id})`);
    for (const o of cards) { if (o === a) continue; const r = o.getBoundingClientRect(); if (r.left < q.right - .5 && r.right > q.left + .5 && r.top < q.bottom - .5 && r.bottom > q.top + .5) out.push(`왕관이 옆 카드에 닿음(${id})`); }
    const n = k.querySelector('b'), nr = n.getBoundingClientRect(); if (nr.left < q.left - .5 || nr.right > q.right + .5 || nr.top < q.top - .5 || nr.bottom > q.bottom + .5) out.push(`왕관의 숫자가 왕관 밖으로 나감(${id})`); }
  for (const a of cards) { const v = a.querySelector('.rkv'); if (!v || !/^\d+위?$/.test(v.textContent.trim())) out.push('순위를 읽어 주는 글(.rkv)이 없음'); }
  return out; }

(async () => {
  const b = await chromium.launch(); let bad = 0, checks = 0; const got = {}, skipNotch = {};
  let cur = 'A';   /* 자가 시험의 묶음: A = 흠 다섯 가지, B = 머리 위로 올라온 왕관 하나만(다른 흠과 섞이면 어느 길로 잡았는지 알 수 없다) */
  const log = (dev, where, list) => { checks++; if (!list.length) return; bad += list.length; const k = dev + cur; (got[k] = got[k] || []).push(...list.map((m) => where + ': ' + m)); if (!SELF) for (const m of [...new Set(list)]) console.log(`✗ [${dev}] ${where}: ${m}`); };
  /* 뜻하고 만든 것(이유를 적는다): 대표 책 띠, 리더의 글·그림 층(스스로 스크롤·마스크). 표지 안의 글은 잰다(12-16: 긴 제목이 글자 표지 밖으로 넘쳐 잘리던 것) */
  const SKIP = '.banner,#txt,#stage,#bd,.vt,.sr';
  const noise = (m) => /sw\.js|ServiceWorker|api\//.test(m.text() + (m.location().url || ''));
  const mkSweep = (p, dev) => async (where) => { const H = await p.evaluate(() => document.documentElement.scrollHeight), vh = DEV[dev].viewport.height, all = [];
    for (let y = 0; ; y += Math.round(vh * 0.45)) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(90); all.push(...await p.evaluate(probe, { skip: SKIP })); if (y >= H - vh) break; }
    /* 머리 바로 아래로 지나가는 순간을 촘촘히: 화면의 모든 줄이 머리 밑을 한 번씩 지나게 8px씩 */
    for (let y = 0; y <= Math.min(H - vh, 1400); y += 8) { await p.evaluate((y) => window.scrollTo(0, y), y); all.push(...(await p.evaluate(probe, { skip: SKIP })).filter((m) => /자리에 올라탐/.test(m))); }
    log(dev, where, all); await p.evaluate(() => window.scrollTo(0, 0)); };
  for (const dev of devs) { if (!DEV[dev]) { console.log('모르는 기기 ' + dev); process.exitCode = 2; continue; }
    cur = 'A';
    const c = await b.newContext({ ...DEV[dev], deviceScaleFactor: 1 }), p = await c.newPage(), errs = [];
    p.on('pageerror', (e) => errs.push('PE ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !noise(m)) errs.push(m.text()); });
    await p.addInitScript(RANK);
    if (SELF) await p.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style');
      s.textContent = '.rk3>.rk{position:sticky;top:0;z-index:10;background:#fff}'          /* ㉮ 머리와 같은 끈끈이(클래스 이름이 겹쳤을 때의 모양) */
        + '.rkl .rt b{display:block;height:9px;overflow:hidden}'                              /* ㉯ 잘린 글자 */
        + '.cover.type b{font-size:34px!important}'                                           /* ㉰ 표지 밖으로 넘치는 제목 */
        + '.top>div{padding-top:0!important;height:56px!important}'                           /* ㉱ 노치를 무시한 머리 */
        + '.rkt .cover.type i{text-indent:0!important}'                                       /* ㉲ 글을 가리는 왕관(원어 제목을 들여 쓰지 않음) */
        + '.rtop{padding-left:6px!important}'                                                 /* ㉴ 옆 노치를 무시한 리더 단추(왼쪽 · 누를 것) */
        + '.txt{padding-right:6px!important}';                                                /* ㉵ 옆 노치를 무시한 리더 글(오른쪽 · 글) */
      document.head.append(s); }));
    const go = async (h, ms = 700) => { await p.goto(BASE + '/index.html#' + h); await p.waitForTimeout(ms); };
    const sweep = mkSweep(p, dev);
    /* 서재·밑줄에 담을 것을 만든다: 리더를 열고(서재에 담김) 인용 카드의 하트를 누른다 */
    await go('read-demian-1', 1800); await p.evaluate(() => { const h = document.querySelector('#txt [data-save]'); if (h) h.click(); });
    await go('read-ningen-1', 1500);
    const ids = await p.evaluate(() => { const k = Object.keys(window.BOOKS); return [...new Set(['demian', 'ningen', k[0], k[k.length >> 1], k[k.length - 1]])]; });
    for (const h of ['home', 'all', 'shelf', 'notes', ...ids.map((x) => 'book-' + x), 'end-demian']) { await go(h, 900);
      const v = await p.evaluate(() => [...document.querySelectorAll('main.view')].filter((m) => !m.hidden).map((m) => m.id).join()); if (!v) { log(dev, h, ['화면이 열리지 않음']); continue; }
      await sweep(h);
      /* 화면 안의 탭(책 소개·책을 덮으며·랭킹 기간)을 하나씩 눌러 다시 훑는다 */
      const n = await p.evaluate(() => document.querySelectorAll('main.view:not([hidden]) .etab button, main.view:not([hidden]) .etab a, main.view:not([hidden]) [data-rk]').length);
      for (let i = 1; i < n; i++) { const t = await p.evaluate((i) => { const e = document.querySelectorAll('main.view:not([hidden]) .etab button, main.view:not([hidden]) .etab a, main.view:not([hidden]) [data-rk]')[i]; e.click(); return e.textContent.trim().slice(0, 12); }, i); await p.waitForTimeout(450); await sweep(`${h} ▸ ${t}`); } }
    /* 서재의 편집(저장 관리 시트는 사이트 판에만 있다 → ⑨) */
    await go('shelf', 700);
    if (await p.$('[data-shedit]')) { await p.click('[data-shedit]'); await p.waitForTimeout(400); await sweep('shelf ▸ 편집'); if (await p.$('[data-shedit]')) await p.click('[data-shedit]'); await p.waitForTimeout(250); }
    else log(dev, 'shelf ▸ 편집', ['서재에 책이 담기지 않아 편집 단추가 없음']);
    /* ⑦ 글자 표지 */
    await go('home', 900); const CR = await p.evaluate(() => { const k = document.querySelector('#rank .crw'); return k ? k.outerHTML : ''; });
    await go('all', 900); await p.evaluate(() => document.fonts.ready); const cv = await p.evaluate(covers, CR);
    log(dev, '글자 표지', [...(CR ? [] : ['홈 랭킹에 왕관이 없음(왕관과 글의 겹침을 재지 못함)']), ...(cv.n ? cv.out : cv.have ? [`글자 표지 책이 ${cv.have}권 있는데 전체 보기에서 하나도 찾지 못함(글자 표지를 재지 못함)`] : [])]);
    if (!cv.n && !cv.have) console.log(`· [${dev}] 글자 표지 책이 없어 ⑦을 건너뜀`);
    /* 리더: 위·아래 단추가 덮이지 않는지, 시트가 화면 안에 드는지 */
    await go('read-demian-1', 1800);
    const rd = async (where) => { log(dev, where, await p.evaluate((skip) => { const out = [], vw = innerWidth, vh = innerHeight;
        for (const e of document.querySelectorAll('.rtop .ib,.rbar .ib,#where')) { const s = getComputedStyle(e); if (e.hidden || s.display === 'none' || s.visibility === 'hidden') continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
          if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) out.push(`리더 단추가 화면 밖: ${e.id || e.className} ${r.left.toFixed(0)},${r.top.toFixed(0)}~${r.right.toFixed(0)},${r.bottom.toFixed(0)}`);
          const t = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); if (t && !e.contains(t) && !t.contains(e) && !t.closest('.toast')) out.push(`리더 단추가 덮임: ${e.id || e.className} ← ${t.tagName.toLowerCase()}#${t.id}.${t.className}`); }
        return out; }, SKIP)); };
    await rd('reader');
    for (const [btn, sh] of [['#bToc', '#sToc'], ['#bSet', '#sSet']]) { await p.click(btn); await p.waitForTimeout(500);
      log(dev, 'reader ▸ ' + sh, await p.evaluate(sheetIn, sh));
      log(dev, 'reader ▸ ' + sh + ' 잘림', await p.evaluate(probe, { skip: SKIP })); await p.keyboard.press('Escape'); await p.waitForTimeout(350); }
    /* 묻는 창(가운데 뜨는 창): 낮은 화면에서도 위가 잘리지 않는가 */
    await go('home', 600);
    const asked = await p.evaluate(() => { if (typeof ask !== 'function') return null; ask('이 책을 기기에서 지울까요?', '지우기', '서재와 읽은 자리, 밑줄은 그대로 남아요. 연결되어 있으면 그대로 읽을 수 있어요. 모바일 데이터에서는 저장하기 전에 다시 여쭤요.'); return 1; });
    if (asked) { await p.waitForTimeout(450); log(dev, '묻는 창', await p.evaluate(() => { const pn = document.querySelector('#sAsk .panel'), r = pn.getBoundingClientRect(), out = [];
        if (!document.querySelector('#sAsk').classList.contains('open')) return ['묻는 창이 열리지 않음'];
        if (r.top < -0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5 || r.right > innerWidth + 0.5) out.push(`묻는 창이 화면 밖: ${r.top.toFixed(0)}~${r.bottom.toFixed(0)} / ${innerHeight}`); return out; })); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
    else log(dev, '묻는 창', ['ask()를 부를 수 없음']);
    /* ⑧ 랭킹의 다른 경우들(기본 = 그림 표지 여섯 권은 위에서 훑었다). 글자 표지가 긴 제목부터 1~3위에 오게 */
    log(dev, 'home ▸ 랭킹: 그림 표지 여섯', await p.evaluate(rankInSitu, 3));
    if (!SELF) { const T = await p.evaluate(() => Object.keys(window.BOOKS).filter((id) => !(BOOKS[id].cover && BOOKS[id].cover.img)).sort((x, y) => String(BOOKS[y].title).length - String(BOOKS[x].title).length));
      const CASES = [['글자 표지가 1~3위', T.length >= 3 ? [T[0], T[1], T[2], 'demian', ...T.slice(3, 5), 'gatsby'] : null], ['기록 없음', []], ['기록 1권', [T[0] || 'demian']], ['기록 2권', ['demian', T[T.length - 1] || 'gatsby']]];
      for (const [name, L] of CASES) { if (!L) { console.log(`· [${dev}] 글자 표지 책이 세 권이 안 돼 ‘${name}’을 건너뜀`); continue; }
        await p.evaluate((L) => localStorage.setItem('qa-rank', JSON.stringify(L)), L); await p.reload(); await p.waitForTimeout(1100); await p.evaluate(() => document.fonts.ready);
        log(dev, `home ▸ 랭킹: ${name}`, await p.evaluate(rankInSitu, Math.min(3, L.length))); await sweep(`home ▸ 랭킹: ${name} 훑기`); }
      await p.evaluate(() => localStorage.removeItem('qa-rank')); await p.reload(); await p.waitForTimeout(700); }
    /* ⑥ 노치 흉내 */
    /* 흉내를 켜는 호출만 ‘쓸 수 없음 → 건너뜀’으로 본다. 그 뒤 점검이 멈추면(단추가 가려져 누르지 못함 등) 건너뛰지 않고 어김으로 센다 */
    let s = null; try { s = await c.newCDPSession(p); await s.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, bottom: 34 } }); }
    catch (e) { console.log(`· [${dev}] 노치 흉내를 쓸 수 없음: ${String(e.message).slice(0, 80)}`); skipNotch[dev] = 1; s = null; }
    if (s) try {
      await go('home', 900);
      const inset = await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;padding-top:env(safe-area-inset-top)'; document.body.append(d); const v = parseFloat(getComputedStyle(d).paddingTop) || 0; d.remove(); return v; });
      if (inset < 40) { console.log(`· [${dev}] 노치 흉내가 이 브라우저에서 먹지 않음(env ${inset}px) — 건너뜀`); skipNotch[dev] = 1; }
      else { log(dev, '노치: 머리', await p.evaluate(() => { const out = [], hd = document.querySelector('#top').getBoundingClientRect();
          for (const e of document.querySelectorAll('#top .logo svg, #top .tabs a')) { if (getComputedStyle(e.closest('nav') || e).position === 'fixed') continue; const r = e.getBoundingClientRect(); if (r.top < 47 - 0.5) out.push(`노치에 걸림: ${e.tagName.toLowerCase()} 위 ${r.top.toFixed(1)} < 47`); if (r.bottom > hd.bottom + 0.5) out.push(`머리 밖으로 나감: ${e.tagName.toLowerCase()} 아래 ${r.bottom.toFixed(1)} > ${hd.bottom.toFixed(1)}`); }
          const tb = document.querySelector('nav.tabs'); if (getComputedStyle(tb).position === 'fixed') for (const a of tb.querySelectorAll('a')) { const r = a.getBoundingClientRect(); if (r.bottom > innerHeight - 34 + 0.5) out.push(`아래 탭이 홈 막대에 걸림: ${r.bottom.toFixed(1)} > ${innerHeight - 34}`); }
          return out; }));
        await sweep('노치: home');
        await go('book-demian', 900); await sweep('노치: book-demian');
        await go('read-demian-1', 1800);
        log(dev, '노치: 리더', await p.evaluate(() => { const out = []; for (const e of document.querySelectorAll('.rtop .ib')) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (r.width && r.top < 47 - 0.5) out.push(`리더 위 단추가 노치에 걸림: ${e.id} ${r.top.toFixed(1)}`); }
          for (const e of document.querySelectorAll('.rbar .ib')) { const r = e.getBoundingClientRect(); if (r.width && r.bottom > innerHeight - 34 + 0.5) out.push(`리더 아래 단추가 홈 막대에 걸림: ${e.id} ${r.bottom.toFixed(1)}`); } return out; })); }
      /* ⑪ 옆 노치 흉내 */
      if (!skipNotch[dev]) { await s.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, bottom: 21, left: 47, right: 47 } });
        const side = async (where) => log(dev, '옆 노치: ' + where, await p.evaluate(SIDE, 47));
        await go('home', 900);
        const sl = await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;padding-left:env(safe-area-inset-left)'; document.body.append(d); const v = parseFloat(getComputedStyle(d).paddingLeft) || 0; d.remove(); return v; });
        if (sl < 40) { console.log(`· [${dev}] 옆 노치 흉내가 이 브라우저에서 먹지 않음(env ${sl}px) — 건너뜀`); skipNotch[dev] = 1; }
        else { await side('home'); await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(300); await side('home 내림');
          await go('book-demian', 900); await side('book-demian'); await p.evaluate(() => scrollTo(0, 700)); await p.waitForTimeout(300); await side('book-demian 내림');
          await go('book-bovary', 900); await side('book-bovary');
          await go('shelf'); await side('shelf'); await go('notes'); await side('notes'); await go('all'); await side('all'); await go('end-demian', 900); await side('end-demian');
          await go('read-demian-1', 1800); await side('리더');
          await p.evaluate(() => document.querySelector('#v-read').style.setProperty('--fs', '26px')); await p.waitForTimeout(300); await side('리더 큰 글자');
          await p.evaluate(() => document.querySelector('#v-read').style.removeProperty('--fs'));
          for (const [btn, sh, nm] of [['#bToc', '#sToc', '목차 시트'], ['#bSet', '#sSet', '설정 시트']]) { await p.click(btn); await p.waitForTimeout(500);
            if (!(await p.evaluate((q) => document.querySelector(q).classList.contains('open'), sh))) log(dev, '옆 노치: ' + nm, ['시트가 열리지 않음']); else await side(nm);
            await p.evaluate((q) => document.querySelector(q).classList.remove('open'), sh); await p.waitForTimeout(350); }
          await go('read-bovary-1', 1800); await side('리더(그림 없는 책)'); }
        await s.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, bottom: 34 } }); }
    } catch (e) { log(dev, '노치 점검', ['점검이 멈춤: ' + String(e.message).split('\n')[0].slice(0, 160)]); }
    log(dev, '콘솔 오류', errs.slice(0, 6));
    await c.close();
    if (SELF) { /* 묶음 B: 왕관에 z-index만 준다 → ② 높은 z-index와 ① 머리 자리(누를 수 없는 것도 본다) 두 길로 잡혀야 한다 */
      cur = 'B'; const c2 = await b.newContext({ ...DEV[dev], deviceScaleFactor: 1 }), p2 = await c2.newPage(); await p2.addInitScript(RANK);
      await p2.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '.crw{z-index:90}'; document.head.append(s); }));
      await p2.goto(BASE + '/index.html#home'); await p2.waitForTimeout(1100); await mkSweep(p2, dev)('home'); await c2.close(); continue; }
    /* ⑨ 사이트 판 흉내: 운영 주소로 오는 요청을 이 서버로 돌린다. 서비스 워커는 막는다(등록만 안 될 뿐 ‘기기에 저장’ 화면은 그대로 나온다) */
    for (const state of ['open', 'end']) { const tag = state === 'open' ? '사이트 판' : '사이트 판(이용권 끝남)';
      const c3 = await b.newContext({ ...DEV[dev], deviceScaleFactor: 1, serviceWorkers: 'block' }), p3 = await c3.newPage(), e3 = [], now = Date.now();
      p3.on('pageerror', (e) => e3.push('PE ' + e.message)); p3.on('console', (m) => { if (m.type() === 'error' && !noise(m)) e3.push(m.text()); });
      await c3.route(SITE + '/**', async (route) => { const u = new URL(route.request().url());
        if (u.pathname === '/api/pass') return route.fulfill({ contentType: 'application/json', body: JSON.stringify(state === 'end' ? { mode: 'paid', ok: false, until: now - 5 * 864e5, ttl: 604800, now } : { mode: 'open', ok: true, until: 0, ttl: 86400, now }) });
        if (u.pathname.startsWith('/api/')) return route.fulfill({ status: 404, contentType: 'application/json', body: '{}' });
        if (u.pathname === '/sw.js') return route.abort();
        try { await route.fulfill({ response: await route.fetch({ url: BASE + u.pathname + u.search }) }); } catch (e) { await route.abort().catch(() => {}); } });
      await p3.addInitScript(RANK);
      /* 서재: 읽던 책 · 기기에 저장한 책 · 음악이 남은 책 */
      await p3.addInitScript(() => { try { if (!localStorage.getItem('ob-lib')) { const t = Date.now(); localStorage.setItem('ob-lib', JSON.stringify({ demian: { a: t - 3e6, r: t - 1e6 }, ningen: { a: t - 2e6, r: t - 2e6, off: 1 }, gatsby: { a: t - 1e6, off: 1, mu: 1 } })); } } catch (e) {} });
      const go3 = async (h, ms = 900) => { await p3.goto(SITE + '/index.html#' + h); await p3.waitForTimeout(ms); }, sweep3 = mkSweep(p3, dev);
      await go3('home', 1600);
      /* 개발 판에는 책 용량(카탈로그가 잰 값)이 없어 상태 줄이 짧게 나온다: 가장 긴 경우(실측 최대: 글·그림 32.1MB, 책 전체 86.4MB)를 넣어 잰다 */
      await p3.evaluate(() => { for (const b of Object.values(window.BOOKS)) if (b._mb == null) { b._mb = 86.4; b._cmb = 32.1; } });
      /* 앱의 변수는 밖에서 읽을 수 없으니(스크립트가 블록 안에 있다) 화면으로 확인한다: 책 소개의 상태 줄이 ‘기기에 저장’인가, ‘읽기’ 단추가 이용권 안내인가 */
      await go3('book-demian'); const st = await p3.evaluate(() => { const v = document.querySelector('main.view:not([hidden])'), l = v && v.querySelector('.svl'), c = v && v.querySelector('[data-cta]'); return { line: l ? l.textContent.trim() : null, cta: c ? c.textContent.trim() : null }; });
      if (!/기기에 저장/.test(st.line || '')) { log(dev, tag, [`사이트 판으로 뜨지 않음(상태 줄: ${JSON.stringify(st.line)}) — 앱의 SITE가 ${SITE}가 아니거나 서비스 워커를 쓸 수 없음`]); await c3.close(); continue; }
      if (state === 'end' && st.cta !== '이용권으로 읽기') { log(dev, tag, [`이용권이 끝난 답을 주었는데 잠기지 않음(읽기 단추: ${JSON.stringify(st.cta)})`]); await c3.close(); continue; }
      if (state === 'open' && !/^(읽기 시작|이어 읽기)$/.test(st.cta || '')) { log(dev, tag, [`열어 둔 답인데 읽기 단추가 다름(${JSON.stringify(st.cta)})`]); await c3.close(); continue; }
      for (const h of ['book-demian', 'book-ningen', 'book-gatsby', 'shelf']) { await go3(h);
        if (h !== 'shelf') log(dev, `${tag} ▸ ${h} 상태 줄`, await p3.evaluate(() => { const e = document.querySelector('main.view:not([hidden]) .svl'); if (!e) return ['상태 줄(.svl)이 없음']; const r = e.getBoundingClientRect(), out = [];
          if (r.right > innerWidth + .5 || r.left < -.5) out.push(`상태 줄이 화면 밖: ${r.left.toFixed(0)}~${r.right.toFixed(0)} / ${innerWidth}`);
          for (const x of e.querySelectorAll('.svt,b')) { const q = x.getBoundingClientRect(); if (q.right > r.right + .5 || q.left < r.left - .5) out.push(`상태 줄의 글이 줄 밖으로 나감: ${x.textContent.slice(0, 20)}`); }
          const bb = e.querySelector(':scope>b'), t = e.querySelector('.svt'); if (bb && t) { const R = document.createRange(); R.selectNodeContents(t); const q = bb.getBoundingClientRect(); for (const l of R.getClientRects()) if (l.right > q.left + .5 && l.left < q.right - .5 && l.bottom > q.top + .5 && l.top < q.bottom - .5) { out.push('상태 줄의 글과 단추 글이 겹침'); break; } }
          return out; }));
        await sweep3(`${tag} ▸ ${h}`); }
      if (state === 'open') { if (await p3.$('[data-svset]')) { await p3.click('[data-svset]'); await p3.waitForTimeout(450); log(dev, `${tag} ▸ 저장 관리`, [...await p3.evaluate(sheetIn, '#sSave'), ...await p3.evaluate(probe, { skip: SKIP })]); await p3.keyboard.press('Escape'); await p3.waitForTimeout(300); }
        else log(dev, `${tag} ▸ 저장 관리`, ['저장 관리 단추([data-svset])가 없음']); }
      else { if (await p3.$('[data-passopen]')) { await p3.click('[data-passopen]'); await p3.waitForTimeout(450); log(dev, `${tag} ▸ 이용권 시트`, [...await p3.evaluate(sheetIn, '#sPass'), ...await p3.evaluate(probe, { skip: SKIP })]); await p3.keyboard.press('Escape'); await p3.waitForTimeout(300); }
        else log(dev, `${tag} ▸ 이용권 시트`, ['서재에 이용권 알림([data-passopen])이 없음']);
        /* 잠긴 채 ‘읽기’를 누르면 리더가 아니라 이용권 시트가 떠야 한다 */
        await go3('book-demian'); const cta = await p3.$('main.view:not([hidden]) [data-cta]');
        if (!cta) log(dev, `${tag} ▸ 읽기 단추`, ['읽기 단추([data-cta])가 없음']);
        else { await cta.click(); await p3.waitForTimeout(700); log(dev, `${tag} ▸ 읽기 단추`, await p3.evaluate(() => { const out = []; if (!document.querySelector('#v-read').hidden) out.push('잠겼는데 리더가 열림'); if (!document.querySelector('#sPass').classList.contains('open')) out.push('이용권 시트가 뜨지 않음'); return out; })); } }
      log(dev, `${tag} ▸ 콘솔 오류`, e3.slice(0, 6));
      await c3.close(); }
  }
  await b.close();
  if (SELF) { const A = [['㉮ 머리와 같은 끈끈이 — ② 뜻밖의 sticky', /뜻밖의 sticky/], ['㉮ 머리와 같은 끈끈이 — ① 머리 자리에 올라탐', /앱 머리 자리에 올라탐/], ['㉯ 잘린 글자', /글자 잘림/], ['㉰ 넘치는 표지 글', /글자 표지: 글이/], ['㉱ 노치를 무시한 머리', /노치에 걸림/], ['㉲ 글을 가리는 왕관', /글자 표지: 왕관이 글을 가림/], ['㉴ 옆 노치를 무시한 리더 단추', /옆 노치: 리더[^\n]*옆 노치에 걸림\(누름\)[^\n]*rback/], ['㉵ 옆 노치를 무시한 리더 글', /옆 노치: 리더[^\n]*옆 노치에 걸림\(글\)/]],
      B = [['㉳ 머리 위로 올라온 왕관 — ② 높은 z-index', /높은 z-index 90[^\n]*crw/], ['㉳ 머리 위로 올라온 왕관 — ① 머리 자리에 올라탐', /앱 머리 자리에 올라탐[^\n]*crw/]];
    const miss = []; for (const dev of devs) { if (!DEV[dev]) continue;
      for (const [n, re] of A) { if (/노치/.test(n) && skipNotch[dev]) { console.log(`· [${dev}] 노치 흉내가 없어 ‘${n}’은 이 기기에서 보지 못함`); continue; } if (!(got[dev + 'A'] || []).some((m) => re.test(m))) miss.push(`[${dev}] ${n}`); }
      for (const [n, re] of B) if (!(got[dev + 'B'] || []).some((m) => re.test(m))) miss.push(`[${dev}] ${n}`); }
    if (devs.every((d) => skipNotch[d])) miss.push('노치 흉내가 어느 기기에서도 먹지 않음');
    console.log(miss.length ? `자가 시험 실패: 일부러 넣은 흠 가운데 못 잡은 것 — ${miss.join(', ')}` : `자가 시험 통과: 일부러 넣은 흠 여덟 가지를 기기 ${devs.length}대에서 잡는 길 열 갈래로 모두 잡음(어김 ${bad}건)`); process.exit(miss.length ? 1 : 0); }
  if (devs.filter((d) => DEV[d]).every((d) => skipNotch[d])) { console.log('✗ 노치 흉내가 어느 기기에서도 먹지 않음 — ⑥·⑪을 보지 못함'); bad++; }
  console.log(`겹침·잘림 점검: 기기 ${devs.length} · 점검 ${checks} · 어김 ${bad}`); process.exit(bad ? 1 : 0);
})();
