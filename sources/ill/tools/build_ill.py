#!/usr/bin/env python3
"""장별 명세(sources/ill/spec/<책>NN.json)를 모아 sources/<책>-ill.json을 만든다.
   python3 sources/ill/tools/build_ill.py dm demian [그림 폴더]
이미 있는 그림의 w·h·uuid·scene은 지금의 <책>-ill.json에서 이어 쓰고, 새 그림은 명세의 w·h나 그림 폴더의 파일 크기를 쓴다.
명세 한 장: id, at·to(문단), alt, tr(fade·dark·push·slide), fx, f, s(뒤 문단마다 볼 곳: to-at개), live(움직일 곳), scene, check,
  img(다른 그림 파일을 다시 쓸 때 그 id: w·h·live를 그 그림에서 잇는다), wind(바람 세기 배수, 기본 1), src(그림의 출처가 생성기가 아닐 때 적어 둠)
문제가 하나라도 있으면 파일을 쓰지 않는다."""
import json, glob, os, sys, subprocess
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
pre, book = sys.argv[1], sys.argv[2]; imgdir = sys.argv[3] if len(sys.argv) > 3 else ''
out_path = f'{R}/sources/{book}-ill.json'
old = json.load(open(out_path, encoding='utf-8')) if os.path.exists(out_path) else {'pics': []}
OLD = {x['id']: x for x in old['pics']}
N = json.loads(subprocess.run(['node', '-e', f"global.window={{}};require('{R}/app/book-{book}.js');const B=Object.values(window.BOOKS||{{}}).find(b=>b.id==='{book}')||window.BOOK;console.log(JSON.stringify(B.ch.map(c=>c.p.length)))"], capture_output=True, text=True).stdout)
def size(i):
    if imgdir and os.path.exists(f'{imgdir}/{i}.webp'):
        import cv2; h, w = cv2.imread(f'{imgdir}/{i}.webp').shape[:2]; return w, h
pics, probs, partial, specs = [], [], {}, {}
for f in sorted(glob.glob(f'{R}/sources/ill/spec/{pre}[0-9][0-9].json')):
    specs[int(os.path.basename(f)[len(pre):len(pre) + 2])] = sorted(json.load(open(f, encoding='utf-8')), key=lambda x: x['at'])
ALL = {x['id']: x for S in specs.values() for x in S}
for ch, S in specs.items():
    if not S: continue
    last = max(x.get('to', x['at']) for x in S)
    if last < N[ch - 1] - 1: partial[str(ch)] = last
    if S[0]['at'] != 0: probs.append((S[0]['id'], '장의 첫 그림은 문단 0부터'))
    for i, x in enumerate(S):
        src = x.get('img'); base = ALL.get(src) if src else x; o = OLD.get(src or x['id'], {})
        if src and not base: probs.append((x['id'], f'img={src} 없음')); continue
        wh = size(src or x['id']) or ((base['w'], base['h']) if base.get('w') else (o.get('w'), o.get('h')))
        if not wh[0] and '--drawn' in sys.argv: wh = (0, 0)   # 아직 안 그린 그림: 아래 --drawn에서 빠진다
        elif not wh[0]: probs.append((x['id'], '그림 크기를 모름(w·h)')); continue
        to = x.get('to', x['at']); nxt = S[i + 1]['at'] if i + 1 < len(S) else None
        if nxt is not None and to != nxt - 1: probs.append((x['id'], f'to={to}인데 다음 그림 at={nxt}'))
        s = x.get('s') or []
        if len(s) != to - x['at']: probs.append((x['id'], f's가 {len(s)}개(뒤 문단 {to - x["at"]}개)'))
        if to > N[ch - 1] - 1: probs.append((x['id'], f'to={to}: 장의 끝({N[ch - 1] - 1})을 넘음'))
        p = {'id': x['id'], 'ch': ch, 'at': x['at'], 'to': to, 'alt': x['alt'], 'tr': x.get('tr', 'fade'), 'fx': x.get('fx', base.get('fx', '') if src else ''),
             'f': x.get('f', [.5, .5]), 's': s, 'live': x.get('live', base.get('live', [])), 'w': wh[0], 'h': wh[1],
             'uuid': x.get('uuid') or o.get('uuid', ''), 'scene': x.get('scene') or o.get('scene', ''), 'check': x.get('check', '')}
        for k in ('img', 'wind', 'people', 'src', 'off', 'amb', 'shots'):
            if x.get(k) is not None: p[k] = x[k]
        pics.append(p)
if '--drawn' in sys.argv:
    # 12-12 사용자: “그림은 책의 모든 그림 다 채우지 말고 오늘 한도 다 쓰는 대로 바로바로 배포” → 그린 것만 내보낸다.
    # 장의 첫 그림이 없으면 그 장은 통째로 빼고(리더가 그 장을 인용문 화면으로 보여 줌), 중간 그림이 없으면 앞 그림이 그 문단들까지 이어진다.
    def drawn(p):
        i = p.get('img') or p['id']
        return any(os.path.exists(f'{d}/{i}.webp') for d in ([imgdir] if imgdir else []) + [f'{R}/app/img'])
    kept, prev, skipped = [], None, []
    for p in pics:
        first = not prev or prev['ch'] != p['ch']
        if first and not drawn(p):
            prev = {'ch': p['ch'], 'dead': True}; skipped.append(p['id']); continue
        if prev and prev.get('dead') and prev['ch'] == p['ch']:
            skipped.append(p['id']); continue
        if drawn(p):
            kept.append(p); prev = p; continue
        last_s = (prev['s'][-1] if prev['s'] else prev['f'])
        prev['s'] = list(prev['s']) + [last_s] * (p['to'] - p['at'] + 1)
        prev['to'] = p['to']; skipped.append(p['id'])
    print(f'--drawn: 그린 {len(kept)}장만, 빠진 {len(skipped)}장({", ".join(skipped[:12])}{" …" if len(skipped) > 12 else ""})')
    pics = kept
    probs = [q for q in probs if q[0] not in set(skipped)]
note = old.get('_note') or '본문 장면에 맞춰 그린 삽화의 명세.'
print('partial', partial); print(len(pics), '장;', len(probs), '문제'); [print(' ', p) for p in probs]
if probs: sys.exit(1)
json.dump({'_note': note, 'partial': partial, 'pics': pics}, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
