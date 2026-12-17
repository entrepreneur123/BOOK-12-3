#!/usr/bin/env python3
"""안드로이드 시험 앱: 만들기와 서명 지키기.

왜 있나(2026-12-17 사용자: “설치가 안돼” — 폰에 깔린 0.1-test 위에 0.5-test가 ‘앱이 설치되지 않음’):
시험 APK는 디버그 열쇠로 서명하는데, 그 열쇠(~/.android/debug.keystore)는 작업 컨테이너마다 새로 생긴다.
안드로이드는 서명이 다른 APK를 깔린 앱 위에 설치하지 않는다(INSTALL_FAILED_UPDATE_INCOMPATIBLE).
0.1은 12-14 컨테이너의 열쇠, 0.2~0.5는 12-16 컨테이너의 열쇠였다 → 지우고 다시 깔아야 했다(앱 안의 기록이 사라진다).

그래서:
- 시험 서명 열쇠는 하나만 쓴다. R2의 _meta/android-test.keystore(서버가 내주지 않는 곳 — 점검·운영 열쇠와 같은 자리)에 두고
  세션마다 받아 android/test.keystore(커밋하지 않음, 600)에 놓는다. 열쇠의 내용은 화면에 찍지 않는다.
- 그 인증서의 지문(SHA-256, 공개 정보)을 android/signing.json에 적어 둔다. 지문이 다른 열쇠·APK는 쓰지 않는다.
- 나눠 주는 APK(android/dist/)는 이 스크립트로만 만든다. 책 관문이 dist의 APK 서명을 잰다(check).

쓰는 법:
  python3 scripts/apk.py key          열쇠 준비(있으면 지문 확인, 없으면 R2에서 받음)
  python3 scripts/apk.py build        열쇠 준비 → gradle clean assembleDebug → 서명·지문·정렬·버전 확인 → android/dist/semper-<판>.apk
                                      (--out <폴더>: dist 대신 그 폴더에. -Psite=… 같은 gradle 인자는 그대로 넘김)
  python3 scripts/apk.py check        android/dist/*.apk의 서명 지문이 signing.json과 같은가(SDK·자바 없이 잰다. 관문용)
  python3 scripts/apk.py cert <apk>…  APK의 서명 인증서 지문 보기
  python3 scripts/apk.py key --push   이 기계의 android/test.keystore를 R2에 올림(지문이 signing.json과 같을 때만. 처음 한 번)

스토어에 올릴 출시용 서명 열쇠는 이것과 다르다(사용자가 따로 만들고, 저장소에도 R2에도 두지 않는다).
"""
import glob, hashlib, json, os, re, shutil, struct, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AND = f'{R}/android'
KS = f'{AND}/test.keystore'      # android/.gitignore의 *.keystore — 커밋되지 않는다
PIN = f'{AND}/signing.json'
DIST = f'{AND}/dist'
R2KEY = '_meta/android-test.keystore'
PKG = 'app.semper.reader'
SCHEMES = {0x7109871a: 'v2', 0xf05368c0: 'v3', 0x1b93ad61: 'v3.1'}


def _lp(buf, off):
    """앞에 길이(uint32)가 붙은 덩어리 하나 → (내용, 다음 자리)."""
    n = struct.unpack_from('<I', buf, off)[0]
    if off + 4 + n > len(buf):
        raise ValueError('서명 구획이 잘림')
    return buf[off + 4:off + 4 + n], off + 4 + n


def certs(path):
    """APK 서명 구획(v2·v3)에 든 서명자 인증서의 SHA-256 지문들(겹치지 않게, 정렬). 서명 구획이 없으면 [].
    안드로이드 7.0 이상은 이 구획의 서명을 본다(이 앱의 최소 판은 8.0)."""
    b = open(path, 'rb').read()
    e = b.rfind(b'PK\x05\x06')
    if e < 0:
        raise ValueError('ZIP이 아님')
    cd = struct.unpack_from('<I', b, e + 16)[0]
    if cd < 32 or b[cd - 16:cd] != b'APK Sig Block 42':
        return []
    size = struct.unpack_from('<Q', b, cd - 24)[0]
    top = cd - size - 8
    if top < 0 or struct.unpack_from('<Q', b, top)[0] != size:
        raise ValueError('서명 구획의 크기가 맞지 않음')
    p, end, out = top + 8, cd - 24, set()
    while p + 12 <= end:
        n = struct.unpack_from('<Q', b, p)[0]
        if n < 4 or p + 8 + n > end:
            raise ValueError('서명 구획의 항목이 잘림')
        if struct.unpack_from('<I', b, p + 8)[0] in SCHEMES:
            seq, _ = _lp(b[p + 12:p + 8 + n], 0)
            o = 0
            while o < len(seq):
                signer, o = _lp(seq, o)
                signed, _ = _lp(signer, 0)
                _, q = _lp(signed, 0)            # 다이제스트들
                chain, _ = _lp(signed, q)        # 인증서들 — 첫 인증서가 서명자
                first, _ = _lp(chain, 0)
                out.add(hashlib.sha256(first).hexdigest())
        p += 8 + n
    return sorted(out)


