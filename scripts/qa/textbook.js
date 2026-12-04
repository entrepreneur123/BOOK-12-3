// 사용: (cd app && python3 -m http.server 8803) 를 띄우고 BASE=http://127.0.0.1:8803 node scripts/qa/<파일> ...  (세션마다 포트를 달리)
// 글만 있는 책 화면 점검: node ttext.js <page.html> <bookId> <out prefix>
const {chromium,devices}=require('playwright');
(async()=>{
 const [page0,id,out]=process.argv.slice(2);const base=(process.env.BASE||'http://127.0.0.1:8803')+'/'+page0;
 const br=await chromium.launch();
 for(const [name,opt] of [['desk',{viewport:{width:1366,height:820},deviceScaleFactor:1}],['phone',{...devices['iPhone 13']}]]){
  const ctx=await br.newContext(opt);const p=await ctx.newPage();const errs=[];
  p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,400)));
  p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().slice(-60))});
  const go=async(h,f,wait=900)=>{await p.goto(base+h);await p.waitForTimeout(wait);await p.screenshot({path:`${out}-${name}-${f}.png`})};
  await go('#home','home');
  await p.evaluate(()=>window.scrollTo(0,700));await p.waitForTimeout(300);await p.screenshot({path:`${out}-${name}-home2.png`});
  await go('#shelf','shelf');
  await go('#book-'+id,'book');
  await go('#read-'+id+'-0','cover',1400);
  await go('#read-'+id+'-1','ch1',1400);
  await p.evaluate(()=>{const s=document.querySelector('#scroller');s.scrollTop=500});await p.waitForTimeout(900);await p.screenshot({path:`${out}-${name}-ch1b.png`});
  // 원문 함께 보기
  await p.evaluate(()=>{document.querySelector('#v-read').classList.add('de-all')});await p.evaluate(()=>{document.querySelector('#scroller').scrollTop=0});await p.waitForTimeout(500);await p.screenshot({path:`${out}-${name}-ch1de.png`});
  await go('#end-'+id,'end',1200);
  console.log(name,'errors:',JSON.stringify(errs));
  await ctx.close();
 }
 await br.close();
})();
