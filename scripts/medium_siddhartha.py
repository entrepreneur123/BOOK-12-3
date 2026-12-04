#!/usr/bin/env python3
"""『싯다르타』 삽화의 매체 흉내(흐림으로 덮지 않는다).
  python3 scripts/medium_siddhartha.py <in> <out.webp> [--mode wash|gouache] [--seed 3]
wash    = 벵골 화파 워시: 물감이 번져 고인 가장자리(edge pooling), 얇게 여러 번 씻긴 색(채도↓, 따뜻한 흙빛 막), 종이 결.
gouache = 파하리 세밀화: 색 면을 조금 평탄하게(작은 얼룩 정리), 광택 없이 바랜 안료, 연마한 종이 결.
공통: 가는 윤곽선은 원본에서 뽑아 다시 얹어 또렷이 남긴다. 결과는 1280 너비 webp. 같은 입력이면 결과가 같다."""
import argparse, numpy as np, cv2
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--mode', default='wash'); ap.add_argument('--seed', type=int, default=3); a = ap.parse_args()
im = cv2.imread(a.src, cv2.IMREAD_COLOR); h, w = im.shape[:2]
if w != 1280: im = cv2.resize(im, (1280, round(h * 1280 / w)), interpolation=cv2.INTER_AREA); h, w = im.shape[:2]
rng = np.random.default_rng(a.seed)
f = im.astype(np.float32) / 255
# 윤곽선: 원본의 가는 어두운 선(검은 모자 변환)
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
line = np.clip(cv2.morphologyEx(g, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))) * 2.2, 0, 1)
# 색 면: 작은 얼룩을 정리(평균 이동) — 선은 위에서 되살린다
sp, sr = (6, 18) if a.mode == 'wash' else (5, 14)
base = cv2.pyrMeanShiftFiltering(im, sp, sr).astype(np.float32) / 255
mix = .55 if a.mode == 'wash' else .45
c = base * mix + f * (1 - mix)
# 물감 번짐: 색 경계 쪽으로 안료가 고임(경계에서 살짝 진하게)
lab = cv2.cvtColor((c * 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)
edge = cv2.Laplacian(cv2.GaussianBlur(lab[..., 0], (0, 0), 2.2), cv2.CV_32F)
pool = np.clip(np.abs(edge) / 6, 0, 1) * (.09 if a.mode == 'wash' else .05)
c = c * (1 - pool[..., None])
# 번짐: 아주 작은 무작위 변위로 색이 선 밖으로 조금 샘(흐림 아님)
if a.mode == 'wash':
    nx = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), 6) * 9
    ny = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), 6) * 9
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    bled = cv2.remap(c, xx + nx, yy + ny, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    c = c * .7 + bled * .3
# 바랜 색: 채도를 빼고 따뜻한 종이색 쪽으로
hsv = cv2.cvtColor(np.clip(c * 255, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] *= (.86 if a.mode == 'wash' else .84)
c = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
paper = np.array([.70, .86, .95], np.float32)             # BGR 따뜻한 크림색 종이
veil = .07 if a.mode == 'wash' else .05
c = c * (1 - veil) + paper * veil
c = .04 + c * .94                                           # 검정을 먹빛으로(가장 어두운 곳도 종이 위 안료)
# 종이 결: 섬유 결 + 고른 잔 알갱이
fib = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), 1.1)
fib = cv2.GaussianBlur(fib, (0, 0), sigmaX=4, sigmaY=.8) * 2.2 + fib * .5
grain = (fib / (np.abs(fib).max() + 1e-6)) * (.035 if a.mode == 'wash' else .025)
c = c * (1 + grain[..., None])
# 윤곽선 되살리기(세피아 먹선)
ink = np.array([.16, .20, .28], np.float32)
c = c * (1 - line[..., None] * .55) + ink * line[..., None] * .55
cv2.imwrite(a.dst, np.clip(c * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
print(a.dst, w, h)
