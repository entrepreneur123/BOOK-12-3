#!/usr/bin/env python3
"""『동물농장』 삽화를 1880년대 영국 그림책(펜 그림 + 몇 장의 색 목판으로 찍은 평평한 색) '인쇄'로 다시 찍는다.
흐림으로 덮지 않는다. 무료 도구(OpenCV·NumPy)만.

  python3 scripts/medium_animal.py <in> <out.webp> [--plates 9] [--keep .3] [--seed 5]

순서(펜 그림을 색판 몇 장으로 찍던 공정을 흉내):
 ① 밑그림 단순화: 양방향 필터 + 평균 이동으로 잔 묘사(털 한 올, 풀 한 포기)를 덜어 낸다.
 ② 색판 나누기: Lab k-평균으로 판 색 몇 개 → 판 색을 그 시대 그림책의 차분한 잉크 몇 가지(벽돌빛 빨강·세이지 초록·황토·회청·따뜻한 회색)
    쪽으로 당기고 조금 밝힌다(옅은 색 면). 작은 조각은 이웃 판에 합친다.
 ③ 색 면을 판마다 고르게(평평하게) 칠하고, 밑그림은 --keep 만큼만 되살린다.
 ④ 갈색 펜 선: 원본 명도의 경계(차이 가우시안)를 가는 갈색 잉크 선으로. 색판은 펜 판에서 1~2px 어긋나게 찍는다.
 ⑤ 종이: 아주 밝은 곳은 크림색 종이 빛 그대로, 종이 섬유 결을 곱한다. 서명·글자·테두리는 넣지 않는다.
같은 입력·같은 seed면 결과가 늘 같다.
"""
import argparse
import numpy as np, cv2

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--plates', type=int, default=9)
ap.add_argument('--keep', type=float, default=.3)      # 밑그림(단순화한 원본)을 얼마나 되살릴지
ap.add_argument('--snap', type=float, default=.45)     # 판 색을 그 시대 잉크 쪽으로 당기는 정도
ap.add_argument('--line', type=float, default=.8)      # 펜 선 짙기
ap.add_argument('--seed', type=int, default=5)
ap.add_argument('--width', type=int, default=1280)
ap.add_argument('--q', type=int, default=80)
a = ap.parse_args()
rng = np.random.default_rng(a.seed); cv2.setRNGSeed(a.seed)

im = cv2.imread(a.src, cv2.IMREAD_COLOR)
h0, w0 = im.shape[:2]
im = cv2.resize(im, (a.width, round(h0 * a.width / w0)), interpolation=cv2.INTER_AREA)
h, w = im.shape[:2]; N = h * w

# ① 밑그림 단순화
base = im
for _ in range(2): base = cv2.bilateralFilter(base, 7, 28, 7)
base = cv2.pyrMeanShiftFiltering(base, 5, 16, maxLevel=1)

# ② 색판
INKS = np.array([  # BGR: 크림 종이, 세이지 초록, 황토, 벽돌빛 빨강, 회청, 따뜻한 회색, 짙은 밤색, 연분홍(돼지 살빛)
    [206, 228, 240], [120, 160, 140], [80, 160, 205], [70, 90, 170], [150, 130, 105], [140, 150, 160], [50, 70, 100], [170, 180, 225]], np.float32)
lab = cv2.cvtColor(base, cv2.COLOR_BGR2LAB).reshape(-1, 3).astype(np.float32)
sub = lab[rng.choice(N, min(N, 80000), replace=False)]
_, _, cen = cv2.kmeans(sub, a.plates, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 50, .3), 3, cv2.KMEANS_PP_CENTERS)
lbl = ((lab[:, None, :] - cen[None]) ** 2).sum(-1).argmin(1).reshape(h, w).astype(np.uint8)
lbl = cv2.medianBlur(lbl, 5)
inkLab = cv2.cvtColor(INKS[None].astype(np.uint8), cv2.COLOR_BGR2LAB)[0].astype(np.float32)
plate = np.zeros((a.plates, 3), np.float32)
for k in range(a.plates):
    c = cen[k].copy()
    j = ((inkLab[:, 1:] - c[1:]) ** 2).sum(1).argmin()          # 색상(a,b)이 가장 가까운 잉크
    c[1:] = c[1:] * (1 - a.snap) + inkLab[j, 1:] * a.snap
    c[1:] = 128 + (c[1:] - 128) * .85                            # 채도 조금 낮춤
    c[0] = min(250, c[0] * .9 + 255 * .1)                        # 조금 밝게(옅은 색 면)
    plate[k] = c
flat = cv2.cvtColor(plate[lbl].astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)

# ③ 평평한 색 면 + 밑그림 조금
col = flat * (1 - a.keep) + base.astype(np.float32) * a.keep
dx, dy = int(rng.integers(1, 3)), int(rng.integers(0, 2))      # 색판 어긋남
col = np.roll(col, (dy, dx), (0, 1))

# ④ 갈색 펜 선
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
dog = cv2.GaussianBlur(g, (0, 0), 1.0) - cv2.GaussianBlur(g, (0, 0), 2.2)
ink = np.clip((-dog - 2.5) / 9.0, 0, 1)                          # 어두운 쪽 경계만
ink = np.maximum(ink, np.clip((70 - g) / 70, 0, 1) * .55)        # 아주 어두운 곳은 펜 덧칠
ink = cv2.GaussianBlur(ink, (0, 0), .6) * a.line
INKC = np.array([38, 52, 74], np.float32)                        # 갈색 잉크(BGR)
out = col * (1 - ink[..., None]) + INKC * ink[..., None]

# ⑤ 종이
paper = np.array([206, 228, 240], np.float32)
light = np.clip((cv2.cvtColor(col.astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) - 205) / 35, 0, 1)
out = out * (1 - light[..., None]) + paper * light[..., None]
fib = rng.normal(0, 1, (h, w)).astype(np.float32)
fib = cv2.GaussianBlur(fib, (0, 0), 1.2) * 5 + cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 14) * 7
out = np.clip(out + fib[..., None], 0, 255).astype(np.uint8)
cv2.imwrite(a.dst, out, [cv2.IMWRITE_WEBP_QUALITY, a.q])
print(a.dst, out.shape[1], out.shape[0])
