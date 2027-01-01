// Public game shell only. Never cache learning endpoints, credentials or responses.
const CACHE='wi-draft13-shell-1';
const shell=['/index.html','/vendor/phaser.min.js','/assets/v26/cockpit.jpg','/assets/v22/wortkapsel.png','/assets/v22/sternorbit.webp','/assets/v22/truemmerfeld.webp','/assets/pickups/word-energy-core.png',
  ...['player-scout','player-heavy','enemy-stinger','enemy-bulwark'].map(n=>'/assets/ships/variants/'+n+'.png'),
  ...['01-standard/07-vanguard-mk4','01-standard/08-shadow-raven','01-standard/09-apex-hunter','01-standard/10-crimson-reaper','02-elite/08-thunderbolt-gunship','02-elite/09-solaris-ex-9','02-elite/10-phoenix-ph-3','03-bosse/08-titan-siege','03-bosse/09-drake-sentinel','03-bosse/10-goliath-dreadnought'].map(n=>'/assets/ships/boards/'+n+'.png')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell.map(path=>new Request(path,{cache:'reload',credentials:'omit'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('wi-draft13-shell-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.method!=='GET'||u.origin!==self.location.origin||u.search||u.pathname.startsWith('/api/'))return;
  if(event.request.mode==='navigate'&&(u.pathname==='/'||u.pathname==='/index.html')){
    event.respondWith(fetch(event.request).catch(()=>caches.match('/index.html',{cacheName:CACHE})));return;
  }
  if(shell.includes(u.pathname))event.respondWith(caches.match(u.pathname,{cacheName:CACHE}).then(cached=>cached||fetch(event.request)));
});
