#!/usr/bin/env python3
"""사이트 배포: app/을 https://oraedoen-munjang.pages.dev 에 올린다(Cloudflare 계정 'book').

2026-12-11부터 R2(객체 저장소) 판이 기본이다(큰 책 앱들의 방식, site/r2/worker.js 머리말):
  scripts/build_packages.py로 build/r2에 내용 주소 꾸러미를 만들고 → R2 버킷 oraedoen-munjang에 없는 것만 올리고(md5로 확인)
  → current.json(미리보기는 current-qa.json)을 새 배포로 바꾸고 → _worker.js(site/api.js + site/r2/worker.js)를 Pages에 올린다.
  되돌리기: python3 scripts/deploy_site.py --rollback <rel>  (R2의 releases/에 남은 예전 배포로 current.json만 바꿈)
  운영 점검: build/qa_key의 값을 X-QA-Key 머리에 실으면 나라 제한을 건너뛴다(scripts/qa/site_e2e.py).
  예전 D1 판으로 돌아가야 하면 --d1 (아래 설명은 D1 판).

  python3 scripts/deploy_site.py            # 바뀐 파일만 올리고 새 서버(_worker.js)를 배포
  python3 scripts/deploy_site.py --dry      # 무엇을 올릴지만 보기
  python3 scripts/deploy_site.py --qa       # 점검용 미리보기 주소에만 배포(운영 주소는 그대로)
  python3 scripts/deploy_site.py --prune    # 배포 뒤, 지금 쓰지 않는 옛 파일 조각을 D1에서 지움
  python3 scripts/deploy_site.py --paywall on|off   # 이용권 관문(월정액 대비)을 켜고 끈다. 없으면 지금 값 그대로(처음에는 꺼짐). --qa와 함께 쓰면 미리보기만

이용권(12-16, site/api.js의 /api/pass… · site/r2/worker.js의 관문 · 표는 schema.sql의 pass_*): 배포할 때마다 표를 만들고(IF NOT EXISTS),
  쿠키 서명 열쇠 PASS_KEY는 SALT처럼 Pages 비밀값으로 처음 한 번만 만든다. 운영 열쇠 ADMIN_KEY(머리 X-Admin, scripts/pass_admin.py)는 점검 열쇠처럼
  R2의 _meta/admin-key(서버가 내주지 않는 곳)에 하나만 두고 build/admin_key(600)에 받아 둔다 — 세션마다 새로 만들지 않게. 값은 화면에 찍지 않는다.
  관문은 Pages 환경 변수 PAYWALL='1'일 때만 잠근다(--paywall on). 켜면 이용권이 없는 기기는 책 본문을 받지 못하니, 앱과 결제가 준비된 뒤에만 켠다.

왜 이렇게 하나: 이 작업 환경의 프록시가 api.cloudflare.com으로 가는 Authorization 머리를 계정 토큰으로 바꿔 끼워,
Pages 정적 파일 올리기(업로드용 JWT)가 막힌다(오류 8000013). 그래서
- app/의 파일은 내용 해시(sha256 앞 32자)를 열쇠로 D1에 base64 조각(원본 1,000,000바이트씩)으로 담고
  (FILES = oraedoen-munjang-files: 화면·책·그림·글꼴, MUSIC = oraedoen-munjang-music: 음악),
  D1 무료 한도는 데이터베이스 하나에 500MB라, 무리(FILES·MUSIC)마다 데이터베이스를 여럿 둔다(-2, -3 …, 묶음 이름 MUSIC2 …).
  이미 올라간 파일은 그 자리에 두고, 새 파일은 자리가 남은 곳(LIMIT 아래)에 넣고, 모자라면 다음 것을 만든다(2026-12-11).
  파일 목록(MANIFEST)에 파일마다 담긴 묶음 이름을 적어 server.js가 그곳에서 꺼낸다,
- site/server.js + site/api.js + 파일 목록을 이어 붙인 _worker.js 하나만 Pages에 올린다(이건 계정 토큰으로 된다).
같은 내용의 파일은 다시 올리지 않으므로 여러 세션이 차례로 돌려도 된다. 푸시 전 점검(SESSIONS.md 3절)을 먼저 통과시킨다.
"""
import base64, hashlib, json, os, re, secrets, ssl, subprocess, sys, time, urllib.error, urllib.parse, urllib.request

