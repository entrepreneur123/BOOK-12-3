#!/usr/bin/env python3
"""R2(객체 저장소)에 올릴 꾸러미를 만든다 — 큰 책 앱들이 쓰는 '내용 주소 + 버전 목록' 방식.

  python3 scripts/build_packages.py [--app app] [--out build/r2] [--keep 3]

만드는 것(out 아래, 그대로 R2 열쇠가 된다):
  f/<sha256 앞 32자>.<확장자>   파일 내용 그 자체. 이름이 내용이라 절대 바뀌지 않는다(immutable 캐시, 책끼리 겹치면 한 번만 저장).
  books/<id>/<ver>.json          책 하나의 목록: 책 데이터·그림·음악 경로 → 열쇠·크기. ver = 그 책 파일들의 해시(하나라도 바뀌면 새 ver).
  shell/<ver>.json               앱 껍데기(index.html·글꼴) 목록.
  releases/<rel>.json            한 번의 배포 = 껍데기 ver + 책마다 ver + 카탈로그(제목·저자·용량). 예전 배포도 남겨 되돌릴 수 있다.
  paths/<rel>.json               지금 앱(상대 경로 img/… 를 그대로 부름)을 위한 경로 → 열쇠 색인.
  current.json                   지금 내보내는 배포 이름 하나. 되돌리기 = 이 파일만 예전 rel로 바꾸기.

어느 책에도·index.html에도 쓰이지 않는 파일은 넣지 않는다(site_check.py의 '안 쓰는 파일').
"""
import argparse, hashlib, json, os, re, subprocess, sys, time

REF = re.compile(r'(?:img|music)/[\w/.\-]+\.(?:webp|png|jpg|mp4)')
LOAD = r"""
const vm=require('vm'),fs=require('fs');const out={};
for(const f of process.argv.slice(1)){const w={BOOKS:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
 for(const [id,b] of Object.entries(w.BOOKS)) out[id]={file:f,title:b.title,author:b.author,authorEn:b.authorEn||'',titleEn:b.titleEn||'',
  year:b.year||'',lang:b.lang||'',chapters:(b.ch||[]).length,cover:(b.cover&&b.cover.img)||'',color:(b.cover&&b.cover.c)||'',banner:!!b.banner};}
process.stdout.write(JSON.stringify(out));
"""
# 카탈로그(12-12): 앱이 시작할 때 받는 책 요약. 무거운 것(본문 p·해설·그림 목록·풀이·인물·책을 덮으며·소개)은 빼고
# 홈·서재·밑줄 화면이 쓰는 것만 남긴다. 분량(_st)은 index.html의 stats()와 같은 식으로 미리 잰다. _src = 전체 데이터(내용 주소).
STUB = r"""
const vm=require('vm'),fs=require('fs');const out={};const [list]=process.argv.slice(1);
const plain=s=>s.replace(/\|[^⟧]+⟧/g,'').replace(/⟪!?|[⟦⟫]/g,'');
const chars=c=>(c.p||[]).reduce((n,p)=>n+plain(p).length,0)+(c.note||'').length+(c.q&&!c.cover?c.q.ko.length:0);
const DROP=new Set(['gloss','after','cast','intro','tracks','playlists','source','sourceUrl','sourceUrls','art','artNote','warn']);   // 책 소개·리더에서만 쓰는 것(그때는 전체 데이터가 있다)
for(const [f,src,ver,bytes,music] of JSON.parse(list)){const w={BOOKS:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
 for(const [id,b] of Object.entries(w.BOOKS)){
  const t=[{...b.cover,t:b.title,cover:1},...b.ch].reduce((n,c)=>n+chars(c),0)+b.take.reduce((n,x)=>n+x.join('').length,0);
  const o={};for(const k of Object.keys(b))if(!DROP.has(k))o[k]=b[k];
  const {pics,...cv}=b.cover;o.cover=cv;
  o.ch=b.ch.map(c=>{const img=c.img||(c.pics&&c.pics[0]&&c.pics[0].img);const x={t:c.t,q:c.q,pics:[]};if(img)x.img=img;return x});
  o._st={pages:Math.round(t/650),min:Math.round(t/500)};o._src=src;o._ver=ver;o._mb=Math.round(bytes/1e5)/10;o._cmb=Math.round((bytes-(music||0))/1e5)/10;out[id]=o}}   // _ver: 판 비교 · _mb: 전체 용량 · _cmb: 음악을 뺀(읽기 전에 꼭 받는) 용량
process.stdout.write(JSON.stringify(out));
"""


