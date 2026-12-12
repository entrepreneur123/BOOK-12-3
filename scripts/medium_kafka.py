#!/usr/bin/env python3
"""『변신 · 시골 의사』 재료 후처리: 생성한 그림을 1910년대 프라하·빈·독일의 옛 그림 물성으로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②). OpenCV·NumPy·Pillow만 쓴다.

   --mode woodcut : 표현주의 흑백 목판(다리파·콜비츠) — 먹 한 색, 크림색 종이.
                    ① 회색조 → 국소 대비로 매끈한 중간 회색을 없애고 먹/종이 두 단계로(문턱은 국소 평균 기준)
                    ② 먹 면에 나뭇결(한 방향으로 늘인 잡음)과 먹이 덜 묻은 흰 긁힘 ③ 칼자국 가장자리의 거친 들쭉날쭉
                    ④ 고르지 않은 인쇄 압력 ⑤ 크림색 화지와 섬유 결
   --mode pen     : 펜·잉크 드로잉(쿠빈풍) — 세피아 먹, 묽은 회색 담채, 넓은 빈 종이.
                    ① 선과 빗금(국소 대비)만 진하게, 큰 어둠은 묽은 담채로 한 단계 들어 올림 ② 세피아 먹 색
                    ③ 펜 선 가장자리의 가는 번짐 ④ 누런 종이와 결, 가장자리 판 색 없이 종이 그대로
   쓰기: python3 scripts/medium_kafka.py <in.png> <out.webp> --mode woodcut|pen [--width 1280] [--seed 7] [--quality 72]"""
import argparse
import numpy as np, cv2


def paper(h, w, rng, base):
    fib = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .8)
    fib += cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 3) * .8
    blot = cv2.resize(rng.normal(0, 1, (h // 120 + 2, w // 120 + 2)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    return np.array(base, np.float32)[None, None] * (1 + .016 * fib[..., None] + .012 * blot[..., None])


def woodcut(img, rng):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    h, w = g.shape
    g = cv2.bilateralFilter(g, 9, .12, 5)
    loc = cv2.GaussianBlur(g, (0, 0), 18)
    v = g * .62 + (g - loc) * 1.4 + .19            # 전체 밝기와 국소 대비를 함께 본다
    # 나뭇결: 가로로 길게 늘인 잡음(판목의 결) — 먹 면에서만 보인다
    grain = cv2.resize(rng.normal(0, 1, (h, max(8, w // 40))).astype(np.float32), (w, h), interpolation=cv2.INTER_LINEAR)
    grain = cv2.GaussianBlur(grain, (0, 0), .7)
    edge = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.2)
    v = v + .035 * edge
    ink = (v < .46).astype(np.float32)               # 1 = 먹
    ink = cv2.medianBlur((ink * 255).astype(np.uint8), 3).astype(np.float32) / 255
    # 먹이 덜 묻은 결: 먹 면 안에 나뭇결을 따라 종이가 조금 비친다
    starve = (grain > 1.6).astype(np.float32) * ink * .85   # 또렷한 흰 결(흐릿한 얼룩 없음)
    a = np.clip(ink - starve, 0, 1)[..., None]
    base = paper(h, w, rng, [.82, .90, .95])          # BGR ≈ 크림색 화지
    inkc = np.array([.07, .07, .08], np.float32)
    f = base * (1 - a) + inkc * a
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def pen(img, rng):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    h, w = g.shape
    loc = cv2.GaussianBlur(g, (0, 0), 5)
    line = np.clip((loc - g) * 5.0, 0, 1)             # 선·빗금(주변보다 어두운 가는 결)
    wash = np.clip(1 - cv2.GaussianBlur(g, (0, 0), 3), 0, 1)
    wash = np.clip((wash - .2) / .8, 0, 1) ** 1.2 * .8     # 큰 어둠은 묽은 담채로만
    tone = np.clip(line + wash * (1 - line), 0, 1) ** .9
    bleed = cv2.GaussianBlur(tone, (0, 0), .6)
    tone = np.maximum(tone, bleed * .7)
    base = paper(h, w, rng, [.74, .86, .92])          # 누런 종이
    inkc = np.array([.10, .16, .22], np.float32)      # 세피아 먹(BGR)
    a = tone[..., None]
    f = base * (1 - a) + inkc * a
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--mode', choices=['woodcut', 'pen'], required=True)
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--quality', type=int, default=72)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: raise SystemExit('그림을 읽지 못함: ' + a.src)
    if img.shape[1] != a.width:
        img = cv2.resize(img, (a.width, round(img.shape[0] * a.width / img.shape[1])), interpolation=cv2.INTER_AREA)
    rng = np.random.default_rng(a.seed)
    out = woodcut(img, rng) if a.mode == 'woodcut' else pen(img, rng)
    from PIL import Image
    Image.fromarray(cv2.cvtColor(out, cv2.COLOR_BGR2RGB)).save(a.out, 'WEBP', quality=a.quality, method=6)
    print(a.out, out.shape[1], 'x', out.shape[0])


if __name__ == '__main__':
    main()
