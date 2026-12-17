#!/usr/bin/env python3
"""책 관문(하네스) — 배포 전에 모든 책이 사용자 기준을 지키는지 한 번에 잰다. deploy_site.py가 배포 전에 부른다.

  python3 scripts/qa/book_gate.py [--fast] [book-id ...]   (책을 안 주면 index.html의 모든 책)
  --fast : 원문 대조(verify_quotes, 원전을 받아 대조)를 건너뛴다(점검용. 배포는 늘 전부 돈다)

기준(공통 지침 맨 앞 ‘출시 전 점검표’, 사용자 요청이 늘 때마다 여기에 더한다):
  ① 사실: verify_quotes 불일치 0
  ② 친절한 초반(12-12): read_ease — 원문 옮김 전체 35%·앞 4분의 1(올림 n/4장) 30% 이하, 그 앞 장들의 분량이 장 몫의 1.3배 이상
  ③ 음악 권리(12-12, 유료 이용권·앱 판매 대비): 곡마다 근거가 있어야 한다
       - 올해-101년(2026년엔 1925년)까지 녹음·발매(perf에 연도, 미국 1923~46년 발매 녹음은 발매 후 100년 보호) 또는
       - 권리자가 직접 퍼블릭 도메인으로 내놓은 현대 녹음(Musopen·CC0, 또는 gate.json music_basis에 근거를 적은 것)
     그리고 sources/music.json에 출처·md5 기록, 다른 책과 같은 곡 금지(vol로 이어진 같은 작품의 권끼리는 허용)
  ④ 파일: site_check 없는 파일 0 · 목록용 작은 그림(img/t/, scripts/thumbs.py)이 빠지거나 원본과 어긋나지 않음 · 시험 APK(android/dist/)의 서명 지문이 android/signing.json과 같음(scripts/apk.py check)
  ⑤ 깜빡임 0(12-12 사용자: “장면 넘어갈 때 화면 깜빡임 같은 자잘한 오류 절대 없게”): 화면 코드(app/index.html, 책 줄 빼고)가
     바뀌면 `--ui`로 scripts/qa/flicker.js(폰·패드 가로, 움직임 줄이기 폰)와 scripts/qa/layers.js(겹침·잘림, 여섯 화면 크기 + 자가 시험)를 통과시켜 sources/qa/ui_ok.json에 그 해시를 남겨야 한다
     (해시는 책 줄과 subset_fonts가 만드는 /*FONTS*/ 규칙을 뺀 화면 코드)
  ⑦ 책 구조: scene 수 = 장 수+1(표지 몫), 그림 at·인용 카드 qAt·인물 첫 등장 장이 범위 안
  ⑥ 글꼴(12-12): 앱에 쓰인 글자 가운데 원본 글꼴에 있는 글자는 모두 서브셋(munjang-buri·Pretendard 조각)에 들어 있어야 한다
     (여러 세션이 합칠 때 subset_fonts를 빠뜨리면 그 글자만 시스템 글꼴로 튀어 보임)
예외는 sources/qa/gate.json의 waive에 ‘책: [기준, 이유, 맡은 세션]’으로만 둔다(이유 없이는 안 됨, 고치면 지운다).
하나라도 예외 없이 어기면 종료 코드 1(배포 거부).
"""
import hashlib, json, os, re, socket, subprocess, sys, time

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(R, 'scripts', 'qa'))
import read_ease  # noqa: E402

LOAD = r"""
const vm=require('vm'),fs=require('fs');const out={};
for(const f of process.argv.slice(1)){const w={BOOKS:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
 for(const [id,b] of Object.entries(w.BOOKS)) out[id]={file:f,title:b.title,vol:b.vol||null,tracks:b.tracks||{},ch:b.ch.map(c=>c.p||[]),
  st:{scene:b.scene?b.scene.length:null,q:b.ch.map(c=>c.qAt??null),pics:b.ch.map(c=>(c.pics||[]).map(x=>x.at)),cast:(b.cast||[]).map(x=>[x.n,x.ch])}};}
process.stdout.write(JSON.stringify(out));
"""
# 미국: 1923~46년 발매 녹음은 발매 후 100년(그해 말까지) 보호 → 올해-101년 발매까지 만료(2026년 1925, 2027년 1926)
MAX_YEAR = time.gmtime().tm_year - 101


