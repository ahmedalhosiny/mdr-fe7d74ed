/* Madar work app: network first, cache fallback so it opens offline. Encrypted data only; nothing private is stored here. */
var C='madar-pwa-v1';
var PRE=['./','index.html','manifest.webmanifest','madar-180.png','madar-192.png','madar-512.png'];
var SKIP=/\/(office|team|english|staff|guide|list|install|ocr)\//;
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(PRE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin||SKIP.test(u.pathname))return;
 var nav=r.mode==='navigate';if(u.search&&!nav)return;
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(nav?new Request('./'):r,cp)})}return res}).catch(function(){return caches.match(nav?'./':r,{ignoreSearch:true}).then(function(m){return m||(nav?caches.match('index.html'):Response.error())})}))});
