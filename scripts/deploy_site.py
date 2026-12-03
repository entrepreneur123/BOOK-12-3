#!/usr/bin/env python3
"""오래된 문장 사이트 배포: Cloudflare Workers + KV.

  python3 scripts/deploy_site.py <배포할 폴더> [--account ID] [--name oraedoen-munjang]

폴더(index.html·book-*.js·fonts/·img/·music/)의 파일을 KV에 내용 해시 키(blob/<sha256>)로 한 번씩만 올리고
(이미 있는 파일은 건너뜀), 버전마다 경로→해시 표('<버전>/_m') 하나를 쓴 뒤, 독자 후기 DB(D1 '<name>-db')를 맞춘 뒤,
그 버전을 가리키는 작은 Worker(scripts/site_worker.js)를 올린다. 새 버전 파일이 모두 올라간 뒤에
Worker가 바뀌므로 배포 중에도 사이트가 섞이지 않는다. 주소: https://<name>.<계정 서브도메인>.workers.dev

인증: CLOUDFLARE_API_TOKEN 환경 변수(이 저장소의 클라우드 세션에서는 프록시가 넣어 준다).
img/는 저장소에 없다(아티팩트 「오래된 문장」에만 있음). 배포 폴더에 직접 넣어야 한다.
"""
import base64, hashlib, json, os, subprocess, sys, time, urllib.request, urllib.error, uuid

API = 'https://api.cloudflare.com/client/v4'
BLOB = 1_000_000  # 이보다 큰 파일은 내용 해시로 한 번만 저장
CT = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
      '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
      '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mp4': 'audio/mp4'}

SCHEMA = [
    'CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY, book TEXT NOT NULL, nick TEXT NOT NULL, body TEXT NOT NULL, stars INTEGER NOT NULL DEFAULT 0, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, likes INTEGER NOT NULL DEFAULT 0, replies INTEGER NOT NULL DEFAULT 0, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0)',
    'CREATE INDEX IF NOT EXISTS reviews_book ON reviews(book, hidden, created)',
    'CREATE INDEX IF NOT EXISTS reviews_ip ON reviews(ip, created)',
    'CREATE TABLE IF NOT EXISTS replies(id INTEGER PRIMARY KEY, rid INTEGER NOT NULL, nick TEXT NOT NULL, body TEXT NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0)',
    'CREATE INDEX IF NOT EXISTS replies_rid ON replies(rid, created)',
    'CREATE INDEX IF NOT EXISTS replies_ip ON replies(ip, created)',
    'CREATE INDEX IF NOT EXISTS reviews_dev ON reviews(dev, created)',
    'CREATE INDEX IF NOT EXISTS replies_dev ON replies(dev, created)',
    'CREATE TABLE IF NOT EXISTS likes(rid INTEGER NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(rid, dev))',
    'CREATE INDEX IF NOT EXISTS likes_ip ON likes(ip, created)',
    'CREATE TABLE IF NOT EXISTS reports(kind TEXT NOT NULL, tid INTEGER NOT NULL, ip TEXT NOT NULL, dev TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(kind, tid, ip))',
]


