import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
import os as _os
F=_os.environ.get('LOGO_FONTS', _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'fonts'))+'/'
FONTS={
 'buri6':F+'_kfonts_maruburi_0.1.0/package/MaruBuri-SemiBold.woff2',
 'buri4':F+'_kfonts_maruburi_0.1.0/package/MaruBuri-Regular.woff2',
 'buri7':F+'_kfonts_maruburi_0.1.0/package/MaruBuri-Bold.woff2',
 'corm5':F+'_fontsource_cormorant-garamond/package/files/cormorant-garamond-latin-500-normal.woff2',
 'corm6':F+'_fontsource_cormorant-garamond/package/files/cormorant-garamond-latin-600-normal.woff2',
 'corm7':F+'_fontsource_cormorant-garamond/package/files/cormorant-garamond-latin-700-normal.woff2',
 'pret5':F+'pretendard_1.3.9/package/dist/public/static/Pretendard-Medium.otf',
}
_c={}
def font(k):
    if k not in _c: _c[k]=TTFont(FONTS[k])
    return _c[k]
def text(k,s,size,x,base,track=0.0,fill='#111',anchor='start'):
    f=font(k); gs=f.getGlyphSet(); cm=f.getBestCmap(); upm=f['head'].unitsPerEm; sc=size/upm
    hm=f['hmtx']; parts=[]; pen_x=0
    for i,ch in enumerate(s):
        if ch==' ': pen_x+=hm[cm[32]][0]+track*upm; continue
        g=cm[ord(ch)]; p=SVGPathPen(gs); gs[g].draw(p)
        parts.append((pen_x,p.getCommands()))
        pen_x+=hm[g][0]+(track*upm if i<len(s)-1 else 0)
    w=pen_x*sc
    if anchor=='middle': x-=w/2
    if anchor=='end': x-=w
    out=''.join(f'<path transform="translate({x+px*sc:.2f} {base}) scale({sc:.5f} {-sc:.5f})" d="{d}"/>' for px,d in parts)
    return f'<g fill="{fill}">{out}</g>',w
def capheight(k,ch,size):
    f=font(k); gs=f.getGlyphSet(); g=f.getBestCmap()[ord(ch)]; b=BoundsPen(gs); gs[g].draw(b)
    return b.bounds[3]*size/f['head'].unitsPerEm, b.bounds[1]*size/f['head'].unitsPerEm
