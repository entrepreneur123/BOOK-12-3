// 배포 판(build_packages 결과)을 worker처럼 내주는 시험 서버. node scripts/qa/lite_srv.js <build/r2> <port>  (SLOW=ms: 책 데이터 js를 늦게)
const http=require('http'),fs=require('fs'),path=require('path');
const [R,port]=process.argv.slice(2);const rel=JSON.parse(fs.readFileSync(R+'/current.json')).rel;const map=JSON.parse(fs.readFileSync(`${R}/paths/${rel}.json`));
const T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',webp:'image/webp',woff2:'font/woff2',mp4:'audio/mp4',png:'image/png',jpg:'image/jpeg'};
http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html';
 let k=/^f\/[0-9a-f]{32}\.\w+$/.test(p)?p:(map[p]&&map[p][0]);
 if(!k||!fs.existsSync(R+'/'+k)){s.writeHead(404);return s.end('404')}
 if(process.env.SLOW&&/^f\/.*\.js$/.test(p)&&p!==map['catalog.js'][0])return setTimeout(()=>send(),+process.env.SLOW);
 send();function send(){s.writeHead(200,{'Content-Type':T[k.split('.').pop()]||'application/octet-stream'});fs.createReadStream(R+'/'+k).pipe(s)}
}).listen(+port,()=>console.log('up',port,rel));
