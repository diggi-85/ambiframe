// Bilder des Autos neu rechnen: node tools/car/render.mjs tools/car/ebenen.json <Zwischenordner>
// danach: python tools/car/pack.py <Zwischenordner> ../custom_components/ambiframe/frontend/car (braucht Pillow und numpy);
// die ausgegebenen Lagen gehören nach CAR in src/widgets/scenes.ts
import {spawn} from "node:child_process";import {createServer} from "node:http";import {readFileSync,writeFileSync,mkdirSync} from "node:fs";import {extname,join} from "node:path";
const [,,jf,out]=process.argv;mkdirSync(out,{recursive:true});const T={".html":"text/html",".js":"text/javascript"};
const srv=createServer((q,r)=>{try{const p=join(import.meta.dirname,new URL(q.url,"http://x").pathname);r.writeHead(200,{"content-type":T[extname(p)]}).end(readFileSync(p))}catch{r.writeHead(404).end()}});await new Promise(r=>srv.listen(0,"127.0.0.1",r));
const ch=spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--remote-debugging-port=0",`--user-data-dir=${out}/.prof`,"--no-first-run","--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist","about:blank"],{stdio:["ignore","ignore","pipe"]});
const port=await new Promise(r=>ch.stderr.on("data",d=>{const m=/ws:\/\/[^:]+:(\d+)/.exec(d);if(m)r(m[1])}));
const t=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:"PUT"})).json();const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const pend=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);pend.get(d.id)?.(d)};const send=(method,params={})=>new Promise(r=>{pend.set(++n,r);ws.send(JSON.stringify({id:n,method,params}))});
await send("Page.enable");await send("Page.navigate",{url:`http://127.0.0.1:${srv.address().port}/page.html`});const ev=e=>send("Runtime.evaluate",{expression:e,awaitPromise:true,returnByValue:true});
for(let i=0;i<150;i++){if((await ev("window.ready")).result?.result?.value)break;await new Promise(r=>setTimeout(r,200))}
for(const j of JSON.parse(readFileSync(jf))){const a=Date.now();const r=await ev(`render(${JSON.stringify(j)}).catch(e=>"FEHLER "+e)`);const v=r.result?.result?.value??JSON.stringify(r);if(v.startsWith("data:"))writeFileSync(`${out}/${j.name}.png`,Buffer.from(v.split(",")[1],"base64"));console.log(j.name,v.startsWith("data:")?"ok":v.slice(0,900),Date.now()-a,"ms")}
ch.kill();srv.close();process.exit(0);
