#!/usr/bin/env python3
"""친절한 시작 점검(2026-12-12 사용자: “너무 원본만 떼오지 말고, 초반은 몰입과 이해를 위해 친절하게”).

  python3 scripts/qa/read_ease.py [app/book-<id>.js ...]   (없으면 index.html의 모든 책)

재는 것(본문 p만, 한국어 글자 수 기준):
  원문%   = ⟦한국어|원문⟧로 원문을 그대로 옮긴 문장의 비율. 목표 전체 35% 이하.
  앞원문% = 1~3장에서의 같은 비율. 목표 30% 이하(앞은 편집부의 글로 때·곳·사람·관계를 풀어 주며 끌고 간다).
  앞분량% = 1~3장이 책 본문에서 차지하는 비율. 목표 33% 이상(공통 지침: 앞 4분의 1에 35~40%).
기준을 벗어나면 줄 끝에 ✗와 이유를 적고, 하나라도 있으면 종료 코드 1.
"""
import json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LOAD = r"""
const vm=require('vm'),fs=require('fs');const out={};
for(const f of process.argv.slice(1)){const w={BOOKS:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
 for(const [id,b] of Object.entries(w.BOOKS)) out[id]=b.ch.map(c=>c.p||[]);}
process.stdout.write(JSON.stringify(out));
"""
MAX_Q, MAX_FRONT_Q, MIN_FRONT = 35, 30, 33


def measure(paras):
    total = quoted = 0
    for p in paras:
        t = re.sub(r'⟪!?|⟫', '', p)
        q = sum(len(m) for m in re.findall(r'⟦([^|⟧]*)\|[^⟧]*⟧', t))
        plain = re.sub(r'⟦([^|⟧]*)\|[^⟧]*⟧', r'\1', t)
        total += len(plain); quoted += q
    return total, quoted


def main():
    files = sys.argv[1:] or [f'{R}/app/{f}' for f in re.findall(
        r'<script src="(book-[\w-]+\.js)"', open(f'{R}/app/index.html', encoding='utf-8').read())]
    books = json.loads(subprocess.check_output(['node', '-e', LOAD, *files]))
    bad = 0
    print(f'{"책":<12}{"원문%":>6}{"앞원문%":>8}{"앞분량%":>8}')
    for bid, chs in books.items():
        A, Q = measure([p for c in chs for p in c])
        a3, q3 = measure([p for c in chs[:3] for p in c])
        qa, qf, fr = 100 * Q / A, 100 * q3 / a3, 100 * a3 / A
        why = [w for w, c in ((f'원문 {qa:.0f}%>{MAX_Q}', qa > MAX_Q), (f'앞 원문 {qf:.0f}%>{MAX_FRONT_Q}', qf > MAX_FRONT_Q),
                              (f'앞 분량 {fr:.0f}%<{MIN_FRONT}', fr < MIN_FRONT)) if c]
        bad += bool(why)
        print(f'{bid:<12}{qa:>5.0f}%{qf:>7.0f}%{fr:>7.0f}%  ' + ('✗ ' + ', '.join(why) if why else '✓'))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
