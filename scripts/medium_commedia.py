#!/usr/bin/env python3
"""『신곡』 재료 후처리: 생성한 그림을 15세기 이탈리아에서 『신곡』을 그린 두 가지 옛 매체로 마감한다.
   흐리게 덮지 않는다(PLAYBOOK 11절 ②). 견본용(사용자가 고르기 전).

   --mode tempera : 시에나 필사본 채색(조반니 디 파올로의 『신곡』 채식, 1440년대) — 송아지 피지 위 달걀 템페라.
                    ① 평균 이동으로 색 면을 고르게(잔 얼룩·매끈한 그러데이션 정리) ② 채도를 조금 빼고 크림색 피지 쪽으로
                    ③ 템페라의 짧은 붓질 결(가는 해칭 방향 잡음) ④ 피지 결과 얼룩 ⑤ 아주 옅은 균열(흰 점은 눈처럼 보여 넣지 않음)
   --mode pen     : 보티첼리의 『신곡』 소묘(1480~90년대) — 양피지 위 갈색 잉크 펜선, 색은 몇 군데만 바래게.
                    ① 원본의 어두운 선만 뽑아 둠 ② 명암(중간 회색)을 양피지 바탕으로 덜어 냄 ③ 남은 색을 아주 옅게
                    ④ 양피지 바탕·얼룩·여우 반점 ⑤ 뽑아 둔 선을 갈색 철 잉크로 다시 얹음(선 굵기 고르지 않게)
   쓰기: python3 scripts/medium_commedia.py <in.png> <out.webp> --mode tempera|pen [--width 1280] [--seed 7]"""
import argparse, os, sys
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from medium_demian import cracks   # 보로노이 균열(데미안과 같은 함수를 빌려 씀)


def blotch(h, w, rng, scale, k):
    """낮은 주파수 얼룩(피지·양피지의 고르지 않은 색)."""
    n = rng.random((max(2, h // scale), max(2, w // scale))).astype(np.float32)
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
    return 1 + k * (n - .5)


def grain(h, w, rng, k):
    """가는 섬유 결."""
    g = rng.normal(0, 1, (h, w)).astype(np.float32)
    g = cv2.GaussianBlur(g, (0, 0), .7)
    return 1 + k * g


def tempera(img, rng):
    h, w = img.shape[:2]
    m = cv2.pyrMeanShiftFiltering(img, 7, 18)
    f = m.astype(np.float32) / 255
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    lab[..., 1] *= .9
    lab[..., 2] = lab[..., 2] * .9 + 3.5            # 크림색 피지 쪽
    f = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2BGR), 0, 1)
    # 짧은 템페라 붓질: 한 방향으로 늘인 잡음을 아주 옅게
    s = rng.normal(0, 1, (h, w)).astype(np.float32)
    k = np.zeros((9, 9), np.float32); np.fill_diagonal(k, 1 / 9)
    s = cv2.filter2D(s, -1, k)
    lum = f.mean(2, keepdims=True)
    f = f * (1 + .05 * s[..., None] * (.3 + lum))
    f = f * blotch(h, w, rng, 90, .06)[..., None] * grain(h, w, rng, .018)[..., None]
    # 물감이 벗겨진 흰 점은 넣지 않는다(눈송이처럼 보여서). 옅은 균열만.
    f = f * (1 - .05 * cracks(h, w, rng, 70)[..., None])
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def pen(img, rng):
    h, w = img.shape[:2]
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    # ① 선: 주변보다 뚜렷이 어두운 가는 부분만
    local = cv2.GaussianBlur(g, (0, 0), 3)
    line = np.clip((local - g - .035) * 7, 0, 1)
    line = np.maximum(line, np.clip((.32 - g) * 2.2, 0, 1) * .8)
    # ② 바탕: 양피지 색, 명암은 아주 조금만 남김
    parch = np.array([.70, .82, .90], np.float32)    # BGR 옅은 양피지
    f = img.astype(np.float32) / 255
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
    sat = hsv[..., 1:2]
    tint = f / np.maximum(f.mean(2, keepdims=True), 1e-3)          # 원래 색의 기운만
    base = parch * (1 - .16 * (1 - local[..., None]))
    col = base * (1 + .55 * np.clip(sat * 1.4, 0, 1) * (tint - 1))   # ③ 바랜 색
    col = col * blotch(h, w, rng, 120, .08)[..., None] * grain(h, w, rng, .015)[..., None]
    fox = cv2.GaussianBlur((rng.random((h, w)) > .999992).astype(np.float32), (0, 0), 9)
    fx = np.clip(fox * 300, 0, .10)[..., None]
    col = col * (1 - fx * np.array([1.6, 1.0, .5], np.float32))   # 갈색 여우 반점
    # ⑤ 갈색 철 잉크, 압력이 고르지 않게
    ink = np.array([.12, .20, .30], np.float32)
    press = .78 + .22 * blotch(h, w, rng, 40, .9)
    a = np.clip(line * press, 0, 1)[..., None]
    out = col * (1 - a) + ink * a
    return np.clip(out * 255, 0, 255).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--mode', choices=['tempera', 'pen'], required=True)
    ap.add_argument('--width', type=int, default=1280); ap.add_argument('--seed', type=int, default=7)
    a = ap.parse_args()
    img = cv2.imread(a.src, cv2.IMREAD_COLOR)
    if img is None: sys.exit('읽을 수 없음: ' + a.src)
    rng = np.random.default_rng(a.seed)
    out = tempera(img, rng) if a.mode == 'tempera' else pen(img, rng)
    if out.shape[1] != a.width:
        out = cv2.resize(out, (a.width, round(out.shape[0] * a.width / out.shape[1])), interpolation=cv2.INTER_AREA)
    cv2.imwrite(a.dst, out, [cv2.IMWRITE_WEBP_QUALITY, 86])


if __name__ == '__main__':
    main()