ACC = 'd31556842f78f0422063faba9d97d3cd'  # 'book' 계정
API = f'https://api.cloudflare.com/client/v4/accounts/{ACC}'
PROJECT = 'oraedoen-munjang'
REVIEWS_DB = 'a0c47e31-2fb6-4eb7-9b24-e1caf7afebd9'  # oraedoen-munjang-db(후기, schema.sql)
DBS = {'FILES': 'oraedoen-munjang-files', 'MUSIC': 'oraedoen-munjang-music'}  # 무리의 첫 데이터베이스. 둘째부터 이름 뒤에 -2, -3 …
LIMIT = 470_000_000  # 데이터베이스 하나에 채울 한도(무료 500MB, 여유를 둔다)
MAX_SHARDS = 4       # 무리마다 데이터베이스 수 상한(계정 무료 한도 10개 안에서: 후기 1 + FILES 4 + MUSIC 4 = 9)
CHUNK = 1_000_000
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f'{R}/app'
SKIP = {'_headers', '_routes.json', '_redirects'}  # 옛 Pages 정적 배포용 설정(이제 server.js가 맡음)
DRY = '--dry' in sys.argv
BRANCH = 'qa' if '--qa' in sys.argv else 'main'  # --qa: 미리보기 배포(점검용, 운영 주소는 그대로)

ctx = ssl.create_default_context(cafile=next((p for p in [os.environ.get('SSL_CERT_FILE'), os.environ.get('REQUESTS_CA_BUNDLE'), '/root/.ccr/ca-bundle.crt'] if p and os.path.exists(p)), None))


def call(method, path, body=None, ctype='application/json', tries=8):
    data = json.dumps(body).encode() if ctype == 'application/json' and body is not None else body
    for t in range(tries):
        req = urllib.request.Request(API + path, data=data, method=method, headers={'Content-Type': ctype, 'Authorization': 'Bearer proxy-injected'})
        try:
            with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
                d = json.loads(r.read())
        except urllib.error.HTTPError as e:
            try:
                d = json.loads(e.read())
            except Exception:
                d = {'success': False, 'errors': [{'code': e.code, 'message': str(e)}]}
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            d = {'success': False, 'errors': [{'code': 0, 'message': str(e)}]}
        if d.get('success'):
            return d.get('result')
        codes = {x.get('code') for x in d.get('errors') or []}
        # 8000009 = 방금 만든 배포를 아직 못 찾음(읽기 지연, 12-12 토마스 만 세션) → 읽기(GET)라면 기다렸다 다시
        if (codes & {971, 429, 0, 7500, 500, 502, 503} or (method == 'GET' and 8000009 in codes)) and t < tries - 1:  # 속도 제한·일시 오류: 기다렸다 다시
            time.sleep(min(60, 5 * 2 ** t))
            continue
        raise SystemExit(f'Cloudflare API 오류 {method} {path}: {d.get("errors")}')


def guard():
    req = urllib.request.Request('https://api.cloudflare.com/client/v4/accounts', headers={'Authorization': 'Bearer proxy-injected'})
    with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
        names = [(a['name'], a['id']) for a in json.loads(r.read()).get('result') or []]
    if names != [('book', ACC)]:
        raise SystemExit(f'계정이 book 하나가 아닙니다: {names} → 멈춤(CLAUDE.md 4절)')


def database(name):
    for d in call('GET', '/d1/database?per_page=100') or []:
        if d['name'] == name:
            return d['uuid']
    if DRY:
        return None
    uid = call('POST', '/d1/database', {'name': name})['uuid']
    q(uid, 'CREATE TABLE IF NOT EXISTS f(k TEXT NOT NULL, i INTEGER NOT NULL, d TEXT NOT NULL, PRIMARY KEY(k, i)) WITHOUT ROWID')
    return uid


def q(uid, sql, params=None):
    return call('POST', f'/d1/database/{uid}/query', {'sql': sql, 'params': params or []})


def in_sync():
    # 운영 배포는 '푸시한 그대로'만: 남의 세션이 먼저 올린 것을 덮어 되돌리지 않게
    br = 'claude/intelligent-curie-pu0twe'
    run = lambda *a: subprocess.run(['git', '-C', R, *a], capture_output=True, text=True)
    run('fetch', '-q', 'origin', br)
    head, remote = run('rev-parse', 'HEAD').stdout.strip(), run('rev-parse', 'FETCH_HEAD').stdout.strip()
    dirty = run('status', '--porcelain', 'app', 'site').stdout.strip()
    if head != remote or dirty:
        raise SystemExit('운영 배포는 커밋·푸시를 끝낸 뒤에만: '
                         + ('app/·site/에 커밋하지 않은 변경이 있음. ' if dirty else '')
                         + ('' if head == remote else f'HEAD {head[:7]} ≠ origin {remote[:7]} → git fetch origin {br} && git merge --no-edit FETCH_HEAD 후 푸시하고 다시. ')
                         + '(점검만 하려면 --qa)')


