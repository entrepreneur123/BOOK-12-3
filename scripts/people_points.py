#!/usr/bin/env python3
"""삽화 속 사람을 찾아(자세 추정) 머리카락이 흔들릴 곳과 숨 쉴 곳(가슴)을 잰다.

  python3 scripts/people_points.py <yolov8-pose.onnx> <img 폴더> <out.json> [--faces yunet.onnx] [--sheet 폴더]
출력: {그림 이름: [{k:"hair"|"breathe", x, y, rx, ry, a}]}  (그림 크기 기준 0~1, a = 움직임 세기)
모델: YOLOv8 pose ONNX(https://huggingface.co/Xenova/yolov8s-pose/resolve/main/onnx/model.onnx). 검출에만 쓰고 앱에 싣지 않는다.
--faces 를 주면 얼굴 상자를 피해 잡는다(머리카락은 이마 위로, 가슴은 턱 아래로: 얼굴이 일그러지지 않게).
그림마다 큰 사람부터 3명까지. 뒤돌아선 사람도 어깨·귀로 잡는다. --sheet 를 주면 잰 자리를 그려 넣은 확인용 그림을 남긴다.
scripts/apply_ill.py 가 sources/<책>-people.json 을 읽어 그림의 m(움직임)에 넣는다."""
import argparse, glob, json, os
import numpy as np, cv2, onnxruntime as ort


def detect(im, model, score=.6):
    """YuNet 얼굴: (x, y, w, h, 오른눈 x·y, 왼눈 x·y, 코 x·y, 입꼬리 둘 x·y)"""
    h, w = im.shape[:2]
    _, f = cv2.FaceDetectorYN.create(model, '', (w, h), score, .3, 100).detect(im)
    return [] if f is None else [tuple(float(v) for v in r[:14]) for r in f]

def letterbox(im, S=640):
    h, w = im.shape[:2]; r = min(S / w, S / h); nw, nh = round(w * r), round(h * r)
    out = np.full((S, S, 3), 114, np.uint8); x0, y0 = (S - nw) // 2, (S - nh) // 2
    out[y0:y0 + nh, x0:x0 + nw] = cv2.resize(im, (nw, nh), interpolation=cv2.INTER_AREA)
    return out, r, x0, y0

def people(sess, im, conf=.4):
    lb, r, x0, y0 = letterbox(im)
    x = cv2.cvtColor(lb, cv2.COLOR_BGR2RGB).astype(np.float32).transpose(2, 0, 1)[None] / 255
    o = sess.run(None, {sess.get_inputs()[0].name: x})[0][0].T                    # (8400, 56)
    o = o[o[:, 4] > conf]
    if not len(o): return []
    b = np.stack([o[:, 0] - o[:, 2] / 2, o[:, 1] - o[:, 3] / 2, o[:, 2], o[:, 3]], 1)
    keep = cv2.dnn.NMSBoxes(b.tolist(), o[:, 4].tolist(), conf, .5)
    res = []
    for i in np.array(keep).flatten():
        k = o[i, 5:].reshape(17, 3).copy(); k[:, 0] = (k[:, 0] - x0) / r; k[:, 1] = (k[:, 1] - y0) / r
        bb = b[i].copy(); bb[0] = (bb[0] - x0) / r; bb[1] = (bb[1] - y0) / r; bb[2] /= r; bb[3] /= r
        res.append((float(o[i, 4]), bb, k))
    return res

