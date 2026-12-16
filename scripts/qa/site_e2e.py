#!/usr/bin/env python3
"""운영(또는 --qa 미리보기) 사이트를 실제로 받아 app/ 원본과 바이트 비교한다(R2 판).
나라 제한(한국만)은 build/qa_key(deploy_site.py가 만든 비밀값)를 X-QA-Key 머리에 실어 건너뛴다.
  python3 scripts/qa/site_e2e.py [--qa] [--sample N]   # 기본: 모든 파일"""
import hashlib, json, os, random, ssl, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = 'https://qa.oraedoen-munjang.pages.dev' if '--qa' in sys.argv else 'https://oraedoen-munjang.pages.dev'
def _key():
    # 배포 스크립트와 같은 곳(R2 _qa/key)에서 공용 점검 열쇠를 받는다(세션마다 같은 값)
    sys.path.insert(0, f'{R}/scripts'); import deploy_site as d
    k = d.shared_qa_key(f'{R}/build/qa_key'); open(f'{R}/build/qa_key', 'w').write(k); return k
KEY = _key()
ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt' if os.path.exists('/root/.ccr/ca-bundle.crt') else None)
def get(path, extra=None):
    req = urllib.request.Request(BASE + path, headers={'X-QA-Key': KEY, 'User-Agent': 'oraedoen-qa', **(extra or {})})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()
st, h, b = get('/api/release'); rel = json.loads(b)
print('release', rel['rel'], len(rel['books']), '권', st)
_pf = f'{R}/build/r2/paths/{rel["rel"]}.json'
if os.path.exists(_pf):
    pmap = json.loads(open(_pf).read())
else:   # 다른 세션이 배포한 판: 목록을 R2에서 받는다
    import deploy_site as d
    raw = d.r2_get(f'paths/{rel["rel"]}.json')
    if raw is None: raise SystemExit(f'paths/{rel["rel"]}.json 이 R2에 없음')
    pmap = json.loads(raw)
items = list(pmap.items())
if '--sample' in sys.argv:
    random.seed(1); items = random.sample(items, int(sys.argv[sys.argv.index('--sample') + 1]))
bad = []
def one(it):
    p, (k, size) = it
    for t in range(3):   # 배포 직후 몇십 초는 옛 배포가 답할 수 있다
        st, h, b = get('/' + urllib.request.quote(p))
        if st == 200: break
        import time; time.sleep(10)
    # 받은 바이트의 해시 = 내용 주소(f/<sha256 앞 32자>). 배포 판이 만든 파일(index.html·catalog.js)도 같은 식으로 맞는지 본다.
    # 그 밖의 파일은 app/ 원본과도 맞춰 본다(다른 세션 배포와 내 작업본이 다르면 여기서 드러난다)
    ok = st == 200 and hashlib.sha256(b).hexdigest()[:32] == k[2:34]
    gen = p in ('index.html', 'catalog.js')
    src = b''
    if p.startswith('pre/') and p.endswith('.json'):   # 책 소개 자료(12-16): 배포 판이 만든 파일 — 이 기계의 build/gen에 있으면 그것과도 맞춰 본다
        g = f"{R}/build/gen/pre-{p[4:-5]}.json"
        if os.path.exists(g): src = open(g, 'rb').read()
        else: gen = True
    elif not gen:
        src = open(f'{R}/app/{p}', 'rb').read()
    if not ok or (not gen and hashlib.sha256(b).digest() != hashlib.sha256(src).digest()):
        bad.append((p, st, len(b), len(src)))
    return len(b)
with ThreadPoolExecutor(8) as ex:
    n = sum(ex.map(one, items))
print(f'파일 {len(items)}개 {n / 1e6:.0f}MB 비교: 다름 {len(bad)}', bad[:5])
checks = []
st, h, ib = get('/'); checks.append(('index no-cache+CSP', st == 200 and 'no-cache' in h.get('Cache-Control', '') and 'Content-Security-Policy' in h))
# 가벼운 시작(12-12): 배포 판 index.html은 책 파일을 싣지 않고 카탈로그 하나만, 책 데이터(_src)는 1년 캐시 내용 주소
import re as _re
cat = _re.findall(rb'<script src="/(f/[0-9a-f]{32}\.js)"></script>', ib)
checks.append(('index: 책 <script> 없음 + 카탈로그 하나', not _re.search(rb'<script src="book-', ib) and len(cat) == 1))
if cat:
    st, h, cb = get('/' + cat[0].decode())
    srcs = _re.findall(rb'"_src":"/(f/[0-9a-f]{32}\.js)"', cb)
    checks.append((f'카탈로그 {len(srcs)}권 = 배포 {len(rel["books"])}권, immutable', st == 200 and len(srcs) == len(rel['books']) and 'immutable' in h.get('Cache-Control', '')))
    if srcs:
        st, h, _ = get('/' + srcs[-1].decode()); checks.append(('책 데이터 _src 200', st == 200))
k = next(v[0] for p, v in pmap.items() if p.startswith('music/'))
st, h, b = get('/' + k, {'Range': 'bytes=0-99'}); checks.append(('range 206', st == 206 and len(b) == 100))
st, h, _ = get('/' + k); checks.append(('f/ immutable', 'immutable' in h.get('Cache-Control', '')))
req = urllib.request.Request(BASE + '/', headers={'User-Agent': 'oraedoen-qa'})
try: urllib.request.urlopen(req, context=ctx, timeout=60); geo = 200
except urllib.error.HTTPError as e: geo = e.code
checks.append(('geo without key → 451', geo == 451))
st, h, b = get('/api/reviews?book=' + rel['books'][-1]['id']); checks.append((f'reviews API for {rel["books"][-1]["id"]}', st == 200))
for c in checks: print('PASS' if c[1] else 'FAIL', c[0])
sys.exit(1 if bad or not all(c[1] for c in checks) else 0)
