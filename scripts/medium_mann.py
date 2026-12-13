#!/usr/bin/env python3
"""『토니오 크뢰거 · 트리스탄 · 베니스에서의 죽음』 재료 후처리: 1900~1910년대 뮌헨 유겐트슈틸 책·잡지 삽화의
   석판(또는 선 블록 + 색판) 인쇄로 마감한다. 흐리게 덮지 않는다(PLAYBOOK 11절 ②). 견본·선택 sources/ill/samples/mann/README.md.

   ① 색: 비슷한 색을 한 면으로 묶고(mean-shift·중앙값) 밝기를 몇 단으로 끊어 판 몇 장을 겹친 평평한 색 면으로(색상은 원본 그대로), 생성기의 매끈한 그러데이션이 사라진다.
   ② 먹선판: 어두운 윤곽선만 따로 뽑아 따뜻한 갈흑색으로 찍는다(선을 새로 지어내지 않음).
   ③ 판 어긋남: 색판을 먹선판보다 1~2px 비껴 찍는다(손으로 맞춘 인쇄).
   ④ 석판 알갱이: 색 면의 농도가 종이 결 따라 조금씩 들쭉날쭉(석판 크레용·돌 결), 크림빛 옛 종이가 비친다.
   쓰기: python3 scripts/medium_mann.py <in.png> <out.webp> [--colors 9] [--width 1280] [--seed 7] [--quality 80]"""
import argparse, os
import numpy as np, cv2


def paper(h, w, rng):
    n = cv2.resize(cv2.GaussianBlur(rng.standard_normal((h // 3 + 1, w // 3 + 1)).astype(np.float32), (0, 0), 2.0), (w, h))
    fib = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), sigmaX=5, sigmaY=.6)
    t = 1 + .02 * n + .012 * fib
    return np.array([.80, .90, .95], np.float32)[None, None, :] * t[..., None]     # BGR 크림빛


def finish(img, rng, k=7):
    h, w = img.shape[:2]
    f = img.astype(np.float32) / 255
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    # ② 먹선판: 주변보다 뚜렷이 어두운 가는 선 + 아주 어두운 면
    bg = cv2.GaussianBlur(g, (0, 0), 6)
    line = np.clip((bg - g - .04) / .14, 0, 1)
    ink = np.maximum(line, np.clip((.16 - g) / .12, 0, 1))
    ink = cv2.GaussianBlur(ink, (0, 0), .5)
    # ① 판 색: 작은 그림에서 k-평균 → 전체에 가장 가까운 색
    sm = cv2.pyrMeanShiftFiltering(img, 10, 24)                        # 비슷한 색을 한 면으로
    sm = cv2.medianBlur(sm, 5)
    lab = cv2.cvtColor(sm.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    step = 100.0 / k                                                    # 밝기를 k단으로(판 몇 장의 겹침처럼), 색상은 그대로
    q = np.clip((np.floor(lab[..., 0] / step) + .5) * step, 0, 100)
    dark = np.clip((32 - lab[..., 0]) / 22, 0, 1) * .85               # 어두운 곳은 단을 덜 끊는다(밤 그림의 얼룩 방지)
    lab[..., 0] = q * (1 - dark) + cv2.GaussianBlur(lab[..., 0], (0, 0), 3) * dark
    lab[..., 1:] *= .95                                                 # 인쇄 잉크의 채도(조금 바랜 색)
    flat = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)
    # ③ 판 어긋남
    M = np.float32([[1, 0, rng.uniform(-2, 2)], [0, 1, rng.uniform(-2, 2)]])
    flat = cv2.warpAffine(flat, M, (w, h), borderMode=cv2.BORDER_REFLECT)
    # ④ 석판 알갱이: 색 농도(종이에서 색까지의 거리)를 결 따라 흔든다
    pap = paper(h, w, rng)
    grain = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), .8)
    stone = cv2.resize(cv2.GaussianBlur(rng.standard_normal((h // 30 + 2, w // 30 + 2)).astype(np.float32), (0, 0), 1.2), (w, h))
    dens = np.clip(.9 + .07 * grain + .05 * stone, .7, 1.05)[..., None]
    col = pap * (1 - dens) + flat * (pap / pap.mean((0, 1))) * .97 * dens   # 색은 크림빛 종이 위에 찍힌다(종이 결이 비침)
    inkc = np.array([.09, .11, .15], np.float32)                      # BGR 따뜻한 갈흑
    out = col * (1 - ink[..., None]) + inkc * ink[..., None]
    return np.clip(out * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--colors', type=int, default=9)
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=80)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    out = finish(img, np.random.default_rng(a.seed), a.colors)
    if not cv2.imwrite(a.out, out, [cv2.IMWRITE_WEBP_QUALITY, a.quality]): raise SystemExit('저장 실패: ' + a.out)
    print(a.out, out.shape[1], 'x', out.shape[0], os.path.getsize(a.out) // 1024, 'KB')


if __name__ == '__main__':
    main()
