/* Office board: network first, cache fallback so it opens offline. Public board only, no private data. */
var C='office-pwa-v1';
var PRE=['./','index.html','manifest.webmanifest','office-180.png','office-192.png','office-512.png'];
var SKIP=/\/never\//;
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(PRE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin||SKIP.test(u.pathname))return;
 var nav=r.mode==='navigate';if(u.search&&!nav)return;
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(nav?new Request('./'):r,cp)})}return res}).catch(function(){return caches.match(nav?'./':r,{ignoreSearch:true}).then(function(m){return m||(nav?caches.match('index.html'):Response.error())})}))});
