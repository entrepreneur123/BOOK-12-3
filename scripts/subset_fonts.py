#!/usr/bin/env python3
"""앱에서 실제로 쓰는 글자만 남겨 웹 글꼴을 가볍게 만든다.

사용법:  python3 scripts/subset_fonts.py
  - 원본 글꼴은 .fonts-src/ 에 받는다(npm pack, 저장소에는 넣지 않음).
  - 글자 목록: app/index.html + app/book-*.js 에 나오는 모든 글자 + ASCII.
  - Pretendard(UI): 저작자가 배포한 동적 서브셋 파일 가운데 필요한 조각만 app/fonts/pretendard/ 로 복사.
  - 마루 부리(본문): 필요한 글자만 남기고, OFL에 따라 수정본임을 밝히려 글꼴 이름을 'Munjang Buri'로 바꾼다.
  - EB Garamond(원문·로마 숫자, 12-16): 배포된 가변 글꼴 조각(라틴·키릴 등) 가운데 필요한 것만 고치지 않고 app/fonts/ebgaramond/ 로 복사.
  - 시포리 명조(일본어 원문, 12-16): 일본어 책(lang:'ja')에 나오는 가나·한자만 남기고 이름을 'Munjang Mincho'로 바꾼다(세로쓰기 글리프 포함).
  - 만든 @font-face 규칙은 app/index.html 의 /*FONTS*/ ... /*/FONTS*/ 사이에 넣는다.
  본문(app/book-*.js)이나 화면 글자를 고친 뒤에는 다시 실행할 것. 빠진 글자는 시스템 글꼴로 보인다.
"""
import glob, os, re, shutil, subprocess, sys, tarfile
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '.fonts-src')
OUT = os.path.join(ROOT, 'app', 'fonts')
PKGS = {'pretendard': 'pretendard@1.3.9', 'maruburi': '@kfonts/maruburi@0.1.0', 'ebgaramondvar': '@fontsource-variable/eb-garamond@5.3.1',
        'shippori': '@expo-google-fonts/shippori-mincho@0.4.1'}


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


def garamond(chars):
    """원문(라틴·키릴)과 로마 숫자에 쓰는 옛 책 활자. 파일을 고치지 않으므로 이름을 그대로 둔다(OFL 1.1, 예약 이름 없음)."""
    base = os.path.join(SRC, 'ebgaramondvar', 'package')
    dst = os.path.join(OUT, 'ebgaramond')
    shutil.rmtree(dst, ignore_errors=True)
    os.makedirs(dst)
    codes = {ord(c) for c in chars}
    rules, size = [], 0
    for sheet in ('index.css', 'wght-italic.css'):
        css = open(os.path.join(base, sheet), encoding='utf-8').read()
        for m in re.finditer(r"font-style: (\w+);\s*font-display: \w+;\s*font-weight: ([\d ]+);\s*src: url\(\./files/([\w-]+\.woff2)\)[^;]*;\s*unicode-range: ([^;]+);", css):
            style, wt, fn, rng = m.groups()
            if 'vietnamese' in fn or not any(a <= c <= b for c in codes for a, b in parse_ranges(rng)):
                continue
            shutil.copy(os.path.join(base, 'files', fn), dst)
            size += os.path.getsize(os.path.join(dst, fn))
            rules.append(f"@font-face{{font-family:'EB Garamond';font-style:{style};font-display:swap;font-weight:{wt.strip()};"
                         f"src:url(fonts/ebgaramond/{fn}) format('woff2-variations');unicode-range:{rng.strip()}}}")
    if not rules:
        sys.exit(f'EB Garamond 조각을 찾지 못했습니다: {base}')
    shutil.copy(os.path.join(base, 'LICENSE'), os.path.join(OUT, 'OFL-EBGaramond.txt'))
    print(f'EB Garamond: 조각 {len(rules)}개, {size/1024:.0f}KB(쓰는 글자가 나올 때만 받음)')
    return rules


JA_RANGES = ((0x2010, 0x205f), (0x3000, 0x30ff), (0x3400, 0x4dbf), (0x4e00, 0x9fff), (0xff00, 0xffef))


def mincho():
    """일본어 원문(lang:'ja' 책)의 가나·한자·문장부호만 남긴 옛 명조. 기기마다 일본어 글꼴이 달라(안드로이드에는 명조가 없다) 세로쓰기가 흐트러지지 않게 싣는다.
    수정본이므로 OFL에 따라 이름을 'Munjang Mincho'로 바꾼다. 일본어 책이 없으면 만들지 않는다."""
    chars = set()
    for f in glob.glob(os.path.join(ROOT, 'app', 'book-*.js')):
        s = open(f, encoding='utf-8').read()
        if re.search(r"lang\s*:\s*['\"]ja['\"]", s):
            chars |= {c for c in s if any(a <= ord(c) <= b for a, b in JA_RANGES)}
    fn = 'munjang-mincho-400.woff2'
    if not chars:
        if os.path.exists(os.path.join(OUT, fn)):
            os.remove(os.path.join(OUT, fn))
        return []
    base = os.path.join(SRC, 'shippori', 'package')
    f = TTFont(os.path.join(base, '400Regular', 'ShipporiMincho_400Regular.ttf'))
    cmap = f.getBestCmap()
    miss = sorted(c for c in chars if ord(c) not in cmap and ord(c) >= 0x3000)
    if miss:
        print('시포리 명조에 없는 글자(기기 글꼴로 보임):', ''.join(miss))
    opt = subset.Options()
    opt.flavor = 'woff2'
    opt.layout_features = ['*']
    opt.name_IDs = ['*']
    opt.name_languages = ['*']
    ss = subset.Subsetter(opt)
    ss.populate(text=''.join(chars))
    ss.subset(f)
    fam = 'Munjang Mincho'
    for r in f['name'].names:
        if r.nameID in (1, 16):
            r.string = fam
        elif r.nameID == 4:
            r.string = f'{fam} Regular'
        elif r.nameID == 6:
            r.string = 'MunjangMincho-Regular'
        elif r.nameID == 3:
            r.string = 'MunjangMincho-Regular; subset of Shippori Mincho'
    f.flavor = 'woff2'
    f.save(os.path.join(OUT, fn))
    lic = open(os.path.join(base, 'LICENSE_FONT'), encoding='utf-8').read()
    open(os.path.join(OUT, 'OFL-ShipporiMincho.txt'), 'w', encoding='utf-8').write(
        'Modified Version: subset of characters used by this app, renamed "Munjang Mincho".\n\n' + lic)
    print(f'시포리 명조: {len(chars)}자, {os.path.getsize(os.path.join(OUT, fn))/1024:.0f}KB(일본어 원문이 나올 때만 받음)')
    rng = ','.join(f'U+{a:04X}-{b:04X}' for a, b in JA_RANGES)
    return [f"@font-face{{font-family:'Munjang Mincho';font-style:normal;font-display:swap;font-weight:400;src:url(fonts/{fn}) format('woff2');unicode-range:{rng}}}"]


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
    inject(pretendard(ch) + maruburi(ch) + garamond(ch) + mincho())
