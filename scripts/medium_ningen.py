#!/usr/bin/env python3
"""『인간 실격』 삽화를 다색 목판(신판화) '인쇄'로 다시 찍는 시뮬레이터. 흐림으로 덮지 않는다. 무료 도구(OpenCV·NumPy)만.

  python3 scripts/medium_ningen.py <in> <out.webp> [--plates 8] [--snow 0.0] [--seed 7]

순서(실제 판화 공정을 흉내):
 ① 밑그림 단순화: 양방향 필터 + 평균 이동 + 중앙값으로 잔 묘사(간판 글씨·돌바닥 결·나뭇잎 하나하나)를 지운다.
 ② 색판 나누기: Lab k-평균으로 판 색 6~10개 → 작은 조각은 이웃 판에 합친다(판에 새길 수 없는 점 없애기).
 ③ 보카시: 화면 위 가장자리에 닿는 넓은 판(하늘)은 한쪽으로 곧게 번지는 띠(세로 그러데이션)만. 둥근 빛 번짐은 만들지 않는다.
 ④ 판마다 질감: 색판마다 다른 나뭇결(가로로 긴 결)·바렌 얼룩을 곱한다.
 ⑤ 찍기: 밝은 판부터 어두운 판 순서로 겹쳐 찍고, 판마다 0~2px 어긋나게.
 ⑥ 키블록 먹선: 판 경계 중 명도 차가 큰 곳에 가늘고 고른 먹선(굵기 변화 적게), 먹판도 따로 1px 어긋남.
 ⑦ 고훈(흰 안료) 눈: --snow 밀도만큼 크기 고른 둥근 흰 점을 화면 앞에 흩는다.
 ⑧ 화지: 밝은 곳은 크림색 종이 빛, 종이 섬유 결을 곱한다. 여백·서명·도장은 넣지 않는다(리더 그림이고, 실제 작가의 서명을 흉내 내지 않음).
같은 입력·같은 seed면 결과가 늘 같다.
"""
import argparse
import numpy as np, cv2

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--plates', type=int, default=14)
ap.add_argument('--keep', type=float, default=.45)      # 밑그림(단순화한 원본)을 얼마나 되살릴지: 얼굴·하늘의 자연스러운 보카시를 지킴
ap.add_argument('--snow', type=float, default=0.0)        # 고훈 눈 점 밀도(0 = 없음, 0.6 정도면 눈 오는 밤)
ap.add_argument('--seed', type=int, default=7)
ap.add_argument('--width', type=int, default=1280)
a = ap.parse_args()
rng = np.random.default_rng(a.seed); cv2.setRNGSeed(a.seed)

im = cv2.imread(a.src, cv2.IMREAD_COLOR)
h0, w0 = im.shape[:2]
im = cv2.resize(im, (a.width, round(h0 * a.width / w0)), interpolation=cv2.INTER_AREA)
h, w = im.shape[:2]; N = h * w

# ① 밑그림 단순화 ---------------------------------------------------------------
base = im
for _ in range(2): base = cv2.bilateralFilter(base, 7, 30, 7)
base = cv2.pyrMeanShiftFiltering(base, 6, 20, maxLevel=1)
base = cv2.medianBlur(base, 5)

# ② 색판 나누기 -----------------------------------------------------------------
lab = cv2.cvtColor(base, cv2.COLOR_BGR2LAB).reshape(-1, 3).astype(np.float32)
sub = lab[rng.choice(N, 80000, replace=False)]
_, _, cen = cv2.kmeans(sub, a.plates, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 60, .3), 4, cv2.KMEANS_PP_CENTERS)
lbl = ((lab[:, None, :] - cen[None]) ** 2).sum(-1).argmin(1).reshape(h, w).astype(np.uint8)
lbl = cv2.medianBlur(lbl, 5)
MIN = int(N * .00015)                                           # 이보다 작은 조각은 이웃 판으로
for _ in range(3):
    small = np.zeros((h, w), bool)
    for k in range(a.plates):
        n, cc, st, _ = cv2.connectedComponentsWithStats((lbl == k).astype(np.uint8), 8)
        bad = np.where(st[1:, cv2.CC_STAT_AREA] < MIN)[0] + 1
        if len(bad): small |= np.isin(cc, bad)
    if not small.any(): break
    fill = lbl.copy(); fill[small] = 255
    for _ in range(60):                                        # 둘레의 판 번호로 안쪽을 채운다
        if not (fill == 255).any(): break
        dil = cv2.dilate(np.where(fill == 255, 0, fill + 1).astype(np.uint8), np.ones((3, 3), np.uint8))
        m = (fill == 255) & (dil > 0); fill[m] = dil[m] - 1
    lbl = np.where(fill == 255, lbl, fill).astype(np.uint8)
