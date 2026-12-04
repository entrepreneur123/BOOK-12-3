#!/usr/bin/env python3
"""사이트 배포 전 점검(이 가지에 푸시하면 Cloudflare Pages가 app/을 그대로 배포한다).

  python3 scripts/site_check.py [--prune]

- 화면·책 데이터가 쓰는 그림(img/)·흐린 사본(img/b/)·초상(img/cast/)·음악(music/)이 app/에 모두 있는지
- 파일 하나가 25MiB(Pages 한도)를 넘지 않는지
- app/_routes.json을 지금의 책 목록으로 다시 쓴다(나라 제한 미들웨어가 화면·책 데이터·/api에서만 돌게)
- --prune: 아무 데서도 쓰지 않는 그림·음악을 지운다(저장소를 가볍게)
"""
import json, os, re, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f'{R}/app'
books = sorted(f for f in os.listdir(A) if re.fullmatch(r'book-[a-z]+\.js', f))
text = ''.join(open(f'{A}/{f}', encoding='utf-8').read() for f in ['index.html', *books])
refs = set(re.findall(r'(?:img|music)/[\w/.\-]+\.(?:webp|png|jpg|mp4)', text))
refs |= {f'img/b/{os.path.basename(p)}' for p in refs if re.fullmatch(r'img/[^/]+\.webp', p)}
have = {os.path.relpath(os.path.join(d, f), A) for d, _, fs in os.walk(A) for f in fs}
missing = sorted(p for p in refs if p not in have)
unused = sorted(p for p in have if re.match(r'(img|music)/', p) and p not in refs)
big = sorted(p for p in have if os.path.getsize(f'{A}/{p}') > 25 * 1024 * 1024)
json.dump({'version': 1, 'include': ['/', '/index.html', '/index', '/api/*', *[f'/{b}' for b in books]], 'exclude': []},
          open(f'{A}/_routes.json', 'w'))
if '--prune' in sys.argv:
    for p in unused:
        os.remove(f'{A}/{p}')
    unused = []
size = sum(os.path.getsize(f'{A}/{p}') for p in have if os.path.exists(f'{A}/{p}'))
print(f'책 {len(books)}권 · 파일 {len(have)}개 · {size / 1e6:.1f}MB · 쓰는 그림·음악 {len(refs)}개')
print(f'없는 파일 {len(missing)}개 {missing[:10]}' if missing else '없는 파일 0개')
if unused:
    print(f'쓰지 않는 파일 {len(unused)}개(--prune으로 지움): {unused[:10]}')
if big:
    print(f'25MiB 넘는 파일: {big}')
sys.exit(1 if missing or big else 0)
