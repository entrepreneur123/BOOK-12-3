import os
from mk_logo_text import text, capheight
OUT=os.path.dirname(os.path.abspath(__file__))
INK='#111111'; PAPER='#FFFFFF'

def wordmark(x, base, fg, sub=True):
    g,w=text('buri6','셈페르',100,x,base,track=0.03,fill=fg)
    s=''
    if sub:
        a,wa=text('corm6','SEMPER',23,x+2,base+52,track=0.38,fill=fg)
        d,wd=text('pret5','·',18,x+2+wa+14,base+51,fill=fg)
        b,wb=text('pret5','언제나, 고전',18,x+2+wa+14+wd+14,base+51,track=0.12,fill=fg)
        s=a+d+b
    return g+s, w

# ---- symbols (drawn with baseline at y=0 of wordmark, top ~ -80, bottom ~ +20)
def sym_spine(x, base, fg, bg):
    w,h=36,104; y=base-82
    S,ws=text('corm7','S',44,x+w/2,y+h/2+15,fill=bg,anchor='middle')
    bands=''.join(f'<rect x="{x}" y="{y+o:.1f}" width="{w}" height="2.4" fill="{bg}"/>' for o in (13,18.5,h-20.9,h-15.4))
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2.5" fill="{fg}"/>'+bands+S, w

def book_path(cx, top, W, H, sag):
    # open book: two pages meeting at spine (cx), drawn as strokes
    l=cx-W/2; r=cx+W/2; g=2.2
    L=f'M{cx-g},{top+sag} C{cx-W*0.18},{top-sag*0.2} {l+W*0.12},{top-sag*0.35} {l},{top+sag*0.25} L{l},{top+H} C{l+W*0.12},{top+H-sag*0.6} {cx-W*0.18},{top+H-sag*0.45} {cx-g},{top+H+sag*0.55} Z'
    R=f'M{cx+g},{top+sag} C{cx+W*0.18},{top-sag*0.2} {r-W*0.12},{top-sag*0.35} {r},{top+sag*0.25} L{r},{top+H} C{r-W*0.12},{top+H-sag*0.6} {cx+W*0.18},{top+H-sag*0.45} {cx+g},{top+H+sag*0.55} Z'
    return L,R

def sym_book(x, base, fg, bg, sw=4.2):
    W,H=112,60; cx=x+W/2; top=base-50
    L,R=book_path(cx, top, W, H, 12)
    dot=f'<circle cx="{cx}" cy="{base-74}" r="5" fill="{fg}"/>'
    return f'<g fill="none" stroke="{fg}" stroke-width="{sw}" stroke-linejoin="round"><path d="{L}"/><path d="{R}"/></g>'+dot, W

def ribbon(x, y, w, h, notch, fg):
    return f'<path d="M{x},{y} H{x+w} V{y+h} L{x+w/2},{y+h-notch} L{x},{y+h} Z" fill="{fg}"/>'

def sym_ribbon(x, base, fg, bg):
    w=24; y=base-84; h=110
    return f'<rect x="{x-8}" y="{y}" width="{w+16}" height="2.6" fill="{fg}"/>'+ribbon(x,y,w,h,13,fg), w

def lockup(sym, fg, bg, W=720, H=230):
    x0=60; base=135
    s,ws=sym(x0, base, fg, bg)
    wm,ww=wordmark(x0+ws+34, base, fg)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{bg}"/>{s}{wm}</svg>'

def icon(kind):
    S=1024
    if kind=='spine':
        bg,fg=INK,PAPER; w,h=232,680; x=(S-w)/2; y=(S-h)/2
        L,_=text('corm7','S',290,S/2,y+h/2+100,fill=bg,anchor='middle')
        bands=''.join(f'<rect x="{x}" y="{y+o}" width="{w}" height="15" fill="{bg}"/>' for o in (84,120,h-135,h-99))
        body=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{fg}"/>'+bands+L
    elif kind=='book':
        bg,fg=PAPER,INK; W,H=640,340; cx=S/2; top=430
        Lp,Rp=book_path(cx, top, W, H, 68)
        body=f'<g fill="none" stroke="{fg}" stroke-width="30" stroke-linejoin="round"><path d="{Lp}"/><path d="{Rp}"/></g><circle cx="{cx}" cy="262" r="32" fill="{fg}"/>'
    elif kind=='ribbon':
        bg,fg=INK,PAPER; w=176; x=(S-w)/2
        body=ribbon(x,0,w,640,92,fg)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="{bg}"/>{body}</svg>'

files={}
for name,sym in (('A_spine',sym_spine),('B_book',sym_book),('C_ribbon',sym_ribbon)):
    files[f'{name}_light.svg']=lockup(sym,INK,PAPER)
    files[f'{name}_dark.svg']=lockup(sym,PAPER,INK)
for k,n in (('spine','A_spine'),('book','B_book'),('ribbon','C_ribbon')):
    files[f'{n}_icon.svg']=icon(k)
wm,ww=wordmark(60,135,INK)
files['D_wordmark_light.svg']=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 230" width="520" height="230"><rect width="520" height="230" fill="#fff"/>{wm}</svg>'
for k,v in files.items(): open(os.path.join(OUT,k),'w').write(v)
print(sorted(files))

# ---- E: hardcover with ribbon (클로스 양장본 + 가름끈)
def hardcover(x, y, w, h, fg, bg, rib_w, rib_len, notch, hinge_w, S_size, r):
    rib_x = x + w*0.62
    rib = ribbon(rib_x, y+h-4, rib_w, rib_len+4, notch, fg)
    cover = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fg}"/>'
    hinge = f'<rect x="{x+w*0.12}" y="{y}" width="{hinge_w}" height="{h}" fill="{bg}"/>'
    S,_ = text('corm6','S',S_size,x+w*0.12+hinge_w+(w*0.88-hinge_w)/2,y+h*0.5+S_size*0.31,fill=bg,anchor='middle') if S_size else ('',0)
    return rib+cover+hinge+S

def sym_hard(x, base, fg, bg):
    w,h=66,84; y=base-82
    return hardcover(x,y,w,h,fg,bg,10,20,5,2.6,40,3), w

def icon_hard():
    bg,fg=INK,PAPER; w,h=500,620; x=(1024-w)/2; y=150
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="{bg}"/>{hardcover(x,y,w,h,fg,bg,64,150,30,16,300,18)}</svg>'

for v,(fg,bg) in (('light',(INK,PAPER)),('dark',(PAPER,INK))):
    open(os.path.join(OUT,f'E_hard_{v}.svg'),'w').write(lockup(sym_hard,fg,bg))
open(os.path.join(OUT,'E_hard_icon.svg'),'w').write(icon_hard())
