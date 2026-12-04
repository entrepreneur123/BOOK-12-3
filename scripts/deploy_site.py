#!/usr/bin/env python3
"""오래된 문장 사이트 배포: Cloudflare Pages(무료) + Pages Functions + D1.

  python3 scripts/deploy_site.py <자산 폴더> [--branch main|<미리보기 이름>] [--dry]

<자산 폴더>: img/·music/가 있는 폴더(아티팩트 배포 사본, 예: scratchpad/art3). 그림·음악은 저장소에 없다.
화면(app/index.html)·책 데이터(app/book-*.js)·글꼴(app/fonts/)은 저장소에서 가져오고,
책 데이터와 화면이 실제로 쓰는 그림·흐린 사본·음악만 골라 올린다.

계정: 이 앱 전용 Cloudflare 계정 'book'만 쓴다. API가 다른 계정을 가리키면 아무것도 하지 않고 멈춘다
(gridclash 계정은 다른 프로젝트 전용, CLAUDE.md 4절).
인증: CLOUDFLARE_API_TOKEN(클라우드 세션에서는 프록시가 넣어 준다. 값이 없으면 자리표시자를 쓴다).
나라 제한: site/functions/_middleware.js(기본 한국만). 후기 API: site/functions/api/[[path]].js, 표: site/schema.sql.
"""
import json, os, re, shutil, subprocess, sys, urllib.request

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECT, ACCOUNT_NAME = 'oraedoen-munjang', 'book'
DB_NAME, DB_ID = 'oraedoen-munjang-db', 'a0c47e31-2fb6-4eb7-9b24-e1caf7afebd9'
API = 'https://api.cloudflare.com/client/v4'


def account():
    req = urllib.request.Request(API + '/accounts')
    req.add_header('Authorization', 'Bearer ' + os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy-injected'))
    with urllib.request.urlopen(req, timeout=60) as r:
        acc = json.load(r).get('result') or []
    if len(acc) != 1 or acc[0]['name'] != ACCOUNT_NAME:
        raise SystemExit(f"멈춤: API 토큰이 '{ACCOUNT_NAME}' 계정 하나만 가리켜야 하는데 {[a['name'] for a in acc]}입니다.")
    return acc[0]['id']


def build(src, out):
    pub = f'{out}/public'
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(pub)
    books = sorted(f for f in os.listdir(f'{R}/app') if re.fullmatch(r'book-[a-z]+\.js', f))
    for f in ['index.html', *books]:
        shutil.copy2(f'{R}/app/{f}', f'{pub}/{f}')
    shutil.copytree(f'{R}/app/fonts', f'{pub}/fonts')
    text = ''.join(open(f'{pub}/{f}', encoding='utf-8').read() for f in ['index.html', *books])
    refs = set(re.findall(r'(?:img|music)/[\w/.\-]+\.(?:webp|png|jpg|mp4)', text))
    refs |= {f'img/b/{os.path.basename(p)}' for p in refs if re.fullmatch(r'img/[^/]+\.webp', p)}
    missing = []
    for p in sorted(refs):
        if os.path.exists(f'{src}/{p}'):
            os.makedirs(os.path.dirname(f'{pub}/{p}'), exist_ok=True)
            shutil.copy2(f'{src}/{p}', f'{pub}/{p}')
        elif not p.startswith('img/b/'):
            missing.append(p)
    if missing:
        raise SystemExit(f'멈춤: 자산 폴더에 없는 파일 {len(missing)}개: {missing[:8]}')
    # Functions는 화면·책 데이터·API에서만 돈다(나라 제한). 그림·음악·글꼴은 정적 파일로 곧장.
    json.dump({'version': 1, 'include': ['/', '/index.html', '/index', '/api/*', *[f'/{b}' for b in books]], 'exclude': []},
              open(f'{pub}/_routes.json', 'w'))
    cache = 'Cache-Control: public, max-age=86400, stale-while-revalidate=604800'
    open(f'{pub}/_headers', 'w').write(
        '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n'
        + ''.join(f'/{d}/*\n  {cache}\n' for d in ('img', 'music', 'fonts')))
    shutil.copytree(f'{R}/site/functions', f'{out}/functions')
    open(f'{out}/wrangler.toml', 'w').write(
        f'name = "{PROJECT}"\npages_build_output_dir = "./public"\ncompatibility_date = "2026-11-01"\n\n'
        f'[[d1_databases]]\nbinding = "DB"\ndatabase_name = "{DB_NAME}"\ndatabase_id = "{DB_ID}"\n')
    n = sum(len(fs) for _, _, fs in os.walk(pub))
    size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(pub) for f in fs)
    print(f'배포 폴더: {out} · 파일 {n}개 · {size / 1e6:.1f}MB')
    return out


def main():
    a = sys.argv[1:]
    if not a:
        raise SystemExit(__doc__)
    src, branch = a[0], 'main'
    if '--branch' in a:
        branch = a[a.index('--branch') + 1]
    acc = account()
    out = build(src, os.environ.get('SITE_OUT', '/tmp/oraedoen-site'))
    if '--dry' in a:
        return
    env = {**os.environ, 'CLOUDFLARE_ACCOUNT_ID': acc, 'CLOUDFLARE_API_TOKEN': os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy-injected')}
    subprocess.run(['npx', '-y', 'wrangler@4', 'd1', 'execute', DB_NAME, '--remote', '--yes', f'--file={R}/site/schema.sql'],
                   cwd=out, env=env, check=True)
    subprocess.run(['npx', '-y', 'wrangler@4', 'pages', 'deploy', 'public', '--project-name', PROJECT, '--branch', branch,
                    '--commit-dirty=true'], cwd=out, env=env, check=True)


if __name__ == '__main__':
    main()