def norm(s):
    return re.sub(r'[\s「」『』()（）·,.\-’\'"]', '', str(s or '')).lower()


def ui_hash():
    """화면 코드의 해시: 책 목록 줄(<script src="book-…">)과 subset_fonts가 만드는 글꼴 규칙(/*FONTS*/…)은 빼고
    (새 책·새 글자 때마다 깜빡임 시험을 다시 돌리지 않게)"""
    t = open(f'{R}/app/index.html', encoding='utf-8').read()
    t = re.sub(r'<script src="book-[\w-]+\.js"></script>\n?', '', t)
    t = re.sub(r'/\*FONTS\*/.*?/\*/FONTS\*/', '', t, flags=re.S)
    return hashlib.sha256(t.encode()).hexdigest()[:16]


def font_gaps():
    """⑥ 글꼴: 앱에 쓰인 글자 가운데 원본 글꼴에는 있는데 저장소의 서브셋에 빠진 글자(합치기 뒤 subset_fonts를 안 돌린 경우)"""
    sys.path.insert(0, f'{R}/scripts')
    import subset_fonts as sf
    from fontTools.ttLib import TTFont
    if not all(os.path.isdir(f'{sf.SRC}/{k}') for k in sf.PKGS):
        sf.fetch()
    used = {ord(c) for c in sf.used_chars()}
    out = []
    srcs = {os.path.basename(p): p for p in __import__('glob').glob(f'{sf.SRC}/maruburi/package/**/*.*', recursive=True)}
    for w, name in ((400, 'Regular'), (600, 'SemiBold')):
        src = next(srcs[k] for k in (f'MaruBuri-{name}.woff2', f'MaruBuri-{name}.ttf') if k in srcs)
        have = set(TTFont(f'{R}/app/fonts/munjang-buri-{w}.woff2').getBestCmap())
        miss = (used & set(TTFont(src).getBestCmap())) - have
        if miss:
            out.append(f'munjang-buri-{w}에 {len(miss)}자 없음({"".join(chr(c) for c in sorted(miss)[:12])}…)')
    # Pretendard: 쓰인 글자를 담은 조각이 index.html에 걸려 있고 파일이 있는가
    html = open(f'{R}/app/index.html', encoding='utf-8').read()
    css = open(f'{sf.SRC}/pretendard/package/dist/web/variable/pretendardvariable-dynamic-subset.css', encoding='utf-8').read()
    for fn, rng in re.findall(r'url\(\./woff2-dynamic-subset/([^)]+)\)[^}]*?unicode-range:([^;}]+)', css):
        need = any(a <= c <= b for a, b in sf.parse_ranges(rng) for c in used)
        if need and (f'fonts/pretendard/{fn}' not in html or not os.path.exists(f'{R}/app/fonts/pretendard/{fn}')):
            out.append(f'Pretendard 조각 {fn} 빠짐')
    return out


def ui_test():
    """배포 판을 만들어 시험 서버로 띄우고 깜빡임 시험을 돌린다. 통과하면 해시를 남긴다."""
    out = f'{R}/build/r2lab'
    subprocess.run([sys.executable, f'{R}/scripts/build_packages.py', '--out', out], check=True, capture_output=True)
    with socket.socket() as so:
        so.bind(('127.0.0.1', 0)); port = so.getsockname()[1]
    srv = subprocess.Popen(['node', f'{R}/scripts/qa/lite_srv.js', out, str(port)], stdout=subprocess.PIPE, text=True)
    try:
        srv.stdout.readline()
        env = {**os.environ, 'BASE': f'http://localhost:{port}'}
        ok = all(subprocess.run(['node', f'{R}/scripts/qa/flicker.js', *devs], env={**env, **extra}).returncode == 0
                 for devs, extra in ((['phone', 'ipad-land'], {}), (['phone'], {'RM': '1'})))
        # 겹침·잘림(12-16): 일곱 화면 크기로 모든 화면을 훑고(옆 노치 포함), 일부러 넣은 흠 여덟 가지를 잡는지도 본다
        ok = ok and all(subprocess.run(['node', f'{R}/scripts/qa/layers.js', *a], env=env).returncode == 0 for a in ([], ['--self']))
    finally:
        srv.kill()
    if ok:
        json.dump({'index': ui_hash(), 'at': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime())}, open(f'{R}/sources/qa/ui_ok.json', 'w'))
        print('깜빡임·겹침 시험 통과 → sources/qa/ui_ok.json 기록(커밋할 것)')
    return ok


