#!/usr/bin/env python3
"""apply_ill.py의 JSON 형식 책 판: 책 파일이 `window.BOOK = {...JSON...};`(키에 따옴표, 들여쓰기 1칸)로 된 책에
   sources/<책>-ill.json의 그림을 장마다 `pics`·`img`로 넣는다(그림 한 장을 만드는 규칙은 apply_ill.pic()을 그대로 씀).
   python3 scripts/apply_ill_json.py app/book-<id>.js sources/<id>-ill.json [sources/<id>-people.json]
   먼저 원래 파일을 그대로 다시 써 보아 바이트가 같은지 확인하고(형식이 다르면 멈춤), 바뀐 장만 고친다."""
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import apply_ill


def js_obj(s):
    """apply_ill.pic()이 만든 JS 객체 글자를 node로 읽어 dict로."""
    r = subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify(eval("(" + require("fs").readFileSync(0, "utf8") + ")")))'],
                       input=s, capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def load_rows(spec, people):
    J = json.load(open(spec, encoding='utf-8'))
    people = people or spec.replace('-ill.json', '-people.json')
    if os.path.exists(people): apply_ill.PEOPLE.update(json.load(open(people, encoding='utf-8'))['pics'])
    by = {}
    for x in sorted(J['pics'], key=lambda x: (x['ch'], x['at'])):
        if x.get('off'): sys.exit('off(쉬는 그림)는 이 판에서 아직 다루지 않음: ' + x['id'])
        by.setdefault(x['ch'], []).append(x)
    return by


def js_literal(t, book, spec, people):
    """키에 따옴표가 없는 JS 형식 책(장마다 `{t:"…",`로 시작하는 줄): 장 머리 줄의 `{` 바로 뒤에 `pics:[…],img:"…",`를 끼운다
    (그 장에 이미 pics가 있으면 멈춤 — 손으로 확인). 나머지 글자는 건드리지 않는다."""
    by = load_rows(spec, people)
    L = t.split('\n'); i0 = next(i for i, l in enumerate(L) if l.startswith('ch:['))
    heads = [i for i, l in enumerate(L) if i > i0 and re.match(r'^\{t:"', l)]
    n = 0
    for k, P in by.items():
        i = heads[k - 1]; end = heads[k] if k < len(heads) else len(L)
        if any(re.search(r'\bpics:\[', l) for l in L[i:end]): sys.exit(f'{k}장에 이미 pics가 있음 — 손으로 확인')
        assert P[0]['at'] == 0, (k, '첫 그림은 문단 0부터')
        objs = js_obj('[' + ','.join(apply_ill.pic(x).strip() for x in P) + ']')
        ins = 'pics:' + json.dumps(objs, ensure_ascii=False, separators=(',', ':')) + ',img:' + json.dumps(objs[0]['img']) + ','
        L[i] = '{' + ins + L[i][1:]; n += len(P)
    open(book, 'w', encoding='utf-8').write('\n'.join(L))
    print(f'{book}: {n}장을 {len(by)}개 장에 넣음(JS 형식)')


def main(book, spec, people=None):
    t = open(book, encoding='utf-8').read()
    m = re.search(r'^window\.BOOK = (\{.*?\n\});\n', t, re.S | re.M)
    if not m: sys.exit('window.BOOK = {...}; 를 찾지 못함')
    try: B = json.loads(m.group(1))
    except json.JSONDecodeError: return js_literal(t, book, spec, people)
    if json.dumps(B, ensure_ascii=False, indent=1) != m.group(1): sys.exit('JSON 형식이 들여쓰기 1칸 그대로가 아님 — 손으로 확인할 것')
    J = json.load(open(spec, encoding='utf-8'))
    people = people or spec.replace('-ill.json', '-people.json')
    if os.path.exists(people): apply_ill.PEOPLE.update(json.load(open(people, encoding='utf-8'))['pics'])
    by = {}
    for x in sorted(J['pics'], key=lambda x: (x['ch'], x['at'])):
        if x.get('off'): sys.exit('off(쉬는 그림)는 이 판에서 아직 다루지 않음: ' + x['id'])
        by.setdefault(x['ch'], []).append(x)
    rows = [(k, x) for k, P in by.items() for x in P]
    objs = js_obj('[' + ','.join(apply_ill.pic(x).strip() for _, x in rows) + ']')
    n = 0
    for (k, x), o in zip(rows, objs):
        c = B['ch'][k - 1]
        if x is by[k][0]:
            assert x['at'] == 0, (k, '첫 그림은 문단 0부터')
            c['pics'] = []; c['img'] = o['img']
        c['pics'].append(o); n += 1
    out = t[:m.start(1)] + json.dumps(B, ensure_ascii=False, indent=1) + t[m.end(1):]
    open(book, 'w', encoding='utf-8').write(out)
    print(f'{book}: {n}장을 {len(by)}개 장에 넣음')


if __name__ == '__main__':
    main(*sys.argv[1:4])
