const home=new URL('./',self.location).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET'||r.mode!=='navigate'||!r.url.startsWith(home))return;
 event.respondWith(fetch(r).then(res=>{
  return res;
 }).catch(()=>new Response('<meta charset="utf-8"><h2>每日工作台</h2>請確認網路連線後重新整理。',{headers:{'Content-Type':'text/html;charset=utf-8'}})));
});
