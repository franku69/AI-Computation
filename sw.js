'use strict';
const CACHE_NAME='bitbound-lecture11-ai-v6-christmas-music';
const CORE_ASSETS=[
  './','./index.html','./style.css?v=lecture11aiv6christmasmusic','./ide-v4.css?v=lecture11aiv6christmasmusic',
  './core.js?v=lecture11aiv6christmasmusic','./questions.js?v=lecture11aiv6christmasmusic',
  './vendor/codemirror/editor.css?v=lecture11aiv6christmasmusic','./vendor/codemirror/editor.js?v=lecture11aiv6christmasmusic',
  './python-worker.js?v=lecture11aiv6christmasmusic','./python-client.js?v=lecture11aiv6christmasmusic','./python-ide.js?v=lecture11aiv6christmasmusic','./game.js?v=lecture11aiv6christmasmusic',
  './assets/Cozy_Christmas_1280x960_Smooth.gif?v=lecture11aiv6christmasmusic',
  './assets/christmas-bgm.mp3?v=lecture11aiv6christmasmusic',
  './assets/boss1_circuit.png','./assets/boss2_circuit.png','./assets/ai-search-tree.png','./assets/ai-model-accuracy.png'
];
const OPTIONAL_RUNTIME=['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'].map(n=>'./vendor/pyodide/'+n);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(async cache=>{
    await cache.addAll(CORE_ASSETS);
    // Offline-prepared installations may include the runtime. A missing optional
    // binary never prevents installing the game shell or serving the online IDE.
    await Promise.all(OPTIONAL_RUNTIME.map(async path=>{try{const r=await fetch(path);if(r.ok)await cache.put(path,r);}catch{}}));
  }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>/^(bitbound-list-basics-|bitbound-sorting-|bitbound-topic5-|bitbound-lecture11-)/.test(key)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
// Media elements request byte ranges; serve them from the complete cached MP3.
async function musicRange(req){
  const cache=await caches.open(CACHE_NAME);
  const cached=await cache.match(req,{ignoreVary:true});
  if(!cached||cached.status!==200)return fetch(req);
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range')||'');
  if(!m)return fetch(req);
  const blob=await cached.blob(),size=blob.size;
  let start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  let end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
  if((!m[1]&&!m[2])||start>=size||end<start){
    return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});
  }
  return new Response(blob.slice(start,end+1,'audio/mpeg'),{status:206,headers:{
    'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${size}`,
    'Content-Length':String(end-start+1)
  }});
}
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  if(url.pathname.endsWith('/assets/christmas-bgm.mp3')&&req.headers.has('Range')){
    event.respondWith(musicRange(req));return;
  }
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(response=>{
      if(response.ok&&response.status!==206){const copy=response.clone();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)));}
      return response;
    }).catch(async()=>await caches.match(req)||await caches.match('./index.html')||Response.error()));return;
  }
  event.respondWith(caches.open(CACHE_NAME).then(cache=>cache.match(req)).then(cached=>cached||fetch(req).then(response=>{
    if(response.ok&&response.status!==206){const copy=response.clone();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)));}
    return response;
  })));
});
