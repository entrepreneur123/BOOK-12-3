#!/usr/bin/env python3
"""이용권 운영 도구: 코드 만들기 · 코드가 주는 끝 시각 바꾸기(끝내기·늘리기) · 현황.
서버의 운영 주소(site/api.js: /api/pass/codes · set · stat)를 머리 X-Admin으로 부른다. 표는 schema.sql의 pass_codes.

  python3 scripts/pass_admin.py codes --days 30 --n 10 [--note 12월 선물]   # 30일짜리 코드 10개(한 줄에 하나)
  python3 scripts/pass_admin.py set <코드> --until 2027-01-31T23:59          # 이 코드의 끝 시각(시간대가 없으면 한국 시간). ms 숫자·now도 된다
  python3 scripts/pass_admin.py stat                                         # 코드 수 · 쓴 코드 수 · 지금 이용권이 있는 기기 수
  맨 뒤에 주소를 적으면 그 사이트로(기본 운영 사이트). 미리보기는 https://qa.oraedoen-munjang.pages.dev

열쇠는 build/admin_key(deploy_site.py가 배포 때 받아 둠, 커밋하지 않는 곳)에서 읽는다. 없으면 R2의 _meta/admin-key에서 받아 둔다(이 작업 환경에서만 됨).
나라 제한(한국만)은 build/qa_key가 있으면 X-QA-Key로 건너뛴다. 열쇠 값은 화면에 찍지 않는다.
"""
import argparse, datetime, json, os, re, ssl, sys, urllib.error, urllib.request

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://oraedoen-munjang.pages.dev'   # 운영 사이트(scripts/qa/site_e2e.py와 같은 곳)
KST = datetime.timezone(datetime.timedelta(hours=9))
ctx = ssl.create_default_context(cafile=next((p for p in [os.environ.get('SSL_CERT_FILE'), os.environ.get('REQUESTS_CA_BUNDLE'), '/root/.ccr/ca-bundle.crt'] if p and os.path.exists(p)), None))


def read_key(name):
    p = f'{R}/build/{name}'
    return open(p, encoding='utf-8').read().strip() if os.path.exists(p) else ''


def admin_key():
    k = read_key('admin_key')
    if not k:   # 다른 세션이 배포한 경우: 같이 쓰는 열쇠를 R2에서 받아 둔다
        sys.path.insert(0, f'{R}/scripts')
        import deploy_site as d
        raw = d.r2_get('_meta/admin-key')
        k = (raw or b'').decode().strip()
        if k:
            d.keep_key(f'{R}/build/admin_key', k)
    if not re.fullmatch(r'[0-9a-f]{48}', k):
        raise SystemExit('운영 열쇠가 없습니다: build/admin_key (python3 scripts/deploy_site.py 로 배포하면 생긴다)')
    return k


def call(base, path, body=None):
    h = {'X-Admin': admin_key(), 'User-Agent': 'oraedoen-admin'}
    qa = read_key('qa_key')
    if qa:
        h['X-QA-Key'] = qa
    data = None
    if body is not None:
        data, h['Content-Type'] = json.dumps(body).encode(), 'application/json'
    req = urllib.request.Request(base.rstrip('/') + path, data=data, headers=h, method='POST' if body is not None else 'GET')
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        txt = e.read().decode('utf-8', 'replace')[:300]
        hint = {404: ' — 열쇠가 서버의 것과 다르거나(404는 없는 주소처럼 답한 것) 서버가 아직 이용권 판이 아님', 451: ' — 나라 제한: build/qa_key가 없음'}.get(e.code, '')
        raise SystemExit(f'{path} → {e.code} {txt}{hint}')


def until_ms(s):
    """'now' · ms 숫자 · ISO 날짜/시각(시간대가 없으면 한국 시간) → ms."""
    if s == 'now':
        return int(datetime.datetime.now(datetime.timezone.utc).timestamp() * 1000)
    if re.fullmatch(r'\d{11,15}', s):
        return int(s)
    try:
        t = datetime.datetime.fromisoformat(s)
    except ValueError:
        raise SystemExit(f'--until 을 읽지 못함: {s} (예: 2027-01-31T23:59, 2027-01-31, 1800000000000, now)')
    return int((t if t.tzinfo else t.replace(tzinfo=KST)).timestamp() * 1000)


def show(ms):
    return datetime.datetime.fromtimestamp(ms / 1000, KST).strftime('%Y-%m-%d %H:%M 한국 시간')


def main():
    ap = argparse.ArgumentParser(description='이용권 운영: 코드 만들기 · 끝 시각 바꾸기 · 현황')
    sub = ap.add_subparsers(dest='cmd', required=True)
    c = sub.add_parser('codes', help='코드 만들기')
    c.add_argument('--days', type=int, required=True, help='코드 하나가 주는 날 수(1~3660)')
    c.add_argument('--n', type=int, default=1, help='만들 개수(1~200)')
    c.add_argument('--note', default='', help='메모(80자까지, 어디에 쓴 코드인지)')
    s = sub.add_parser('set', help='코드가 주는 끝 시각 바꾸기(이미 쓴 코드만)')
    s.add_argument('code')
    s.add_argument('--until', required=True, help='ISO 날짜·시각(시간대 없으면 한국 시간) | ms | now')
    sub.add_parser('stat', help='현황')
    for p in sub.choices.values():
        p.add_argument('base', nargs='?', default=BASE, help=f'사이트 주소(기본 {BASE})')
    a = ap.parse_args()
    if a.cmd == 'codes':
        if not 1 <= a.days <= 3660 or not 1 <= a.n <= 200 or len(a.note) > 80:
            raise SystemExit('--days 1~3660, --n 1~200, --note 80자까지')
        for code in call(a.base, '/api/pass/codes', {'days': a.days, 'n': a.n, 'note': a.note})['codes']:
            print('-'.join(code[i:i + 4] for i in range(0, 12, 4)))   # 읽기 쉽게 넷씩(서버는 줄표·빈칸·소문자를 받아 준다)
    elif a.cmd == 'set':
        ms = until_ms(a.until)
        call(a.base, '/api/pass/set', {'code': a.code, 'until': ms})
        print(f'{a.code}: 끝 시각 {show(ms)} ({ms})')
    else:
        st = call(a.base, '/api/pass/stat')
        print(f'코드 {st["codes"]}개 · 쓴 코드 {st["used"]}개 · 지금 이용권이 있는 기기 {st["active"]}대')


if __name__ == '__main__':
    main()
