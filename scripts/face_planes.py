#!/usr/bin/env python3
"""유화로 다시 칠한 삽화(oil_paint.py)의 얼굴을 '흐리지 않고 묘사만 줄인' 얼굴로 바꾼다.

얼굴을 흐리면 지운 것처럼 보인다. 여기서는 원본 얼굴에서 가는 선(속눈썹·주름·펜선)과
작은 반짝임(눈동자 하이라이트)만 지우고, 살갗의 매끈한 그러데이션을 몇 개의 붓 면으로 뭉친다.
눈·코·입의 자리와 윤곽은 또렷하게 남는다(19세기 유화의 작은 얼굴처럼).

  python3 scripts/face_planes.py <yunet.onnx> <원본.webp> <유화 처리본.webp> <out.webp> [--flat 1] [--min 14]
색조는 oil_paint.py와 같은 값으로 맞춘다. 같은 입력이면 결과가 늘 같다.
"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from simplify_faces import detect, odd

SAT, WARM, DARK = .88, .06, .10                      # oil_paint.py 의 기본값과 같게


def grade(bgr, lum_k):
    hsv = cv2.cvtColor(np.clip(bgr, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] *= SAT
    c = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
    c = c ** (1 + DARK * lum_k)
    return c * np.array([1 - WARM * 1.6, 1 - WARM * .35, 1.0], np.float32)


def planes(crop, s, flat=1.0):
    """crop(uint8, 얼굴 긴 변 약 100*s px): 가는 선·반짝임을 지우고 면으로 뭉친다. 가장자리는 또렷하게."""
    k1, k2 = odd(1.6 * s), odd(1.3 * s)
    x = cv2.morphologyEx(crop, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k1, k1)))   # 속눈썹·주름·펜선
    x = cv2.morphologyEx(x, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k2, k2)))       # 눈동자 반짝임
    x = cv2.addWeighted(crop, .22, x, .78, 0)
    for _ in range(2):
        x = cv2.bilateralFilter(x, odd(6 * s), 30 * flat, 5 * s)
    x = cv2.pyrMeanShiftFiltering(x, 5 * s, 15 * flat, maxLevel=1)                                        # 붓 면
    x = cv2.GaussianBlur(x, (0, 0), .45 * s)                                                              # 면 사이 턱만 살짝 녹임
    return x


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('model'); ap.add_argument('orig'); ap.add_argument('painted'); ap.add_argument('dst')
    ap.add_argument('--flat', type=float, default=1.0); ap.add_argument('--min', type=int, default=14)
    ap.add_argument('--keep', type=float, default=.0)                # 유화 처리본을 얼굴 안에 얼마나 남길지
    a = ap.parse_args()
    orig = cv2.imread(a.orig, cv2.IMREAD_COLOR); out = cv2.imread(a.painted, cv2.IMREAD_COLOR).astype(np.float32) / 255
    H, W = orig.shape[:2]
    assert out.shape[:2] == (H, W), 'size mismatch'
    # oil_paint.py 와 같은 밝기 기준(전체 그림의 평균 밝기)으로 어두운 톤을 누른다
    hsv = cv2.cvtColor(orig, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] *= SAT
    lum = float(cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).mean()) / 255
    lum_k = min(1.0, max(0.0, (lum - .22) / .2))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    vig = 1 - .14 * np.clip(((((xx / W - .5) ** 2 + (yy / H - .5) ** 2) ** .5) - .42) / .3, 0, 1) ** 1.5
    boxes = [b for b in detect(orig, a.model) if max(b[2], b[3]) >= a.min]
    rng = np.random.default_rng(11)
    for (x, y, w, h) in boxes:
        m = max(w, h); pad = int(m * .75)
        x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
        crop = orig[y0:y1, x0:x1]
        up = min(6.0, max(1.0, 200.0 / m))
        big = crop if up == 1 else cv2.resize(crop, None, fx=up, fy=up, interpolation=cv2.INTER_CUBIC)
        p = planes(big, m * up / 100.0, a.flat)
        if up != 1:
            p = cv2.resize(p, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA)
        g = grade(p.astype(np.float32), lum_k) * vig[y0:y1, x0:x1, None]
        g *= (1 + cv2.GaussianBlur(rng.normal(0, 1, g.shape[:2]).astype(np.float32), (0, 0), .7) * .012)[..., None]   # 캔버스 결
        r = ((xx[y0:y1, x0:x1] - (x + w / 2)) / (w * .66)) ** 2 + ((yy[y0:y1, x0:x1] - (y + h * .5)) / (h * .74)) ** 2
        k = cv2.GaussianBlur(np.clip((1.18 - r) / .40, 0, 1), (0, 0), max(.8, .035 * m))[..., None] * (1 - a.keep)
        out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - k) + g * k
    q = [cv2.IMWRITE_WEBP_QUALITY, 90] if a.dst.endswith('.webp') else [cv2.IMWRITE_JPEG_QUALITY, 92]
    cv2.imwrite(a.dst, np.clip(out * 255, 0, 255).astype(np.uint8), q)
    print(os.path.basename(a.orig), len(boxes))


if __name__ == '__main__':
    main()
