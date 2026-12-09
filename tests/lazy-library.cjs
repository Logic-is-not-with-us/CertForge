'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'..'),lazy=path.join(root,'.build','lazy');
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost'),isLazy=u.pathname.startsWith('/lazy/'),base=isLazy?lazy:root,rel=isLazy?u.pathname.slice(6):u.pathname.slice(1),file=path.resolve(base,rel||'index.html');
 if(!file.startsWith(base+path.sep))return res.writeHead(403).end();
 try{const bytes=fs.readFileSync(file);res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.json':'application/json','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'})[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes)}catch{res.writeHead(404).end()}
});
async function openNav(page){if(await page.locator('#jumpNav').isVisible())await page.locator('#jumpNav').click();else if(await page.locator('#navigator').getAttribute('open')===null)await page.locator('#navigator summary').click()}
async function exit(page){await page.locator(await page.locator('#quickExit').isVisible()?'#quickExit':'#exit').click()}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch();const base='http://127.0.0.1:'+server.address().port,metrics={};
  for(const mode of ['eager','lazy']){
   const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'}),requests=[];page.on('request',r=>requests.push(r.url()));const started=performance.now();
   await page.goto(base+(mode==='lazy'?'/lazy/':'/'));await page.locator('#cards article').first().waitFor();
   const resource=await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>({name:r.name,bytes:r.decodedBodySize})));
   metrics[mode]={readyMs:Math.round(performance.now()-started),requests:requests.length,decodedBytes:resource.reduce((n,r)=>n+r.bytes,0),questionRequests:requests.filter(u=>/\/questions[^/]*\.js(?:\?|$)|\/banks\//.test(u)).length};
   assert.equal(await page.locator('#cards article').count(),74);
   if(mode==='lazy'){
    assert.equal(metrics[mode].questionRequests,0);
    assert(await page.evaluate(()=>Object.values(window.BANKS).flat().every(q=>!Object.hasOwn(q,'question'))));
    await page.locator('[data-cert="itil"]').click();assert.equal(requests.filter(u=>u.includes('/banks/')).length,0);
    await page.locator('input[value=study]').check();await page.locator('#length').selectOption('5');
    await page.route('**/banks/*.json',r=>r.fulfill({status:503,body:'temporary error'}));
    await page.locator('#begin').click();await page.waitForFunction(()=>document.querySelector('#sessionNote')?.textContent.includes('Unable to load questions'));
    assert(await page.locator('#begin').isEnabled());assert.equal(await page.evaluate(()=>localStorage.getItem('certforge.v2')),null);
    await page.unrouteAll({behavior:'wait'});
    await page.route('**/banks/*.json',async route=>{const file=path.resolve(lazy,new URL(route.request().url()).pathname.replace(/^\/lazy\//,''));assert(file.startsWith(path.join(lazy,'banks')+path.sep));const rows=JSON.parse(fs.readFileSync(file,'utf8'));rows[0].explanation+=' altered';await route.fulfill({status:200,json:rows})});
    await page.locator('#begin').click();await page.waitForFunction(()=>document.querySelector('#sessionNote')?.textContent.includes('Unable to load questions'));
    assert.equal(await page.evaluate(()=>localStorage.getItem('certforge.v2')),null);
    await page.unrouteAll({behavior:'wait'});
    await page.locator('#begin').click();await page.locator('[data-answer="0"]').waitFor();
    assert(await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('certforge.v2'));return s.items.length===5&&s.items.every(q=>q.question&&q.explanation&&q.options.length)}));
    assert(await page.evaluate(()=>Object.entries(window.BANKS).filter(([id,rows])=>rows[0]?.question).map(([id])=>id).join(',')==='itil'));
    await page.locator('[data-answer="0"]').click();await page.locator('#check').click();assert(await page.locator('.feedback').isVisible());
    await exit(page);await page.reload();await page.locator('#resume').click();assert(await page.locator('.feedback').isVisible());
    await openNav(page);await page.locator('#end').click();await page.locator('#submit').click();await page.locator('.score').waitFor();
    await page.locator('#progressNav').click();const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#backupLearning').click()]);
    const bytes=fs.readFileSync(await download.path());await page.reload();await page.locator('#backupFile').waitFor({state:'attached'});page.on('dialog',d=>d.accept());
    await page.locator('#backupFile').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:bytes});await page.waitForFunction(()=>document.querySelector('#backupStatus')?.textContent.includes('successfully'));
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2.history')).length),1);
   }
   await page.close();
  }
  const parity=await browser.newPage({viewport:{width:1440,height:900},serviceWorkers:'block'});await parity.goto(base+'/');const original=await parity.evaluate(()=>Object.fromEntries(Object.entries(window.BANKS).map(([id,rows])=>[id,JSON.stringify(rows)])));await parity.goto(base+'/lazy/');
  const ids=await parity.evaluate(()=>window.CATALOG.map(c=>c.id));for(let start=0;start<ids.length;start+=6)await parity.evaluate(ids=>Promise.all(ids.map(id=>window.CFLoadBank(id).then(()=>true))),ids.slice(start,start+6));
  const hydrated=await parity.evaluate(()=>Object.fromEntries(Object.entries(window.BANKS).map(([id,rows])=>[id,JSON.stringify(rows)])));assert.deepEqual(Object.keys(hydrated),Object.keys(original),'bank key order differs');for(const id of Object.keys(original)){const expected=JSON.parse(original[id]),actual=JSON.parse(hydrated[id]);assert.equal(actual.length,expected.length,id+' count differs');for(let i=0;i<expected.length;i++)assert.deepEqual(actual[i],expected[i],id+' row '+i+' differs')}await parity.close();console.log('PASS V16 exact content parity '+ids.length+' banks');
  assert(metrics.lazy.decodedBytes<metrics.eager.decodedBytes,'startup bytes did not decrease');
  console.log('V16_STARTUP '+JSON.stringify(metrics));
  const p=await browser.newPage({viewport:{width:390,height:844}});await p.goto(base+'/lazy/');await p.locator('#offlinePrepare').waitFor({state:'visible',timeout:30000});await p.locator('#offlinePrepare').click();await p.waitForFunction(()=>document.querySelector('#offlineStatus')?.textContent.includes('Offline copy saved'),{},{timeout:180000});
  await p.context().setOffline(true);await p.reload();await p.locator('[data-cert="itil"]').click();await p.locator('input[value=study]').check();await p.locator('#length').selectOption('5');await p.locator('#begin').click();await p.locator('[data-answer="0"]').waitFor();
  assert(await p.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')).items.every(q=>q.question&&q.explanation)));
  await p.close();console.log('PASS V16 lazy startup, failed fetch recovery, resume, backup validation and offline practice');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
