#!/usr/bin/env python3
"""목록용 작은 그림(app/img/t/)을 만든다 — 목차와 작은 표지가 1280px 원본을 받지 않게(12-17).

  python3 scripts/thumbs.py            빠졌거나 낡은 것만 만든다(원본이 바뀌면 낡은 것)
  python3 scripts/thumbs.py --check    빠졌거나 낡은 것이 있으면 적고 1로 끝난다(site_check.py·책 관문이 부른다)
  python3 scripts/thumbs.py --force    모두 다시 만든다

무엇을 만드나(앱의 자르는 법과 똑같이 미리 잘라 둔다 — 화면에서는 다시 잘리지 않는다):
  img/t/<이름>.webp      목차 그림. 장의 첫 그림을 4:3 가운데로 잘라 240×180(목차 칸 76×57의 3배)
  img/t/c-<이름>.webp    표지(카드). 표지 그림을 2:3으로, 가로 57% 자리에서 잘라 480×720(.cover>img의 object-position:57% 50%와 같음)
  img/t/cs-<이름>.webp   표지(아주 작은 칸: 랭킹 목록 46px·이어 읽기 72px). 같은 자르기로 240×360
책 소개의 큰 표지와 리더는 원본(img/<이름>.webp)을 그대로 쓴다.

낡았는지는 시각이 아니라 원본의 해시로 본다(sources/thumbs.json — git은 파일 시각을 지키지 않는다).
"""
import hashlib, json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = f'{R}/app'
MAN = f'{R}/sources/thumbs.json'
VER = 1   # 자르는 법·크기·품질을 바꾸면 올린다(모두 낡은 것이 된다)
KIND = {'toc': ('', (240, 180), 4 / 3, .5), 'cm': ('c-', (480, 720), 2 / 3, .57), 'cs': ('cs-', (240, 360), 2 / 3, .57)}
LOAD = r"""
const vm=require('vm'),fs=require('fs');const out={};
for(const f of process.argv.slice(1)){const w={BOOKS:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
 for(const [id,b] of Object.entries(w.BOOKS)) out[id]={file:f.split('/').pop(),cover:(b.cover&&b.cover.img)||null,
  ch:(b.ch||[]).map(c=>(c.pics&&c.pics.length?c.pics[0].img:c.img)||null).filter(Boolean)};}   // 앱의 picsOf와 같은 규칙(그림 목록이 있으면 그 첫 그림)
process.stdout.write(JSON.stringify(out));
"""


def books(app=APP, files=None):
    """책 파일마다 {id: {file, cover, ch[]}} (files를 안 주면 app/의 모든 book-*.js)"""
    files = files or sorted(f for f in os.listdir(app) if re.fullmatch(r'book-[a-z][a-z0-9]*\.js', f))
    return json.loads(subprocess.check_output(['node', '-e', LOAD, *[f'{app}/{f}' for f in files]]))


def of(src, kind):
    """원본 경로(img/x.webp) → 작은 그림 경로"""
    if not re.fullmatch(r'img/[^/]+\.webp', src):
        sys.exit(f'작은 그림을 만들 수 없는 경로: {src} (img/<이름>.webp 여야 한다)')
    return f'img/t/{KIND[kind][0]}{src[4:]}'


def need_book(b):
    """책 하나가 쓰는 작은 그림: {작은 그림 경로: (원본 경로, 종류)}"""
    n = {of(s, 'toc'): (s, 'toc') for s in b['ch']}
    if b['cover']:
        n[of(b['cover'], 'cm')] = (b['cover'], 'cm')
        n[of(b['cover'], 'cs')] = (b['cover'], 'cs')
    return n


def need(app=APP):
    n = {}
    for b in books(app).values():
        n.update(need_book(b))
    return n


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()[:16]


def stale(app=APP):
    """(빠진 것, 낡은 것, 필요 목록, 원본 해시)"""
    n = need(app)
    man = json.load(open(MAN)) if os.path.isfile(MAN) else {}
    cur = {t: sha(f'{app}/{s}') for t, (s, _) in n.items() if os.path.isfile(f'{app}/{s}')}
    miss = sorted(t for t in n if not os.path.isfile(f'{app}/{t}'))
    old = sorted(t for t in n if t not in miss and (man.get('_v') != VER or man.get(t) != cur.get(t)))
    return miss, old, n, cur


def make(src, dst, kind):
    from PIL import Image
    _, (w, h), ar, fx = KIND[kind]
    im = Image.open(src).convert('RGB')
    W, H = im.size
    if W / H > ar:   # 원본이 더 넓다: 좌우를 자른다(fx 자리)
        cw = H * ar; x0 = (W - cw) * fx; box = (x0, 0, x0 + cw, H)
    else:            # 원본이 더 좁다: 위아래를 가운데로 자른다
        ch = W / ar; y0 = (H - ch) * .5; box = (0, y0, W, y0 + ch)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    tmp = dst + '.tmp'
    im.resize((w, h), Image.LANCZOS, box=box).save(tmp, 'WEBP', quality=80, method=6)
    os.replace(tmp, dst)   # 새 파일로 바꿔 끼운다(꾸러미의 하드 링크가 옛 내용을 가리킨 채 남게)


def main():
    miss, old, n, cur = stale()
    if '--check' in sys.argv:
        if miss or old:
            print(f'작은 그림(img/t/): 빠진 것 {len(miss)}개 · 낡은 것 {len(old)}개 → python3 scripts/thumbs.py  {(miss + old)[:6]}')
            sys.exit(1)
        print(f'작은 그림(img/t/) {len(n)}개: 빠진 것·낡은 것 0')
        return
    todo = sorted(n) if '--force' in sys.argv else miss + old
    lost = [n[t][0] for t in todo if not os.path.isfile(f'{APP}/{n[t][0]}')]
    if lost:
        sys.exit(f'원본 그림이 없음: {lost[:6]}')
    for t in todo:
        make(f'{APP}/{n[t][0]}', f'{APP}/{t}', n[t][1])
    gone = []
    if os.path.isdir(f'{APP}/img/t'):   # 더는 쓰지 않는 작은 그림은 지운다
        for f in sorted(os.listdir(f'{APP}/img/t')):
            if f'img/t/{f}' not in n:
                os.remove(f'{APP}/img/t/{f}'); gone.append(f)
    tmp = f'{MAN}.{os.getpid()}.tmp'   # 쓰다 끊겨도 목록이 깨지지 않게(관문·꾸러미·파일 점검이 모두 이 파일을 읽는다)
    with open(tmp, 'w') as fh:
        json.dump({'_v': VER, **{t: cur[t] for t in sorted(n)}}, fh, indent=0, sort_keys=True)
    os.replace(tmp, MAN)
    size = sum(os.path.getsize(f'{APP}/{t}') for t in n)
    print(f'작은 그림 {len(n)}개(목차 {sum(1 for _, k in n.values() if k == "toc")} · 표지 {sum(1 for _, k in n.values() if k != "toc")}) · {size / 1e6:.2f}MB · 새로 만든 것 {len(todo)} · 지운 것 {len(gone)}')


if __name__ == '__main__':
    main()
