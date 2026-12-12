// 사용: (cd app && python3 -m http.server 8803) 를 띄우고 BASE=http://127.0.0.1:8803 node scripts/qa/<파일> ...  (세션마다 포트를 달리)
// node t3walk.js <book> <desk|phone|ipad|ipad-land> [shotdir]: 모든 장·모든 문단을 훑으며 콘솔 오류·그림 404·그림 표시 여부를 점검
const {chromium,devices}=require('playwright');
const [book,dev,shot]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const c=dev==='phone'?{...devices['iPhone 13']}:dev==='ipad'?{viewport:{width:820,height:1180}}:dev==='ipad-land'?{viewport:{width:1180,height:820},hasTouch:true}:{viewport:{width:1440,height:900},deviceScaleFactor:1};
if(process.env.QA_KEY)c.extraHTTPHeaders={'X-QA-Key':process.env.QA_KEY};const p=await (await b.newContext(c)).newPage();const errs=[];
p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text()+' '+(m.location().url||''))});
p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
await p.goto((process.env.BASE||'http://127.0.0.1:8803')+'/index.html#read-'+book+'-0');await p.waitForTimeout(1200);
const n=await p.evaluate(b=>window.BOOKS[b].ch.length,book);const rep=[];
for(let ch=0;ch<=n;ch++){
 await p.goto((process.env.BASE||'http://127.0.0.1:8803')+'/index.html#read-'+book+'-'+ch);await p.waitForTimeout(900);
 if(shot&&ch===0)await p.screenshot({path:`${shot}/${book}-${dev}-cover.png`});
 const ks=await p.evaluate(()=>[...document.querySelectorAll('#txt p[data-k]')].map(e=>+e.dataset.k));
 let seen=[];
 for(const k of ks){
  await p.evaluate(k=>{const el=document.querySelector(`#txt p[data-k="${k}"]`);const sc=document.querySelector('#scroller');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-sc.clientHeight*.3+2},k);
  await p.waitForTimeout(650);
  const cur=await p.evaluate(()=>{const s=[...document.querySelectorAll('.stage .scene')].filter(e=>!e.classList.contains('out'));const im=s.length&&s[s.length-1].querySelector('img');return im?[im.getAttribute('src').slice(4,-5),im.naturalWidth>0]:null});
  seen.push(k+':'+(cur?cur[0]+(cur[1]?'':'!BROKEN'):'none'));}
 rep.push(ch+' '+seen.join(' '));}
console.log(rep.join('\n'));console.log(errs.length?[...new Set(errs)].slice(0,12):'no errors');await b.close()})();
