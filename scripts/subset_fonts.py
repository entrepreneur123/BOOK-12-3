#!/usr/bin/env python3
"""앱에서 실제로 쓰는 글자만 남겨 웹 글꼴을 가볍게 만든다.

사용법:  python3 scripts/subset_fonts.py
  - 원본 글꼴은 .fonts-src/ 에 받는다(npm pack, 저장소에는 넣지 않음).
  - 글자 목록: app/index.html + app/book-*.js 에 나오는 모든 글자 + ASCII.
  - Pretendard(UI): 저작자가 배포한 동적 서브셋 파일 가운데 필요한 조각만 app/fonts/pretendard/ 로 복사.
  - 마루 부리(본문): 필요한 글자만 남기고, OFL에 따라 수정본임을 밝히려 글꼴 이름을 'Munjang Buri'로 바꾼다.
  - 만든 @font-face 규칙은 app/index.html 의 /*FONTS*/ ... /*/FONTS*/ 사이에 넣는다.
  본문(app/book-*.js)이나 화면 글자를 고친 뒤에는 다시 실행할 것. 빠진 글자는 시스템 글꼴로 보인다.
"""
import glob, os, re, shutil, subprocess, sys, tarfile
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '.fonts-src')
OUT = os.path.join(ROOT, 'app', 'fonts')
PKGS = {'pretendard': 'pretendard@1.3.9', 'maruburi': '@kfonts/maruburi@0.1.0'}


def fetch():
    os.makedirs(SRC, exist_ok=True)
    for name, spec in PKGS.items():
        d = os.path.join(SRC, name)
        if os.path.isdir(d):
            continue
        tgz = subprocess.check_output(['npm', 'pack', spec, '--silent'], cwd=SRC, text=True).strip().splitlines()[-1]
        with tarfile.open(os.path.join(SRC, tgz)) as t:
            t.extractall(d, filter='data')
        os.remove(os.path.join(SRC, tgz))


def used_chars():
    files = [os.path.join(ROOT, 'app', 'index.html')] + glob.glob(os.path.join(ROOT, 'app', 'book-*.js'))
    s = set(chr(c) for c in range(0x20, 0x7f))
    for f in files:
        s |= set(open(f, encoding='utf-8').read())
    return {c for c in s if ord(c) >= 0x20}


def parse_ranges(r):
    out = []
    for part in r.split(','):
        part = part.strip()[2:]
        a, _, b = part.partition('-')
        out.append((int(a, 16), int(b or a, 16)))
    return out


def pretendard(chars):
    base = os.path.join(SRC, 'pretendard', 'package', 'dist', 'web', 'variable')
    css = open(os.path.join(base, 'pretendardvariable-dynamic-subset.css'), encoding='utf-8').read()
    dst = os.path.join(OUT, 'pretendard')
    shutil.rmtree(dst, ignore_errors=True)
    os.makedirs(dst)
    codes = {ord(c) for c in chars}
    rules, size = [], 0
    for m in re.finditer(r"src: url\(\./woff2-dynamic-subset/(PretendardVariable\.subset\.\d+\.woff2)\)[^;]*;\s*unicode-range: ([^;]+);", css):
        fn, rng = m.group(1), m.group(2)
        if not any(a <= c <= b for c in codes for a, b in parse_ranges(rng)):
            continue
        shutil.copy(os.path.join(base, 'woff2-dynamic-subset', fn), dst)
        size += os.path.getsize(os.path.join(dst, fn))
        rules.append("@font-face{font-family:'Pretendard Variable';font-style:normal;font-display:swap;font-weight:45 920;"
                     f"src:url(fonts/pretendard/{fn}) format('woff2-variations');unicode-range:{rng.strip()}}}")
    shutil.copy(os.path.join(SRC, 'pretendard', 'package', 'dist', 'LICENSE.txt'), os.path.join(OUT, 'OFL-Pretendard.txt'))
    print(f'Pretendard: 조각 {len(rules)}개, {size/1024:.0f}KB')
    return rules


def maruburi(chars):
    base = os.path.join(SRC, 'maruburi', 'package')
    found = {os.path.basename(p): p for p in glob.glob(os.path.join(base, '**', '*.*'), recursive=True)}
    rules = []
    for w, name in ((400, 'Regular'), (600, 'SemiBold')):
        src = next((found[k] for k in (f'MaruBuri-{name}.woff2', f'MaruBuri-{name}.ttf') if k in found), None)
        if not src:
            sys.exit(f'마루 부리 {name} 원본을 찾지 못했습니다: {base}')
        opt = subset.Options()
        opt.flavor = 'woff2'
        opt.layout_features = ['*']
        opt.name_IDs = ['*']
        opt.name_languages = ['*']
        f = TTFont(src)
        ss = subset.Subsetter(opt)
        ss.populate(text=''.join(chars))
        ss.subset(f)
        fam = 'Munjang Buri'
        for r in f['name'].names:
            if r.nameID in (1, 16):
                r.string = fam
            elif r.nameID == 4:
                r.string = f'{fam} {name}'
            elif r.nameID == 6:
                r.string = f'MunjangBuri-{name}'
            elif r.nameID == 3:
                r.string = f'MunjangBuri-{name}; subset of MaruBuri'
        fn = f'munjang-buri-{w}.woff2'
        f.flavor = 'woff2'
        f.save(os.path.join(OUT, fn))
        print(f'마루 부리 {name}: {os.path.getsize(os.path.join(OUT, fn))/1024:.0f}KB')
        rules.append(f"@font-face{{font-family:'Munjang Buri';font-style:normal;font-display:swap;font-weight:{w};src:url(fonts/{fn}) format('woff2')}}")
    ofl = open(os.path.join(OUT, 'OFL-Pretendard.txt'), encoding='utf-8').read()
    body = ofl[ofl.index('This Font Software is licensed'):]
    head = ('Copyright (c) NAVER Corp. / NAVER Cultural Foundation — MaruBuri (마루 부리)\n'
            'https://hangeul.naver.com/fonts/search?f=maru\n\n'
            'Modified Version: subset of characters used by this app, renamed "Munjang Buri".\n\n')
    open(os.path.join(OUT, 'OFL-MaruBuri.txt'), 'w', encoding='utf-8').write(head + body)
    return rules


def inject(rules):
    p = os.path.join(ROOT, 'app', 'index.html')
    html = open(p, encoding='utf-8').read()
    new, n = re.subn(r'/\*FONTS\*/.*?/\*/FONTS\*/', lambda _: '/*FONTS*/\n' + '\n'.join(rules) + '\n/*/FONTS*/', html, flags=re.S)
    if n != 1:
        sys.exit('app/index.html 에 /*FONTS*/ ... /*/FONTS*/ 표시가 없습니다.')
    open(p, 'w', encoding='utf-8').write(new)


if __name__ == '__main__':
    fetch()
    os.makedirs(OUT, exist_ok=True)
    for old in glob.glob(os.path.join(OUT, 'MaruBuri-*.woff2')) + [os.path.join(OUT, x) for x in ('README.md', 'metadata.json', 'LICENSE')]:
        if os.path.exists(old):
            os.remove(old)
    ch = used_chars()
    print(f'쓰인 글자 {len(ch)}자')
    inject(pretendard(ch) + maruburi(ch))
