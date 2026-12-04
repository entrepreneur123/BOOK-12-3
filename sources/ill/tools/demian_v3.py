#!/usr/bin/env python3
"""『데미안』 3판 삽화(2026-12-04 밤 사용자 확정: 독일 낭만주의·상징주의 유화) 프롬프트와 책 적용.

  python3 sources/ill/tools/demian_v3.py prompt dm0100      → 완성 프롬프트(화풍 + 장면)
  python3 sources/ill/tools/demian_v3.py build              → sources/ill/spec3/dm*.json 을 모아 sources/demian-ill.json 으로(apply_ill.py 입력)

명세(sources/ill/spec3/dmNN.json): [{id, at, to, alt, style R|S, scene(없으면 prompts-v2.json의 장면), tr, fx, amb, live:[{k,x,y,rx,ry}], shots:{문단:[x0,y0,x1,y1]}, check}]
화풍 R = 프리드리히·케르스팅·하메르스회이(차분한 낭만주의), S = 뵈클린(꿈·상징 장면). 얼굴은 19세기 초 독일 초상처럼(윤곽선, 평평한 살빛, 약간 서툰 비례).
"""
import json, os, re, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ILL = os.path.dirname(HERE); ROOT = os.path.dirname(os.path.dirname(ILL))
COMMON_FACE = ("Faces are painted the way early-19th-century German painters such as Kersting and Runge painted them: a clear drawn contour, "
 "flat warm flesh colour with very little modelling, simple dark eyes without iris detail, eyelashes or catchlights, slightly naive proportions, "
 "plain ordinary features — never photographic lighting or anatomy, never a handsome model face, never smooth airbrushed skin. "
 "People are modest in size within their surroundings and often seen from behind, in profile or at a little distance; even in nearer views show them at least from the waist up.")
AVOID = ("Strictly avoid the look of digital illustration or AI art: no cinematic or rim lighting, no glow or haloes, no god rays, no lens blur or "
 "depth-of-field, no HDR, no saturated colour, no hyper-detail, no uniform brush texture over the whole canvas. Draw only the people, animals "
 "and things the scene names. No text, no lettering, no signature, no monogram, no frame.")
STYLE = {
 'R': ("A German Romantic oil painting on canvas, painted about 1820-1840 in the manner of Caspar David Friedrich and Georg Friedrich Kersting, "
       "with the hushed grey stillness of Vilhelm Hammershøi in interiors: thin, smooth, transparent glazes over a warm ground in a restricted earthy "
       "palette of umber, grey-green, slate, dull ochre and muted blue; the sky and anything distant are smoothly blended with soft edges and almost "
       "no visible strokes, and brushwork shows only on the nearest forms; clear atmospheric perspective, distant things pale, low in contrast and "
       "simplified; quiet, balanced composition with generous empty space; matte old varnish. " + COMMON_FACE),
 'S': ("A German Symbolist oil painting on canvas, painted about 1880-1890 in the manner of Arnold Böcklin: dreamlike, solemn and fateful; deep "
       "blue-blacks, dark olive and umber glazed in layers against areas of strange pale light; heavy, simplified forms; the sky and distance smoothly "
       "blended, brushwork only on the nearest forms; matte old varnish. " + COMMON_FACE),
}
STRIP = [(r'\b(out of focus|blurred|blurry|soft-focus)\b,?\s*', ''), (r'\bTight close two-shot\b', 'Close two-shot'),
         (r'\bClose-up portrait\b', 'Half-length view'), (r'\bclose-up\b', 'half-length view'), (r'\bcinematic\b\s*', ''), (r'\bdeep indigo\b', 'deep blue-grey'), (r'\bindigo\b', 'blue-grey')]

def v2():
    return {r['id']: r for r in json.load(open(os.path.join(ILL, 'prompts-v2.json'), encoding='utf-8'))}

def specs():
    out = []
    for f in sorted(glob.glob(os.path.join(ILL, 'spec3', 'dm[0-9][0-9].json'))):
        ch = int(os.path.basename(f)[2:4])
        for x in json.load(open(f, encoding='utf-8')): out.append(dict(x, ch=ch))
    return out

def scene_of(x, V):
    sc = x.get('scene') or V[x.get('from', x['id'])]['scene']
    for a, b in STRIP: sc = re.sub(a, b, sc)
    return sc.strip()

def prompt(i):
    V = v2(); x = next(s for s in specs() if s['id'] == i)
    return STYLE[x.get('style', 'R')] + '\n\nScene: ' + scene_of(x, V) + '\n\n' + AVOID

def build():
    from PIL import Image
    V = v2(); pics = []
    for x in specs():
        img = x.get('img') or x['id']; p = os.path.join(ROOT, 'app', 'img', img + '.webp')
        if not os.path.exists(p): print('그림 없음(건너뜀)', x['id']); continue
        w, h = Image.open(p).size
        sh = x.get('shots') or {}
        s = [ [round((v[0]+v[2])/2, 3), round((v[1]+v[3])/2, 3)] for k, v in sorted(sh.items(), key=lambda t: int(t[0])) if int(k) > x['at'] ]
        d = {'id': x['id'], 'ch': x['ch'], 'at': x['at'], 'to': x.get('to', x['at']), 'alt': x['alt'], 'tr': x.get('tr', 'fade'), 'fx': x.get('fx', ''),
             'f': x.get('f') or ([round((sh[str(x['at'])][0]+sh[str(x['at'])][2])/2, 3), round((sh[str(x['at'])][1]+sh[str(x['at'])][3])/2, 3)] if str(x['at']) in sh else [.5, .5]),
             's': s, 'live': x.get('live', []), 'w': w, 'h': h, 'uuid': '', 'scene': scene_of(x, V) if not x.get('img') else '', 'check': x.get('check', '')}
        for k in ('img', 'amb', 'shots', 'people', 'wind'):
            if k in x: d[k] = x[k]
        pics.append(d)
    done = {d['ch'] for d in pics}
    # 아직 3판으로 다시 그리지 않은 장은 2판 명세(sources/demian-ill-v2.json)를 그대로 둔다
    pics += [d for d in json.load(open(os.path.join(ROOT, 'sources', 'demian-ill-v2.json'), encoding='utf-8'))['pics'] if d['ch'] not in done]
    pics.sort(key=lambda d: (d['ch'], d['at']))
    J = {'_note': '『데미안』 3판 삽화(독일 낭만주의·상징주의 유화, sources/ill/tools/demian_v3.py). 명세는 sources/ill/spec3/.', 'partial': {}, 'pics': pics}
    json.dump(J, open(os.path.join(ROOT, 'sources', 'demian-ill.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(pics), '장')

if __name__ == '__main__':
    if sys.argv[1] == 'prompt': print(prompt(sys.argv[2]))
    elif sys.argv[1] == 'build': build()
