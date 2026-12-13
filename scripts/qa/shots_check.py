#!/usr/bin/env python3
"""명세의 컷 상자(shots → 책 데이터 pics[].sh)가 실제로 그린 그림의 사람과 맞는지 잰다(12-13 조율 요청).
   명세는 그림을 그리기 전에 쓰므로, 생성기가 사람을 다른 자리에 그리면 리더가 그 문단에서 상자만 당겨
   주인공 얼굴이 화면 밖으로 잘린다(호손 7장 후퍼 목사가 PC에서 무릎만 보이던 일).

   python3 scripts/qa/shots_check.py <책 id> [--fix] [--yunet <yunet.onnx>] [-v]
   - 얼굴: 그림마다 YuNet 얼굴 상자 + sources/<책>-people.json의 hair 점(있으면, 뒤돌아선 사람의 머리).
     작은 얼굴(그림 폭의 2.5% 미만: 먼 군중)은 세지 않는다.
   - 판정(문단마다): 4값 상자 [x0,y0,x1,y1]는 그대로, 3값 [x,y,배율]은 PC 그림 판(세로가 긴 판에 3:2 그림 → 가로 약 62%)을
     배율로 나눈 창으로 어림한다.
       잘림 = 얼굴이 상자 가장자리에 걸침, 밖 = 얼굴이 통째로 상자 밖(그 문단에 안 보임).
   - --fix: 명세(sources/ill/spec/*.json)의 4값 상자를 걸린·밖 얼굴(머리 위 8%, 아래로 어깨까지 30%)까지 넓힌다.
     고친 뒤 build_ill.py → apply_ill(_json).py로 책에 다시 넣어야 화면에 반영된다. 3값 컷은 고치지 않고 알리기만 한다.
   종료 코드: 잘림·밖이 있으면 1(관문에 걸 수 있게), 없으면 0."""
import argparse, glob, json, os, subprocess, sys, urllib.request
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
YUNET_URL = 'https://huggingface.co/opencv/face_detection_yunet/resolve/main/face_detection_yunet_2023mar.onnx'
MIN_FACE = .025      # 그림 폭 대비: 이보다 작은 얼굴은 먼 군중으로 본다
DESK_W = .62         # PC 그림 판에서 3:2 그림이 보이는 가로 비율(배율 1)


def load_book(book):
    js = f"global.window={{}};require('{R}/app/book-{book}.js');const B=window.BOOKS['{book}']||window.BOOK;" \
         "console.log(JSON.stringify(B.ch.map(c=>(c.pics||[]).map(p=>({img:p.img,at:p.at,sh:p.sh||null})))))"
    r = subprocess.run(['node', '-e', js], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stderr)
    return json.loads(r.stdout)


def yunet_path(p):
    p = p or os.path.join(R, 'build', 'models', 'yunet.onnx')
    if not os.path.exists(p):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        urllib.request.urlretrieve(YUNET_URL, p)
    return p


def faces(img_path, model, people):
    """[(x0,y0,x1,y1, 출처)] 0~1. YuNet 얼굴 + people.json hair 점(얼굴과 겹치지 않는 것만)."""
    import cv2
    im = cv2.imread(img_path)
    if im is None: return None
    h, w = im.shape[:2]
    det = cv2.FaceDetectorYN.create(model, '', (w, h), .6, .3, 200)
    _, f = det.detect(im)
    out = []
    for r in ([] if f is None else f):
        x, y, fw, fh = (float(v) for v in r[:4])
        if fw / w < MIN_FACE: continue
        out.append((x / w, y / h, (x + fw) / w, (y + fh) / h, 'face'))
    for p in people:
        if p.get('k') != 'hair': continue
        cx, cy = p['x'], p['y']
        if any(a <= cx <= c and b - .05 <= cy <= d for a, b, c, d, _ in out): continue
        rx = max(p.get('rx', .02) * 1.6, MIN_FACE / 2)
        if rx * 2 < MIN_FACE: continue
        out.append((cx - rx, cy, cx + rx, cy + rx * 1.5 * w / h, 'head'))   # 머리카락 점 아래로 얼굴 높이만큼
    return out


def window(sh):
    if len(sh) == 4: return tuple(sh)
    x, y = sh[0], sh[1]; z = max(1, sh[2] if len(sh) > 2 else 1)
    hw, hh = DESK_W / z / 2, .5 / z
    x = min(max(x, hw), 1 - hw); y = min(max(y, hh), 1 - hh)
    return (x - hw, y - hh, x + hw, y + hh)