def sha(path, memo={}):
    if path not in memo:
        h = hashlib.sha256()
        with open(path, 'rb') as f:
            for blk in iter(lambda: f.read(1 << 20), b''):
                h.update(blk)
        memo[path] = h.hexdigest()
    return memo[path]


def refs_in(text):
    r = set(REF.findall(text))
    r |= {f'img/b/{os.path.basename(p)}' for p in r if re.fullmatch(r'img/[^/]+\.webp', p)}
    return r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--app', default='app')
    ap.add_argument('--out', default='build/r2')
    args = ap.parse_args()
    app, out = args.app.rstrip('/'), args.out.rstrip('/')

    html = open(f'{app}/index.html', encoding='utf-8').read()
    order = re.findall(r'<script src="(book-[\w-]+\.js)"', html)   # index.html에 적힌 순서 = 홈의 순서
    meta = json.loads(subprocess.check_output(['node', '-e', LOAD, *[f'{app}/{f}' for f in order]]))

    def entry(p, full=None):
        full = full or f'{app}/{p}'
        if not os.path.isfile(full):
            sys.exit(f'빠진 파일: {p}')
        h = sha(full)
        return [f'f/{h[:32]}.{p.rsplit(".", 1)[-1].lower()}', os.path.getsize(full)]
    src_of = {}   # 꾸러미 열쇠 → 실제 파일(만든 파일은 build/gen에 있다)

    # 껍데기: index.html + 글꼴 + index.html이 직접 부르는 그림(있다면)
    shell_paths = ['index.html'] + sorted(
        os.path.relpath(os.path.join(d, f), app) for d, _, fs in os.walk(f'{app}/fonts') for f in fs)
    shell_paths += sorted(p for p in refs_in(html) if os.path.isfile(f'{app}/{p}'))
    books, objects = {}, {}
    for f in order:
        bid = next(i for i, m in meta.items() if m['file'].endswith('/' + f))
        text = open(f'{app}/{f}', encoding='utf-8').read()
        paths = [f] + sorted(refs_in(text))
        files = {p: entry(p) for p in paths}
        for p, (k, s) in files.items():
            objects.setdefault(k, (p, s))
        ver = hashlib.sha256(json.dumps(sorted((p, k) for p, (k, _) in files.items())).encode()).hexdigest()[:12]
        m = meta[bid]
        books[bid] = {'id': bid, 'ver': ver, 'data': f, 'files': files,
                      'bytes': sum(s for _, s in files.values()),
                      'music': sum(s for p, (_, s) in files.items() if p.startswith('music/'))}
        books[bid]['meta'] = {k: m[k] for k in ('title', 'author', 'authorEn', 'titleEn', 'year', 'lang', 'chapters', 'cover', 'color', 'banner')}

    # 배포 판 index.html: 책 파일 <script> 줄들을 카탈로그 하나로 바꾼다(책은 열 때 받는다). 개발 판 app/index.html은 그대로.
    gen = os.path.join(os.path.dirname(os.path.abspath(out)), 'gen')
    os.makedirs(gen, exist_ok=True)
    stubs = subprocess.check_output(['node', '-e', STUB, json.dumps(
        [[f'{app}/{books[b]["data"]}', '/' + books[b]['files'][books[b]['data']][0], books[b]['ver'], books[b]['bytes'], books[b]['music']] for b in books])]).decode()
    def gen_write(name, body):
        # 새 파일에 쓰고 바꿔 끼운다: 제자리 덮어쓰기는 앞 배포가 하드 링크한 f/<옛 열쇠>의 내용까지 바꿔 버린다(12-12 r2_lab에서 잡음)
        dst, tmp = f'{gen}/{name}', f'{gen}/.{name}.{os.getpid()}'
        with open(tmp, 'w', encoding='utf-8') as fh:
            fh.write(body)
        os.replace(tmp, dst)
        return dst
    cat_js = gen_write('catalog.js', '/* 오래된 문장 카탈로그(build_packages.py가 만듦): 책 요약. 전체 데이터는 _src */\nwindow.BOOKS=' + stubs + ';\n')
    tags = re.findall(r'[ \t]*<script src="book-[\w-]+\.js"></script>\n', html)
    lite = html.replace(tags[0], '\0', 1)
    for t in tags[1:]:
        lite = lite.replace(t, '', 1)
    ckey = entry('catalog.js', cat_js)
    lite = lite.replace('\0', f'<script src="/{ckey[0]}"></script>\n')
    if re.search(r'<script src="book-', lite):
        sys.exit('index.html에 책 <script>가 남음')
    lite_html = gen_write('index.html', lite)
    shell = {}
    for p in shell_paths:
        shell[p] = entry(p, lite_html if p == 'index.html' else None)
        if p == 'index.html':
            src_of[shell[p][0]] = lite_html
    shell['catalog.js'] = ckey
    src_of[ckey[0]] = cat_js
    for p, (k, s) in shell.items():
        objects[k] = (p, s)

    sver = hashlib.sha256(json.dumps(sorted((p, k) for p, (k, _) in shell.items())).encode()).hexdigest()[:12]
    rel = time.strftime('%Y%m%d-%H%M%S', time.gmtime()) + '-' + hashlib.sha256(
        (sver + ''.join(b['ver'] for b in books.values())).encode()).hexdigest()[:6]

    def write(key, obj):
        os.makedirs(os.path.dirname(f'{out}/{key}'), exist_ok=True)
        with open(f'{out}/{key}', 'w', encoding='utf-8') as fh:
            json.dump(obj, fh, ensure_ascii=False, separators=(',', ':'))

    # 내용 파일: 이미 있으면 건너뛴다(내용 주소라 같은 이름 = 같은 내용). 하드 링크로 디스크를 아낀다.
    new = 0
    for k, (p, s) in objects.items():
        dst = f'{out}/{k}'
        if os.path.exists(dst) and os.path.getsize(dst) == s:
            continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        try:
            os.link(src_of.get(k, f'{app}/{p}'), dst)
        except OSError:
            import shutil; shutil.copyfile(src_of.get(k, f'{app}/{p}'), dst)
        new += 1

    write(f'shell/{sver}.json', {'ver': sver, 'files': shell})
    for b in books.values():
        write(f"books/{b['id']}/{b['ver']}.json", {k: b[k] for k in ('id', 'ver', 'data', 'files', 'bytes')} | b['meta'])
    catalog = [{'id': b['id'], 'ver': b['ver'], 'bytes': b['bytes'], 'music': b['music'], **b['meta']} for b in books.values()]
    write(f'releases/{rel}.json', {'rel': rel, 'shell': sver, 'books': catalog})
    pmap = dict(shell)
    for b in books.values():
        pmap.update(b['files'])
    write(f'paths/{rel}.json', pmap)
    write('current.json', {'rel': rel})

    total = sum(s for _, s in objects.values())
    raw = sum(b['bytes'] for b in books.values()) + sum(s for _, s in shell.values())
    print(json.dumps({'rel': rel, 'shell': sver, 'books': {b['id']: b['ver'] for b in books.values()},
                      'objects': len(objects), 'new_objects': new, 'stored_MB': round(total / 1e6, 1),
                      'raw_MB': round(raw / 1e6, 1), 'paths': len(pmap),
                      'paths_json_KB': round(os.path.getsize(f'{out}/paths/{rel}.json') / 1e3, 1)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
