'use strict';
const LEGACY='certforge-offline-',PREFIX=LEGACY+encodeURIComponent(self.registration.scope)+'-',META=PREFIX+'meta-v1',ENTRY=new URL('index.html',self.registration.scope).href,KEY=new URL('__offline_metadata__',self.registration.scope).href;
let serial=Promise.resolve();
async function metadata(){const c=await caches.open(META),r=await c.match(KEY);if(r)return await r.json();const legacy=await caches.open(LEGACY+'meta-v1'),old=await legacy.match(KEY);return old?await old.json():null}
function scoped(url){const u=new URL(url,self.registration.scope);return u.origin===self.location.origin&&u.href.startsWith(self.registration.scope)}
async function prepare(progress=()=>{}){
 const previous=await metadata();
 const response=await fetch(ENTRY,{cache:'no-store'});if(!response.ok)throw Error('Cannot download the application entry point.');
 const html=await response.clone().text(),urls=new Set([ENTRY]);
 for(const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"[^>]*>/gi)){if(scoped(m[1]))urls.add(new URL(m[1],ENTRY).href)}
 if(![...urls].some(u=>/\/app-v2\.js\?/.test(u))||![...urls].some(u=>/\/catalog\.js\?/.test(u)))throw Error('Application assets were not found.');
 const bankManifestLink=html.match(/<link rel="certforge-bank-manifest" href="([^"]+)">/);let bankManifestResponse=null,bankManifestURL=null;
 if(bankManifestLink){bankManifestURL=new URL(bankManifestLink[1],ENTRY).href;if(!scoped(bankManifestURL))throw Error('Invalid bank manifest location.');bankManifestResponse=await fetch(bankManifestURL,{cache:'no-store'});if(!bankManifestResponse.ok)throw Error('Question manifest unavailable.');const manifest=await bankManifestResponse.clone().json();if(manifest.version!==1||!Array.isArray(manifest.files)||!manifest.files.length||manifest.files.some(p=>typeof p!=='string'||!/^banks\/[a-z0-9-]+\.[a-f0-9]{16}\.json$/.test(p)))throw Error('Invalid offline question manifest.');for(const file of manifest.files)urls.add(new URL(file,ENTRY).href);urls.add(bankManifestURL)}
 const manifestURL=new URL('manifest.webmanifest',ENTRY).href,manifestResponse=await fetch(manifestURL,{cache:'no-store'});if(!manifestResponse.ok)throw Error('Manifest unavailable.');
 const manifest=await manifestResponse.clone().json();for(const icon of manifest.icons||[]){if(scoped(icon.src))urls.add(new URL(icon.src,manifestURL).href)}
 urls.add(manifestURL);
 const name=PREFIX+'snapshot-'+crypto.randomUUID(),cache=await caches.open(name);
 try{
  await cache.put(ENTRY,response);await cache.put(manifestURL,manifestResponse);if(bankManifestResponse)await cache.put(bankManifestURL,bankManifestResponse);
  const pending=[...urls].filter(url=>url!==ENTRY&&url!==manifestURL&&url!==bankManifestURL);let next=0,completed=bankManifestResponse?3:2,failure=null;
  progress({completed,total:urls.size});
  async function download(){while(!failure&&next<pending.length){const url=pending[next++];try{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('Unable to cache '+new URL(url).pathname);await cache.put(url,r);completed++;if(completed%5===0||completed===urls.size)progress({completed,total:urls.size})}catch(err){failure=err}}}
  // All workers settle before cleanup, so a failed download cannot repopulate a deleted staging cache.
  await Promise.all(Array.from({length:Math.min(6,pending.length)},download));if(failure)throw failure;
  const data={name,assets:urls.size,prepared:new Date().toISOString()};
  const meta=await caches.open(META);await meta.put(KEY,new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}}));
  // Retain the preceding snapshot until the new one is committed. Cleanup is best effort.
  try{for(const k of await caches.keys())if(k.startsWith(PREFIX+'snapshot-')&&k!==name)await caches.delete(k);const legacy=await caches.open(LEGACY+'meta-v1');await legacy.delete(KEY);if(previous?.name?.startsWith(LEGACY+'snapshot-'))await caches.delete(previous.name)}catch{}
  return data;
 }catch(e){await caches.delete(name);throw e}
}
async function remove(){const previous=await metadata(),meta=await caches.open(META),legacy=await caches.open(LEGACY+'meta-v1');await meta.delete(KEY);await legacy.delete(KEY);for(const name of await caches.keys())if(name.startsWith(PREFIX+'snapshot-'))await caches.delete(name);if(previous?.name?.startsWith(LEGACY+'snapshot-'))await caches.delete(previous.name);return null}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{const port=e.ports[0];if(!port)return;const action=e.data?.action;if(!['status','prepare','remove'].includes(action))return;
 const run=serial.catch(()=>{}).then(()=>action==='prepare'?prepare(progress=>port.postMessage({progress})):action==='remove'?remove():metadata());
 serial=run;e.waitUntil(run.then(data=>port.postMessage({ok:true,data}),err=>port.postMessage({ok:false,error:err.message||'Offline storage unavailable.'})));
});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!scoped(req.url))return;
 const url=new URL(req.url),scope=new URL(self.registration.scope);const isEntry=req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL(ENTRY).pathname);
 if(req.mode==='navigate'&&!isEntry)return;
 e.respondWith((async()=>{try{return await fetch(req)}catch(err){const data=await metadata();if(data){const c=await caches.open(data.name),hit=await c.match(isEntry?ENTRY:req.url);if(hit)return hit}return new Response('This resource is not in the offline copy. Reconnect and download it again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());
});
