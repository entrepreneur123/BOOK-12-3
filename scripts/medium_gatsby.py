#!/usr/bin/env python3
"""개츠비 삽화를 '옛 서양 유화'(사전트·휘슬러 시대의 캔버스 유화)의 물성으로 마무리한다. 흐림으로 덮지 않는다.

  python3 scripts/medium_gatsby.py <in> <out.webp> [--faces yunet.onnx] [--mode A|B] [--width 1280]

순서
 1. 붓질 방향: 그림의 결(구조 텐서)을 따라 짧은 붓 자국을 다시 얹는다(simplify_faces.strokes). 밑그림을 일부 되살려 형태는 지킨다.
 2. 얼굴(선택 --faces): 원본 얼굴에서 가는 선·반짝임만 지우고 명암을 3~4단 면으로 뭉친다(사전트식 명암 덩어리). 흐리지 않는다.
 3. 강모(붓털) 자국: 붓 방향으로 늘인 잡음을 밝기에 아주 옅게.
 4. 캔버스 결: 날실·씨실 무늬. 물감이 얇은 어두운 곳에서 더 드러난다(B 토널리즘은 더 강하게).
 5. 바랜 바니시: 푸른빛을 조금 빼고 따뜻한 호박색, 가장 검은 곳을 살짝 들어 올림, 하이라이트는 크림색으로.
 6. 아주 옅은 균열(크라클뤼르)과 가장자리 어두움.
같은 입력이면 결과가 늘 같다(난수 씨앗 고정).
"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from simplify_faces import strokes, detect

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--faces', default=''); ap.add_argument('--mode', default='A')
ap.add_argument('--width', type=int, default=1280)
a = ap.parse_args()
B = a.mode.upper() == 'B'
rng = np.random.default_rng(11)

im = cv2.imread(a.src, cv2.IMREAD_COLOR)
h0, w0 = im.shape[:2]
W = a.width; H = round(h0 * W / w0)
im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
src = im.astype(np.float32)

# 1. 붓질 다시 얹기
base = cv2.bilateralFilter(im, 7, 28, 5).astype(np.float32)
canvas = cv2.GaussianBlur(base, (0, 0), 6)
mask = np.ones((H, W), np.float32)
radii = (5.0, 2.6, 1.4) if not B else (6.0, 3.2, 1.8)
for i, r in enumerate(radii):
    ref = cv2.GaussianBlur(base, (0, 0), max(.6, r * .5))
    strokes(canvas, ref, r, rng, mask, (12, 9, 7)[i], 3, int(2 * (9, 7, 5)[i]), jit=.03)
mix = .5 if not B else .38                                       # A(사전트)는 또렷한 붓 끝을 더 남긴다
out = canvas * (1 - mix) + src * mix

# 2. 얼굴을 명암 면으로
if a.faces:
    for (x, y, fw, fh) in detect(im, a.faces, .5):
        x0, y0 = max(0, int(x - fw * .15)), max(0, int(y - fh * .2))
        x1, y1 = min(W, int(x + fw * 1.15)), min(H, int(y + fh * 1.15))
        if x1 - x0 < 8 or y1 - y0 < 8: continue
        crop = src[y0:y1, x0:x1]
        flat = cv2.morphologyEx(crop, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
        flat = cv2.bilateralFilter(flat.astype(np.uint8), 9, 40, 9).astype(np.float32)
        lab = cv2.cvtColor(flat.astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)
        L = lab[..., 0]; lo, hi = np.percentile(L, 5), np.percentile(L, 95)
        q = np.clip((L - lo) / max(1, hi - lo), 0, 1)
        q = np.round(q * 3) / 3                                     # 명암 4단
        lab[..., 0] = lo + q * (hi - lo) * .92 + L * .08
        planes = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
        planes = cv2.GaussianBlur(planes, (0, 0), .8)               # 계단 테두리만 살짝 다듬기(흐림 아님)
        m = np.zeros((y1 - y0, x1 - x0), np.float32)
        cv2.ellipse(m, ((x1 - x0) // 2, (y1 - y0) // 2), (int((x1 - x0) * .42), int((y1 - y0) * .46)), 0, 0, 360, 1, -1)
        m = cv2.GaussianBlur(m, (0, 0), max(2, fw * .08))[..., None] * .8
        out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - m) + planes * m

# 결 방향(구조 텐서)
g = cv2.cvtColor(np.clip(out, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32)
gx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3)
jxx = cv2.GaussianBlur(gx * gx, (0, 0), 6); jyy = cv2.GaussianBlur(gy * gy, (0, 0), 6); jxy = cv2.GaussianBlur(gx * gy, (0, 0), 6)
ang = .5 * np.arctan2(2 * jxy, jxx - jyy) + np.pi / 2              # 결을 따라가는 방향

# 3. 강모 자국: 8방향으로 늘인 잡음 중 그 자리 방향의 것을 고름
noise = rng.standard_normal((H, W)).astype(np.float32)
bins = 8; bri = np.zeros((H, W), np.float32)
idx = ((ang % np.pi) / np.pi * bins).astype(int) % bins
for k in range(bins):
    t = k * np.pi / bins; L = 13
    ker = np.zeros((L, L), np.float32)
    c = L // 2; dx, dy = np.cos(t), np.sin(t)
    for s in np.linspace(-c, c, 3 * L):
        ker[int(round(c + s * dy)), int(round(c + s * dx))] = 1
    ker /= ker.sum()
    bri[idx == k] = cv2.filter2D(noise, -1, ker)[idx == k]
bri /= (bri.std() + 1e-6)
out *= (1 + bri[..., None] * (.022 if not B else .015))

# 4. 캔버스 결
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
per = 3.1
weave = (np.sin(xx * 2 * np.pi / per + np.sin(yy * .05) * .6) * np.sin(yy * 2 * np.pi / per) )
weave += rng.standard_normal((H, W)).astype(np.float32) * .35
weave = cv2.GaussianBlur(weave, (0, 0), .6)
thin = 1 - np.clip(g / 255, 0, 1) * .6                               # 어두운(얇은) 곳에서 더
out *= (1 + weave[..., None] * thin[..., None] * (.022 if not B else .04))

# 5. 바랜 바니시
o = np.clip(out, 0, 255) / 255
o = .035 + o * .955                                                  # 가장 검은 곳을 조금 들어 올림
hsv = cv2.cvtColor((o * 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] *= (.86 if not B else .8)
o = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
o = o * np.array([.90, .975, 1.02], np.float32)                      # BGR: 푸른빛을 빼고 호박색
hl = np.clip((o.mean(2, keepdims=True) - .75) / .25, 0, 1)
o = o * (1 - hl * .08) + np.array([.80, .90, .95], np.float32) * hl * .08   # 하이라이트는 크림색

# 6. 균열과 가장자리
cr = np.zeros((H, W), np.uint8)
pts = rng.uniform([0, 0], [W, H], (int(W * H / 2600), 2)).astype(np.float32)
sub = cv2.Subdiv2D((0, 0, W, H))
for p in pts: sub.insert((float(min(W - 1, p[0])), float(min(H - 1, p[1]))))
facets, _ = sub.getVoronoiFacetList([])
for f in facets:
    f = f.astype(np.int32)
    for i in range(len(f)):
        if rng.random() < .55: cv2.line(cr, tuple(f[i]), tuple(f[(i + 1) % len(f)]), 255, 1, cv2.LINE_AA)
crf = cr.astype(np.float32) / 255
crf *= cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), 18) > .45
o *= (1 - crf[..., None] * .045)
vx = (xx / W - .5) * 2; vy = (yy / H - .5) * 2
vig = 1 - np.clip((vx ** 2 * .8 + vy ** 2) - .35, 0, 1) * .22
o *= vig[..., None]

# 7. 아주 어두운 밤 그림은 폰의 작은 그림 띠에서 형체가 보이게 어둠만 조금 들어 올린다(평균 밝기 40/255 미만일 때)
mL = float(o.mean())
if mL < 40 / 255:
    gma = np.log(42 / 255) / np.log(max(mL, 1e-3))
    o = np.clip(o, 1e-4, 1) ** gma
cv2.imwrite(a.dst, np.clip(o * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
print(os.path.basename(a.dst), W, H)
