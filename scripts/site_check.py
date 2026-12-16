#!/usr/bin/env python3
"""사이트 배포 전 점검(배포는 푸시한 뒤 scripts/deploy_site.py).

  python3 scripts/site_check.py [--prune]

- 화면·책 데이터가 쓰는 그림(img/)·흐린 사본(img/b/)·목록용 작은 그림(img/t/)·초상(img/cast/)·음악(music/)이 app/에 모두 있는지
- 작은 그림이 원본과 맞는지(원본 그림을 바꾸고 scripts/thumbs.py를 안 돌리면 낡은 것 → 어김)
- 파일 하나가 25MiB를 넘지 않는지
- --prune: 아무 데서도 쓰지 않는 그림·음악을 지운다(저장소를 가볍게)
"""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import thumbs

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f'{R}/app'
books = sorted(f for f in os.listdir(A) if re.fullmatch(r'book-[a-z][a-z0-9]*\.js', f))
text = ''.join(open(f'{A}/{f}', encoding='utf-8').read() for f in ['index.html', *books])
refs = set(re.findall(r'(?:img|music)/[\w/.\-]+\.(?:webp|png|jpg|mp4)', text))
refs |= {f'img/b/{os.path.basename(p)}' for p in refs if re.fullmatch(r'img/[^/]+\.webp', p)}
_, old, small, _ = thumbs.stale(A)   # 목차·표지용 작은 그림: 있어야 하는 것은 refs에, 원본과 어긋난 것은 old에
refs |= set(small)
have = {os.path.relpath(os.path.join(d, f), A) for d, _, fs in os.walk(A) for f in fs}
missing = sorted(p for p in refs if p not in have)
unused = sorted(p for p in have if re.match(r'(img|music)/', p) and p not in refs)
big = sorted(p for p in have if os.path.getsize(f'{A}/{p}') > 25 * 1024 * 1024)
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
if old:
    print(f'낡은 작은 그림 {len(old)}개(원본이 바뀜) → python3 scripts/thumbs.py: {old[:10]}')
if any(p.startswith('img/t/') for p in missing):
    print('작은 그림(img/t/)이 빠짐 → python3 scripts/thumbs.py')
sys.exit(1 if missing or big or old else 0)
