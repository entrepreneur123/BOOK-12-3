// 오래된 문장 사이트의 서버(Cloudflare Pages, 계정 'book'). scripts/deploy_site.py가 site/api.js + 이 파일 + 파일 목록(MANIFEST)을
// 이어 붙여 _worker.js 하나로 올린다. 이 작업 환경의 프록시 때문에 Pages 정적 파일 올리기(JWT)가 안 되어,
// app/의 파일은 D1(FILES: 화면·그림·글꼴, MUSIC·MUSIC2 …: 음악, 한 곳 500MB 한도라 여럿)에 내용 해시로 나눠 담고 여기서 꺼내 준다.
// 저작권은 나라마다 다르다(CLAUDE.md 3절): 처음엔 한국(KR)에서만 연다. 허용 나라는 환경 변수 ALLOW(쉼표, 기본 'KR', '*'는 전부).
import { Buffer } from 'node:buffer';

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join('; ');

const BLOCKED = `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>오래된 문장</title><body style="margin:0;font:16px/1.7 system-ui,-apple-system,sans-serif;color:#1d1d1f;background:#fff">
<main style="max-width:30em;margin:22vh auto 0;padding:0 24px"><h1 style="font-size:20px;margin:0 0 12px">오래된 문장</h1>
<p>죄송합니다. 이 서비스는 지금 대한민국에서만 이용할 수 있어요. 책마다 저작권 보호 기간이 나라에 따라 달라서, 다른 나라에서는 아직 열어 두지 않았습니다.</p>
<p lang="en" style="color:#6e6e73;font-size:14px">This service is currently available in South Korea only, because copyright terms for these books differ by country.</p></main></body></html>`;

const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json; charset=utf-8', css: 'text/css; charset=utf-8',
  webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2', woff: 'font/woff', mp4: 'audio/mp4', m4a: 'audio/mp4', mp3: 'audio/mpeg', txt: 'text/plain; charset=utf-8' };

function headersFor(path, size, hash) {
  const ext = path.split('.').pop().toLowerCase();
  const h = new Headers({ 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin', 'Accept-Ranges': 'bytes', ETag: `"${hash}"` });
  if (ext === 'html') {
    h.set('Content-Security-Policy', CSP);
    h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    h.set('Cache-Control', 'private, no-cache');
  } else if (/^(img|music|fonts)\//.test(path)) {
    h.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
  } else {
    // 책 데이터(book-*.js)는 나라별로 다르게 답하므로 공용 캐시에 섞이지 않게
    h.set('Cache-Control', 'private, max-age=300, must-revalidate');
  }
  return h;
}

// 파일 목록의 넷째 값 = 담긴 D1 묶음 이름(FILES·MUSIC·MUSIC2 …, deploy_site.py가 정함). 없으면 예전처럼 경로로 고른다
const dbFor = (env, path, m) => env[m && m[3]] || (path.startsWith('music/') ? env.MUSIC : env.FILES);
const piece = async (db, hash, i) => {
  const d = await db.prepare('SELECT d FROM f WHERE k=? AND i=?').bind(hash, i).first('d');
  if (d == null) throw new Error('missing chunk');
  return Buffer.from(d, 'base64');
};

async function serveFile(req, env, path) {
  const m = MANIFEST.files[path];
  if (!m) return null;
  const [hash, size, n] = m, C = MANIFEST.chunk;
  const h = headersFor(path, size, hash);
  const inm = req.headers.get('If-None-Match');
  if (inm && inm.split(',').some((t) => t.trim().replace(/^W\//, '') === `"${hash}"`)) return new Response(null, { status: 304, headers: h });
  const db = dbFor(env, path, m);
  const range = /^bytes=(\d*)-(\d*)$/.exec((req.headers.get('Range') || '').trim());
  if (range && size > 0) {
    let a, b;
    if (range[1] === '') { a = Math.max(0, size - +range[2]); b = size - 1; } // 끝에서 n바이트
    else { a = +range[1]; b = range[2] === '' ? size - 1 : Math.min(+range[2], size - 1); }
    if (a >= size || a > b) { h.set('Content-Range', `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
    // 조각 하나만 읽는다: 남은 부분은 브라우저가 이어서 다시 청한다(206은 청한 것보다 짧아도 된다)
    const i = Math.floor(a / C), end = Math.min(b, (i + 1) * C - 1);
    h.set('Content-Range', `bytes ${a}-${end}/${size}`);
    h.set('Content-Length', String(end - a + 1));
    if (req.method === 'HEAD') return new Response(null, { status: 206, headers: h });
    const buf = await piece(db, hash, i);
    return new Response(buf.subarray(a - i * C, end - i * C + 1), { status: 206, headers: h });
  }
  h.set('Content-Length', String(size));
  if (req.method === 'HEAD') return new Response(null, { status: 200, headers: h });
  if (n === 1) return new Response(await piece(db, hash, 0), { status: 200, headers: h });
  let i = 0;
  const body = new ReadableStream({
    async pull(ctl) {
      try { ctl.enqueue(new Uint8Array(await piece(db, hash, i))); } catch (e) { ctl.error(e); return; }
      if (++i >= n) ctl.close();
    },
  });
  return new Response(body, { status: 200, headers: h });
}

export default {
  async fetch(req, env) {
    globalThis.BOOK_IDS ||= new Set(Object.keys(MANIFEST.files).map((p) => (/^book-([\w-]+)\.js$/.exec(p) || [])[1]).filter(Boolean));
    const url = new URL(req.url);
    const allow = new Set(String(env.ALLOW || 'KR').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean));
    const country = (req.cf && req.cf.country) || '';
    const isApi = url.pathname.startsWith('/api/');
    if (!allow.has('*') && !allow.has(country)) {
      return isApi
        ? new Response('{"error":"region"}', { status: 451, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } })
        : new Response(BLOCKED, { status: 451, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
    }
    if (isApi) {
      try { return await api(req, env, url); } catch (e) { return J({ error: 'server' }, 500); }
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('method', { status: 405, headers: { Allow: 'GET, HEAD' } });
    let path;
    try { path = decodeURIComponent(url.pathname).replace(/^\/+/, ''); } catch { path = ''; }
    if (path === '' || path === 'index') path = 'index.html';
    try {
      const res = await serveFile(req, env, path);
      if (res) return res;
    } catch (e) {
      return new Response('잠시 뒤 다시 시도해 주세요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '5' } });
    }
    return new Response('찾는 쪽이 없어요.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  },
};