# 판 색: 바랜 안료처럼 채도를 조금 낮추고, 밝은 판일수록 종이 빛이 비치게
pal = cv2.cvtColor(cen[None].astype(np.uint8), cv2.COLOR_LAB2BGR)[0].astype(np.float32)
hsv = cv2.cvtColor(pal[None].astype(np.uint8), cv2.COLOR_BGR2HSV)[0].astype(np.float32); hsv[:, 1] = np.minimum(255, hsv[:, 1] * 1.08)   # 안료 색을 살린다(회색으로 죽이지 않음)
pal = cv2.cvtColor(hsv[None].clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)[0].astype(np.float32) / 255
paper = np.array([.72, .85, .94], np.float32)                  # BGR 따뜻한 크림색 화지(12-04: 참고 판화보다 차다는 지적으로 더 따뜻하게)
L = pal.mean(1)
pal = pal * (1 - .12 * L[:, None] ** 2) + paper * .12 * L[:, None] ** 2   # 아주 밝은 판만 종이 빛이 비침
# 밝고 푸른 판(쌓인 눈의 그림자 면)은 종이 쪽으로 당긴다: 실제 판화는 흰 종이를 남기고 가장자리만 얕게 찍음
ys = np.array([np.where(lbl == k)[0].mean() / h if (lbl == k).any() else 0 for k in range(a.plates)])   # 판이 놓인 높이
blu = (L > .48) & (pal[:, 0] > pal[:, 2] + .03) & (ys > .55)            # 화면 아래쪽(땅)의 엷은 푸른 판 = 쌓인 눈의 그림자
pal[blu] = pal[blu] * .5 + paper * .5
order = np.argsort(-L)                                         # 밝은 판부터 찍는다

# ③ 보카시 띠(하늘): 위쪽 가장자리에 닿고 넓은 판만, 세로 한 방향 그러데이션
yy = np.linspace(0, 1, h, dtype=np.float32)[:, None] * np.ones((1, w), np.float32)
boka = np.ones((h, w), np.float32)
for k in range(a.plates):
    m = lbl == k
    if m.sum() > N * .06 and m[:max(2, h // 60)].mean() > .25:
        ys = np.where(m.any(1))[0]; t = np.clip((yy - ys[0]) / max(1, ys[-1] - ys[0]) / .55, 0, 1)
        boka = np.where(m, .94 + .06 * t, boka)                 # 아주 약하게만(강하게 하면 판 경계에 딱딱한 띠가 생겨 버림)

# ④·⑤ 판마다 질감을 입혀 어긋나게 겹쳐 찍기 ---------------------------------------------
def grain(seed):
    r = np.random.default_rng(seed)
    # 폰 화면에서는 그림이 1/3 크기로 줄어 가는 결이 사라진다 → 결의 간격·얼룩 크기를 키우고 세기를 올림(2026-12-04 밤)
    g = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), sigmaX=60, sigmaY=2.4)   # 가로 나뭇결(줄 간격 넓게)
    g /= np.abs(g).std() * 3 + 1e-6
    b = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 24); b /= np.abs(b).std() * 3 + 1e-6  # 바렌 얼룩(손바닥만 한 문지름 자국)
    f = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.3); f /= f.std() * 3 + 1e-6  # 안료 알갱이
    return 1 + .10 * g + .07 * b + .035 * f
