#!/bin/bash
# art3 = 새 삽화판 작업 사본: 앱 파일 + 음악·글꼴(artv에서 하드링크 아님, 복사) + 새 그림
S=/tmp/claude-0/s/364799260812/scratchpad; A=$S/art3
mkdir -p $A/img/b
[ -d $A/music ] || cp -r $S/artv/music $A/music
rm -rf $A/fonts; cp -r /home/user/BOOK-12-3/app/fonts $A/fonts
cp /home/user/BOOK-12-3/app/index.html /home/user/BOOK-12-3/app/book-*.js $A/
for f in $S/ill/web_fin/*.webp; do grep -q "img/$(basename $f)" $A/book-*.js && cp -u $f $A/img/; done
# old paintings still referenced by the book files
for f in $(grep -oh 'img/[dg][0-9][0-9a-z]*\.webp' $A/book-*.js | sort -u); do cp -u $S/artv/$f $A/$f; cp -u $S/artv/img/b/$(basename $f) $A/img/b/ 2>/dev/null; done
python3 - <<'PY'
import os,sys
sys.path.insert(0,'/home/user/BOOK-12-3/scripts')
from scene_points import blurred
A='/tmp/claude-0/s/364799260812/scratchpad/art3/img'
n=0
for f in os.listdir(A):
    if f.endswith('.webp') and (not os.path.exists(A+'/b/'+f) or os.path.getmtime(A+'/b/'+f)<os.path.getmtime(A+'/'+f)):
        blurred(A+'/'+f,A+'/b/'+f); n+=1
print('blur copies made:',n)
PY
