#!/usr/bin/env python3
"""『1984』 삽화를 1930년대 영국 컬러 리놀륨판화(그로스베너 학파) '인쇄'로 다시 찍는다. 흐림으로 덮지 않는다. OpenCV·NumPy만.

  python3 scripts/medium_n1984.py <in> <out.webp> [--plates 6] [--keep .18] [--seed 7]

순서(실제 리놀륨판 공정을 흉내):
 ① 밑그림 단순화: 양방향 필터 + 평균 이동 + 중앙값으로 잔 묘사를 지운다(리놀륨 칼로는 작은 점을 팔 수 없음).
 ② 색판 나누기: Lab k-평균으로 판 색 5~7개 → 너무 작은 조각은 이웃 판에 합친다.
 ③ 판 색: 생성 그림의 색을 그대로 두지 않고 그 시대 판화 잉크(먹·벽돌 빨강·회청·돌빛·황토)에 가깝게 당긴다.
 ④ 잉크 묻은 자국: 판마다 롤러 방향의 고르지 않은 잉크(종이가 비치는 얼룩)와 굵은 칼자국(평행한 흰 줄)을 낸다.
 ⑤ 찍기: 밝은 판부터 어두운 판 순서로 겹쳐 찍고, 판마다 1~3px 어긋나게(판 맞춤 어긋남).
 ⑥ 종이: 미색 얇은 화지와 섬유 결. 서명·글자·여백은 넣지 않는다.
같은 입력·같은 seed면 결과가 늘 같다.
"""
import argparse
import numpy as np, cv2

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--plates', type=int, default=12)
ap.add_argument('--keep', type=float, default=.6)   # 단순화한 밑그림을 조금 되살려 형태(인물 윤곽)를 지킨다
ap.add_argument('--seed', type=int, default=7)
ap.add_argument('--width', type=int, default=1280)
ap.add_argument('--quality', type=int, default=82)
a = ap.parse_args()
rng = np.random.default_rng(a.seed); cv2.setRNGSeed(a.seed)

im = cv2.imread(a.src, cv2.IMREAD_COLOR)
h0, w0 = im.shape[:2]
im = cv2.resize(im, (a.width, round(h0 * a.width / w0)), interpolation=cv2.INTER_AREA)
h, w = im.shape[:2]; N = h * w

# ① 밑그림 단순화
base = im
for _ in range(2): base = cv2.bilateralFilter(base, 7, 32, 7)
base = cv2.pyrMeanShiftFiltering(base, 7, 24, maxLevel=1)
base = cv2.medianBlur(base, 5)

# ② 색판 나누기
lab = cv2.cvtColor(base, cv2.COLOR_BGR2LAB).reshape(-1, 3).astype(np.float32)
sub = lab[rng.choice(N, 80000, replace=False)]
_, _, cen = cv2.kmeans(sub, a.plates, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 60, .3), 4, cv2.KMEANS_PP_CENTERS)
lbl = ((lab[:, None, :] - cen[None]) ** 2).sum(-1).argmin(1).reshape(h, w).astype(np.uint8)
lbl = cv2.medianBlur(lbl, 7)
MIN = int(N * .0003)
for _ in range(3):
    small = np.zeros((h, w), bool)
    for k in range(a.plates):
        n, cc, st, _ = cv2.connectedComponentsWithStats((lbl == k).astype(np.uint8), 8)
        bad = np.where(st[1:, cv2.CC_STAT_AREA] < MIN)[0] + 1
        if len(bad): small |= np.isin(cc, bad)
    if not small.any(): break
    fill = lbl.copy(); fill[small] = 255
    for _ in range(80):
        if not (fill == 255).any(): break
        dil = cv2.dilate(np.where(fill == 255, 0, fill + 1).astype(np.uint8), np.ones((3, 3), np.uint8))
        m = (fill == 255) & (dil > 0); fill[m] = dil[m] - 1
    lbl = np.where(fill == 255, lbl, fill).astype(np.uint8)

