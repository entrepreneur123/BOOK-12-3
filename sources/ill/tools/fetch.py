#!/usr/bin/env python3
"""fetch.py id=uuid_or_url ...   download Figma-generated PNGs -> web/<id>.webp (1280 wide, q82), pv/<id>.jpg (640 wide preview),
man/<id>.json (source url, size).  Then prints contact sheets (2 columns, up to 8 images each, in the order given).
fetch.py sheet id id ...          only rebuild contact sheets from existing previews."""
import sys,os,json,subprocess
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
def sheets(ids):
    for c in range(0,len(ids),8):
        part=ids[c:c+8]; n=len(part); cols=2 if n>1 else 1; rows=(n+cols-1)//cols
        pv=[Image.open(os.path.join(D,'pv',i+'.jpg')) for i in part]
        W,H=640,427; sh=Image.new('RGB',(W*cols,H*rows),'white')
        for k,p in enumerate(pv): sh.paste(p.resize((W,H)),((k%cols)*W,(k//cols)*H))
        out=os.path.join(D,'sheets',part[0]+'_'+part[-1]+'.jpg'); sh.save(out,quality=84)
        print('SHEET',out,'cells(row-major):',' '.join(part))
args=sys.argv[1:]
if args and args[0]=='sheet': sheets(args[1:]); sys.exit()
ids=[]
for a in args:
    i,u=a.split('=',1)
    url=u if u.startswith('http') else f'https://www.figma.com/api/mcp/asset/{u}.png'
    raw=os.path.join(D,'raw',i+'.png')
    r=subprocess.run(['curl','-sS','-f','-L','--retry','3','-o',raw,url])
    if r.returncode!=0: print('FAIL',i); continue
    im=Image.open(raw).convert('RGB'); w,h=im.size
    s=1280/max(w,h); web=im.resize((round(w*s),round(h*s)),Image.LANCZOS) if s<1 else im
    web.save(os.path.join(D,'web',i+'.webp'),'WEBP',quality=82,method=6)
    im.resize((640,round(640*h/w)),Image.LANCZOS).save(os.path.join(D,'pv',i+'.jpg'),quality=84)
    json.dump({'url':url,'w':web.size[0],'h':web.size[1]},open(os.path.join(D,'man',i+'.json'),'w'))
    os.remove(raw); ids.append(i)
    print(i,web.size,os.path.getsize(os.path.join(D,'web',i+'.webp'))//1024,'KB')
sheets(ids)
