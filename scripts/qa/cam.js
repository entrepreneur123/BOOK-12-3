// 사용: (cd app && python3 -m http.server 8803) 를 띄우고 BASE=http://127.0.0.1:8803 node scripts/qa/<파일> ...  (세션마다 포트를 달리)
// node tcam2.js <book> <ch> <out prefix> : 기기 넷에서 그 장의 문단마다 그림 자리만 찍는다
const {chromium,devices}=require('playwright');const [book,ch,out]=process.argv.slice(2);
const DEV={phone:{...devices['iPhone 13'],deviceScaleFactor:1},padP:{viewport:{width:820,height:1180},isMobile:true,hasTouch:true},padL:{viewport:{width:1180,height:820},isMobile:true,hasTouch:true},pc:{viewport:{width:1440,height:900}}};
(async()=>{const b=await chromium.launch();
for(const [nm,c] of Object.entries(DEV)){const p=await (await b.newContext(c)).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`${process.env.BASE||'http://127.0.0.1:8803'}/index.html#read-${book}-${ch}`);await p.waitForTimeout(1500);
 const ks=await p.evaluate(()=>[...document.querySelectorAll('#txt p[data-k]')].map(e=>+e.dataset.k));
 const clip=await p.evaluate(()=>{const r=document.querySelector('.reader');const W=innerWidth,H=innerHeight;return r.classList.contains('wide')?{x:0,y:0,width:Math.round(W*.58),height:H}:{x:0,y:0,width:W,height:parseInt(getComputedStyle(r).getPropertyValue('--sh'))}});
 for(const k of ks){await p.evaluate(k=>{const el=document.querySelector(`#txt p[data-k="${k}"]`);const sc=document.querySelector('#scroller');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-sc.clientHeight*.3+2},k);
  await p.waitForTimeout(2600);await p.screenshot({path:`${out}-${nm}-${String(k).padStart(2,'0')}.png`,clip})}
 console.log(nm,'paras',ks.length,'errors',errs.length,errs.slice(0,2));await p.close()}
await b.close()})();
