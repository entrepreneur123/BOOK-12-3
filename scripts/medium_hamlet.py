#!/usr/bin/env python3
"""『햄릿』 재료 후처리: 생성한 그림을 1830~40년대 프랑스 낭만주의 석판화(검은 석판 크레용) 물성으로 마감한다.
   (들라크루아 『햄릿』 연작 같은 전통. 원화는 비교만 하고 저장소에 넣지 않는다.) 흐리게 덮지 않는다(PLAYBOOK 11절 ②).

   ① 회색조로 바꾸고 매끈한 그러데이션을 줄인다(국소 대비, 중간 회색을 크레용 결로)
   ② 석판의 고운 알갱이: 중간 톤에서만 강하고 흰 종이·짙은 먹에서는 약한 결 노이즈를 문턱으로 눌러 '긁힌 크레용 알갱이'로
   ③ 따뜻한 미색 종이(섬유 얼룩)와 따뜻한 검정 잉크, 아주 옅은 판 가장자리 톤
   ④ 1280 너비 webp(q 74)
   쓰기: python3 scripts/medium_hamlet.py <in.png> <out.webp> [--width 1280] [--seed 7] [--erase x0,y0,x1,y1 ...]
   --erase: 생성기가 그린 서명·글자가 있으면 그 상자(0~1)를 주변 종이 결로 덮는다."""
import argparse
import numpy as np, cv2


def grain(h, w, rng, s=0.8):
    n = rng.standard_normal((h, w)).astype(np.float32)
    n = cv2.GaussianBlur(n, (0, 0), s)
    return n / (n.std() + 1e-6)


def mottle(h, w, rng):
    n = rng.standard_normal((max(2, h // 64), max(2, w // 64))).astype(np.float32)
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
    n = cv2.GaussianBlur(n, (0, 0), 18)
    return n / (np.abs(n).max() + 1e-6)


def litho(img, rng, boxes=()):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    h, w = g.shape
    for x0, y0, x1, y1 in boxes:  # 서명·글자 덮기: 주변 종이 밝기로
        a, b, c, d = int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)
        g[b:d, a:c] = np.percentile(g, 92)
    # ① 국소 대비로 매끈한 중간 톤을 줄임
    base = cv2.GaussianBlur(g, (0, 0), 24)
    g = np.clip(base + (g - base) * 1.35, 0, 1)
    g = np.clip((g - .04) / .92, 0, 1) ** 1.08
    # ② 석판 알갱이: 중간 톤일수록 강하게
    mid = 4 * g * (1 - g)
    n = grain(h, w, rng, .75) * .55 + grain(h, w, rng, 1.6) * .45
    t = g + n * .16 * mid
    k = 7.0  # 부드러운 문턱: 알갱이가 점처럼 끊기게
    crayon = 1 / (1 + np.exp(-k * (t - g.mean() * 0 - .5) * 2))
    g = g * .55 + (g * .5 + crayon * .5) * .45 * (mid > -1)
    g = np.clip(g + n * .025 * mid, 0, 1)
    # ③ 종이와 잉크
    paper = np.array([212, 228, 238], np.float32) / 255  # BGR 따뜻한 미색
    ink = np.array([20, 24, 30], np.float32) / 255      # BGR 따뜻한 검정
    m = mottle(h, w, rng)
    paper_t = paper[None, None, :] * (1 + .03 * m[..., None])
    out = ink[None, None, :] + (paper_t - ink[None, None, :]) * g[..., None]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    edge = np.minimum.reduce([x, y, w - x, h - y]) / min(h, w)
    out *= (1 - .05 * np.clip(.08 - edge, 0, .08) / .08)[..., None]
    return np.clip(out * 255, 0, 255).astype(np.uint8)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('inp'); ap.add_argument('out')
    ap.add_argument('--width', type=int, default=1280); ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--erase', nargs='*', default=[])
    a = ap.parse_args()
    img = cv2.imread(a.inp)
    boxes = [tuple(map(float, b.split(','))) for b in a.erase]
    o = litho(img, np.random.default_rng(a.seed), boxes)
    hh = round(o.shape[0] * a.width / o.shape[1])
    o = cv2.resize(o, (a.width, hh), interpolation=cv2.INTER_AREA)
    cv2.imwrite(a.out, o, [cv2.IMWRITE_WEBP_QUALITY, 74])
