#!/usr/bin/env python3
"""삽화 속 얼굴만 유화 붓질로 다시 칠한다(나머지 그림은 그대로).

AI 삽화의 얼굴은 눈동자 반짝임·속눈썹·주름·매끈한 입체 명암 때문에 'AI 얼굴' 티가 난다.
얼굴을 찾아(YuNet) 살갗 영역 안에서만 다시 칠한다: 가는 펜선과 점 묘사를 지우고,
큰 붓 → 작은 붓 순서로 윤곽을 따라 짧은 붓질을 얹는다(르누아르·페르메이르의 얼굴처럼
이목구비를 붓 자국 몇 개로 암시). 얼굴 밖은 한 픽셀도 바꾸지 않는다.

  python3 scripts/simplify_faces.py <yunet.onnx> <in.webp> <out.webp> [--boxes x,y,w,h;...] [--amount 1] [--brush 1]
  (--boxes 를 주면 검출 대신 그 상자를 쓴다. 출력에 찾은 얼굴 상자를 찍는다.)
모델: OpenCV Zoo face_detection_yunet_2023mar.onnx
  (https://huggingface.co/opencv/face_detection_yunet/resolve/main/face_detection_yunet_2023mar.onnx)
같은 그림·같은 상자면 결과가 늘 같다(난수 씨앗을 상자에서 만든다).
"""
import argparse
import numpy as np, cv2


def detect(im, model, score=.6):
    h, w = im.shape[:2]
    det = cv2.FaceDetectorYN.create(model, '', (w, h), score, .3, 100)
    _, f = det.detect(im)
    return [] if f is None else [tuple(int(round(v)) for v in r[:4]) for r in f]


def odd(v):
    return int(max(3, round(v))) | 1


