var V='jugnu-4.3',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V&&k!=='jugnu-fonts'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(function(res){if(res&&res.status===200){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html'):Response.error())})}));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open('jugnu-fonts').then(function(c){return c.match(r).then(function(m){var f=fetch(r).then(function(res){c.put(r,res.clone());return res}).catch(function(){return m});return m||f})}));
  }
});
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(x){try{d={t:'Jugnu',b:e.data.text()}}catch(y){}}
  var t=String(d.t||'Jugnu').slice(0,90),b=String(d.b||'').slice(0,240);
  e.waitUntil(self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'j'+(d.n==null?'':d.n)}));
});
self.addEventListener('pushsubscriptionchange',function(e){e.waitUntil(self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(function(l){l.forEach(function(c){c.postMessage({t:'psc'})})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(function(l){return l.length?l[0].focus():self.clients.openWindow('./')}))});
