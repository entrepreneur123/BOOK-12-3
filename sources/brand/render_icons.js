// 셈페르 아이콘 PNG 만들기: node sources/brand/render_icons.js
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const S=path.join(__dirname,'app'),A=path.join(__dirname,'../../app/img/brand');
const jobs=[['icon_small.svg',32,A+'/icon-32.png'],['icon.svg',180,A+'/icon-180.png'],['icon.svg',192,A+'/icon-192.png'],['icon.svg',1024,S+'/icon-1024.png']];
(async()=>{const b=await chromium.launch();
 for(const [f,n,out] of jobs){const p=await b.newPage({viewport:{width:n,height:n},deviceScaleFactor:1});
  await p.setContent(`<style>html,body{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>`+fs.readFileSync(`${S}/${f}`,'utf8'));await p.screenshot({path:out});await p.close()}
 await b.close()})();