def pin():
    try:
        fp = json.load(open(PIN, encoding='utf-8'))['test']['sha256']
    except (FileNotFoundError, KeyError, ValueError) as e:
        raise SystemExit(f'android/signing.json을 읽지 못함: {e}')
    if not re.fullmatch(r'[0-9a-f]{64}', fp):
        raise SystemExit('android/signing.json의 test.sha256이 64자리 16진수가 아님')
    return fp


def ks_fp(path):
    """열쇠 파일에 든 인증서의 SHA-256 지문(keytool). 디버그 열쇠 파일의 비밀번호는 모두가 아는 ‘android’다."""
    try:
        r = subprocess.run(['keytool', '-list', '-v', '-keystore', path, '-storepass', 'android', '-alias', 'androiddebugkey'],
                           capture_output=True, text=True)
    except FileNotFoundError:
        raise SystemExit('keytool이 없습니다(JDK가 있어야 열쇠를 확인하고 APK를 만든다)')
    m = re.search(r'SHA-?256:\s*((?:[0-9A-Fa-f]{2}:){31}[0-9A-Fa-f]{2})', r.stdout)
    return m.group(1).replace(':', '').lower() if m else None


def _dep():
    sys.path.insert(0, f'{R}/scripts')
    import deploy_site as d
    d.guard()   # 계정이 book 하나뿐인지(CLAUDE.md 4절)
    return d


