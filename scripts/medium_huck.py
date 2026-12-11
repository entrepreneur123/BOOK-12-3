#!/usr/bin/env python3
"""『허클베리 핀의 모험』 재료 후처리: 생성한 그림을 19세기 미국의 두 가지 옛 그림 물성으로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②).

   --mode engrave : (견본 A) 1880년대 미국 책 삽화의 펜 그림을 사진 아연판(라인 블록)으로 찍은 인쇄 — 먹 한 색.
                    ① 생성기가 그린 펜 선·빗금을 먹으로, 밝은 곳은 종이로(중간 회색 없음, 빗금을 새로 지어내지 않음)
                    ② 크림빛 책 종이와 섬유 결 ③ 선 가장자리의 작은 번짐과 끊김, 인쇄 압력이 고르지 않은 따뜻한 검정
   --mode bingham : (견본 B) 1840~50년대 미주리강 풍속 유화(조지 케일럽 빙엄 계열) — 얇고 매끈한 글레이즈, 맑은 대기.
                    ① 잘게 고른 붓 자국(생성기 티)을 색 면으로 조금 묶음(mean-shift, 원본 60% 남김)
                    ② 채도를 조금 빼고 따뜻한 진줏빛 대기 쪽으로(먼 곳·하늘·물의 푸른 기를 누르고 황금빛 바니시)
                    ③ 어두운 곳은 갈색 바탕색으로 들어 올림 ④ 고운 캔버스 결 ⑤ 아주 옅은 균열 ⑥ 가장자리를 조금 어둡게
   쓰기: python3 scripts/medium_huck.py <in.png> <out.webp> --mode engrave|bingham [--width 1280] [--seed 7] [--quality 76]"""
import argparse, os, sys
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from medium_demian import weave, cracks   # 캔버스 날실·씨실, 보로노이 균열(데미안과 같은 함수를 빌려 씀)


def vignette(h, w, k):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    return 1 - k * np.clip(d - .55, 0, 1) ** 1.6


def paper(h, w, rng, base=(0.86, 0.93, 0.96)):
    """크림빛 종이(BGR)와 고운 섬유 결."""
    n = rng.standard_normal((h // 2 + 1, w // 2 + 1)).astype(np.float32)
    n = cv2.resize(cv2.GaussianBlur(n, (0, 0), 1.2), (w, h))
    fib = rng.standard_normal((h, w)).astype(np.float32)
    fib = cv2.GaussianBlur(fib, (0, 0), sigmaX=6, sigmaY=.6)            # 가로로 누운 섬유
    t = 1 + .018 * n + .012 * fib
    return np.dstack([base[0] * t, base[1] * t, base[2] * t]).astype(np.float32)


def engrave(img, rng):
    """생성기가 그린 펜 선을 인쇄된 먹선으로: 종이는 크림빛으로 비우고, 선은 따뜻한 검정으로 또렷하게(빗금을 새로 지어내지 않음)."""
    h, w = img.shape[:2]
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    # 종이 쪽(밝은 곳)은 비우고, 선·빗금(어두운 곳)은 먹으로: 부드러운 문턱(라인 블록 인쇄는 중간 회색이 없다)
    bg = cv2.GaussianBlur(g, (0, 0), 25)                                  # 고르지 않은 바탕 밝기 보정
    rel = np.clip(g / np.maximum(bg, .25), 0, 1.2)
    ink = np.clip((.86 - rel) / .26, 0, 1) ** .8                           # 0 = 종이, 1 = 먹
    ink = np.maximum(ink, np.clip((.38 - g) / .3, 0, 1))                  # 넓은 먹 면(그림자)은 그대로 먹
    # 인쇄된 선의 가장자리: 아주 조금 번지고, 종이 결에 따라 끊김
    ink = cv2.GaussianBlur(ink, (0, 0), .5)
    brk = rng.random((h, w)).astype(np.float32)
    ink = ink * np.where(brk < .035, .55, 1.0)
    pr = rng.standard_normal((h // 40 + 2, w // 40 + 2)).astype(np.float32)
    pr = cv2.resize(cv2.GaussianBlur(pr, (0, 0), 1.5), (w, h))
    ink = ink * np.clip(.92 + .07 * pr, .78, 1)                           # 인쇄 압력의 고르지 않음
    pap = paper(h, w, rng)
    inkc = np.array([.12, .13, .16], np.float32)                          # BGR: 따뜻한 검정
    f = pap * (1 - ink[..., None]) + inkc * ink[..., None]
    f = f * vignette(h, w, .05)[..., None]
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def bingham(img, rng):
    h, w = img.shape[:2]
    planes = cv2.pyrMeanShiftFiltering(img, 4, 12)
    f = (img.astype(np.float32) * .6 + planes.astype(np.float32) * .4) / 255
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    lab[..., 1] = lab[..., 1] * .9 + .6
    lab[..., 2] = lab[..., 2] * .86 + 6.0                                  # 푸른 기를 누르고 따뜻한 황금빛 바니시
    L = lab[..., 0]
    lab[..., 0] = np.where(L > 55, L * .96 + 3, L)                         # 밝은 대기를 진줏빛으로 살짝 눌러 펼침
    f = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2BGR), 0, 1)
    ground = np.array([.12, .16, .22], np.float32)                         # BGR: 갈색 바탕(어두운 곳을 먹처럼 죽이지 않게)
    lum = f.mean(2, keepdims=True)
    f = f + (ground - f) * np.clip(.22 - lum, 0, .22) / .22 * .3
    f = f * (1 + .022 * weave(h, w, rng, 2.6)[..., None] * (.35 + lum))   # 고운 캔버스(빙엄은 매끈한 표면)
    cr = cracks(h, w, rng, 52)[..., None]
    f = f * (1 - .03 * cr * np.clip(lum * 1.6, 0, 1))
    f = (f - .5) * 1.05 + .5
    f = f * vignette(h, w, .14)[..., None]
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--mode', choices=['engrave', 'bingham'], required=True)
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=76)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    rng = np.random.default_rng(a.seed)
    out = engrave(img, rng) if a.mode == 'engrave' else bingham(img, rng)
    ok = cv2.imwrite(a.out, out, [cv2.IMWRITE_WEBP_QUALITY, a.quality])
    if not ok: raise SystemExit('저장 실패: ' + a.out)
    print(a.out, out.shape[1], 'x', out.shape[0], os.path.getsize(a.out) // 1024, 'KB')


if __name__ == '__main__':
    main()
