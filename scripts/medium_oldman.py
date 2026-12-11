#!/usr/bin/env python3
"""『노인과 바다』 재료 후처리: 생성한 그림을 윈슬로 호머 후기 바다 유화(〈멕시코 만류〉 1899 계열)의 물성으로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②).

   --mode oil : ① 잘게 고른 붓 자국(생성기 티)을 큰 색 면으로 묶음(mean-shift: 경계는 살리고 면 안의 잔결만 합침, 원본 45% 남김)
                ② 채도를 조금 빼고 푸른 바다는 남기되 하늘·모래의 노란 기를 바랜 바니시 쪽으로
                ③ 가장 어두운 곳을 짙은 청갈색 바탕색으로 들어 올림(먹처럼 죽지 않게)
                ④ 거친 캔버스 결 ⑤ 아주 옅은 균열 ⑥ 가장자리를 조금 어둡게
   쓰기: python3 scripts/medium_oldman.py <in.png> <out.webp> [--width 1280] [--seed 7] [--quality 74]"""
import argparse, os, sys
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from medium_demian import weave, cracks   # 캔버스 날실·씨실, 보로노이 균열(데미안과 같은 함수를 빌려 씀)


def vignette(h, w, k):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    return 1 - k * np.clip(d - .55, 0, 1) ** 1.6


def oil(img, rng):
    h, w = img.shape[:2]
    planes = cv2.pyrMeanShiftFiltering(img, 5, 16)                       # 큰 색 면으로 묶기(흐림이 아니라 면 나누기)
    f = (img.astype(np.float32) * .45 + planes.astype(np.float32) * .55) / 255
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    lab[..., 1] = lab[..., 1] * .95
    lab[..., 2] = lab[..., 2] * .93 + 1.5                                  # 조금 바랜 바니시(따뜻하게), 바다의 푸름은 남김
    f = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2BGR), 0, 1)
    ground = np.array([.20, .17, .13], np.float32)                         # BGR: 짙은 청갈색 바탕
    lum = f.mean(2, keepdims=True)
    f = f + (ground - f) * np.clip(.2 - lum, 0, .2) / .2 * .25
    f = f * (1 + .034 * weave(h, w, rng)[..., None] * (.35 + lum))
    cr = cracks(h, w, rng, 60)[..., None]
    f = f * (1 - .025 * cr * np.clip(lum * 1.6, 0, 1))
    f = (f - .5) * 1.1 + .5                                               # 무광 마감으로 빠진 대비를 조금 되돌림
    f = f * vignette(h, w, .12)[..., None]
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=74)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    out = oil(img, np.random.default_rng(a.seed))
    ok = cv2.imwrite(a.out, out, [cv2.IMWRITE_WEBP_QUALITY, a.quality])
    if not ok: raise SystemExit('저장 실패: ' + a.out)
    print(a.out, out.shape[1], 'x', out.shape[0], os.path.getsize(a.out) // 1024, 'KB')


if __name__ == '__main__':
    main()
