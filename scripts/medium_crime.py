#!/usr/bin/env python3
"""『죄와 벌』(1·2권 공통) 재료 후처리: 생성한 그림을 1860~80년대 러시아의 두 가지 옛 그림 물성으로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②).

   --mode oil  : 이동파(페로프·야로셴코) 풍 유화 — 마르고 무광인 얇은 유화.
                 ① 채도를 조금 빼고 황토·올리브 쪽으로(푸른 기 누름) ② 가장 어두운 곳을 갈색 바탕색으로 들어 올림
                 ③ 캔버스 결 ④ 아주 옅은 균열 ⑤ 가장자리를 조금 어둡게(오래된 바니시)
   --mode etch : 19세기 화보 잡지·책 삽화의 에칭·목판 인쇄 — 먹 한 색.
                 ① 회색조로 바꾸고 매끈한 중간 회색을 줄여 선과 먹 면으로(국소 대비) ② 누런 넝마 종이 바탕과 섬유 결
                 ③ 먹은 따뜻한 검정, 인쇄 압력이 고르지 않게 ④ 판 가장자리의 옅은 판 색(plate tone)과 여우 반점(foxing) 몇 개
   쓰기: python3 scripts/medium_crime.py <in.png> <out.webp> --mode oil|etch [--width 1280] [--seed 7]"""
import argparse, os, sys
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from medium_demian import weave, cracks   # 캔버스 날실·씨실, 보로노이 균열(데미안과 같은 함수를 빌려 씀)


def vignette(h, w, k):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    return 1 - k * np.clip(d - .55, 0, 1) ** 1.6


def oil(img, rng):
    f = img.astype(np.float32) / 255
    h, w = f.shape[:2]
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    lab[..., 1] = lab[..., 1] * .82 + 1.0           # 채도 조금 빼고 아주 조금 붉은 쪽
    lab[..., 2] = lab[..., 2] * .82 + 5.0           # 푸른 기를 누르고 황토 쪽
    f = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2BGR), 0, 1)
    ground = np.array([.16, .20, .24], np.float32)  # BGR: 갈색 바탕(어둠이 잉크처럼 죽지 않게)
    lum = f.mean(2, keepdims=True)
    f = f + (ground - f) * np.clip(.22 - lum, 0, .22) / .22 * .45
    f = f * (1 + .028 * weave(h, w, rng)[..., None] * (.4 + lum))
    cr = cracks(h, w, rng, 52)[..., None]
    f = f * (1 - .07 * cr * np.clip(lum * 1.6, 0, 1))
    f = f * vignette(h, w, .22)[..., None]
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def etch(img, rng):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    h, w = g.shape
    # 매끈한 중간 회색을 줄인다: 국소 평균보다 어두운 결(선·빗금)은 더 검게, 밝은 쪽은 종이로
    loc = cv2.GaussianBlur(g, (0, 0), 6)
    detail = g - loc
    ink = np.clip(g + detail * 1.6, 0, 1)
    ink = np.clip((ink - .10) / .78, 0, 1) ** 1.15   # 대비: 먹 면은 더 검게, 밝은 곳은 종이 흰색으로
    # 인쇄 압력의 고르지 않음(큰 얼룩) + 먹 번짐의 잔결
    press = cv2.resize(rng.normal(0, 1, (h // 90 + 2, w // 90 + 2)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    ink = np.clip(ink + .035 * press * (1 - ink), 0, 1)
    # 종이: 누런 넝마지, 섬유 결, 판 가장자리의 옅은 판 색
    paper = np.array([.80, .89, .94], np.float32)    # BGR ≈ #f0e3cc
    inkc = np.array([.09, .10, .12], np.float32)     # 따뜻한 검정
    fib = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .8)
    fib += cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 3) * .8
    tone = 1 - vignette(h, w, .55)
    base = paper[None, None] * (1 + .018 * fib[..., None]) * (1 - .10 * tone[..., None])
    a = ink[..., None]
    f = inkc + (base - inkc) * a
    # 여우 반점(foxing) 몇 개: 종이 쪽에서만, 아주 옅게
    fox = np.zeros((h, w), np.float32)
    for _ in range(int(rng.integers(5, 10))):
        cv2.circle(fox, (int(rng.uniform(0, w)), int(rng.uniform(0, h))), int(rng.uniform(4, 16)), 1, -1)
    fox = cv2.GaussianBlur(fox, (0, 0), 6)
    f = f - (fox * .06 * a[..., 0])[..., None] * np.array([1.0, .55, .15], np.float32)
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--mode', choices=['oil', 'etch'], required=True)
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=70)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    rng = np.random.default_rng(a.seed)
    out = oil(img, rng) if a.mode == 'oil' else etch(img, rng)
    from PIL import Image   # 판화 결이 잘아 q86은 장당 ~430KB → 기본 q70·method 6(약 15% 줄어듦, 눈으로 차이 없음)
    Image.fromarray(cv2.cvtColor(out, cv2.COLOR_BGR2RGB)).save(a.out, 'WEBP', quality=a.quality, method=6)
    print(a.out, out.shape[1], 'x', out.shape[0])


if __name__ == '__main__':
    main()
