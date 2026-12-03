"""책 데이터의 그림 항목마다 관심 지점 s를 넣는다(이미 있으면 바꾼다). 사용: apply_points.py sal.json book.js ..."""
import json,re,sys
S=json.load(open(sys.argv[1]))
for f in sys.argv[2:]:
    t=open(f).read()
    t=re.sub(r",s:\[\[[\d.,\[\]]*\]\]","",t)
    n=0
    def r(m):
        global n
        k=m.group(2)
        if k not in S or not S[k]:return m.group(0)
        n+=1
        return m.group(0)+',s:'+json.dumps(S[k],separators=(',',':'))
    t=re.sub(r"""img:(['"])img/([A-Za-z0-9_]+)\.webp\1""",r,t)
    open(f,'w').write(t);print(f,n)