def main_d1():
    guard()
    if BRANCH == 'main' and not DRY:
        in_sync()
    files = {}
    for d, _, fs in os.walk(A):
        for f in fs:
            p = os.path.relpath(os.path.join(d, f), A).replace(os.sep, '/')
            if p in SKIP or f.startswith('.'):
                continue
            b = open(os.path.join(d, f), 'rb').read()
            files[p] = (hashlib.sha256(b).hexdigest()[:32], len(b), max(1, -(-len(b) // CHUNK)))
    which = lambda p: 'MUSIC' if p.startswith('music/') else 'FILES'
    alld = {d['name']: d for d in (call('GET', '/d1/database?per_page=100') or [])}
    shard_name = lambda g, j: DBS[g] if j == 0 else f'{DBS[g]}-{j + 1}'
    bind_name = lambda g, j: g if j == 0 else f'{g}{j + 1}'
    uids, used, have = {}, {}, {}  # 묶음 이름 → uuid, 지금 크기, {(해시, 조각 수)}
    for g in DBS:
        for j in range(MAX_SHARDS):
            d = alld.get(shard_name(g, j))
            if not d:
                if j == 0:
                    uids[bind_name(g, 0)] = database(DBS[g]); used[bind_name(g, 0)] = 0; have[bind_name(g, 0)] = set()
                break
            b = bind_name(g, j); uids[b] = d['uuid']
            info = call('GET', f'/d1/database/{d["uuid"]}') or {}
            used[b] = int(info.get('file_size') or d.get('file_size') or 0)
            have[b] = {(r['k'], r['n']) for r in q(d['uuid'], 'SELECT k, COUNT(*) n FROM f GROUP BY k')[0]['results']}
    est = lambda size, n: int(size * 4 / 3) + 200 * n  # base64 + 행 머리
    where, todo, pending = {}, {}, {}
    for p, (h, size, n) in sorted(files.items()):
        g = which(p)
        groups = [b for b in uids if b == g or (b.startswith(g) and b[len(g):].isdigit())]
        hit = next((b for b in groups if (h, n) in have[b]), None)
        if hit is None:
            hit = next((b for b in groups if b in todo and h in todo[b]), None)
        if hit is None:
            need = est(size, n)
            hit = next((b for b in groups if used[b] + pending.get(b, 0) + need < LIMIT), None)
            if hit is None:
                j = len(groups)
                if j >= MAX_SHARDS:
                    raise SystemExit(f'{g}: 데이터베이스 {MAX_SHARDS}개가 모두 찼습니다 → 음악 비트레이트·곡 수를 줄이거나 저장 방식을 바꿔야 함')
                hit = bind_name(g, j)
                uids[hit] = None if DRY else database(shard_name(g, j)); used[hit] = 0; have[hit] = set()
                print(f'새 데이터베이스 {shard_name(g, j)}({hit})')
            pending[hit] = pending.get(hit, 0) + need
            todo.setdefault(hit, {})[h] = p
        where[p] = hit
    total = sum(files[p][1] for k in todo for p in todo[k].values())
    print(f'파일 {len(files)}개 · 새로 올릴 것 {sum(map(len, todo.values()))}개({total / 1e6:.1f}MB) · ' +
          ', '.join(f'{b} {used[b] / 1e6:.0f}MB+{pending.get(b, 0) / 1e6:.0f}MB' for b in uids))
    if DRY:
        for k in todo:
            print(k, sorted(todo[k].values())[:20])
        return
    for k, hs in todo.items():
        uid, rows, size = uids[k], [], 0
        def flush():
            nonlocal rows, size
            if rows:
                q(uid, 'INSERT OR REPLACE INTO f(k,i,d) VALUES ' + ','.join(['(?,?,?)'] * len(rows)), [x for r in rows for x in r])
            rows, size = [], 0
        for n_done, (h, p) in enumerate(sorted(hs.items(), key=lambda x: x[1])):
            b = open(f'{A}/{p}', 'rb').read()
            for i in range(0, max(1, len(b)), CHUNK):
                s = base64.b64encode(b[i:i + CHUNK]).decode()
                if size + len(s) > 1_400_000 or len(rows) >= 33:
                    flush()
                rows.append((h, i // CHUNK, s))
                size += len(s)
            if (n_done + 1) % 25 == 0:
                print(f'  {k}: {n_done + 1}/{len(hs)}')
        flush()
    # 서버 한 파일로 묶기
    manifest = {'chunk': CHUNK, 'files': {p: list(v) + [where[p]] for p, v in sorted(files.items())}}
    worker = (open(f'{R}/site/server.js', encoding='utf-8').read() + '\n' + open(f'{R}/site/api.js', encoding='utf-8').read()
              + f'\nconst MANIFEST = {json.dumps(manifest, separators=(",", ":"))};\n')
    # 프로젝트 설정: D1 묶기, nodejs_compat(Buffer), 소금(SALT)은 처음 한 번만 만든다(바꾸면 '내 글' 표시가 끊김)
    proj = call('GET', f'/pages/projects/{PROJECT}')
    cfg = {}
    for env in ('production', 'preview'):
        cur = (proj.get('deployment_configs') or {}).get(env) or {}
        ev = {} if (cur.get('env_vars') or {}).get('SALT') else {'SALT': {'type': 'secret_text', 'value': secrets.token_hex(24)}}
        cfg[env] = {'compatibility_date': '2026-11-01', 'compatibility_flags': ['nodejs_compat'],
                    'd1_databases': {'DB': {'id': REVIEWS_DB}, **{b: {'id': u} for b, u in uids.items()}}}
        if ev:
            cfg[env]['env_vars'] = ev
    call('PATCH', f'/pages/projects/{PROJECT}', {'deployment_configs': cfg})
    commit = subprocess.run(['git', '-C', R, 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
    dirty = subprocess.run(['git', '-C', R, 'status', '--porcelain', 'app', 'site'], capture_output=True, text=True).stdout.strip()
    bnd = 'b' + secrets.token_hex(12)
    parts = [('manifest', None, b'{}'), ('branch', None, BRANCH.encode()), ('commit_hash', None, commit.encode()),
             ('commit_message', None, ('수정 중인 파일 포함' if dirty else '푸시한 그대로').encode()), ('commit_dirty', None, b'true' if dirty else b'false'),
             ('_worker.js', '_worker.js', worker.encode())]
    body = b''
    for name, fn, val in parts:
        body += f'--{bnd}\r\nContent-Disposition: form-data; name="{name}"'.encode()
        body += (f'; filename="{fn}"\r\nContent-Type: application/javascript+module\r\n\r\n' if fn else '\r\n\r\n').encode() + val + b'\r\n'
    body += f'--{bnd}--\r\n'.encode()
    dep = call('POST', f'/pages/projects/{PROJECT}/deployments', body, f'multipart/form-data; boundary={bnd}')
    for _ in range(60):
        st = call('GET', f'/pages/projects/{PROJECT}/deployments/{dep["id"]}')['latest_stage']
        if st['name'] == 'deploy' and st['status'] == 'success':
            break
        if st['status'] == 'failure':
            raise SystemExit(f'배포 실패: {st}')
        time.sleep(4)
    print(f'배포 완료: {"점검용 미리보기만" if BRANCH != "main" else f"https://{PROJECT}.pages.dev"} (이번 배포 {dep["url"]}, 커밋 {commit[:7]}{" + 수정 중" if dirty else ""})')
    if '--prune' in sys.argv:
        for k, uid in uids.items():
            keep = {files[p][0] for p in files if where[p] == k}
            old = [r['k'] for r in q(uid, 'SELECT DISTINCT k FROM f')[0]['results'] if r['k'] not in keep]
            for i in range(0, len(old), 90):
                q(uid, f'DELETE FROM f WHERE k IN ({",".join("?" * len(old[i:i + 90]))})', old[i:i + 90])
            print(f'{k}: 옛 파일 {len(old)}개 지움')


BUCKET = 'oraedoen-munjang'
CT = {'json': 'application/json', 'webp': 'image/webp', 'mp4': 'audio/mp4', 'js': 'text/javascript', 'html': 'text/html',
      'woff2': 'font/woff2', 'png': 'image/png', 'jpg': 'image/jpeg', 'txt': 'text/plain'}


def r2_list(prefix=''):
    out, cur = {}, None
    while True:
        qs = f'?per_page=1000&prefix={urllib.parse.quote(prefix)}' + (f'&cursor={urllib.parse.quote(cur)}' if cur else '')
        req = urllib.request.Request(f'{API}/r2/buckets/{BUCKET}/objects{qs}', headers={'Authorization': 'Bearer proxy-injected'})
        with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
            d = json.loads(r.read())
        if not d.get('success'):
            raise SystemExit(f'R2 목록 오류: {d.get("errors")}')
        for o in d['result']:
            out[o['key']] = (int(o['size']), o.get('etag'))
        info = d.get('result_info') or {}
        cur = info.get('cursor')
        if not cur or not info.get('is_truncated', True) or not d['result']:
            return out


def r2_put(key, path, tries=6):
    b = open(path, 'rb').read()
    md5 = hashlib.md5(b).hexdigest()
    for t in range(tries):
        req = urllib.request.Request(f'{API}/r2/buckets/{BUCKET}/objects/{urllib.parse.quote(key)}', data=b, method='PUT',
                                     headers={'Content-Type': CT.get(key.rsplit('.', 1)[-1], 'application/octet-stream'), 'Authorization': 'Bearer proxy-injected'})
        try:
            with urllib.request.urlopen(req, context=ctx, timeout=300) as r:
                d = json.loads(r.read())
            if d.get('success') and d['result'].get('etag') == md5 and int(d['result'].get('size')) == len(b):
                return len(b)
            err = d.get('errors') or f'etag {d.get("result", {}).get("etag")} ≠ md5 {md5}'
        except Exception as e:  # 일시 오류는 다시
            err = e
        time.sleep(min(60, 3 * 2 ** t))
    raise SystemExit(f'R2 올리기 실패 {key}: {err}')


def r2_get(key):
    """R2 객체 하나를 받아 바이트로(없으면 None). 다른 세션이 배포한 판의 목록(paths/<rel>.json)을 점검할 때 쓴다."""
    req = urllib.request.Request(f'{API}/r2/buckets/{BUCKET}/objects/{urllib.parse.quote(key)}', headers={'Authorization': 'Bearer proxy-injected'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code == 404: return None
        raise

def shared_key(name, file, what='점검 열쇠'):
    """세션끼리 같이 쓰는 열쇠: R2의 <name>(서버가 내주지 않는 곳)에 하나만 둔다. 없으면 file의 값(없으면 새 값)을 올린다."""
    req = urllib.request.Request(f'{API}/r2/buckets/{BUCKET}/objects/{name}', headers={'Authorization': 'Bearer proxy-injected'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
            k = r.read().decode().strip()
        if re.fullmatch(r'[0-9a-f]{48}', k):
            return k
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise SystemExit(f'{what} 읽기 실패: {e}')
    k = open(file).read().strip() if os.path.exists(file) else secrets.token_hex(24)
    keep_key(file, k)
    r2_put(name, file)
    return k


def keep_key(file, k):
    """열쇠를 build/ 아래(커밋하지 않는 곳)에 나만 읽게(600) 적어 둔다."""
    os.makedirs(os.path.dirname(file), exist_ok=True)
    with open(os.open(file, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'w') as fh:
        fh.write(k)
    os.chmod(file, 0o600)


def shared_qa_key(qa_file):
    """점검 열쇠는 세션마다 새로 만들면 서로의 열쇠를 무효로 만든다 → R2의 _qa/key(서버가 내주지 않는 곳)에 하나만 두고 모두 같이 쓴다."""
    return shared_key('_qa/key', qa_file)


def paywall_arg():
    """--paywall on|off → '1'|'0'. 옵션이 없으면 None(지금 값을 건드리지 않는다)."""
    if '--paywall' not in sys.argv:
        return None
    v = (sys.argv + [''])[sys.argv.index('--paywall') + 1]
    if v not in ('on', 'off'):
        raise SystemExit('--paywall on 또는 --paywall off')
    return '1' if v == 'on' else '0'


def walled(c):
    """이 환경(production·preview)의 이용권 관문이 켜져 있는가(PAYWALL='1')."""
    return ((c.get('env_vars') or {}).get('PAYWALL') or {}).get('value') == '1'


def gate():
    """책 관문: 사용자 기준(사실·친절한 초반·음악 권리·파일)을 하나라도 어기면 배포하지 않는다(예외는 sources/qa/gate.json)."""
    r = subprocess.run([sys.executable, f'{R}/scripts/qa/book_gate.py'], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '관문: 출력 없음')
    if r.returncode:
        raise SystemExit('책 관문을 통과하지 못해 배포하지 않음:\n' + r.stdout[-3000:] + r.stderr[-800:])


def main_r2():
    paywall = paywall_arg()
    guard()
    gate()
    if BRANCH == 'main' and not DRY:
        in_sync()
    out = f'{R}/build/r2'
    res = subprocess.run([sys.executable, f'{R}/scripts/build_packages.py', '--app', A, '--out', out], capture_output=True, text=True)
    if res.returncode:
        raise SystemExit('꾸러미 만들기 실패: ' + res.stderr[-800:])
    info = json.loads(res.stdout.strip().splitlines()[-1])
    rel = info['rel']
    have = r2_list()
    need = {e[0] for e in json.load(open(f'{out}/paths/{rel}.json', encoding='utf-8')).values()}   # 이번 판이 쓰는 내용 파일
    local, stale = [], 0
    for d, _, fs in os.walk(out):
        for f in fs:
            k = os.path.relpath(os.path.join(d, f), out).replace(os.sep, '/')
            if k == 'current.json':
                continue
            if k.startswith(('f/', 'books/', 'shell/')) and k in have and have[k][0] == os.path.getsize(os.path.join(d, f)):
                continue                      # 내용 주소·버전 이름: 같은 이름 = 같은 내용
            if k.startswith('f/') and hashlib.sha256(open(os.path.join(d, f), 'rb').read()).hexdigest()[:32] != k[2:34]:
                # 이름(내용 주소)과 내용이 다름: 꾸러미는 app/ 파일의 하드 링크라, 만든 뒤 원본을 제자리에서 고치면
                # (subset_fonts·patch 등) 옛 이름에 새 내용이 든다. 올리면 R2의 바른 파일을 덮어쓰므로 올리지 않는다(12-16)
                if k in need:
                    raise SystemExit(f'꾸러미가 낡음: {k} 의 내용이 이름과 다름 — build/r2 를 지우고 다시 배포')
                os.unlink(os.path.join(d, f)); stale += 1
                continue
            if k.startswith(('releases/', 'paths/')) and k != f'releases/{rel}.json' and k != f'paths/{rel}.json' and k in have:
                continue
            local.append((k, os.path.join(d, f)))
    total = sum(os.path.getsize(p) for _, p in local)
    print(f'배포 {rel}: 책 {len(info["books"])}권 · 파일 {info["objects"]}개({info["stored_MB"]}MB) · R2에 새로 올릴 것 {len(local)}개({total / 1e6:.1f}MB)'
          + (f' · 낡은 링크 {stale}개는 올리지 않고 지움' if stale else ''))
    if DRY:
        print(sorted(k for k, _ in local)[:30])
        return
    from concurrent.futures import ThreadPoolExecutor
    done = [0, 0]
    def up(kp):
        n = r2_put(*kp)
        done[0] += 1; done[1] += n
        if done[0] % 100 == 0:
            print(f'  {done[0]}/{len(local)} ({done[1] / 1e6:.0f}MB)')
    # 내용 파일 먼저, 목록(책·껍데기·배포·색인)은 그 뒤: 목록이 가리키는 파일이 늘 먼저 있게
    order = sorted(local, key=lambda kp: (not kp[0].startswith('f/'), kp[0]))
    with ThreadPoolExecutor(8) as ex:
        list(ex.map(up, [kp for kp in order if kp[0].startswith('f/')]))
    for kp in order:
        if not kp[0].startswith('f/'):
            up(kp)
    cur_key = 'current.json' if BRANCH == 'main' else 'current-qa.json'
    qa_file = f'{R}/build/qa_key'
    qa_key = shared_qa_key(qa_file)
    admin_file = f'{R}/build/admin_key'
    admin_key = shared_key('_meta/admin-key', admin_file, '운영 열쇠')   # 이용권 운영(코드 만들기·끝내기)
    wall_env = 'production' if BRANCH == 'main' else 'preview'            # --paywall이 바꾸는 곳: 지금 배포하는 쪽만
    # 프로젝트 설정은 바꾼 직후 잠깐 빈 채로 읽힐 때가 있다(12-12 호손 세션: env_vars []). 빈 채로 읽고 SALT를 새로 만들면
    # 후기 기기 토큰 해시가 모두 바뀐다(자기 후기 지우기·횟수 제한이 깨짐) → 여러 번 읽고, SALT를 둔 적이 있으면(R2 _meta/salt-set) 절대 새로 만들지 않는다.
    salt_was_set = r2_get('_meta/salt-set') is not None
    for t in range(6):
        proj = call('GET', f'/pages/projects/{PROJECT}')
        dc = proj.get('deployment_configs') or {}
        if all(((dc.get(e) or {}).get('env_vars') or {}).get('SALT') for e in ('production', 'preview')) or (t >= 2 and not salt_was_set):
            break
        time.sleep(5)
    cfg = {}
    for env in ('production', 'preview'):
        cur = (proj.get('deployment_configs') or {}).get(env) or {}
        if salt_was_set and not (cur.get('env_vars') or {}).get('SALT'):
            raise SystemExit(f'프로젝트 설정({env})에 SALT가 안 보임: 바꾼 직후라 늦게 읽힌 것일 수 있다. 1분 뒤 다시 돌린다(SALT는 새로 만들지 않음).')
        ev = {'QA_KEY': {'type': 'secret_text', 'value': qa_key}, 'ADMIN_KEY': {'type': 'secret_text', 'value': admin_key}}
        if not (cur.get('env_vars') or {}).get('SALT'):
            ev['SALT'] = {'type': 'secret_text', 'value': secrets.token_hex(24)}
        if not (cur.get('env_vars') or {}).get('PASS_KEY'):   # 이용권 쿠키 서명 열쇠: 처음 한 번만(바꾸면 나눠 준 쿠키가 모두 무효 → 앱이 /api/pass를 다시 불러 새로 받는다)
            ev['PASS_KEY'] = {'type': 'secret_text', 'value': secrets.token_hex(32)}
        if env == 'preview':
            ev['CURRENT'] = {'type': 'plain_text', 'value': 'current-qa.json'}
        if paywall is not None and env == wall_env:
            ev['PAYWALL'] = {'type': 'plain_text', 'value': paywall}
        cfg[env] = {'compatibility_date': '2026-11-01', 'compatibility_flags': ['nodejs_compat'],
                    'd1_databases': {**{k: {'id': v['id']} for k, v in (cur.get('d1_databases') or {}).items()}, 'DB': {'id': REVIEWS_DB}},
                    'r2_buckets': {'BOOKS': {'name': BUCKET}}, 'env_vars': ev}
    # 12-12: 책·그림만 바뀐 배포는 R2의 current.json만 바꾸면 된다(Pages 배포 횟수 무료 한 달 500번을 아낌).
    # 설정이 이미 다 있으면 PATCH를 건너뛰고, 서버 코드(api.js + r2/worker.js)가 지난번과 같으면 서버 배포도 건너뛴다.
    def has_all(c, env):
        ev = c.get('env_vars') or {}
        return ({'SALT', 'QA_KEY', 'PASS_KEY', 'ADMIN_KEY'} <= set(ev) and (env != 'preview' or (ev.get('CURRENT') or {}).get('value') == 'current-qa.json')
                and (c.get('r2_buckets') or {}).get('BOOKS', {}).get('name') == BUCKET and (c.get('d1_databases') or {}).get('DB', {}).get('id') == REVIEWS_DB
                and (paywall is None or env != wall_env or walled(c) == (paywall == '1')))   # 관문을 바꾸면 설정 PATCH + 서버 배포(환경 변수는 새 배포부터 쓰인다)
    need_patch = '--force-config' in sys.argv or not all(has_all((proj.get('deployment_configs') or {}).get(e) or {}, e) for e in ('production', 'preview'))
    if not need_patch:
        print('프로젝트 설정: 바뀐 것 없음(PATCH 건너뜀)')
        after = proj.get('deployment_configs')
    else:
        call('PATCH', f'/pages/projects/{PROJECT}', {'deployment_configs': cfg})
    for t in range(8 if need_patch else 0):   # 바꾼 직후에는 빈 채로 읽힐 수 있어 몇 번 다시 읽는다
        after = call('GET', f'/pages/projects/{PROJECT}')['deployment_configs']
        bad = [env for env in ('production', 'preview')
               if not {'SALT', 'QA_KEY', 'PASS_KEY', 'ADMIN_KEY'} <= set(after[env].get('env_vars') or {})
               or (after[env].get('r2_buckets') or {}).get('BOOKS', {}).get('name') != BUCKET
               or (paywall is not None and env == wall_env and walled(after[env]) != (paywall == '1'))]
        if not bad:
            break
        time.sleep(5)
    else:
        if not need_patch: bad = [None]
    if need_patch and bad:
        evs = after[bad[0]].get('env_vars') or {}
        raise SystemExit(f'프로젝트 설정 확인 실패({bad[0]}): {sorted(evs)} {after[bad[0]].get("r2_buckets")}')
    if not salt_was_set:   # 이제부터는 SALT를 절대 새로 만들지 않는다는 표시(서버는 _meta/를 내주지 않음)
        mk = f'{R}/build/salt-set'
        os.makedirs(os.path.dirname(mk), exist_ok=True)
        open(mk, 'w').write('SALT는 Pages 비밀값으로 있다. 새로 만들지 말 것.\n')
        r2_put('_meta/salt-set', mk)
    os.makedirs(os.path.dirname(qa_file), exist_ok=True)
    open(qa_file, 'w').write(qa_key)
    os.chmod(qa_file, 0o600)
    keep_key(admin_file, admin_key)
    on = {e: walled((after or {}).get(e) or {}) for e in ('production', 'preview')}
    print(f'이용권 관문(PAYWALL): 운영 {"켜짐" if on["production"] else "꺼짐"} · 미리보기 {"켜짐" if on["preview"] else "꺼짐"}'
          + (' — 켜진 쪽은 이용권(쿠키 sp)이 없는 기기에 책 본문을 내주지 않는다' if any(on.values()) else '')
          + f'. 운영 열쇠(X-Admin)는 {os.path.relpath(admin_file, R)} (값은 찍지 않음, scripts/pass_admin.py가 읽는다)')
    # 후기·랭킹 표(schema.sql: IF NOT EXISTS라 몇 번 돌려도 같다)와 서비스 워커(내려받기·오프라인 읽기, 운영 배포에서만 — QA 판이 운영 sw.js를 바꾸지 않게)
    for st in [x.strip() for x in re.sub(r'--[^\n]*', '', open(f'{R}/schema.sql', encoding='utf-8').read()).split(';') if x.strip()]:
        q(REVIEWS_DB, st)
    if BRANCH == 'main':
        swp = f'{R}/site/r2/sw.js'
        if hashlib.md5(open(swp, 'rb').read()).hexdigest() != (have.get('sw.js') or (0, ''))[1]:
            r2_put('sw.js', swp)
            print('서비스 워커(sw.js) 올림')
    # 가리키는 곳을 바꾸고(이 순간부터 새 배포) 서버를 올린다
    tmp = f'{out}/{cur_key}'
    json.dump({'rel': rel}, open(tmp, 'w'))
    r2_put(cur_key, tmp)
    worker = open(f'{R}/site/api.js', encoding='utf-8').read() + '\n' + open(f'{R}/site/r2/worker.js', encoding='utf-8').read()
    wsha = hashlib.sha256(worker.encode()).hexdigest()
    wkey = f'_meta/worker-{"main" if BRANCH == "main" else "qa"}.sha'
    last = (r2_get(wkey) or b'').decode().strip()
    if not need_patch and last == wsha and '--force-worker' not in sys.argv:
        print('서버 코드: 지난 배포와 같음(서버 배포 건너뜀, Pages 배포 횟수 아낌). 새 책·그림은 current.json으로 30초 안에 반영')
    else:
        deploy_worker(worker, f'R2 {rel}')
        wf = f'{out}/worker.sha'; open(wf, 'w').write(wsha); r2_put(wkey, wf)
    print(f'현재 배포({cur_key}) = {rel}. 운영 점검: python3 scripts/qa/site_e2e.py' + (' --qa' if BRANCH != 'main' else ''))


def deploy_worker(worker, note):
    commit = subprocess.run(['git', '-C', R, 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
    dirty = subprocess.run(['git', '-C', R, 'status', '--porcelain', 'app', 'site'], capture_output=True, text=True).stdout.strip()
    bnd = 'b' + secrets.token_hex(12)
    parts = [('manifest', None, b'{}'), ('branch', None, BRANCH.encode()), ('commit_hash', None, commit.encode()),
             ('commit_message', None, (('수정 중인 파일 포함 · ' if dirty else '푸시한 그대로 · ') + note).encode()), ('commit_dirty', None, b'true' if dirty else b'false'),
             ('_worker.js', '_worker.js', worker.encode())]
    body = b''
    for name, fn, val in parts:
        body += f'--{bnd}\r\nContent-Disposition: form-data; name="{name}"'.encode()
        body += (f'; filename="{fn}"\r\nContent-Type: application/javascript+module\r\n\r\n' if fn else '\r\n\r\n').encode() + val + b'\r\n'
    body += f'--{bnd}--\r\n'.encode()
    dep = call('POST', f'/pages/projects/{PROJECT}/deployments', body, f'multipart/form-data; boundary={bnd}')
    for _ in range(60):
        st = call('GET', f'/pages/projects/{PROJECT}/deployments/{dep["id"]}')['latest_stage']
        if st['name'] == 'deploy' and st['status'] == 'success':
            break
        if st['status'] == 'failure':
            raise SystemExit(f'배포 실패: {st}')
        time.sleep(4)
    print(f'서버 배포 완료: {"점검용 미리보기만" if BRANCH != "main" else f"https://{PROJECT}.pages.dev"} (이번 배포 {dep["url"]}, 커밋 {commit[:7]}{" + 수정 중" if dirty else ""})')


def rollback(rel):
    guard()
    have = r2_list('releases/')
    if f'releases/{rel}.json' not in have:
        raise SystemExit(f'그런 배포가 없습니다. 있는 것: {sorted(k[9:-5] for k in have)[-10:]}')
    cur_key = 'current.json' if BRANCH == 'main' else 'current-qa.json'
    tmp = f'{R}/build/r2/{cur_key}'
    os.makedirs(os.path.dirname(tmp), exist_ok=True)
    json.dump({'rel': rel}, open(tmp, 'w'))
    r2_put(cur_key, tmp)
    print(f'{cur_key} → {rel} (서버는 30초 안에 따라감)')


if __name__ == '__main__':
    if '--rollback' in sys.argv:
        rollback(sys.argv[sys.argv.index('--rollback') + 1])
    elif '--d1' in sys.argv:
        main_d1()
    else:
        main_r2()
