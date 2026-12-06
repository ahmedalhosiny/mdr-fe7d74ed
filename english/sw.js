var C='eng-v1';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 var media=/\/(a|p|icons)\//.test(u.pathname);
 if(media){e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(n){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)});return n})}));return}
 e.respondWith(fetch(r).then(function(n){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)});return n}).catch(function(){return caches.match(r).then(function(h){return h||caches.match('index.html')})}))});
