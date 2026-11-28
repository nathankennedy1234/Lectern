/* Lectern cleanup. An earlier version installed a helper here for multi-core speed.
   This file removes it. After one visit you can delete this file from your repo. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){
  event.waitUntil(
    self.registration.unregister()
      .then(function(){ return self.clients.matchAll({ type:'window' }); })
      .then(function(clients){ clients.forEach(function(c){ try{ c.navigate(c.url); }catch(e){} }); })
  );
});
