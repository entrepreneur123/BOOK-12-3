// 깜빡임 시험(12-12 사용자: “장면 넘어가거나 그럴 때 화면 깜빡임 같은 자잘한 오류 절대 없게”).
//   node scripts/qa/flicker.js [phone|ipad|ipad-land|desk ...]   (BASE 기본 http://localhost:8899 = node scripts/qa/lite_srv.js build/r2lab 8899)
//   움직임 줄이기(prefers-reduced-motion) 판: RM=1 node scripts/qa/flicker.js phone
//   운영: QA_KEY=$(cat build/qa_key) BASE=https://oraedoen-munjang.pages.dev node scripts/qa/flicker.js phone
// 두 겹으로 잰다.
//  ① 속(매 화면 그리기 rAF마다 앱 상태): 보이는 화면이 하나도 없음(noview), 리더에 글이 없음(notext),
//     그림 있는 장인데 다 드러난 그림 층이 없음(nopic, 장 첫 그림이 서서히 나타나는 0.9초는 뺌),
//     보이는 그림 층의 그림이 아직 디코드 전(undecoded), 화면 맨 위 흰 띠·잘린 층 같은 것은 ②가 본다.
//  ② 겉(크롬 화면 송출 Page.startScreencast, 그려진 프레임마다 JPEG): flicker_scan.py가
//     밝기가 잠깐 튀었다 돌아옴(flash) · 무늬 있던 칸이 잠깐 비었다 돌아옴(blank-tile)을 찾는다.
// 장면: 첫 화면 → 홈에서 책 소개(지연 받기) → 리더(그림 장) → 글 내리며 그림 바뀜 → 다음 장 → 책 소개 → 홈
//       → 그림 없는 책 리더 → 그림 책 리더 → 깊은 주소로 바로 리더 열기. 결과 build/flicker/<기기>/report.json, 어긋남이 있으면 종료 코드 1.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const BASE=process.env.BASE||'http://localhost:8899';const R=path.resolve(__dirname,'../..');
const DEV={phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true},ipad:{viewport:{width:820,height:1180},isMobile:true,hasTouch:true},
 'ipad-land':{viewport:{width:1180,height:820},isMobile:true,hasTouch:true},desk:{viewport:{width:1440,height:900}}};