def judge(box, fs):
    x0, y0, x1, y1 = box; cut, out = [], []
    for a, b, c, d, src in fs:
        if a >= x0 and c <= x1 and b >= y0 and d <= y1: continue
        ix = max(0, min(c, x1) - max(a, x0)) * max(0, min(d, y1) - max(b, y0))
        (cut if ix > 0 else out).append((a, b, c, d, src))
    return cut, out


def spec_index():
    idx = {}
    for f in glob.glob(os.path.join(R, 'sources', 'ill', 'spec', '*.json')):
        try: d = json.load(open(f, encoding='utf-8'))
        except Exception: continue
        if isinstance(d, list):
            for x in d:
                if isinstance(x, dict) and 'id' in x: idx.setdefault(x['id'], f)
    return idx


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('book'); ap.add_argument('--fix', action='store_true')
    ap.add_argument('--yunet'); ap.add_argument('-v', action='store_true')
    a = ap.parse_args()
    model = yunet_path(a.yunet)
    pp = os.path.join(R, 'sources', f'{a.book}-people.json')
    PEOPLE = json.load(open(pp, encoding='utf-8')).get('pics', {}) if os.path.exists(pp) else {}
    ch = load_book(a.book)
    n_sh = n_cut = n_out = n_pt = 0; rows = []; fixes = {}
    cache = {}
    for ci, pics in enumerate(ch, 1):
        for p in pics:
            if not p['sh']: continue
            key = os.path.basename(p['img'])[:-5]
            if key not in cache: cache[key] = faces(os.path.join(R, 'app', p['img']), model, PEOPLE.get(key, []))
            fs = cache[key]
            if fs is None: rows.append(f'  {ci}장 {key}: 그림 파일 없음'); continue
            for k, sh in sorted(p['sh'].items(), key=lambda kv: int(kv[0])):
                n_sh += 1
                if len(sh) != 4: n_pt += 1
                cut, out = judge(window(sh), fs)
                if not cut and not out: continue
                n_cut += bool(cut); n_out += bool(out and not cut)
                rows.append(f"  {ci}장 문단 {k} {key}: 상자 {sh}{' (점·배율, PC 어림)' if len(sh) != 4 else ''}"
                            f" — 걸림 {len(cut)} · 밖 {len(out)}")
                if a.v:
                    for t in cut + out: rows.append(f"      {t[4]} [{t[0]:.2f},{t[1]:.2f},{t[2]:.2f},{t[3]:.2f}]")
                if len(sh) == 4:
                    x0, y0, x1, y1 = sh
                    for f0, f1, f2, f3, _ in cut + out:
                        x0, y0 = min(x0, f0 - .02), min(y0, f1 - .08)
                        x1, y1 = max(x1, f2 + .02), max(y1, f3 + .3)
                    fixes.setdefault(key, {})[k] = [round(max(0, x0), 2), round(max(0, y0), 2), round(min(1, x1), 2), round(min(1, y1), 2)]
    print(f'{a.book}: 컷 상자 {n_sh}개(점·배율 {n_pt}) · 얼굴이 걸려 잘리는 문단 {n_cut} · 얼굴이 통째로 밖인 문단 {n_out}'
          + (' · 그림 있는 문단에 컷 상자 없음(리더 자동 컷: 얼굴 지킴 guard)' if n_sh == 0 else ''))
    for r in rows: print(r)
    if a.fix and fixes:
        idx = spec_index(); done = 0
        for key, ks in fixes.items():
            f = idx.get(key)
            if not f: print(f'  명세 없음: {key}'); continue
            t = open(f, encoding='utf-8').read(); d = json.loads(t)
            for x in d:
                if x.get('id') == key:
                    for k, b in ks.items():
                        if k in (x.get('shots') or {}) and len(x['shots'][k]) == 4: x['shots'][k] = b; done += 1
            json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
            if t.endswith('\n'): open(f, 'a', encoding='utf-8').write('\n')
        print(f'--fix: 명세 상자 {done}개 넓힘 → build_ill.py·apply_ill(_json).py로 책에 다시 넣을 것')
    sys.exit(1 if (n_cut or n_out) else 0)


if __name__ == '__main__':
    main()