out = np.ones((h, w, 3), np.float32) * paper
for i, k in enumerate(order):
    m = (lbl == k).astype(np.float32)
    dx, dy = (0, 0) if i == 0 else (int(rng.integers(-1, 2)), int(rng.integers(-1, 2)))
    m = cv2.dilate(m, np.ones((3, 3), np.uint8)) if i else m          # 판을 1px 넓게 새겨 어긋나도 종이 틈이 벌어지지 않게(겹침만)
    m = cv2.GaussianBlur(np.roll(m, (dy, dx), (0, 1)), (0, 0), .6)   # 판 가장자리가 종이에 살짝 배어듦
    col = pal[k][None, None] * (grain(a.seed * 31 + int(k)) * boka)[..., None]
    out = out * (1 - m[..., None]) + col * m[..., None]

# 밑그림 되살리기: 판으로 찍은 면 위에 단순화한 원본을 얹어 형태·얼굴·하늘 그러데이션을 지킨다(나뭇결·종이는 그대로 비침)
sm = cv2.bilateralFilter(base, 7, 25, 7).astype(np.float32) / 255
out = out * (1 - a.keep) + sm * grain(a.seed * 97)[..., None] * a.keep

# ⑥ 키블록 먹선: 판 경계 중 명도 차가 큰 곳 --------------------------------------------------
Lmap = L[lbl]
e = np.zeros((h, w), np.uint8)
e[:, 1:][np.abs(Lmap[:, 1:] - Lmap[:, :-1]) > .10] = 1
e[1:, :][np.abs(Lmap[1:, :] - Lmap[:-1, :]) > .10] = 1
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)        # 밑그림의 윤곽선(인물·처마·문살)도 먹판에
dog = cv2.GaussianBlur(g, (0, 0), 1.0) - cv2.GaussianBlur(g, (0, 0), 2.2)
e |= (dog < -12).astype(np.uint8)
n, cc, st, _ = cv2.connectedComponentsWithStats(e, 8)
e = np.isin(cc, np.where(st[:, cv2.CC_STAT_AREA] >= 40)[0][1:]).astype(np.float32)
e = cv2.erode(cv2.dilate(e, np.ones((2, 2), np.uint8)), np.ones((2, 2), np.uint8))   # 굵기를 고르게
e = np.roll(cv2.GaussianBlur(e, (0, 0), .55), 1, 1) * .78
ink = np.array([.16, .15, .17], np.float32)
out = out * (1 - e[..., None]) + ink * e[..., None]

# ⑦ 고훈 눈 점 ---------------------------------------------------------------------
if a.snow > 0:
    snow = np.zeros((h, w), np.float32)
    for _ in range(int(N / 1000 * a.snow)):
        cv2.circle(snow, (int(rng.integers(0, w)), int(rng.integers(0, h))), int(rng.choice([2, 3, 3, 4])), 1.0, -1, cv2.LINE_AA)
    snow = cv2.GaussianBlur(snow, (0, 0), .5)
    out = out * (1 - .92 * snow[..., None]) + np.array([.90, .94, .95], np.float32) * .92 * snow[..., None]

# ⑧ 화지 섬유 -------------------------------------------------------------------------
fib = np.zeros((h, w), np.float32)
for _ in range(N // 420):
    x, y = rng.integers(0, w), rng.integers(0, h); Ln = rng.integers(5, 22); t = rng.random() * np.pi
    cv2.line(fib, (int(x), int(y)), (int(x + Ln * np.cos(t)), int(y + Ln * np.sin(t))), float(rng.uniform(.3, 1)), 1, cv2.LINE_AA)
fib = cv2.GaussianBlur(fib, (0, 0), .6)
out = out * (1 - .07 * fib[..., None]) + .045 * fib[..., None] * paper
rough = cv2.GaussianBlur(np.random.default_rng(a.seed + 5).normal(0, 1, (h, w)).astype(np.float32), (0, 0), 2.2)
out = out * (1 + .05 * rough[..., None] / (rough.std() * 3 + 1e-6))                         # 거친 화지 결
cv2.imwrite(a.dst, np.clip(out * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
print(a.dst, w, h, 'plates', a.plates)
