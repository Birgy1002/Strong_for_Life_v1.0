const CACHE = 'strong-for-life-v1.4.4';
const FILES = ['./','./index.html','./styles.css?v=1.4.4','./app.js?v=1.4.4','./manifest.webmanifest?v=1.4.4','./icons/icon-180.png?v=1.4.4','./icons/icon-192.png?v=1.4.4','./icons/icon-512.png?v=1.4.4',...['squat','hinge','row','chest','shoulder'].flatMap(id=>['./media/'+id+'.mp4?v=1.4.4','./media/'+id+'.png?v=1.4.4'])];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('strong-for-life-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Safari requests small byte ranges when playing media. CacheStorage holds the full
// original MP4, so return real 206 responses (including when completely offline).
async function mediaRange(response,range){
 const blob=await response.blob(),size=blob.size,match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
 let start,end;
 if(match&&(match[1]||match[2])){
  if(match[1]){start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),size-1):size-1;}
  else {start=Math.max(0,size-Number(match[2]));end=size-1;}
 }
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size,'Accept-Ranges':'bytes'}});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':response.headers.get('Content-Type')||'video/mp4','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch', event => {
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).catch(()=>caches.match('./index.html')));
  return;
 }
 const range=request.headers.get('Range');
 if(range&&/\/media\/[^/]+\.mp4$/.test(url.pathname)){
  event.respondWith(caches.match(request.url).then(cached=>cached?mediaRange(cached,range):fetch(request)));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
