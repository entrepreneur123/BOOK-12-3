#!/usr/bin/env python3
"""삽화 2판(1판 화풍 + 붓질로 부드럽게 그린 얼굴) 프롬프트 묶음을 만든다.

  python3 sources/ill/tools/make_prompts.py            → sources/ill/prompts-v2.json
  python3 sources/ill/tools/make_prompts.py dm0300     → 그 장면의 완성 프롬프트(화풍 F)를 출력

장면 설명은 1판 때 문단과 대조해 쓴 것(sources/ill/spec/*.json 의 scene)을 그대로 쓰고,
인물 고정 묘사만 '예쁘지 않은 얼굴'로 바꾼다. 화풍 문단은 sources/ill/styles-v2.json.
"""
import json, glob, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SPEC = os.path.join(ROOT, 'spec')

# 1판 인물 묘사 → 2판(얼굴을 곱게 그리게 만드는 낱말을 뺀다). 원작에 근거한 특징은 그대로 둔다.
SUBS = [
 ("a pale thoughtful face and large grey eyes", "a plain pale face with small eyes and ears that stick out a little"),
 ("grey eyes and a serious, inward face", "a plain, serious, inward face"),
 ("a ruddy face with a sly grin and a gap between his front teeth",
  "a coarse ruddy face with small sly eyes, a flat nose, a sly grin and a gap between his front teeth"),
 ("a calm, strikingly mature and still face with a clear steady gaze", "a long, calm, strangely grown-up, still face with a steady gaze"),
 ("a calm, ageless, still face with a clear steady gaze", "a long, calm, ageless, still face with a steady gaze"),
 ("a slender, lovely woman of twenty-three with dark shining bobbed hair, a bright, sad, charming face",
  "a slender woman of twenty-three with dark bobbed hair and a bright, sad, charming face"),
 ("a slender, lovely woman of twenty-three with dark shining bobbed hair", "a slender woman of twenty-three with dark bobbed hair"),
 ("a slender, lovely girl of eighteen with dark shining hair pinned up", "a slender girl of eighteen with dark hair pinned up"),
 ("an elegant, sun-tanned man of thirty-two with short, neatly trimmed dark-blond hair and a rare reassuring smile",
  "a sun-tanned man of thirty-two with short, neatly trimmed dark-blond hair and a reassuring smile"),
]
# 요즘 영화·게임 그림 쪽으로 끌고 가는 낱말
STRIP = []   # 1판의 빛·구도 표현은 사용자가 만족한 부분이라 그대로 둔다

def scenes(prefix=None):
    # prefix(그림 접두어 두 글자, 예: 'kf')를 주면 그 책의 명세 파일만 읽는다.
    # 옛 데미안·개츠비의 *_pending.json은 본 명세와 id가 겹친다 → 같은 id는 본 명세(pending 아닌 파일)가 이기고 멈추지 않는다(12-11).
    rows, src = {}, {}
    files = sorted(glob.glob(os.path.join(SPEC, '*.json')), key=lambda f: ('_pending' not in f, f))
    for f in files:
        if prefix and not os.path.basename(f).startswith(prefix) and os.path.basename(f) != 'extra_scenes.json':
            continue
        d = json.load(open(f, encoding='utf-8'))
        if isinstance(d, dict): d = d.get('pending', [])
        extra = os.path.basename(f) == 'extra_scenes.json'
        for x in d:
            sc = (x.get('scene') or x.get('prompt') or '').strip()
            if len(sc) < 40 or sc.startswith('(Existing picture'):
                continue
            pend = '_pending' in os.path.basename(f)
            if x['id'] in rows and not extra and not pend and '_pending' not in src[x['id']]:
                print(f"경고: 중복 id {x['id']} ({src[x['id']]} → {os.path.basename(f)}, 뒤의 것을 씀)", file=sys.stderr)
            src[x['id']] = os.path.basename(f)
            rows[x['id']] = {k: x[k] for k in ('id', 'at', 'to', 'alt', 'tr') if k in x} | {
                'cover': bool(x.get('cover')), 'fx1': x.get('fx', ''), 'scene': clean(sc)}
    return [rows[k] for k in sorted(rows)]

def clean(sc):
    sc = re.sub(r'^Scene:\s*', '', sc)
    for a, b in SUBS: sc = sc.replace(a, b)
    for a, b in STRIP: sc = re.sub(a, b, sc)
    return re.sub(r'  +', ' ', sc).strip()

# 그림 접두어 → styles-v2.json의 책 열쇠(새 책을 넣으면 여기에도 한 줄)
PREFIX = {'dm': 'demian', 'gb': 'gatsby', 'sd': 'siddhartha', 'nn': 'ningen', 'c1': 'crime', 'c2': 'crime', 'om': 'oldman',
          'ne': 'n1984', 'af': 'animal', 'hf': 'huck', 'kf': 'kafka', 'hm': 'hamlet', 'ip': 'iphigenie', 'dc': 'commedia',
          'tm': 'mann', 'wt': 'werther', 'f1': 'faust', 'f2': 'faust', 'pg': 'goriot', 'wm': 'wmeister', 'w2': 'wmeister', 'p1': 'parma', 'p2': 'parma', 'am': 'american',
          'cw': 'callwild', 'hd': 'heart', 'nh': 'hawthorne', 'pa': 'portrait'}

def prompt(row, variant=None):
    st = json.load(open(os.path.join(ROOT, 'styles-v2.json'), encoding='utf-8'))
    pre = row['id'][:2]
    book = PREFIX.get(pre)
    if not book or book not in st:
        sys.exit(f"make_prompts: 접두어 '{pre}'의 화풍이 없음 — PREFIX(make_prompts.py)와 styles-v2.json에 책을 더할 것")
    variant = variant or st[book].get('_use') or 'F'   # 책마다 고른 화풍(styles-v2.json의 _use), 없으면 F
    if variant not in st[book]:
        sys.exit(f"make_prompts: {book}의 화풍 '{variant}'가 없음 — 견본으로 화풍을 고른 뒤 styles-v2.json {book}._use에 적을 것"
                 f" (있는 안: {', '.join(k for k in st[book] if not k.startswith('_'))})")
    return st[book][variant] + '\n\nScene: ' + row['scene']

if __name__ == '__main__':
    rows = scenes(sys.argv[1][:2] if len(sys.argv) > 1 else None)
    if len(sys.argv) > 1:
        r = next(x for x in rows if x['id'] == sys.argv[1])
        print(prompt(r, sys.argv[2] if len(sys.argv) > 2 else None))
    else:
        out = os.path.join(ROOT, 'prompts-v2.json')
        json.dump(rows, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        n = {}
        for r in rows: n[r['id'][:2]] = n.get(r['id'][:2], 0) + 1
        print(f'{out}:', ', '.join(f'{k} {v}장' for k, v in sorted(n.items())), '(표지 포함)')
        left = [w for r in rows for w in ('large grey eyes', 'lovely woman') if w in r['scene']]
        print('남은 옛 낱말:', left)
        cu = [r['id'] for r in rows if 'lose-up' in r['scene']]
        print('얼굴 근접 여부를 손으로 확인할 장면(close-up):', len(cu), ' '.join(cu))