def call(method, path, body=None, ctype='application/json'):
    data = body if isinstance(body, (bytes, type(None))) else json.dumps(body).encode()
    req = urllib.request.Request(API + path, data=data, method=method)
    req.add_header('Authorization', 'Bearer ' + os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy'))
    if data is not None:
        req.add_header('Content-Type', ctype)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            out = json.load(r)
    except urllib.error.HTTPError as e:
        out = json.loads(e.read() or b'{}')
    if not out.get('success'):
        raise SystemExit(f'{method} {path} 실패: {out.get("errors")}')
    return out.get('result')


def kv_get(A, ns, key):
    req = urllib.request.Request(f'{API}{A}/storage/kv/namespaces/{ns}/values/{key}')
    req.add_header('Authorization', 'Bearer ' + os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy'))
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read().decode()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return ''
        raise


def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    root = os.path.abspath(args[0])
    opt = dict(zip(args[1::2], args[2::2]))
    acct = opt.get('--account') or os.environ.get('CLOUDFLARE_ACCOUNT_ID') or call('GET', '/accounts')[0]['id']
    name = opt.get('--name', 'oraedoen-munjang')
    A = f'/accounts/{acct}'

    files = []
    for d, _, fs in os.walk(root):
        for f in sorted(fs):
            p = os.path.join(d, f)
            rel = os.path.relpath(p, root).replace(os.sep, '/')
            if rel.startswith('.') or rel == '_headers':
                continue
            ext = os.path.splitext(f)[1].lower()
            if ext not in CT:
                raise SystemExit(f'형식을 모르는 파일: {rel}')
            files.append((rel, open(p, 'rb').read(), CT[ext]))
    if not any(r == 'index.html' for r, _, _ in files):
        raise SystemExit('index.html이 없습니다')
    site_hash = hashlib.sha256(b''.join(r.encode() + hashlib.sha256(b).digest() for r, b, _ in files)).hexdigest()[:10]
    ver = time.strftime('%Y%m%d%H%M') + '-' + site_hash

    title = name + '-site'
    ns = next((n['id'] for n in call('GET', f'{A}/storage/kv/namespaces?per_page=100') if n['title'] == title), None)
    if not ns:
        ns = call('POST', f'{A}/storage/kv/namespaces', {'title': title})['id']
    # 모든 파일은 내용 해시 키 'blob/<sha256>'에 한 번만 올리고, 버전마다 경로→[해시, 형식] 표 '<버전>/_m' 하나만 쓴다.
    # (Workers 무료 KV는 하루 쓰기 1,000번: 배포마다 바뀐 파일 수 + 1번만 쓴다)
    have = set()
    cur = ''
    while True:
        q = f'{A}/storage/kv/namespaces/{ns}/keys?prefix=blob/&limit=1000' + (f'&cursor={cur}' if cur else '')
        req = urllib.request.Request(API + q)
        req.add_header('Authorization', 'Bearer ' + os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy'))
        with urllib.request.urlopen(req, timeout=60) as r:
            out = json.load(r)
        have |= {k['name'] for k in out['result']}
        cur = (out.get('result_info') or {}).get('cursor')
        if not cur:
            break
    batch, size, sent = [], 0, 0
    def flush():
        nonlocal batch, size
        if batch:
            call('PUT', f'{A}/storage/kv/namespaces/{ns}/bulk', batch)
        batch, size = [], 0
    man = {}
    for rel, b, ct in files:
        h = hashlib.sha256(b).hexdigest()
        man[rel] = [h, ct]
        if f'blob/{h}' in have:
            continue
        batch.append({'key': f'blob/{h}', 'value': base64.b64encode(b).decode(), 'base64': True})
        have.add(f'blob/{h}')
        size += len(b)
        sent += 1
        if len(batch) >= 50 or size > 20_000_000:
            flush()
    flush()
    # 표는 파일이 다 올라간 뒤에 쓴다(표가 가리키는 파일이 늘 있도록)
    call('PUT', f'{A}/storage/kv/namespaces/{ns}/bulk', [{'key': f'{ver}/_m', 'value': json.dumps(man, ensure_ascii=False)}])
    print(f'새로 올린 파일 {sent}개 (나머지 {len(files) - sent}개는 그대로)')
    print(f'KV {title}: {len(files)}개 파일 → {ver}/')

    # 독자 후기 DB(D1): 없으면 만들고, 표는 매번 'IF NOT EXISTS'로 맞춘다. 해시 소금은 KV에 한 번만 만들어 둔다.
    dbn = name + '-db'
    db = next((x['uuid'] for x in call('GET', f'{A}/d1/database?per_page=100') if x['name'] == dbn), None)
    if not db:
        db = call('POST', f'{A}/d1/database', {'name': dbn})['uuid']
    for q in SCHEMA:
        call('POST', f'{A}/d1/database/{db}/query', {'sql': q})
    salt = kv_get(A, ns, '_salt')
    if not salt:
        salt = uuid.uuid4().hex + uuid.uuid4().hex
        call('PUT', f'{A}/storage/kv/namespaces/{ns}/bulk', [{'key': '_salt', 'value': salt}])
    print(f'D1 {dbn}: 표 {len(SCHEMA)}개 확인')

    src = open(os.path.join(os.path.dirname(__file__), 'site_worker.js'), 'rb').read()
    meta = {'main_module': 'worker.js', 'compatibility_date': '2025-09-01',
            'bindings': [{'type': 'kv_namespace', 'name': 'SITE', 'namespace_id': ns},
                         {'type': 'plain_text', 'name': 'VERSION', 'text': ver},
                         {'type': 'd1', 'name': 'DB', 'id': db},
                         {'type': 'secret_text', 'name': 'SALT', 'text': salt}]}
    bd = uuid.uuid4().hex
    body = (f'--{bd}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n'
            f'{json.dumps(meta)}\r\n--{bd}\r\nContent-Disposition: form-data; name="worker.js"; filename="worker.js"\r\n'
            f'Content-Type: application/javascript+module\r\n\r\n').encode() + src + f'\r\n--{bd}--\r\n'.encode()
    call('PUT', f'{A}/workers/scripts/{name}', body, f'multipart/form-data; boundary={bd}')
    call('POST', f'{A}/workers/scripts/{name}/subdomain', {'enabled': True, 'previews_enabled': False})
    sub = call('GET', f'{A}/workers/subdomain')['subdomain']
    print(f'배포 완료: https://{name}.{sub}.workers.dev  (버전 {ver})')
    prune(A, ns, ver)


def prune(A, ns, ver):
    """지난 버전 표는 바로 앞 하나만 남기고(되돌릴 때를 위해) 지운다. 남은 표가 가리키지 않는 blob도 지운다."""
    keys, cur = [], ''
    while True:
        req = urllib.request.Request(f'{API}{A}/storage/kv/namespaces/{ns}/keys?limit=1000' + (f'&cursor={cur}' if cur else ''))
        req.add_header('Authorization', 'Bearer ' + os.environ.get('CLOUDFLARE_API_TOKEN', 'proxy'))
        with urllib.request.urlopen(req, timeout=60) as r:
            out = json.load(r)
        keys += out['result']
        cur = (out.get('result_info') or {}).get('cursor')
        if not cur:
            break
    vers = sorted({k['name'].split('/', 1)[0] for k in keys if '/' in k['name'] and k['name'][:1].isdigit()})
    prev = [v for v in vers if v < ver and any(k['name'] == f'{v}/_m' for k in keys)]
    keep = {ver} | ({max(prev)} if prev else set())
    used = set()
    for v in keep:
        used |= {f'blob/{h}' for h, _ in json.loads(kv_get(A, ns, f'{v}/_m') or '{}').values()}
    dead = [k['name'] for k in keys if (k['name'][:1].isdigit() and '/' in k['name'] and k['name'].split('/', 1)[0] not in keep)
            or (k['name'].startswith('blob/') and k['name'] not in used)]
    for i in range(0, len(dead), 1000):
        call('POST', f'{A}/storage/kv/namespaces/{ns}/bulk/delete', dead[i:i + 1000])
    print(f'지난 버전 정리: 키 {len(dead)}개 삭제, 남긴 버전 {sorted(keep)}')


if __name__ == '__main__':
    main()
