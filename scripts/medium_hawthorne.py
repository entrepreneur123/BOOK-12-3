#!/usr/bin/env python3
"""『너새니얼 호손 단편선』 재료 후처리: 1840~50년대 미국 책 삽화의 목구(木口) 판화 + 엷은 손채색으로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②). 견본·선택 sources/ill/samples/hawthorne/README.md.

   ① 생성기가 새긴 흰 선·검은 면을 인쇄된 먹으로(중간 회색을 줄여 판화의 '먹 아니면 종이'에 가깝게, 선을 새로 지어내지 않음)
   ② 누렇게 바랜 책 종이와 섬유 결, 인쇄 압력이 고르지 않은 따뜻한 검정
   ③ 손채색: 원본의 빛깔을 엷게(채도를 크게 빼고) 넓게 번지게 얹는다 — 붓이 선을 정확히 따르지 않으므로 색 층은 선보다 흐릿하고
      조금 어긋난다(흐림은 색 층에만, 선은 또렷). 붉은 불빛·진홍(반점·리본)만 채도를 조금 더 남긴다.
   ④ 물감이 마르며 가장자리에 고이는 얼룩(워시 가장자리 짙어짐)과 아주 옅은 가장자리 어둡기
   쓰기: python3 scripts/medium_hawthorne.py <in.png> <out.webp> [--width 1280] [--seed 7] [--quality 78] [--tint 0.8]"""
import argparse, os
import numpy as np, cv2


def paper(h, w, rng):
    """누렇게 바랜 책 종이(BGR)와 고운 섬유 결."""
    n = rng.standard_normal((h // 3 + 1, w // 3 + 1)).astype(np.float32)
    n = cv2.resize(cv2.GaussianBlur(n, (0, 0), 2.0), (w, h))
    fib = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), sigmaX=5, sigmaY=.6)
    t = 1 + .022 * n + .012 * fib
    base = np.array([.74, .87, .93], np.float32)                     # BGR: 바랜 미색
    return base[None, None, :] * t[..., None]


def vignette(h, w, k):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    return 1 - k * np.clip(d - .6, 0, 1) ** 1.6


def finish(img, rng, tint=.8):
    h, w = img.shape[:2]
    f = img.astype(np.float32) / 255
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    # ① 먹: 밝기를 판화의 두 값 쪽으로 당김(부드러운 S 곡선, 선의 가늘기는 생성기 것 그대로)
    v = np.clip((g - .04) / .80, 0, 1)
    v = .55 * v + .45 * v * v * (3 - 2 * v)                            # 약한 S 곡선: 회색을 조금 줄이되 밤 그림의 어둠 속 선은 남김
    ink = 1 - v
    ink = cv2.GaussianBlur(ink, (0, 0), .45)                           # 인쇄 선 가장자리의 아주 작은 번짐
    pr = cv2.resize(cv2.GaussianBlur(rng.standard_normal((h // 48 + 2, w // 48 + 2)).astype(np.float32), (0, 0), 1.4), (w, h))
    ink = ink * np.clip(.93 + .06 * pr, .8, 1)                         # 인쇄 압력의 고르지 않음(먹이 덜 묻은 곳)
    ink = ink * np.where(rng.random((h, w)) < .02, .7, 1.0).astype(np.float32)
    pap = paper(h, w, rng)
    # ③ 손채색: 원본 빛깔의 색도만 엷게, 선보다 흐릿하게, 조금 어긋나게
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    a, b = lab[..., 1], lab[..., 2]
    chroma = np.sqrt(a * a + b * b)
    warm = np.clip((a - 18) / 25, 0, 1)                                # 붉은 불빛·진홍
    k = tint * (1 + .55 * warm)
    M = np.float32([[1, 0, rng.uniform(-3, 3)], [0, 1, rng.uniform(-3, 3)]])
    a2 = cv2.warpAffine(cv2.GaussianBlur(a * k, (0, 0), 4), M, (w, h), borderMode=cv2.BORDER_REFLECT)
    b2 = cv2.warpAffine(cv2.GaussianBlur(b * k, (0, 0), 4), M, (w, h), borderMode=cv2.BORDER_REFLECT)
    # 워시의 두께: 색이 있는 곳에만 종이를 조금 어둡게(물감 층), 가장자리에 고임
    wash = np.clip(cv2.GaussianBlur(chroma, (0, 0), 6) / 30, 0, 1)
    edge = np.abs(wash - cv2.GaussianBlur(wash, (0, 0), 10))
    pl = cv2.cvtColor(np.clip(pap, 0, 1), cv2.COLOR_BGR2LAB)
    pl[..., 0] = pl[..., 0] * (1 - .07 * wash - .25 * edge)
    pl[..., 1] = pl[..., 1] * .5 + a2
    pl[..., 2] = pl[..., 2] * .5 + b2
    tinted = np.clip(cv2.cvtColor(pl, cv2.COLOR_LAB2BGR), 0, 1)
    inkc = np.array([.10, .11, .14], np.float32)                       # BGR: 따뜻한 검정 잉크
    out = tinted * (1 - ink[..., None]) + inkc * ink[..., None]
    out = out * vignette(h, w, .07)[..., None]
    return np.clip(out * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=78)
    ap.add_argument('--tint', type=float, default=.8)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    out = finish(img, np.random.default_rng(a.seed), a.tint)
    if not cv2.imwrite(a.out, out, [cv2.IMWRITE_WEBP_QUALITY, a.quality]): raise SystemExit('저장 실패: ' + a.out)
    print(a.out, out.shape[1], 'x', out.shape[0], os.path.getsize(a.out) // 1024, 'KB')


if __name__ == '__main__':
    main()
