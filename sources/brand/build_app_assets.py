"""셈페르 앱 반영용 자산(2026-12-13, 사용자 선택 B: 펼친 책 + 점).
- app_inline.html: index.html에 넣는 SVG 스프라이트(책 마크)
- icon_*.svg: 앱 아이콘(render_icons.js가 PNG로)
LOGO_FONTS=<글꼴 폴더> python3 build_app_assets.py
"""
import os
from mk_logo_text import text

# build_logo.py의 book_path와 같은 모양(그 파일은 불러오면 시안을 다시 쓰므로 복사)
def book_path(cx, top, W, H, sag):
    # open book: two pages meeting at spine (cx), drawn as strokes
    l=cx-W/2; r=cx+W/2; g=2.2
    L=f'M{cx-g},{top+sag} C{cx-W*0.18},{top-sag*0.2} {l+W*0.12},{top-sag*0.35} {l},{top+sag*0.25} L{l},{top+H} C{l+W*0.12},{top+H-sag*0.6} {cx-W*0.18},{top+H-sag*0.45} {cx-g},{top+H+sag*0.55} Z'
    R=f'M{cx+g},{top+sag} C{cx+W*0.18},{top-sag*0.2} {r-W*0.12},{top-sag*0.35} {r},{top+sag*0.25} L{r},{top+H} C{r-W*0.12},{top+H-sag*0.6} {cx+W*0.18},{top+H-sag*0.45} {cx+g},{top+H+sag*0.55} Z'
    return L,R
D = os.path.dirname(os.path.abspath(__file__))
O = os.path.join(D, 'app'); os.makedirs(O, exist_ok=True)

# 마크: viewBox 0 0 120 104 (책 너비 112, 점 위·책 아래까지)
W, H, sag = 112, 60, 12
cx, top = 60, 34
L, R = book_path(cx, top, W, H, sag)
MARK = (f'<symbol id="sm-mark" viewBox="0 0 120 104"><g fill="none" stroke="currentColor" style="stroke-width:var(--sw,4.2)" '
        f'stroke-linejoin="round"><path d="{L}"/><path d="{R}"/></g><circle cx="{cx}" cy="10" r="5.4" fill="currentColor"/></symbol>')
open(os.path.join(O, 'app_inline.html'), 'w').write(
    '<svg class="sprite" aria-hidden="true" focusable="false">' + MARK + '</svg>')
# 12-13 사용자: ‘셈페르’ 글자는 빼고 마크만 쓴다(머리·시작 화면·아이콘).

def icon(name, Wb, Hb, sagb, sw, dot_r, dot_cy, top_b, bg='#ffffff', fg='#111111', size=1024):
    Lp, Rp = book_path(size/2, top_b, Wb, Hb, sagb)
    open(os.path.join(O, name), 'w').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">'
        f'<rect width="{size}" height="{size}" fill="{bg}"/><g fill="none" stroke="{fg}" stroke-width="{sw}" stroke-linejoin="round">'
        f'<path d="{Lp}"/><path d="{Rp}"/></g><circle cx="{size/2}" cy="{dot_cy}" r="{dot_r}" fill="{fg}"/></svg>')
icon('icon.svg', 640, 340, 68, 30, 32, 262, 430)          # 앱 아이콘(시안 B 그대로)
icon('icon_small.svg', 860, 430, 86, 78, 66, 168, 372)   # 32px 파비콘: 선을 굵게, 책을 크게
