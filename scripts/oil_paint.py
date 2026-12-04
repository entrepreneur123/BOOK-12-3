#!/usr/bin/env python3
"""삽화를 19세기 사실주의 유화(레핀·예임스·푸키레프 쪽) 느낌으로 다시 칠한다.

펜선을 지우고, 잔 묘사를 붓 면으로 뭉치고, 바니시가 앉은 듯 차분하고 따뜻한 색조를 입힌다.
얼굴은 한 번 더 부드럽게 흐려(스푸마토) 이목구비를 또렷한 선 대신 명암 덩어리로만 남긴다.

  python3 scripts/oil_paint.py <in.webp> <out.webp> [--faces yunet.onnx] [--detect <얼굴을 찾을 원본>] [--face .02]
  (--faces 를 주면 YuNet으로 얼굴을 찾아 흐린다. --detect 는 얼굴 검출에 쓸 그림: 손대지 않은 원본이 더 잘 잡힌다.)
같은 입력이면 결과가 늘 같다.
"""
import sys, argparse, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from simplify_faces import strokes, detect
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--radii', default='7,3.5,1.8,1.1'); ap.add_argument('--mix', type=float, default=.38)   # 붓질 위에 매끈한 밑그림을 얼마나 되살릴지
ap.add_argument('--sat', type=float, default=.88); ap.add_argument('--warm', type=float, default=.06); ap.add_argument('--dark', type=float, default=.10)
ap.add_argument('--faces', default=''); ap.add_argument('--detect', default=''); ap.add_argument('--face', type=float, default=.02)  # 얼굴 흐림은 쓰지 않는 쪽으로 정함: 얼굴은 face_planes.py; ap.add_argument('--min', type=int, default=14)
a = ap.parse_args()
im = cv2.imread(a.src, cv2.IMREAD_COLOR); h, w = im.shape[:2]
rng = np.random.default_rng(7)
cl = cv2.morphologyEx(im, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
base = cv2.addWeighted(im, .2, cl, .8, 0)
for _ in range(2): base = cv2.bilateralFilter(base, 9, 34, 6)
base = base.astype(np.float32)
canvas = cv2.GaussianBlur(base, (0, 0), 12)
mask = np.ones((h, w), np.float32)
for i, r in enumerate(float(v) for v in a.radii.split(',')):
    ref = cv2.GaussianBlur(base, (0, 0), max(.6, r * .5))
    strokes(canvas, ref, r, rng, mask, (15, 11, 8, 6)[min(i, 3)], 3, int(2.0 * (9, 8, 6, 5)[min(i, 3)]), jit=.035)
    canvas = cv2.GaussianBlur(canvas, (0, 0), max(.5, r * .22))            # 붓 자국 가장자리를 녹임(매끈한 유화)
canvas = canvas * (1 - a.mix) + cv2.GaussianBlur(base, (0, 0), .9) * a.mix
# 색조: 채도를 조금 빼고, 어두운 곳을 깊게, 누런 바니시
hsv = cv2.cvtColor(np.clip(canvas, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] *= a.sat
c = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
lum = float(c.mean()); c = c ** (1 + a.dark * min(1.0, max(0.0, (lum - .22) / .2)))   # 이미 어두운 그림은 더 누르지 않는다
#                                                     # 중간·어두운 톤을 살짝 눌러 깊이감
c *= np.array([1 - a.warm * 1.6, 1 - a.warm * .35, 1.0], np.float32)         # 파랑을 덜어 따뜻하게(BGR)
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
if a.faces:                                                                   # 얼굴: 부드럽게 흐림(이목구비는 명암 덩어리로만)
    boxes = detect(cv2.imread(a.detect, cv2.IMREAD_COLOR) if a.detect else im, a.faces)
    for (x, y, bw, bh) in boxes:
        m = max(bw, bh)
        if m < a.min: continue
        sig = max(1.0, a.face * m)
        blur = cv2.GaussianBlur(c, (0, 0), sig)
        blur = blur * .8 + cv2.GaussianBlur(c, (0, 0), sig * .45) * .2          # 윤곽은 아주 조금 남긴다
        r = ((xx - (x + bw / 2)) / (bw * .66)) ** 2 + ((yy - (y + bh * .5)) / (bh * .74)) ** 2
        k = cv2.GaussianBlur(np.clip((1.0 - r) / .45, 0, 1), (0, 0), max(1.0, .06 * m))[..., None]
        c = c * (1 - k) + blur * k
    print(os.path.basename(a.src), len(boxes))
vig = ((xx / w - .5) ** 2 + (yy / h - .5) ** 2) ** .5
c *= (1 - .14 * np.clip((vig - .42) / .3, 0, 1) ** 1.5)[..., None]          # 가장자리가 가라앉음
weave = (np.sin(xx * 2.2) * np.sin(yy * 2.2)) * .5 + cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .7)
c *= (1 + weave * .012)[..., None]                                           # 캔버스 결
cv2.imwrite(a.dst, np.clip(c * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90] if a.dst.endswith('.webp') else [cv2.IMWRITE_JPEG_QUALITY, 92])