def regions(p, W, H, faces=()):
    c, bb, k = p
    ok = lambda i, t=.35: k[i, 2] > t
    pt = lambda i: k[i, :2]
    if not (ok(5) and ok(6)): return []
    sm = (pt(5) + pt(6)) / 2; sw = float(np.linalg.norm(pt(5) - pt(6)))
    hip = (pt(11) + pt(12)) / 2 if ok(11, .3) and ok(12, .3) else None
    tl = float(np.linalg.norm(hip - sm)) if hip is not None else 0
    head = [pt(i) for i in (0, 1, 2, 3, 4) if ok(i, .3)]
    ears = float(np.linalg.norm(pt(3) - pt(4))) if ok(3, .3) and ok(4, .3) else 0
    u = max(sw, .55 * tl, 1.9 * ears)                                               # 어깨너비쯤 되는 크기 단위(옆모습이면 몸통 길이로)
    if u < .05 * W: return []                                                        # 너무 작은 사람은 건너뜀
    hr = .40 * u
    hc = np.mean(head, 0) if head else sm - np.array([0, 1.25 * hr])
    if np.linalg.norm(hc - sm) > 2.6 * u: hc = sm - np.array([0, 1.25 * hr])       # 엉뚱한 머리 위치는 버림
    out = [{"k": "hair", "x": hc[0] / W, "y": (hc[1] - .55 * hr) / H, "rx": 1.15 * hr / W, "ry": 1.0 * hr / H,
            "a": float(np.clip(.045 * hr / W, .0012, .0042))}]
    ch = sm + (hip - sm) * .30 if hip is not None else sm + np.array([0, .45 * u])
    out.append({"k": "breathe", "x": ch[0] / W, "y": ch[1] / H, "rx": .62 * u / W, "ry": .55 * u / H,
                "a": float(np.clip(.022 * u / W, .0010, .0036))})
    x0, y0, bw, bh = bb                                                              # 이 사람 상자 안에서 머리에 가장 가까운 얼굴
    near = [f for f in faces if x0 - .1 * bw < f[0] + f[2] / 2 < x0 + 1.1 * bw and y0 - .1 * bh < f[1] + f[3] / 2 < y0 + .6 * bh
            and np.hypot(f[0] + f[2] / 2 - hc[0], f[1] + f[3] / 2 - hc[1]) < max(1.8 * hr, 1.2 * max(f[2], f[3]))]
    f = min(near, key=lambda f: np.hypot(f[0] + f[2] / 2 - hc[0], f[1] + f[3] / 2 - hc[1])) if near else None
    if f is not None:                                                                # 얼굴이 보이면: 머리카락은 눈에서 정수리 쪽으로(고개 기울기를 따라), 가슴은 턱 아래로
        fx, fy, fw, fh = f[:4]; eye = (np.array(f[4:6]) + np.array(f[6:8])) / 2; mouth = (np.array(f[10:12]) + np.array(f[12:14])) / 2
        up = eye - mouth; n = float(np.linalg.norm(up)); up = up / n if n > .15 * fh else np.array([0., -1.])
        if up[1] > -.2: up = np.array([0., -1.])                                    # 누운 얼굴 등: 위쪽으로만
        nose = np.array(f[8:10]); side = float(np.clip((nose[0] - eye[0]) / fw, -.45, .45))   # 옆얼굴이면 머리카락은 얼굴 뒤쪽에 있다
        c = eye + up * .47 * fh - np.array([side * .75 * fw, 0.])
        out[0].update(x=c[0] / W, y=c[1] / H, rx=.62 * fw / W, ry=.36 * fh / H, a=float(np.clip(.05 * fw / W, .0012, .0042)))
        out[1]["y"] = max(out[1]["y"], (fy + fh) / H + out[1]["ry"])
    def hits(o):                                                                     # 다른 사람의 얼굴을 덮으면(일그러짐) 그 자리는 버린다
        for g in faces:
            if g is f: continue
            gx, gy = (g[0] + g[2] / 2) / W, (g[1] + g[3] * .55) / H
            if ((gx - o["x"]) / (o["rx"] + .35 * g[2] / W)) ** 2 + ((gy - o["y"]) / (o["ry"] + .35 * g[3] / H)) ** 2 < 1: return True
        return False
    out = [o for o in out if not hits(o)]
    for o in out:
        for kk in ("x", "y", "rx", "ry"): o[kk] = round(float(min(1, max(0, o[kk]))), 3)
        o["a"] = round(o["a"], 4)
    return out

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('model'); ap.add_argument('dir'); ap.add_argument('out'); ap.add_argument('--sheet', default=''); ap.add_argument('--faces', default='')
    ap.add_argument('--max', type=int, default=3)
    a = ap.parse_args()
    sess = ort.InferenceSession(a.model, providers=['CPUExecutionProvider'])
    res = {}
    if a.sheet: os.makedirs(a.sheet, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(a.dir, '*.webp'))):
        im = cv2.imread(f); H, W = im.shape[:2]; name = os.path.basename(f)[:-5]
        ps = sorted(people(sess, im), key=lambda p: -p[1][2] * p[1][3])
        faces = detect(im, a.faces) if a.faces else []
        rs = []
        for p in ps:
            r = regions(p, W, H, faces)
            if r: rs.append(r)
            if len(rs) >= a.max: break
        res[name] = [x for r in rs for x in r]
        if a.sheet:
            for x in res[name]:
                col = (60, 220, 255) if x["k"] == "hair" else (90, 255, 120)
                cv2.ellipse(im, (int(x["x"] * W), int(x["y"] * H)), (int(x["rx"] * W), int(x["ry"] * H)), 0, 0, 360, col, 2)
            cv2.putText(im, name, (12, 34), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
            cv2.imwrite(os.path.join(a.sheet, name + '.jpg'), cv2.resize(im, (640, round(640 * H / W))), [cv2.IMWRITE_JPEG_QUALITY, 80])
    json.dump(res, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, separators=(',', ':'))
    n = sum(1 for v in res.values() if v)
    print(f'{a.out}: 그림 {len(res)}장 중 {n}장, 움직일 곳 {sum(len(v) for v in res.values())}군데')

if __name__ == '__main__':
    main()
