/* Lectern helper. Lets the page use several processor cores for the natural voice.
   GitHub Pages cannot send the two headers browsers need for that, so this small
   service worker adds them. Nothing is stored or sent anywhere. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){ event.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function(event){
  var r = event.request;
  if(r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
  event.respondWith(
    fetch(r).then(function(resp){
      if(resp.status === 0) return resp;   // opaque responses cannot be changed
      var h = new Headers(resp.headers);
      h.set('Cross-Origin-Embedder-Policy', 'require-corp');
      h.set('Cross-Origin-Opener-Policy', 'same-origin');
      h.set('Cross-Origin-Resource-Policy', 'cross-origin');
      return new Response(resp.body, { status:resp.status, statusText:resp.statusText, headers:h });
    }).catch(function(){ return Response.error(); })
  );
});
