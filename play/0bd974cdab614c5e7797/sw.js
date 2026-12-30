// This address no longer holds the game. Hand every installed copy to the
// permanent home, then remove only the files this worker stored itself.
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const own='macao-afterlight:'+new URL(self.registration.scope).pathname+':'
  for(const key of await caches.keys())if(key.startsWith(own))await caches.delete(key)
  await self.clients.claim()
  for(const page of await self.clients.matchAll({type:'window'}))
    if(page.url.startsWith(self.registration.scope))await page.navigate('/GTAMO/').catch(()=>{})
  await self.registration.unregister()
})()))
