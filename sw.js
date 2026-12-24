const CACHE="anime-diary-anilist-multiapi-v87";
const SCOPE=new URL(self.registration.scope);
const FILES=["./hair-light87.webp","./forge86.webp","./warriors85.webp","./diario.mp4?v=84","./sprint.mp4?v=84","./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-180.png","./anime-diary-hxh-logo.png","./anime-diary-banner.jpg","./sunset.css","./luffy-rubber-arm.png","./strawhat-skull.png","./luffy-gomu-gomu-original.mp3"];
const shell=new URL("./index.html",SCOPE).href;
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(["./index.html","./manifest.json"]);
  // A missing optional image or audio must not abort the app update.
  await Promise.allSettled(FILES.filter(f=>!["./index.html","./manifest.json"].includes(f)).map(f=>cache.add(f)));
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith("anime-diary-")&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
async function fetchShell(request){
 const cache=await caches.open(CACHE),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
 try{
  const response=await fetch(request,{cache:"no-cache",signal:controller.signal});
  if(response.ok){await cache.put(shell,response.clone());return response;}
  return (await cache.match(shell))||response;
 }catch{
  return (await cache.match(shell))||new Response("Anime Diary non è disponibile offline.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
 }finally{clearTimeout(timer);}
}
async function serveAsset(request){
 const cache=await caches.open(CACHE);
 const range=request.headers.get("Range"),cached=await cache.match(request,{ignoreVary:true});
 if(range&&cached&&/\.(mp3|mp4)$/.test(new URL(request.url).pathname)){
  const bytes=await cached.arrayBuffer(),m=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(m&&(m[1]||m[2])){
   const size=bytes.byteLength,start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2])),end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
   if(start<=end&&start<size)return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":cached.headers.get("Content-Type")||(request.url.includes(".mp4")?"video/mp4":"audio/mpeg"),"Content-Range":`bytes ${start}-${end}/${size}`,"Content-Length":String(end-start+1),"Accept-Ranges":"bytes"}});
   return new Response(null,{status:416,headers:{"Content-Range":`bytes */${size}`}});
  }
 }
 if(cached&&!range)return cached;
 try{const response=await fetch(request);if(response.ok&&response.status===200&&!range)await cache.put(request,response.clone());return response;}
 catch{return new Response("",{status:503});}
}
self.addEventListener("fetch",event=>{
 const request=event.request;if(request.method!=="GET")return;
 const url=new URL(request.url);if(url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
 if(request.mode==="navigate"&&(url.pathname===SCOPE.pathname||url.pathname===new URL(shell).pathname)){event.respondWith(fetchShell(request));return;}
 if(FILES.some(f=>new URL(f,SCOPE).pathname===url.pathname))event.respondWith(serveAsset(request));
});