def main():
    if '--ui' in sys.argv and not ui_test():
        print('✗  화면 시험 실패 — 깜빡임(scripts/qa/flicker.js, build/flicker/<기기>/report.json) 또는 겹침·잘림(scripts/qa/layers.js, 위의 ✗ 줄)')
        sys.exit(1)
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    fast = '--fast' in sys.argv
    order = re.findall(r'<script src="book-([\w-]+)\.js"', open(f'{R}/app/index.html', encoding='utf-8').read())
    ids = args or order
    allb = json.loads(subprocess.check_output(['node', '-e', LOAD, *[f'{R}/app/book-{i}.js' for i in order]]))
    cfg = json.load(open(f'{R}/sources/qa/gate.json', encoding='utf-8'))
    waive, basis = cfg.get('waive', {}), cfg.get('music_basis', {})
    music = json.load(open(f'{R}/sources/music.json', encoding='utf-8'))['tracks']
    fails, warns = [], []

    hit = set()

    def fail(bid, rule, msg):
        w = [x for x in waive.get(bid, []) if x[0] == rule]
        if w:
            hit.add((bid, rule))
        (warns if w else fails).append(f'{bid}: [{rule}] {msg}' + (f'  — 예외: {w[0][1]} ({w[0][2]})' if w else ''))

    # 같은 작품의 권(vol prev/next로 이어짐)은 곡을 나눠 써도 된다
    fam = {}
    for bid, b in allb.items():
        root = bid
        seen = set()
        while allb.get(root, {}).get('vol') and allb[root]['vol'].get('prev') in allb and root not in seen:
            seen.add(root); root = allb[root]['vol']['prev']
        fam[bid] = root
    used = {}
    for bid, b in allb.items():
        for k, t in b['tracks'].items():
            used.setdefault(norm(t.get('by')) + '|' + norm(t.get('t')), set()).add(bid)

    for bid in ids:
        b = allb[bid]
        # ① 사실
        if not fast:
            r = subprocess.run([sys.executable, f'{R}/scripts/verify_quotes.py', b['file']], capture_output=True, text=True)
            if r.returncode:
                fail(bid, 'quotes', (r.stdout.strip().splitlines() or ['?'])[0])
        # ② 친절한 초반
        why = read_ease.check(b['ch'])[-1]
        if why:
            fail(bid, 'read_ease', ', '.join(why))
        # ③ 음악 권리·기록·겹침
        for k, t in b['tracks'].items():
            src = f"{t.get('url', '')} {t.get('lic', '')}"
            years = [int(y) for y in re.findall(r'(1[89]\d\d|20\d\d)\s*년', str(t.get('perf', '')))]
            if f'{bid}:{k}' in basis:
                pass
            elif re.search(r'musopen', src, re.I) or 'CC0' in src:
                pass
            elif not years:
                fail(bid, 'music', f'{k} 「{t.get("t")}」 녹음 연도가 없음({MAX_YEAR}년까지 발매 확인 필요)')
            elif years[0] > MAX_YEAR:
                fail(bid, 'music', f'{k} 「{t.get("t")}」 {years[0]}년 녹음 — {MAX_YEAR}년까지 발매된 녹음만')
            if k not in music or not music[k].get('md5'):
                fail(bid, 'music', f'{k} sources/music.json에 출처·md5 기록 없음')
            others = sorted(x for x in used[norm(t.get('by')) + '|' + norm(t.get('t'))] if fam[x] != fam[bid])
            if others:
                fail(bid, 'music', f'{k} 「{t.get("t")}」 다른 책과 같은 곡: {others}')
    # ⑦ 책 구조(12-12: 세 세션이 같은 실수 — scene에 표지 몫을 빼먹어 마지막 장에서 오류)
    for bid in ids:
        st, n = allb[bid]['st'], len(allb[bid]['ch'])
        if st['scene'] is not None and st['scene'] != n + 1:
            fail(bid, 'structure', f'scene {st["scene"]}개 — 표지 몫 하나를 더해 장 수+1({n + 1})이어야 함')
        for i, (q, ats) in enumerate(zip(st['q'], st['pics'])):
            m = len(allb[bid]['ch'][i])
            if q is not None and not 0 <= q <= m:
                fail(bid, 'structure', f'{i + 1}장 qAt {q} — 문단 0~{m} 밖')
            bad = [a for a in ats if not 0 <= a < m]
            if bad:
                fail(bid, 'structure', f'{i + 1}장 그림 at {bad} — 문단 0~{m - 1} 밖')
        badc = [c[0] for c in st['cast'] if c[1] is not None and not 1 <= c[1] <= n]
        if badc:
            fail(bid, 'structure', f'인물 첫 등장 장(ch)이 1~{n} 밖: {", ".join(badc[:5])}')
    # 고친 뒤 남은 예외는 지운다(예외가 쌓여 관문이 무뎌지지 않게)
    for bid in ids:
        for w in waive.get(bid, []):
            if (bid, w[0]) not in hit and not (w[0] == 'quotes' and fast):
                fails.append(f'{bid}: [{w[0]}] 이제 통과 — sources/qa/gate.json의 예외를 지울 것')
    for key in basis:
        b, k = key.split(':', 1)
        if b in allb and k not in allb[b]['tracks']:
            fails.append(f'{key}: 책에 없는 곡의 music_basis — 지울 것')
    # ④ 파일
    r = subprocess.run([sys.executable, f'{R}/scripts/site_check.py'], capture_output=True, text=True, cwd=R)
    if r.returncode:
        out = r.stdout.strip().splitlines()[1:]   # 어긴 줄만 보인다(쓰지 않는 파일 줄은 알림일 뿐): 없는 파일·25MiB 넘는 파일·낡은 작은 그림(img/t/)
        fails.append('site_check: ' + ' / '.join([l[:300] for l in out if not l.startswith(('없는 파일 0개', '쓰지 않는 파일'))] or out[:2]) + (r.stderr.strip()[-300:] if not out else ''))

    # ④-2 시험 APK의 서명: 지문이 android/signing.json과 다르면 폰에 깔린 앱 위에 설치되지 않는다(12-17 ‘설치가 안돼’)
    r = subprocess.run([sys.executable, f'{R}/scripts/apk.py', 'check'], capture_output=True, text=True, cwd=R)
    if r.returncode:
        fails.append('시험 APK: ' + ((r.stdout.strip() or r.stderr.strip())[-500:]))

    # ⑤ 깜빡임: 화면 코드가 시험을 통과한 그 코드인가
    try:
        okh = json.load(open(f'{R}/sources/qa/ui_ok.json')).get('index')
    except FileNotFoundError:
        okh = None
    if okh != ui_hash():
        fails.append('ui: 화면 코드(app/index.html)가 깜빡임 시험을 통과한 판과 다름 — python3 scripts/qa/book_gate.py --ui 로 시험·기록')
    # ⑥ 글꼴: 빠진 글자 0
    for g in font_gaps():
        fails.append(f'글꼴: {g} — python3 scripts/subset_fonts.py 를 돌려 커밋')
    for w in warns:
        print('예외 ', w)
    for f in fails:
        print('✗ ', f)
    print(f'관문: 책 {len(ids)}권 · 어김 {len(fails)} · 예외로 둔 것 {len(warns)}' + (' · 원문 대조 건너뜀(--fast)' if fast else ''))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
