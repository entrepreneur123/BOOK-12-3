// 오래된 문장 사이트: KV에 '버전/경로'로 올린 정적 파일을 내준다(scripts/deploy_site.py가 VERSION과 SITE를 묶어 올림).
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

const cacheFor = (p) =>
  p.endsWith('.html') ? 'no-cache'
  : p.endsWith('.js') ? 'public, max-age=300, must-revalidate'
  : 'public, max-age=86400, stale-while-revalidate=604800';

export default {
  async fetch(req, env) {
    if (req.method !== 'GET' && req.method !== 'HEAD')
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    const url = new URL(req.url);
    let p;
    try { p = decodeURIComponent(url.pathname).replace(/^\/+/, ''); } catch { p = '\0'; }
    if (p === '' || p.endsWith('/')) p += 'index.html';
    const ok = !p.includes('..') && !p.includes('\0');
    const { value, metadata } = ok
      ? await env.SITE.getWithMetadata(`${env.VERSION}/${p}`, { type: 'stream', cacheTtl: 86400 })
      : { value: null, metadata: null };
    if (!value) {
      return new Response('<!doctype html><meta charset="utf-8"><title>없는 페이지 · 오래된 문장</title><p style="font:16px/1.6 system-ui;margin:20vh auto;max-width:28em;padding:0 20px">찾는 페이지가 없어요. <a href="/">오래된 문장 처음으로</a></p>',
        { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
    }
    const etag = `"${metadata.h}"`;
    const h = new Headers({
      'Content-Type': metadata.ct,
      'Cache-Control': cacheFor(p),
      ETag: etag,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    if (p.endsWith('.html')) {
      h.set('Content-Security-Policy', CSP);
      h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    }
    const inm = (req.headers.get('If-None-Match') || '').split(',').map((x) => x.trim().replace(/^W\//, ''));
    if (inm.includes(etag)) {
      value.cancel();
      return new Response(null, { status: 304, headers: h });
    }
    if (req.method === 'HEAD') { value.cancel(); return new Response(null, { headers: h }); }
    return new Response(value, { headers: h });
  },
};