const PIC=process.env.PIC||'demian',TYPO=process.env.TYPO||'werther',DEEP=process.env.DEEP||'gatsby';
const PROBE=()=>{window.__FL=[];window.__FLn=0;const V=['home','shelf','book','notes','end','all'];let ready=false;
 const tick=()=>{try{const now=performance.now();window.__FLn++;
  if(!ready){ready=document.readyState!=='loading'&&window.__app&&window.__app.PAGES&&!document.body.classList.contains('busy')&&now>300}
  if(ready){const rd=document.querySelector('#v-read');const rv=rd&&!rd.hidden;
   const nv=V.filter(v=>{const e=document.querySelector('#v-'+v);return e&&!e.hidden}).length+(rv?1:0);
   if(nv===0&&!document.body.classList.contains('busy'))window.__FL.push({t:Date.now(),k:'noview'});
   if(nv>1&&!(rd&&(rd.classList.contains('xf')||rd.classList.contains('fadein'))))window.__FL.push({t:Date.now(),k:'twoviews',n:nv});
   if(rv&&!rd.classList.contains('leave')){window.__FLr=(window.__FLr||0)+1;
    const tx=document.querySelectorAll('#txt p').length;if(!tx)window.__FL.push({t:Date.now(),k:'notext'});
    const A=window.__app,c=A.PAGES[A.cur];const L=[...document.querySelectorAll('.stage .scene')];
    if(c&&c.pics&&c.pics.length&&getComputedStyle(document.querySelector('.stage')).display!=='none'){
     const ops=L.map(e=>+getComputedStyle(e).opacity);const mx=Math.max(0,...ops);
     const intro=document.querySelector('#txt.enter')||L.some(e=>e.classList.contains('first')&&!e.classList.contains('done'))||(window.__FLopen&&now-window.__FLopen<1600);
     if(mx<.3&&!intro)window.__FL.push({t:Date.now(),k:'nopic',mx:+mx.toFixed(2),n:L.length,ch:A.cur});
     L.forEach((e,i)=>{const im=e.querySelector('img');if(ops[i]>.02&&im&&!(im.complete&&im.naturalWidth))window.__FL.push({t:Date.now(),k:'undecoded',ch:A.cur,src:(im.getAttribute('src')||'').slice(-40)})});
    }}}
 }catch(e){window.__FL.push({t:Date.now(),k:'probe-error',m:String(e).slice(0,120)})}requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
 window.addEventListener('hashchange',()=>{if(/^#read-/.test(location.hash))window.__FLopen=performance.now()});
 document.addEventListener('DOMContentLoaded',()=>{if(/^#read-/.test(location.hash))window.__FLopen=performance.now()})};
async function run(dev){
 const out=path.join(R,'build/flicker',dev);fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch();const segs=[],errs=[],frames=[];
 const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:1,reducedMotion:process.env.RM?'reduce':'no-preference',extraHTTPHeaders:process.env.QA_KEY?{'X-QA-Key':process.env.QA_KEY}:{}});
 await ctx.addInitScript(PROBE);
 const rec=async p=>{const s=await ctx.newCDPSession(p);s.on('Page.screencastFrame',async f=>{const n=frames.length;const fn=`f${String(n).padStart(5,'0')}.jpg`;
   fs.writeFileSync(path.join(out,fn),Buffer.from(f.data,'base64'));frames.push({f:fn,t:f.metadata.timestamp*1000});try{await s.send('Page.screencastFrameAck',{sessionId:f.sessionId})}catch(_){}});
  await s.send('Page.startScreencast',{format:'jpeg',quality:80,everyNthFrame:1});return s};
 const watch=p=>{p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))})};
 const seg=async(name,fn,wait,opt={})=>{const t0=Date.now();await fn();await page.waitForTimeout(wait);segs.push({name,t0,t1:Date.now(),...opt})};
 let page=await ctx.newPage();watch(page);await rec(page);
 const go=h=>page.evaluate(h=>{location.hash=h},h);
 const W=DEV[dev].viewport.width,H=DEV[dev].viewport.height,wide=W>=900&&W/H>=1.1;
 const pic=wide?[0,0,.58,1]:[0,0,1,.3];   // 그림 자리(리더): 넓은 가로 화면은 왼쪽 58%, 세로는 위 10분의 3
 await seg('첫 화면(홈)',()=>page.goto(BASE+'/#home'),2200);
 await seg('홈→책 소개(지연 받기)',()=>go('#book-'+PIC),2000);
 await page.$eval(`#v-book a[href="#read-${PIC}-1"]`,e=>e.scrollIntoView({block:'center'}));await page.waitForTimeout(1200);   // 누르기 전에 목차로 내려 둔다(누를 때 스크롤이 전환으로 잡히지 않게)
 await seg('책 소개→리더 1장',()=>page.click(`#v-book a[href="#read-${PIC}-1"]`),2600);
 await seg('글 내리기(그림 바뀜)',async()=>{const bx=await page.$eval('#txt',e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,Math.min(r.y+r.height/2,innerHeight-40)]});
   await page.mouse.move(bx[0],bx[1]);for(let i=0;i<40;i++){await page.mouse.wheel(0,110);await page.waitForTimeout(140)}},2200,{scroll:true,region:pic});
 await seg('다음 장',()=>page.click('#next'),2800);
 await seg('리더→책 소개',()=>page.click('#rback'),1600);
 await seg('책 소개→홈',()=>page.click('#top a.logo'),1600);
 await seg('그림 없는 책 소개',()=>go('#book-'+TYPO),1800);
 await page.$eval(`#v-book a[href="#read-${TYPO}-1"]`,e=>e.scrollIntoView({block:'center'}));await page.waitForTimeout(800);
 await seg('그림 없는 책 리더',()=>page.click(`#v-book a[href="#read-${TYPO}-1"]`),2000);
 await seg('그림 없는 책→그림 책 리더',()=>go(`#read-${PIC}-2`),2800);
 await seg('리더→홈(뒤로 두 번)',async()=>{await page.goBack();await page.waitForTimeout(300);await page.goBack()},1800);
 await seg('자가 시험(일부러 깜빡임)',async()=>{await go(`#read-${PIC}-1`);await page.waitForTimeout(2500);await page.evaluate(async()=>{
   const L=[...document.querySelectorAll('.stage .scene')];L.forEach(e=>{e.style.transition='none';e.style.opacity='0'});
   const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#fff;z-index:99';document.body.appendChild(w);
   await new Promise(r=>setTimeout(r,140));w.remove();L.forEach(e=>{e.style.opacity=''});await new Promise(r=>setTimeout(r,60));L.forEach(e=>e.style.transition='')})},1200,{selftest:true});
 const fl1=await page.evaluate(()=>({fl:window.__FL,n:window.__FLn,r:window.__FLr||0}));await page.close();
 page=await ctx.newPage();watch(page);await page.goto('about:blank');await page.waitForTimeout(300);await rec(page);await page.waitForTimeout(300);   // 새 탭의 흰 빈 화면(브라우저 몫)은 기록 밖에
 await seg('깊은 주소로 바로 리더',()=>page.goto(`${BASE}/#read-${DEEP}-3`),3200);
 const fl2=await page.evaluate(()=>({fl:window.__FL,n:window.__FLn,r:window.__FLr||0}));
 await b.close();
 const probe=[...fl1.fl,...fl2.fl].map(x=>({...x,seg:(segs.find(s=>x.t>=s.t0&&x.t<=s.t1)||{}).name}));
 fs.writeFileSync(path.join(out,'frames.json'),JSON.stringify({frames,segs,W,H}));
 const scan=JSON.parse(execFileSync('python3',[path.join(__dirname,'flicker_scan.py'),out],{encoding:'utf8',maxBuffer:1<<26}));
 // 속 점검은 같은 종류가 이어지면 한 번으로 묶는다
 const st=segs.find(s=>s.selftest),inSt=t=>t>=st.t0&&t<=st.t1;
 const stOk={probe:probe.some(x=>inSt(x.t)&&x.k==='nopic'),scan:scan.hits.some(h=>inSt(h.t))};
 const probe0=probe.filter(x=>!inSt(x.t));scan.hits=scan.hits.filter(h=>!inSt(h.t));
 const P=[];for(const x of probe0){const l=P[P.length-1];if(l&&l.k===x.k&&l.seg===x.seg&&x.t-l.t1<120){l.t1=x.t;l.n2++}else P.push({...x,t1:x.t,n2:1})}
 const rep={dev,base:BASE,frames:frames.length,rafs:fl1.n+fl2.n,readerChecks:fl1.r+fl2.r,segs:segs.map(s=>({name:s.name,ms:s.t1-s.t0,frames:frames.filter(f=>f.t>=s.t0&&f.t<=s.t1).length})),probe:P,scan,errs};
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(rep,null,1));
 const bad=P.length+scan.hits.length+errs.length+(stOk.probe&&(stOk.scan||process.env.RM)&&rep.readerChecks>100?0:1);   // 움직임 줄이기 판은 화면 송출 프레임이 드물어 겉 자가 시험은 보지 않는다rep.selftest=stOk;fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(rep,null,1));
 console.log(`${dev}: 프레임 ${frames.length} · rAF ${rep.rafs}(리더 점검 ${rep.readerChecks}) · 속 어긋남 ${P.length} · 겉 깜빡임 ${scan.hits.length} · 콘솔 오류 ${errs.length} · 자가 시험 ${stOk.probe&&(stOk.scan||process.env.RM)?'잡음':'못 잡음 ✗ '+JSON.stringify(stOk)}`);
 for(const x of P)console.log('  속',x.seg,x.k,JSON.stringify({...x,t:undefined,t1:undefined,seg:undefined,k:undefined}),`${x.t1-x.t}ms`);
 for(const h of scan.hits)console.log('  겉',(segs.find(s=>h.t>=s.t0&&h.t<=s.t1)||{}).name,JSON.stringify(h));
 for(const e of errs)console.log('  오류',e);
 return bad}
(async()=>{let bad=0;for(const d of(process.argv.slice(2).length?process.argv.slice(2):['phone','ipad-land']))bad+=await run(d);process.exit(bad?1:0)})();
