#!/usr/bin/env python3
"""삽화 속 얼굴만 단순하게 다시 칠한다(나머지 그림은 그대로).

AI 삽화의 얼굴은 눈동자 반짝임·볼 홍조·매끈한 입체 명암 때문에 'AI 얼굴' 티가 난다.
얼굴을 찾아(YuNet) 그 안에서만 유화 붓질처럼 다시 칠한다(르누아르·페르메이르의 얼굴처럼
이목구비를 붓 자국 몇 개로 암시). 얼굴 밖은 한 픽셀도 바꾸지 않는다.

  python3 scripts/simplify_faces.py <yunet.onnx> <in.webp> <out.webp> [--boxes x,y,w,h;...] [--amount .9] [--brush 1.0]
  (--boxes 를 주면 검출 대신 그 상자를 쓴다. 출력에 찾은 얼굴 상자를 찍는다.)
모델: OpenCV Zoo face_detection_yunet_2023mar.onnx
  (https://huggingface.co/opencv/face_detection_yunet/resolve/main/face_detection_yunet_2023mar.onnx)
가로 1280 기준 얼굴 긴 변 130px 미만에만 쓴다(큰 얼굴은 뭉개져 보여 다시 그려야 한다).
"""
import sys, argparse
import numpy as np, cv2


def detect(im, model, score=.6):
    h, w = im.shape[:2]
    det = cv2.FaceDetectorYN.create(model, '', (w, h), score, .3, 100)
    _, f = det.detect(im)
    return [] if f is None else [tuple(int(round(v)) for v in r[:4]) for r in f]


def kuwahara(img, r):
    """쿠와하라 필터: 네 귀퉁이 창 가운데 가장 고른 쪽의 평균색을 고른다 → 붓으로 찍어 바른 듯한 면."""
    k = r + 1
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    best = None; out = None
    for ax, ay in ((0, 0), (k - 1, 0), (0, k - 1), (k - 1, k - 1)):
        m = cv2.boxFilter(img, -1, (k, k), anchor=(ax, ay), borderType=cv2.BORDER_REFLECT)
        gm = cv2.boxFilter(g, -1, (k, k), anchor=(ax, ay), borderType=cv2.BORDER_REFLECT)
        g2 = cv2.boxFilter(g * g, -1, (k, k), anchor=(ax, ay), borderType=cv2.BORDER_REFLECT)
        v = g2 - gm * gm
        if out is None:
            out, best = m.copy(), v.copy()
        else:
            sel = v < best
            out[sel] = m[sel]; best[sel] = v[sel]
    return out


def simplify(im, box, amount=.9, brush=1.0):
    """얼굴(이마~턱, 머리칼 가장자리 조금 포함)을 유화 붓질처럼 다시 칠한다."""
    H, W = im.shape[:2]
    x, y, w, h = box
    pad = int(max(w, h) * .5)
    x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
    crop = im[y0:y1, x0:x1].astype(np.float32)
    ch, cw = crop.shape[:2]
    s = max(w, h) / 100.0                                   # 얼굴 크기에 비례(100px 얼굴 = 1)

    cx, cy = x - x0 + w / 2, y - y0 + h * .50
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    r = ((xx - cx) / (w * .62)) ** 2 + ((yy - cy) / (h * .66)) ** 2
    mask = np.clip((1.0 - r) / .45, 0, 1)
    mask = cv2.GaussianBlur(mask, (0, 0), max(1.5, 5.0 * s))

    # 1) 눈동자 반짝임·주근깨 같은 점 묘사를 먼저 지운다(가운데값)
    u8 = np.clip(crop, 0, 255).astype(np.uint8)
    md = int(max(3, round(3.2 * s))) | 1
    base = cv2.medianBlur(u8, min(md, 31)).astype(np.float32)
    # 2) 붓질: 쿠와하라를 두 번(큰 붓 → 작은 붓)
    r1 = int(max(2, round(4.2 * s * brush))); r2 = int(max(1, round(2.2 * s * brush)))
    pa = kuwahara(base, r1)
    pa = kuwahara(pa, r2)
    # 3) 붓 자국의 딱딱한 계단을 살짝 풀고, 붓결(가는 무늬)을 조금 얹는다
    pa = cv2.GaussianBlur(pa, (0, 0), max(.6, .9 * s))
    rng = np.random.default_rng(int(x * 7 + y * 13 + w))
    n = rng.normal(0, 1, (ch, cw)).astype(np.float32)
    st = cv2.GaussianBlur(n, (0, 0), sigmaX=max(1.2, 2.6 * s), sigmaY=max(.5, .7 * s))    # 가로로 긴 붓결
    st2 = cv2.GaussianBlur(n[::-1], (0, 0), sigmaX=max(.5, .7 * s), sigmaY=max(1.2, 2.2 * s))
    tex = (st / (st.std() + 1e-6) * .6 + st2 / (st2.std() + 1e-6) * .4)
    pa = pa * (1 + tex[..., None] * .028)
    hi = crop - cv2.GaussianBlur(crop, (0, 0), .8)                                         # 종이결은 그대로
    pa = pa + hi * .35

    a = (mask * amount)[..., None]
    out = im.copy()
    out[y0:y1, x0:x1] = np.clip(crop * (1 - a) + pa * a, 0, 255).astype(np.uint8)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('model'); ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--boxes', default=''); ap.add_argument('--amount', type=float, default=.9); ap.add_argument('--brush', type=float, default=1.0)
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
