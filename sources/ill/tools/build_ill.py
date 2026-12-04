#!/usr/bin/env python3
"""build_ill.py dm demian  -> merges spec/dm*.json + man sizes + prompts(from transcript by uuid) into /home/user/BOOK-12-3/sources/demian-ill.json"""
import json,glob,os,sys,re
D=os.path.dirname(os.path.abspath(__file__)); pre,book=sys.argv[1],sys.argv[2]
# prompts from the main transcript (for specs without "scene")
T='/root/.claude/projects/-home-user-BOOK-12-3/42d5bb85-f10d-50f3-a565-d89b4ce22df4.jsonl'
calls={}; byuuid={}
for line in open(T):
    if 'generate_image' not in line and 'figma.com/api/mcp/asset' not in line: continue
    try: d=json.loads(line)
    except: continue
    c=(d.get('message') or {}).get('content')
    if not isinstance(c,list): continue
    for x in c:
        if x.get('type')=='tool_use' and x.get('name')=='mcp__Figma__generate_image': calls[x['id']]=x['input'].get('prompt','')
        if x.get('type')=='tool_result' and x.get('tool_use_id') in calls:
            m=re.search(r'asset/([0-9a-f-]{36})\.png',json.dumps(x.get('content')))
            if m: byuuid[m.group(1)]=calls[x['tool_use_id']]
import subprocess
N=json.loads(subprocess.run(['node','-e',f"global.window={{}};require('/home/user/BOOK-12-3/app/book-{book}.js');console.log(JSON.stringify(window.BOOK.ch.map(c=>c.p.length)))"],capture_output=True,text=True).stdout)
pics=[];probs=[];partial={}
for f in sorted(glob.glob(f'{D}/spec/{pre}[0-9][0-9].json')):
    ch=int(os.path.basename(f)[len(pre):len(pre)+2]); S=json.load(open(f))
    S.sort(key=lambda x:x['at'])
    if not S: continue
    last=max(x.get('to',x['at']) for x in S)
    if last<N[ch-1]-1: partial[str(ch)]=last
    for i,x in enumerate(S):
        mp=f'{D}/man/{x["id"]}.json'
        if not os.path.exists(mp): probs.append((x['id'],'no image')); continue
        man=json.load(open(mp)); u=re.search(r'asset/([0-9a-f-]{36})',man['url']).group(1)
        if x.get('uuid') and x['uuid']!=u: probs.append((x['id'],'uuid differs from downloaded: spec '+x['uuid'][:8]+' man '+u[:8]))
        sc=x.get('scene') or byuuid.get(u,'')
        sc=sc.split('\n\n',1)[1] if sc.startswith('Hand-drawn') and '\n\n' in sc else sc
        to=x.get('to',x['at']); nxt=S[i+1]['at'] if i+1<len(S) else None
        if nxt is not None and to!=nxt-1: probs.append((x['id'],f'to={to} but next at={nxt}'))
        s=x.get('s') or []
        if len(s)!=to-x['at']: probs.append((x['id'],f's has {len(s)} points for {to-x["at"]} following paragraphs'))
        pics.append({'id':x['id'],'ch':ch,'at':x['at'],'to':to,'alt':x['alt'],'tr':x.get('tr','fade'),'fx':x.get('fx',''),
          'f':x.get('f',[.5,.5]),'s':s,'live':x.get('live',[]),'w':man['w'],'h':man['h'],'uuid':u,'scene':sc,'check':x.get('check','')})
        if to>N[ch-1]-1: probs.append((x['id'],f'to={to} beyond chapter end {N[ch-1]-1}'))
out={'_note':'본문 장면에 맞춰 AI 이미지 생성기(Figma 이미지 생성, 모델 gpt-image-2.5-sunburst)로 그린 삽화. scene = 생성에 쓴 장면 설명(영어), alt = 화면 낭독기용 설명, check = 본문과 대조한 기록. 화풍 문구와 인물 설정은 sources/ill-brief.md. partial = 아직 삽화가 끝까지 없는 장(장 번호: 삽화가 있는 마지막 문단). 그 뒤 문단은 삽화가 생길 때까지 예전 그림을 그대로 둔다(scripts/apply_ill.py). 남은 장면 설명은 sources/ill-pending/.','partial':partial,'pics':pics}
json.dump(out,open(f'/home/user/BOOK-12-3/sources/{book}-ill.json','w'),ensure_ascii=False,indent=1)
print('partial',partial); print(len(pics),'pics;',len(probs),'problems'); [print(' ',p) for p in probs]
