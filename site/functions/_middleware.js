// 오래된 문장 사이트: 나라 제한 + 화면(HTML) 보안 헤더.
// 저작권은 나라마다 다르다(CLAUDE.md 3절): 헤세는 독일·EU에서 2032년 말까지, 다자이는 미국에서 보호될 수 있다.
// 그래서 처음엔 한국(KR)에서만 연다. 허용 나라는 환경 변수 ALLOW(쉼표로 나눔, 기본 'KR')로 바꾼다.
// 이 미들웨어는 _routes.json에 적은 경로(화면·책 데이터·/api)에서만 돈다: 그림·음악·글꼴은 원고가 아니고
// Functions 무료 호출 수를 아끼려고 정적 파일로 곧장 나간다.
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

export async function onRequest({ request, env, next }) {
  const allow = new Set(String(env.ALLOW || 'KR').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean));
  const country = (request.cf && request.cf.country) || '';
  if (!allow.has('*') && !allow.has(country)) {
    const api = new URL(request.url).pathname.startsWith('/api/');
    return api
      ? new Response('{"error":"region"}', { status: 451, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } })
      : new Response(BLOCKED, { status: 451, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  }
  const res = await next();
  const type = res.headers.get('Content-Type') || '';
  if (new URL(request.url).pathname.startsWith('/api/')) return res;
  if (!type.startsWith('text/html')) {
    // 책 데이터(book-*.js)는 나라별로 다르게 답하므로 공용 캐시에 섞이지 않게 한다
    const h = new Headers(res.headers);
    h.set('Cache-Control', 'private, max-age=300, must-revalidate');
    h.set('X-Content-Type-Options', 'nosniff');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }
  const h = new Headers(res.headers);
  h.set('Content-Security-Policy', CSP);
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Cache-Control', 'private, no-cache');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
