#!/usr/bin/env python3
"""『데미안』 전용 재료 후처리: 생성한 그림을 '오래된 캔버스 유화'의 물성으로 마감한다(2026-12-04 밤 화풍 결정).
   흐리게 덮지 않는다. 하는 일은 넷뿐:
   1) 캔버스 결: 날실·씨실의 미세한 요철을 밝은 곳에서 조금 더 보이게(±3% 안팎)
   2) 물감 두께: 밝기의 잔결을 왼쪽 위 빛으로 살짝 돋을새김(붓 자국이 표면에 앉은 느낌)
   3) 바랜 바니시: 밝은 곳의 파랑을 조금 눌러 따뜻하게, 가장 어두운 곳은 아주 조금 들어 올림(검정이 잉크처럼 죽지 않게)
   4) 미세 균열(크라클뤼르): 아주 옅은 가는 금, 밝은 칠 위에서만
   선택: --erase x0,y0,x1,y1[@dx,dy] (원본 픽셀 좌표) 생성기가 멋대로 그려 넣은 서명 같은 낙서를 곁의 칠로 옮겨 덮음. 여러 번 줄 수 있다.
   쓰기: python3 scripts/medium_demian.py <in.png> <out.webp> [--erase ...] [--width 1280] [--seed 7]"""
import argparse
import numpy as np, cv2


def weave(h, w, rng, period=3.2):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    jx = cv2.resize(rng.normal(0, 1, (h // 40 + 2, w // 40 + 2)).astype(np.float32), (w, h)) * .6
    t = np.sin(2 * np.pi * (x + jx) / period) * np.sin(2 * np.pi * (y - jx) / period)
    n = rng.normal(0, .5, (h, w)).astype(np.float32)
    return cv2.GaussianBlur(t + n, (0, 0), .6)


def cracks(h, w, rng, cell=46):
    """보로노이 경계로 만든 균열 그물(0~1, 1이 금)."""
    pts = np.stack([rng.uniform(0, w, (h * w) // (cell * cell)), rng.uniform(0, h, (h * w) // (cell * cell))], 1).astype(np.float32)
    sub = cv2.Subdiv2D((0, 0, w, h))
    for p in pts: sub.insert((float(min(w - 1, p[0])), float(min(h - 1, p[1]))))
    m = np.zeros((h, w), np.uint8)
    facets, _ = sub.getVoronoiFacetList([])
    for f in facets:
        f = f.astype(np.int32)
        # 금은 곧지 않다: 꼭짓점을 조금씩 흔든다
        f = f + rng.integers(-2, 3, f.shape).astype(np.int32)
        cv2.polylines(m, [f], True, 255, 1, cv2.LINE_AA)
    # 금마다 짙기가 다르게
    v = cv2.resize(rng.uniform(.2, 1, (h // 60 + 2, w // 60 + 2)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    return (m.astype(np.float32) / 255) * np.clip(v, 0, 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--erase', action='append', default=[])
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    a = ap.parse_args()
    rng = np.random.default_rng(a.seed)
    im = cv2.imread(a.src, cv2.IMREAD_COLOR)
    for e in a.erase:
        # x0,y0,x1,y1@dx,dy: 곁의 칠(dx,dy만큼 떨어진 곳)을 가장자리를 부드럽게 해서 옮겨 덮는다(메워 칠하면 매끈한 얼룩이 남으므로)
        box, _, off = e.partition('@'); x0, y0, x1, y1 = map(int, box.split(','))
        dx, dy = map(int, off.split(',')) if off else (-(x1 - x0) - 10, 0)
        m = 14; X0, Y0, X1, Y1 = x0 - m, y0 - m, x1 + m, y1 + m
        src = im[Y0 + dy:Y1 + dy, X0 + dx:X1 + dx].astype(np.float32)
        al = np.zeros((Y1 - Y0, X1 - X0), np.float32); al[m:-m, m:-m] = 1; al = cv2.GaussianBlur(al, (0, 0), m / 2.5)[..., None]
        im[Y0:Y1, X0:X1] = (im[Y0:Y1, X0:X1] * (1 - al) + src * al).astype(np.uint8)
    h0, w0 = im.shape[:2]
    if a.width and w0 != a.width:
        im = cv2.resize(im, (a.width, round(h0 * a.width / w0)), interpolation=cv2.INTER_AREA)
    h, w = im.shape[:2]
    f = im.astype(np.float32) / 255
    L = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    # 2) 물감 두께: 잔결(high-pass)을 왼쪽 위 빛으로 돋을새김
    hp = L - cv2.GaussianBlur(L, (0, 0), 2.2)
    gx = cv2.Sobel(hp, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(hp, cv2.CV_32F, 0, 1, ksize=3)
    relief = -(gx + gy) * .55
    # 1) 캔버스 결
    wv = weave(h, w, rng) * .022 * (.35 + .65 * L)
    f = f * (1 + relief[..., None] + wv[..., None])
    # 3) 바랜 바니시: 밝은 곳의 파랑을 눌러 따뜻하게, 검정을 아주 조금 들어 올림
    hl = np.clip((L - .45) / .55, 0, 1)[..., None]
    warm = np.array([.93, .985, 1.02], np.float32)  # B, G, R
    f = f * (1 - hl * .55) + f * warm * (hl * .55)
    f = .022 + f * .978
    # 4) 미세 균열: 밝은 칠 위에서만 아주 옅게(어두운 선 + 한쪽에 가는 밝은 가장자리)
    cr = cracks(h, w, rng)
    lit = np.clip((L - .3) / .5, 0, 1)
    f = f * (1 - (cr * lit * .10)[..., None])
    f = f + (np.roll(cr, 1, 0) * lit * .025)[..., None]
    out = np.clip(f * 255 + .5, 0, 255).astype(np.uint8)
    if a.out.endswith('.webp'):
        cv2.imwrite(a.out, out, [cv2.IMWRITE_WEBP_QUALITY, 86])
    else:
        cv2.imwrite(a.out, out)
    print(a.out, w, h)


if __name__ == '__main__':
    main()
