'use strict';
const CACHE_NAME='bitbound-lecture11-ai-v4-christmas-worlds';
const CORE_ASSETS=[
  './','./index.html','./style.css?v=lecture11aiv4christmasworlds','./ide-v4.css?v=lecture11aiv4christmasworlds',
  './core.js?v=lecture11aiv4christmasworlds','./questions.js?v=lecture11aiv4christmasworlds',
  './vendor/codemirror/editor.css?v=lecture11aiv4christmasworlds','./vendor/codemirror/editor.js?v=lecture11aiv4christmasworlds',
  './python-worker.js?v=lecture11aiv4christmasworlds','./python-client.js?v=lecture11aiv4christmasworlds','./python-ide.js?v=lecture11aiv4christmasworlds','./game.js?v=lecture11aiv4christmasworlds',
  './assets/Cozy_Christmas_1280x960_Smooth.gif?v=lecture11aiv4christmasworlds',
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
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(response=>{
      if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)));}
      return response;
    }).catch(async()=>await caches.match(req)||await caches.match('./index.html')||Response.error()));return;
  }
  event.respondWith(caches.open(CACHE_NAME).then(cache=>cache.match(req)).then(cached=>cached||fetch(req).then(response=>{
    if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)));}
    return response;
  })));
});
