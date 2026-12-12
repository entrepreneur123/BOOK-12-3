#!/usr/bin/env python3
"""draft/chNN.js (장 객체 하나씩) → draft/book-narziss.js (verify_quotes·read_ease용 임시 책).
사용: python3 assemble.py   그리고  cd /home/user/BOOK-12-3 && python3 scripts/verify_quotes.py <scratch>/draft/book-narziss.js <scratch>/src/pg79173.txt"""
import glob, os, re
D = os.path.dirname(os.path.abspath(__file__))
parts = []
for f in sorted(glob.glob(os.path.join(D, 'draft', 'ch[0-9][0-9].js'))):
    s = open(f, encoding='utf-8').read().strip().rstrip(',')
    parts.append('/*CH%d*/\n' % int(re.search(r'ch(\d+)', os.path.basename(f)).group(1)) + s)
n = len(parts)
scene = ',\n'.join(['{"t":"#333333","fx":""}'] * (n + 1))
js = '''window.BOOK = {
id:"narziss", title:"나르치스와 골드문트", lang:"de", langName:"독일어",
sourceUrl:"https://gutenberg.pglaf.org/cache/epub/79173/pg79173.txt",
cover:{"c":"#333","o":"Narziß und Goldmund"},
ch:[
''' + ',\n'.join(parts) + '''
],
cast:[], gloss:[], scene:[''' + scene + '''], tracks:{}, playlists:[]
};(window.BOOKS=window.BOOKS||{})[window.BOOK.id]=window.BOOK;
'''
open(os.path.join(D, 'draft', 'book-narziss.js'), 'w', encoding='utf-8').write(js)
print('chapters:', n)
