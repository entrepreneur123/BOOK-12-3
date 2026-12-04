#!/usr/bin/env python3
"""『인간 실격』 삽화를 다이쇼·쇼와 초기 판화·채색 삽화의 '매체'처럼 다시 찍는다(흐림으로 덮지 않음).

  python3 scripts/medium_ningen.py <in> <out.webp> [--mode hanga|yumeji] [--k 18] [--seed 7]

hanga(신판화 다색 목판): ① 색 면 평탄화(평균 이동 + Lab k-평균으로 색 수를 줄임, 넓은 면에는 부드러운 그러데이션을
  조금 되살려 보카시처럼) ② 키블록 먹선(색 면의 경계와 원본의 어두운 선에서 뽑은 가늘고 굵기가 고르지 않은 선)
  ③ 판 어긋남(색 판을 먹선 판보다 1~2px 옮김) ④ 바랜 안료(채도를 낮추고 검정은 먹 회색, 흰색은 화지 빛깔)
  ⑤ 화지 섬유 결과 바렌 자국(종이 섬유 무늬·얼룩을 곱하기로 얹음).
yumeji(유메지풍 채색 삽화): 평탄화는 약하게, 먹선은 부드럽게, 색은 엷은 물감처럼 종이에 배어든 느낌(가장자리 번짐).
같은 입력·같은 seed면 결과가 늘 같다. 무료 도구(OpenCV·NumPy)만 쓴다.
"""
import argparse
import numpy as np, cv2

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--mode', default='hanga', choices=['hanga', 'yumeji'])
ap.add_argument('--k', type=int, default=0); ap.add_argument('--seed', type=int, default=7)
ap.add_argument('--width', type=int, default=1280)
a = ap.parse_args()
rng = np.random.default_rng(a.seed)
H = a.mode == 'hanga'

im = cv2.imread(a.src, cv2.IMREAD_COLOR)
h0, w0 = im.shape[:2]; s = a.width / w0
im = cv2.resize(im, (a.width, round(h0 * s)), interpolation=cv2.INTER_AREA)
h, w = im.shape[:2]

# ① 색 면 평탄화: 잔 무늬만 걷어 내고(평균 이동) 원본의 선·형태는 그대로 둔다.
#    k-평균으로 색 수를 확 줄이면 '컷아웃 필터'처럼 보여 오히려 디지털 티가 난다(시험해 보고 버림) → --k 를 줄 때만.
ms = cv2.pyrMeanShiftFiltering(im, 7 if H else 4, 22 if H else 12, maxLevel=1).astype(np.float32)
col = ms * (.85 if H else .6) + im.astype(np.float32) * (.15 if H else .4)
if a.k:
    lab = cv2.cvtColor(np.clip(col, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).reshape(-1, 3).astype(np.float32)
    sub = lab[rng.choice(len(lab), min(len(lab), 60000), replace=False)]
    cv2.setRNGSeed(a.seed)
    _, _, cen = cv2.kmeans(sub, a.k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 40, .5), 3, cv2.KMEANS_PP_CENTERS)
    lbl = ((lab[:, None, :] - cen[None]) ** 2).sum(-1).argmin(1).reshape(h, w)
    q = cv2.cvtColor(cen[lbl].astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
    col = col * .5 + q * .5

# ④ 바랜 안료 ----------------------------------------------------------------
hsv = cv2.cvtColor(np.clip(col, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] *= .9 if H else .8
col = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
paper = np.array([.80, .89, .93], np.float32) if H else np.array([.74, .86, .92], np.float32)   # BGR: 화지 빛깔
sumi = np.array([.16, .17, .19], np.float32)
col = np.maximum(col, sumi * .9)                                      # 검정은 먹 회색까지만
col = col * (1 - .10 * col.mean(-1, keepdims=True)) + paper * .10 * col.mean(-1, keepdims=True)   # 밝은 곳만 화지 빛깔로

# ③ 판 어긋남: 색 판을 살짝 옮긴다
dx, dy = (2, 1) if H else (1, 1)
col = np.roll(col, (dy, dx), (0, 1))

# ② 키블록 먹선: 원본의 어두운 윤곽선을 먹 한 가지 색으로 다시 찍는다(부스러기 점은 버림)
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
dog = cv2.GaussianBlur(g, (0, 0), .9) - cv2.GaussianBlur(g, (0, 0), 2.4)
line = (dog < -(11 if H else 14)).astype(np.uint8)
n, cc, st, _ = cv2.connectedComponentsWithStats(line, 8)
line = np.isin(cc, np.where(st[:, cv2.CC_STAT_AREA] >= 24)[0][1:]).astype(np.float32)
# 칼로 판 선처럼 굵기를 고르지 않게: 낮은 주파수 노이즈로 일부만 굵힌다
wob = cv2.GaussianBlur(rng.random((h, w)).astype(np.float32), (0, 0), 6)
wob = (wob - wob.min()) / (np.ptp(wob) + 1e-6)
thick = cv2.dilate(line, np.ones((2, 2), np.uint8))
line = np.where(wob > .55, thick, line)
line = cv2.GaussianBlur(line, (0, 0), .5 if H else .8) * (.55 if H else .45)
ink = np.array([.13, .13, .15], np.float32)
out = col * (1 - line[..., None]) + ink * line[..., None]

# ⑤ 화지 섬유 결·바렌 자국 ------------------------------------------------------
fib = np.zeros((h, w), np.float32)
for _ in range(int(w * h / 900)):                                   # 가는 종이 섬유
    x, y = rng.integers(0, w), rng.integers(0, h); L = rng.integers(6, 26); t = rng.random() * np.pi
    x2, y2 = int(x + L * np.cos(t)), int(y + L * np.sin(t))
    cv2.line(fib, (int(x), int(y)), (x2, y2), float(rng.uniform(.4, 1)), 1, cv2.LINE_AA)
fib = cv2.GaussianBlur(fib, (0, 0), .6)
mott = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 22); mott /= np.abs(mott).max() + 1e-6
grain = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .8)
baren = cv2.GaussianBlur(rng.normal(0, 1, (h, 1)).astype(np.float32), (0, 0), 1.5) * np.ones((1, w), np.float32) if H else 0
tone = 1 + .035 * mott + .022 * grain + (.012 * baren if H else 0) - .05 * fib
out = out * tone[..., None] + .03 * fib[..., None] * paper
if not H:                                                           # 엷은 물감이 종이에 배어든 가장자리
    bleed = cv2.GaussianBlur(out, (0, 0), 1.6); out = out * .8 + bleed * .2
cv2.imwrite(a.dst, np.clip(out * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
print(a.dst, w, h)