def face_mask(crop, cx, cy, w, h, s):
    """얼굴 타원 안에서 살갗(가운데 살빛과 비슷한 색)이 이루는 볼록한 영역. 머리칼·배경은 건드리지 않는다."""
    ch, cw = crop.shape[:2]
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    r = ((xx - cx) / (w * .68)) ** 2 + ((yy - cy) / (h * .72)) ** 2
    ell = np.clip((1.0 - r) / .35, 0, 1)
    lab = cv2.cvtColor(np.clip(cv2.GaussianBlur(crop, (0, 0), max(1, 1.5 * s)), 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)
    core = ((xx - cx) / (w * .30)) ** 2 + ((yy - (cy + h * .05)) / (h * .30)) ** 2 < 1
    med = np.median(lab[core], axis=0)
    d = np.sqrt(((lab - med) * np.array([.55, 1.0, 1.0], np.float32)) ** 2).sum(2)
    skin = ((d < 30) & (r < 1)).astype(np.uint8)
    k = odd(3 * s)
    skin = cv2.morphologyEx(skin, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    n, lb, st, _ = cv2.connectedComponentsWithStats(skin)
    if n > 1:
        big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        pts = cv2.findNonZero((lb == big).astype(np.uint8))
        hull = np.zeros((ch, cw), np.uint8)
        cv2.fillConvexPoly(hull, cv2.convexHull(pts), 1)
        if hull.sum() > .25 * np.pi * w * h * .25:                  # 살갗을 제대로 못 찾으면 타원만 쓴다
            g = max(1.5, 4.0 * s)
            hull = cv2.GaussianBlur(cv2.dilate(hull, None, iterations=max(1, int(1.5 * s))).astype(np.float32), (0, 0), g)
            return np.minimum(cv2.GaussianBlur(ell, (0, 0), g), np.clip(hull * 1.25, 0, 1))
    return cv2.GaussianBlur(ell, (0, 0), max(1.5, 5.0 * s))


def strokes(canvas, ref, R, rng, mask, thr, minlen, maxlen, jit=.03):
    """ref와 많이 다른 곳마다, 윤곽(등명도선)을 따라 짧은 붓질 하나를 얹는다."""
    h, w = ref.shape[:2]
    g = cv2.cvtColor(ref, cv2.COLOR_BGR2GRAY)
    gx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3)
    diff = np.abs(canvas - ref).sum(2) / 3
    step = max(2, int(round(R)))
    pts = []
    for y0 in range(0, h, step):
        for x0 in range(0, w, step):
            if mask[min(h - 1, y0 + step // 2), min(w - 1, x0 + step // 2)] < .02:
                continue
            d = diff[y0:y0 + step, x0:x0 + step]
            if d.mean() > thr:
                i = int(d.argmax()); pts.append((x0 + i % d.shape[1], y0 + i // d.shape[1]))
    rng.shuffle(pts)
    th = max(1, int(round(1.8 * R)))
    for (x, y) in pts:
        col = ref[y, x] * (1 + rng.normal(0, jit)) + rng.normal(0, 1.2, 3)
        P = [(x, y)]; lx = ly = 0.0; cx, cy = float(x), float(y)
        for i in range(maxlen):
            ix, iy = int(round(cx)), int(round(cy))
            if not (0 <= ix < w and 0 <= iy < h):
                break
            if i >= minlen and np.abs(ref[iy, ix] - canvas[iy, ix]).sum() < np.abs(ref[iy, ix] - col).sum():
                break
            dx, dy = -gy[iy, ix], gx[iy, ix]
            n = (dx * dx + dy * dy) ** .5
            if n < 1e-3:
                if lx == 0 and ly == 0:
                    a = rng.uniform(0, 6.283); dx, dy = np.cos(a), np.sin(a)
                else:
                    dx, dy = lx, ly
            else:
                dx, dy = dx / n, dy / n
            if lx * dx + ly * dy < 0:
                dx, dy = -dx, -dy
            if lx or ly:
                dx, dy = .6 * dx + .4 * lx, .6 * dy + .4 * ly
                n = (dx * dx + dy * dy) ** .5 + 1e-6; dx, dy = dx / n, dy / n
            cx += dx * R; cy += dy * R; lx, ly = dx, dy
            P.append((int(round(cx)), int(round(cy))))
        cv2.polylines(canvas, [np.array(P, np.int32)], False, tuple(float(v) for v in col), th, cv2.LINE_AA)


def simplify(im, box, amount=1.0, brush=1.0):
    """얼굴(살갗 영역)을 유화 붓질로 다시 칠한다."""
    H, W = im.shape[:2]
    x, y, w, h = box
    pad = int(max(w, h) * .55)
    x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
    orig = im[y0:y1, x0:x1].astype(np.float32)
    rng = np.random.default_rng(int(x * 7 + y * 13 + w))
    # 작은 얼굴은 크게 늘려서 칠한 뒤 다시 줄인다(붓이 눈·입보다 굵어져 뭉개지지 않게)
    up = min(4.0, max(1.0, 170.0 / max(w, h)))
    crop = orig if up == 1 else cv2.resize(orig, None, fx=up, fy=up, interpolation=cv2.INTER_CUBIC)
    ch, cw = crop.shape[:2]
    w, h = w * up, h * up
    s = max(w, h) / 100.0                                   # 얼굴 크기에 비례(100px 얼굴 = 1)
    mask = face_mask(crop, (x - x0) * up + w / 2, (y - y0) * up + h * .5, w, h, s)

    # 1) 가는 펜선·속눈썹·주름(닫기)과 눈동자 반짝임·이 사이 흰 점(열기)을 지우고 면을 고르게
    u8 = np.clip(crop, 0, 255).astype(np.uint8)
    k = odd(1.3 * s); k2 = odd(.8 * s)
    cl = cv2.morphologyEx(u8, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    cl = cv2.morphologyEx(cl, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k2, k2)))
    base = cv2.addWeighted(u8, .28, cl, .72, 0)
    for _ in range(2):
        base = cv2.bilateralFilter(base, odd(5 * s), 38, max(2, 4 * s))
    base = base.astype(np.float32)

    # 2) 밑칠 위에 큰 붓 → 작은 붓
    canvas = cv2.GaussianBlur(base, (0, 0), max(1.0, 2.5 * s))
    # 큰 얼굴(가로 1280 기준 약 170px 이상)은 붓 자국이 모자이크처럼 보이지 않게 가는 붓을 한 번 더 쓴다
    for R, thr, mn, mx in ((2.4, 9.0, 2, 6), (1.2, 8.0, 2, 5), (.65, 6.0, 1, 4)) + (((.36, 4.5, 1, 4),) if s > 1.7 else ()):
        Rp = max(1.2, R * s * brush)
        ref = cv2.GaussianBlur(base, (0, 0), max(.5, Rp * .55))
        strokes(canvas, ref, Rp, rng, mask, thr, mn, mx)
        canvas = cv2.GaussianBlur(canvas, (0, 0), max(.4, Rp * .38))

    # 3) 캔버스 결을 조금 얹고, 원래 종이결도 조금 남긴다
    n = rng.normal(0, 1, (ch, cw)).astype(np.float32)
    tex = cv2.GaussianBlur(n, (0, 0), max(.6, .5 * s))
    canvas = canvas * (1 + (tex / (tex.std() + 1e-6))[..., None] * .014)
    canvas += (crop - cv2.GaussianBlur(crop, (0, 0), .8)) * .25

    if up != 1:
        size = (orig.shape[1], orig.shape[0])
        canvas = cv2.resize(canvas, size, interpolation=cv2.INTER_AREA)
        mask = cv2.resize(mask, size, interpolation=cv2.INTER_AREA)
    a = (mask * amount)[..., None]
    out = im.copy()
    out[y0:y1, x0:x1] = np.clip(orig * (1 - a) + canvas * a, 0, 255).astype(np.uint8)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('model'); ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--boxes', default=''); ap.add_argument('--amount', type=float, default=1.0); ap.add_argument('--brush', type=float, default=1.0)
    ap.add_argument('--min', type=int, default=22)                 # 이보다 작은 얼굴은 그대로(어차피 점 몇 개)
    a = ap.parse_args()
    im = cv2.imread(a.src, cv2.IMREAD_COLOR)
    boxes = [tuple(int(v) for v in b.split(',')) for b in a.boxes.split(';') if b] or detect(im, a.model)
    out = im
    for b in boxes:
        if max(b[2], b[3]) >= a.min:
            out = simplify(out, b, a.amount, a.brush)
    q = [cv2.IMWRITE_WEBP_QUALITY, 88] if a.dst.endswith('.webp') else [cv2.IMWRITE_JPEG_QUALITY, 92]
    cv2.imwrite(a.dst, out, q)
    print(a.src.split('/')[-1], len(boxes), ';'.join(','.join(map(str, b)) for b in boxes))


if __name__ == '__main__':
    main()