# ③ 판 색: 가장 가까운 시대 잉크 쪽으로 60% 당긴다(BGR, 0~1)
INKS = np.array([
    [.13, .12, .13],   # 먹(따뜻한 검정)
    [.20, .24, .52],   # 벽돌 빨강
    [.30, .40, .62],   # 바랜 주홍·흙
    [.52, .42, .34],   # 회청(슬레이트)
    [.66, .55, .42],   # 밝은 회청 하늘
    [.42, .58, .70],   # 황토·돌빛
    [.70, .79, .84],   # 돌빛(밝은 미색)
    [.38, .42, .40],   # 회녹·그늘
], np.float32)
pal = cv2.cvtColor(cen[None].astype(np.uint8), cv2.COLOR_LAB2BGR)[0].astype(np.float32) / 255
near = INKS[((pal[:, None] - INKS[None]) ** 2).sum(-1).argmin(1)]
pal = pal * .75 + near * .25
paper = np.array([.80, .89, .93], np.float32)          # 미색 화지(BGR)
L = pal.mean(1)
order = np.argsort(-L)

# ④ 잉크 자국·칼자국
def inkmask(seed, dark):
    r = np.random.default_rng(seed)
    ang = r.uniform(-.5, .5)                               # 롤러·칼 방향(판마다 조금 다르게)
    n1 = r.normal(0, 1, (h, w)).astype(np.float32)
    lift = cv2.GaussianBlur(n1, (0, 0), sigmaX=40, sigmaY=3)   # 롤러 방향으로 긴 얼룩
    M = cv2.getRotationMatrix2D((w / 2, h / 2), np.degrees(ang), 1.0)
    lift = cv2.warpAffine(lift, M, (w, h), borderMode=cv2.BORDER_REFLECT)
    lift /= lift.std() + 1e-6
    speck = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.1); speck /= speck.std() + 1e-6
    cov = np.ones((h, w), np.float32)
    cov -= np.clip(lift - (1.9 if dark else 1.5), 0, 1) * .35          # 잉크가 덜 묻은 곳
    cov -= (speck > 2.6).astype(np.float32) * .45                        # 종이가 비치는 작은 점
    # 칼자국: 짧고 평행한 흰 줄 몇 묶음(밝은 판에만 조금, 어두운 판에 더)
    cuts = np.zeros((h, w), np.float32)
    nb = int(N / (40000 if dark else 90000))
    for _ in range(nb):
        x, y = int(r.integers(0, w)), int(r.integers(0, h)); t = ang + r.normal(0, .12)
        Ln = int(r.integers(14, 46)); gap = int(r.integers(5, 9))
        for j in range(int(r.integers(2, 6))):
            ox, oy = -np.sin(t) * gap * j, np.cos(t) * gap * j
            cv2.line(cuts, (int(x + ox), int(y + oy)), (int(x + ox + Ln * np.cos(t)), int(y + oy + Ln * np.sin(t))), 1.0, int(r.integers(1, 3)), cv2.LINE_AA)
    cov -= cuts * .55
    return np.clip(cov, 0, 1)

out = np.ones((h, w, 3), np.float32) * paper
for i, k in enumerate(order):
    m = (lbl == k).astype(np.float32)
    if i: m = cv2.dilate(m, np.ones((3, 3), np.uint8))
    dx, dy = (0, 0) if i == 0 else (int(rng.integers(-2, 3)), int(rng.integers(-1, 2)))
    m = np.roll(m, (dy, dx), (0, 1))
    m = m * inkmask(a.seed * 37 + int(k), L[k] < .35)
    col = pal[k][None, None]
    out = out * (1 - m[..., None]) + col * m[..., None]

# 형태 지키기: 단순화한 밑그림을 조금 곱해 얹는다(밝은 곳은 판, 어두운 윤곽은 밑그림)
sm = cv2.bilateralFilter(base, 7, 25, 7).astype(np.float32) / 255
out = out * (1 - a.keep) + sm * a.keep   # 판 색 면 위에 밑그림을 얹어 형태·옷 색을 지킨다(종이 결·잉크 자국은 비침)

# ⑥ 종이 섬유
fib = np.zeros((h, w), np.float32)
for _ in range(N // 500):
    x, y = rng.integers(0, w), rng.integers(0, h); Ln = rng.integers(5, 20); t = rng.random() * np.pi
    cv2.line(fib, (int(x), int(y)), (int(x + Ln * np.cos(t)), int(y + Ln * np.sin(t))), float(rng.uniform(.3, 1)), 1, cv2.LINE_AA)
out = out * (1 - .06 * fib[..., None]) + .05 * fib[..., None] * paper
rough = cv2.GaussianBlur(np.random.default_rng(a.seed + 5).normal(0, 1, (h, w)).astype(np.float32), (0, 0), 2.0)
out = out * (1 + .04 * rough[..., None] / (rough.std() * 3 + 1e-6))
cv2.imwrite(a.dst, np.clip(out * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, a.quality])
print(a.dst, w, h, 'plates', a.plates)
