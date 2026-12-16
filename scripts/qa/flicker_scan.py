#!/usr/bin/env python3
"""flicker.js가 찍은 프레임에서 깜빡임을 찾는다(겉 점검). python3 scripts/qa/flicker_scan.py build/flicker/<기기>
  flash      : 화면 전체 밝기가 잠깐(0.4초 안) 크게 튀었다가 원래대로 돌아옴(흰·검은 번쩍임)
  blank-tile : 무늬가 있던 칸(화면을 6x8로 나눔)이 한 프레임 만에 평평하게 비었다가 0.5초 안에 다시 무늬가 생김
               (그림이 빠졌다 들어옴·글이 지워졌다 다시 그려짐). 글을 내리는 장면은 그림 자리만 본다.
결과는 JSON 한 줄: {"hits":[...], "n": 프레임 수}"""
import json, os, sys
import numpy as np
from PIL import Image

d = sys.argv[1]
meta = json.load(open(os.path.join(d, 'frames.json')))
F, segs, W, H = meta['frames'], meta['segs'], meta['W'], meta['H']
# 화면 송출 프레임은 가끔 찍힌 순서와 다르게 도착한다(12-16: 464번이 463번보다 50ms 먼저 찍혔는데 뒤에 옴 → 없는 번쩍임으로 잡힘).
# 찍힌 시각(metadata.timestamp) 순으로 세운 뒤에 본다. 같은 시각이면 도착한 순서 그대로.
F = sorted(F, key=lambda f: f['t'])
GX, GY = 6, 8
lum, tstd, ts = [], [], []
for f in F:
    im = np.asarray(Image.open(os.path.join(d, f['f'])).convert('L').resize((W // 4, H // 4)), dtype=np.float32)
    lum.append(float(im.mean()))
    h, w = im.shape
    tstd.append([[float(im[y * h // GY:(y + 1) * h // GY, x * w // GX:(x + 1) * w // GX].std()) for x in range(GX)] for y in range(GY)])
    ts.append(f['t'])
lum, tstd, ts = np.array(lum), np.array(tstd), np.array(ts)
n = len(F)


def seg_of(t):
    for s in segs:
        if s['t0'] <= t <= s['t1']:
            return s
    return None


hits, last = [], {}
for i in range(1, n - 1):
    s = seg_of(ts[i])
    if not s:
        continue
    for k in range(1, 6):
        a, c = i - k, i + k
        if a < 0 or c >= n or seg_of(ts[a]) is not s or seg_of(ts[c]) is not s:
            continue
        span = ts[c] - ts[a]
        # flash
        if span <= 400 and abs(lum[a] - lum[c]) < 12 and min(abs(lum[i] - lum[a]), abs(lum[i] - lum[c])) > 35:
            if last.get('flash', -9) < i - 1:
                hits.append({'k': 'flash', 'i': i, 'f': F[i]['f'], 't': ts[i], 'dL': round(float(lum[i] - lum[a]), 1), 'ms': round(span)})
            last['flash'] = i
# blank-tile: 칸마다 ‘평평한 프레임이 이어진 구간’을 찾아, 한 프레임 만에 무늬가 사라졌고(서서히 어두워지는 의도된 전환은 아님)
# 0.5초 안에 다시 무늬가 생기면 깜빡임. 글을 내리는 장면은 그림 자리만 본다.
for y in range(GY):
    for x in range(GX):
        i = 1
        while i < n - 1:
            if tstd[i, y, x] < 2.5 and tstd[i - 1, y, x] > 8:
                e = i
                while e + 1 < n and tstd[e + 1, y, x] < 2.5:
                    e += 1
                s0 = seg_of(ts[i])
                if e + 1 < n and tstd[e + 1, y, x] > 8 and ts[e + 1] - ts[i - 1] <= 500 and s0 and seg_of(ts[e + 1]) is s0:
                    r = s0.get('region') if s0.get('scroll') else None
                    if not r or (r[0] <= (x + .5) / GX <= r[2] and r[1] <= (y + .5) / GY <= r[3]):
                        hits.append({'k': 'blank-tile', 'i': i, 'f': F[i]['f'], 't': ts[i], 'tile': [x, y], 'ms': round(ts[e + 1] - ts[i - 1])})
                i = e + 1
            else:
                i += 1
hits.sort(key=lambda h: (h['i'], h['k']))
# 같은 프레임의 칸은 하나로 묶는다
out = []
for h in hits:
    if out and out[-1]['k'] == h['k'] == 'blank-tile' and out[-1]['i'] == h['i']:
        if 'tile' in out[-1]:
            out[-1]['tiles'] = [out[-1].pop('tile')]
        out[-1]['tiles'].append(h['tile'])
        continue
    out.append(h)
print(json.dumps({'hits': out, 'n': n}))