def key(push=False):
    want = pin()
    if push:
        if not os.path.exists(KS):
            raise SystemExit('android/test.keystore가 없습니다')
        if ks_fp(KS) != want:
            raise SystemExit('android/test.keystore의 지문이 signing.json과 다릅니다 → 올리지 않음')
        mine = open(KS, 'rb').read()
        d = _dep()
        cur = d.r2_get(R2KEY)
        if cur is not None:
            if cur == mine:
                print('R2에 같은 열쇠가 이미 있음')
                return
            tmp = KS + '.r2'
            try:
                with open(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'wb') as fh:
                    fh.write(cur)
                same = ks_fp(tmp) == want
            finally:
                if os.path.exists(tmp):
                    os.remove(tmp)
            if same:
                print('R2의 열쇠도 같은 인증서 — 그대로 둠')
                return
            raise SystemExit('R2에 다른 인증서의 열쇠가 있습니다 → 덮어쓰지 않음(사람이 확인)')
        d.r2_put(R2KEY, KS)
        if d.r2_get(R2KEY) != mine:
            raise SystemExit('올린 열쇠를 다시 받아 보니 다름')
        print(f'R2 {R2KEY}에 올림 · 지문 {want[:16]}…')
        return
    if os.path.exists(KS):
        if ks_fp(KS) == want:
            return
        raise SystemExit('android/test.keystore의 지문이 signing.json과 다릅니다 → 그 파일을 지우고 다시(R2에서 받는다)')
    raw = _dep().r2_get(R2KEY)
    if raw is None:
        raise SystemExit(f'R2 {R2KEY}에 시험 서명 열쇠가 없습니다 → 새 열쇠로 만들면 깔린 앱 위에 설치되지 않는다(만들지 않음)')
    with open(os.open(KS, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'wb') as fh:
        fh.write(raw)
    os.chmod(KS, 0o600)
    if ks_fp(KS) != want:
        os.remove(KS)
        raise SystemExit('R2에서 받은 열쇠의 지문이 signing.json과 다릅니다 → 쓰지 않음')
    print(f'시험 서명 열쇠를 받음 · 지문 {want[:16]}…')


def version():
    g = open(f'{AND}/app/build.gradle', encoding='utf-8').read()
    vc, vn = re.search(r'versionCode\s+(\d+)', g), re.search(r"versionName\s+'([^']+)'", g)
    if not vc or not vn:
        raise SystemExit('android/app/build.gradle에서 versionCode·versionName을 찾지 못함')
    return vn.group(1), int(vc.group(1))


def tool(name):
    for root in [os.environ.get('ANDROID_HOME'), os.environ.get('ANDROID_SDK_ROOT'), '/opt/android-sdk']:
        hits = sorted(glob.glob(f'{root}/build-tools/*/{name}')) if root else []
        if hits:
            return hits[-1]
    return shutil.which(name)


def badging(apk):
    """aapt2로 읽은 (꾸러미 이름, versionCode, versionName, testOnly 여부). aapt2가 없으면 None."""
    a = tool('aapt2')
    if not a:
        return None
    b = subprocess.run([a, 'dump', 'badging', apk], capture_output=True, text=True).stdout
    m = re.search(r"package: name='([^']*)' versionCode='(\d*)' versionName='([^']*)'", b)
    x = subprocess.run([a, 'dump', 'xmltree', '--file', 'AndroidManifest.xml', apk], capture_output=True, text=True).stdout
    t = re.search(r'testOnly\([^)]*\)=(\S+)', x)
    return (m.group(1), int(m.group(2) or 0), m.group(3), bool(t and t.group(1) not in ('false', '0', '0x0'))) if m else ('', 0, '', False)


def inspect(apk, vn=None, vc=None):
    """설치를 막는 흠을 찾는다. 돌려주는 것 = 흠의 목록(없으면 [])."""
    bad, want = [], pin()
    try:
        got = certs(apk)
    except (ValueError, struct.error) as e:
        return [f'서명 구획을 읽지 못함: {e}']
    if got != [want]:
        bad.append(f'서명 인증서가 다름: {[g[:16] for g in got] or "서명 구획 없음"} ≠ {want[:16]}… → 깔린 앱 위에 설치되지 않는다')
    s = tool('apksigner')
    if s:
        r = subprocess.run([s, 'verify', '--min-sdk-version', '26', apk], capture_output=True, text=True)
        if r.returncode or 'DOES NOT VERIFY' in r.stdout + r.stderr:
            bad.append('apksigner: 서명이 확인되지 않음')
    z = tool('zipalign')
    if z and subprocess.run([z, '-c', '4', apk], capture_output=True).returncode:
        bad.append('zipalign: 정렬이 맞지 않음(안드로이드 11 이상은 resources.arsc가 압축 없이 4바이트 정렬이어야 설치된다)')
    b = badging(apk)
    if b:
        if b[0] != PKG:
            bad.append(f'꾸러미 이름이 {b[0]}')
        if vc is not None and (b[1], b[2]) != (vc, vn):
            bad.append(f'버전이 build.gradle과 다름: {b[2]}({b[1]}) ≠ {vn}({vc})')
        if b[3]:
            bad.append('testOnly 앱은 보통 방법으로 설치되지 않는다')
    return bad


def build(argv):
    out, rest, i = DIST, [], 0
    while i < len(argv):
        if argv[i] == '--out':
            out, i = os.path.abspath(argv[i + 1]), i + 1
        else:
            rest.append(argv[i])
        i += 1
    if out == DIST and any(a.startswith('-Psite') for a in rest):
        raise SystemExit('시험 주소(-Psite)로 만든 APK는 dist에 두지 않는다 → --out <폴더>')
    key()
    vn, vc = version()
    prev = [(p, badging(p)) for p in glob.glob(f'{DIST}/semper-*.apk')]
    if out == DIST:
        for p, b in prev:
            if b and b[1] > vc:
                raise SystemExit(f'versionCode {vc}가 앞 판 {os.path.basename(p)}({b[1]})보다 낮다 → 깔린 앱 위에 설치되지 않는다')
    cmd = ['gradle', 'clean', 'assembleDebug', '-q'] + rest
    r = subprocess.run(cmd + ['--offline'], cwd=AND, capture_output=True, text=True)
    if r.returncode and 'offline' in (r.stdout + r.stderr):   # 받아 둔 것이 없으면 연결해서 한 번 더
        r = subprocess.run(cmd, cwd=AND, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit('gradle 실패:\n' + (r.stdout + r.stderr)[-3000:])
    apk = f'{AND}/app/build/outputs/apk/debug/app-debug.apk'
    bad = inspect(apk, vn, vc)
    if bad:
        raise SystemExit('만든 APK에 흠이 있어 내보내지 않음:\n- ' + '\n- '.join(bad))
    os.makedirs(out, exist_ok=True)
    dst = f'{out}/semper-{vn}.apk'
    shutil.copyfile(apk, dst)
    if out == DIST:
        for p, _ in prev:
            if os.path.abspath(p) != os.path.abspath(dst):
                os.remove(p)
    raw = open(dst, 'rb').read()
    print(f'{os.path.relpath(dst, R)} · {len(raw):,}바이트 · sha256 {hashlib.sha256(raw).hexdigest()} · 판 {vn}({vc}) · 서명 {pin()[:16]}…')


def check():
    want, bad, n = pin(), [], 0
    for p in sorted(glob.glob(f'{DIST}/*.apk')):
        n += 1
        try:
            got = certs(p)
        except (ValueError, struct.error) as e:
            bad.append(f'{os.path.basename(p)}: 서명 구획을 읽지 못함({e})')
            continue
        if got != [want]:
            bad.append(f'{os.path.basename(p)}: 서명 인증서 {[g[:16] for g in got] or "없음"} ≠ signing.json {want[:16]}… '
                       f'→ 깔린 앱 위에 설치되지 않는다. python3 scripts/apk.py build 로 다시 만든다')
    if bad:
        print('\n'.join(bad))
        sys.exit(1)
    print(f'시험 APK {n}개 · 서명 지문 같음({want[:16]}…)')


def main():
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help'):
        print(__doc__)
    elif a[0] == 'key':
        key(push='--push' in a)
        if '--push' not in a:
            print(f'시험 서명 열쇠 준비됨 · 지문 {pin()[:16]}…')
    elif a[0] == 'build':
        build(a[1:])
    elif a[0] == 'check':
        check()
    elif a[0] == 'cert':
        for p in a[1:]:
            print(os.path.basename(p), ' '.join(certs(p)) or '서명 구획 없음')
    else:
        raise SystemExit(__doc__)


if __name__ == '__main__':
    main()
