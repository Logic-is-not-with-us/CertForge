'use strict';
const {chromium}=require('playwright'), assert=require('node:assert/strict'), http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'../.build/lazy'),shots=process.env.CF_SCREENSHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});
async function capture(page,name,viewport){if(shots)await page.screenshot({path:path.join(shots,viewport.width+'-'+name+'.png'),animations:'disabled',fullPage:false})}
async function openNav(page){if(await page.locator('#jumpNav').isVisible()){if(!await page.locator('.navigator-sheet').count())await page.locator('#jumpNav').click()}else if(await page.locator('#navigator').getAttribute('open')===null)await page.locator('#navigator summary').click()}
async function closeNav(page){if(await page.locator('.navigator-sheet').count())await page.locator('.sheet-close').click()}
async function exitSession(page){await page.locator(await page.locator('#quickExit').isVisible()?'#quickExit':'#exit').click()}
async function submitSession(page){await openNav(page);await page.locator('#end').click()}
const E=require('../engine.js');
const order={id:'o',domain:'D',kind:'ordering',options:['A','B','C'],answer:['A','B','C']};
const match={id:'m',domain:'D',kind:'matching',options:['1','2'],pairs:{A:'1',B:'2',C:'2'}};
assert(E.correct(order,['A','B','C']));assert(!E.correct(order,['B','A','C']));assert(!E.complete(order,['A','B']));assert(!E.validResponse(order,['A','A','C']));
assert(E.correct(match,{A:'1',B:'2',C:'2'}));assert(!E.correct(match,{A:'2',B:'1',C:'2'}));assert(!E.complete(match,{A:'1'}));assert(!E.validResponse(match,{A:'1',X:'2'}));
assert.equal(E.grade([order,match],{o:['A','B'],m:{A:'1',B:'2',C:'2'}}).answered,1);
const cat={format:'adaptive',minCount:100,maxCount:150,minutes:180};assert.equal(E.practiceSeconds(cat,100),10800);assert.equal(E.practiceSeconds(cat,150),10800);assert.equal(E.practiceSeconds(cat,50),5400);assert.equal(E.practiceSeconds(cat,100,1.5),16200);assert.equal(E.practiceLengths(cat,500,'exam').at(-1),150);assert.equal(E.practiceLengths(cat,500,'study').at(-1),500);assert.equal(E.practiceSeconds({count:40,minutes:60},10,1.5),1350);

let failOfflineAsset=false;
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 if(failOfflineAsset&&file===path.join(root,'catalog.js'))return res.writeHead(503).end('Simulated download failure');
 try{res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(file)]||'text/plain'});res.end(fs.readFileSync(file))}catch{res.writeHead(404).end()}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch();
  for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:720}]){
   const page=await browser.newPage({viewport}), errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port);
   await page.locator('[data-cert="itil"]').waitFor();
   assert(await page.locator('#search').isVisible());
   assert((await page.locator('#cards article').first().boundingBox()).y<viewport.height-100);
   assert(await page.locator('#extraFilters').isHidden());
   await capture(page,'library-light',viewport);
   await page.locator('#theme').click();
   assert.equal(await page.locator('#theme').getAttribute('aria-label'),'Switch to light mode');
   assert.equal(await page.locator('meta[name=theme-color]').getAttribute('content'),'#191d24');
   await capture(page,'library-dark',viewport);
   await page.locator('#theme').click();
   await page.locator('[data-favorite="itil"]').click();
   assert.equal(await page.locator('[data-favorite="itil"]').getAttribute('aria-pressed'),'true');
   await page.locator('#savedNav').click();
   const routeBeforeSkip=await page.evaluate(()=>location.hash);await page.locator('.skip').focus();await page.locator('.skip').press('Enter');assert.equal(await page.evaluate(()=>location.hash),routeBeforeSkip);assert.equal(await page.evaluate(()=>document.activeElement.id),'app');
   assert.equal(await page.locator('#pageTitle').innerText(),'Saved');
   assert.equal(await page.locator('#savedCards [data-cert]').count(),1);
   assert.equal(await page.locator('#savedNav').getAttribute('aria-current'),'page');
   await capture(page,'saved',viewport);
   await page.locator('#home').click();
   assert.equal(await page.locator('#home').getAttribute('aria-current'),'page');
   await page.locator('#toggleFilters').click();
   await page.locator('#coverageFilter').selectOption('favorites');
   assert.equal(await page.locator('[data-cert]').count(),1);
   await page.reload();
   assert.equal(await page.locator('[data-favorite="itil"]').getAttribute('aria-pressed'),'true');
   await page.locator('#toggleFilters').click();
   await page.locator('#coverageFilter').selectOption('full');
   assert.equal(await page.locator('.certcard .tag:not(.length-ready)').count(),0);
   await page.locator('#resetFilters').click();
   await page.locator('#search').fill('foundation itil');
   await page.locator('[data-cert="itil"]').click();
   if(viewport.width<=780){const start=await page.locator('#begin').boundingBox();assert(start&&start.y+start.height<=viewport.height-45);}
   await capture(page,'exam-setup',viewport);
   await page.locator('input[value=study]').check();
   const domain=await page.locator('#studyDomain option').nth(1).getAttribute('value');
   await page.locator('#studyDomain').selectOption(domain);
   await page.locator('#unseenOnly').check();
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   if(viewport.width<=780){assert(await page.locator('#quickExit').isVisible());assert(await page.locator('#jumpNav').isVisible());const next=await page.locator('#next').boundingBox();assert(next&&next.y+next.height<=viewport.height);}
   await capture(page,'study-question',viewport);
   if(viewport.width<=780){await page.locator('#jumpNav').click();assert(await page.locator('.navigator-sheet').isVisible());await capture(page,'navigator-sheet',viewport);await page.locator('.sheet-close').click();assert.equal(await page.locator('.navigator-sheet').count(),0);}
   const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')));
   assert(state.items.length>0&&state.items.every(q=>q.domain===domain));
   await page.locator('[data-answer="0"]').focus();
   await page.locator('[data-answer="0"]').click();
   assert.equal(await page.locator('[data-answer="0"]').getAttribute('aria-pressed'),'true');
   assert.equal(await page.evaluate(()=>document.activeElement.dataset.answer),'0');
   await page.locator('#flag').click();
   await openNav(page);
   await page.locator('#navFilter').selectOption('flagged');
   assert.equal(await page.locator('[data-pos]:visible').count(),1);
   await page.locator('.shortcuthelp summary').click();
   await page.locator('#shortcutsEnabled').check();
   await closeNav(page);
   await page.locator('#pageTitle').focus();
   await page.keyboard.press('f');
   assert.equal(await page.locator('#flag').getAttribute('aria-pressed'),'false');
   await openNav(page);
   assert.equal(await page.locator('[data-pos]:visible').count(),0);
   assert(await page.locator('#navEmpty').isVisible());
   assert(await page.locator('#navigator').getAttribute('open')!==null);
   await closeNav(page);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('#bookmarkQuestion').click();
   assert.equal(await page.locator('#bookmarkQuestion').getAttribute('aria-pressed'),'true');
   await page.locator('#confidence').selectOption('high');
   const id=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('certforge.v2'));return s.items[s.pos].id});
   await page.locator('#check').click();
   assert(await page.locator('.feedback').isVisible());
   const recall=await page.evaluate(id=>JSON.parse(localStorage.getItem('certforge.v2.recall'))[id],id);
   assert.equal(recall.confidence,'high');
   assert(recall.due>recall.last);
   await submitSession(page);
   await page.locator('#submit').click();
   assert(await page.locator('.resultmetrics').isVisible());
   assert(await page.locator('.resultinsights').isVisible());
   await capture(page,'result',viewport);
   await page.locator('#reviewWrong').click();assert.equal(await page.locator('#reviewWrong').getAttribute('aria-pressed'),'true');const needsRevision=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2.history'))[0].review.filter(({q,a})=>!window.CFEngine.correct(q,a)).length);assert.equal(await page.locator('#reviews details').count(),needsRevision);await page.locator('#reviewAll').click();assert.equal(await page.locator('#reviews details').count(),state.items.length);assert.equal(await page.locator('#retryMistakes').isVisible(),needsRevision>0);
   assert((await page.locator('.resultinsights').innerText()).includes('Confidence and accuracy'));
   await page.locator('#reviewStatus').selectOption('incomplete');
   assert.equal(await page.locator('#reviews details').count(),state.items.length-1);
   await page.locator('#reviewStatus').selectOption('all');
   const savedReview=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2.history'))[0].review);
   assert(savedReview.every(v=>Number.isInteger(v.seconds)&&v.seconds>=0&&typeof v.flagged==='boolean'));

   await page.locator('#expandReview').click();
   assert.equal(await page.locator('#reviews details[open]').count(),state.items.length);
   await page.locator('#collapseReview').click();
   assert.equal(await page.locator('#reviews details[open]').count(),0);
   await page.locator('#reviewSearch').fill('no question could match this unique sentinel 79343');
   assert.equal(await page.locator('#reviews details').count(),0);
   await page.locator('#reviewSearch').clear();
   if(needsRevision){await page.locator('#retryMistakes').click();assert(await page.locator('#revisionOnly').isChecked());assert(await page.locator('input[value=study]').isChecked());assert.equal(await page.locator('#length option').last().getAttribute('value'),String(needsRevision));await page.goBack();await page.locator('#reviewAll').waitFor();}
   await page.locator('#back').click();
   await page.evaluate(id=>{const key='certforge.v2.recall',data=JSON.parse(localStorage.getItem(key));data[id].due=Date.now()-1000;localStorage.setItem(key,JSON.stringify(data))},id);
   await page.locator(await page.locator('#history').isVisible()?'#history':'#progressNav').click();
   assert(await page.locator('.learningqueue').isVisible());
   assert(await page.locator('.trendpanel').isVisible());
   await page.locator('[data-queue="itil"]').click();
   assert(await page.locator('input[value=due]').isChecked());
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   const due=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')).items.map(q=>q.id));
   assert.deepEqual(due,[id]);
   await exitSession(page);
   await page.locator('#discard').click({trial:true});
   await page.locator(await page.locator('#history').isVisible()?'#history':'#progressNav').click();
   assert(await page.locator('.progressmetrics').isVisible());
   assert(await page.locator('.certanalytics').isVisible());
   await page.locator('#planCert').selectOption('itil');
   await page.locator('#planTarget').selectOption('10');
   await page.locator('#studyPlanForm button[type=submit]').click();
   assert(await page.locator('#startPlan').isVisible());
   assert(await page.locator('.plan-settings').count()===1);
   assert(await page.locator('#studyPlanForm').isHidden());
   await page.locator('.plan-settings summary').click();
   assert(await page.locator('#studyPlanForm').isVisible());
   await page.locator('.plan-settings summary').click();
   await capture(page,'learning-target',viewport);
   assert((await page.locator('.planheadline').innerText()).includes('1 / 10'));
   const target=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2.plan')));
   assert.deepEqual(target,{id:'itil',target:10});
   await page.locator('#startPlan').click();
   assert(await page.locator('input[value=due]').isChecked());
   await page.locator('#back').click();
   await page.locator(await page.locator('#history').isVisible()?'#history':'#progressNav').click();
   assert.equal(await page.locator('#planTarget').inputValue(),'10');

   if(await page.locator('.analytics-disclosure').getAttribute('open')===null)await page.locator('.analytics-disclosure summary').click();
   await page.locator('#progressMode').selectOption('exam');
   assert.equal(await page.locator('[data-result]').count(),0);
   await page.locator('#resetAnalytics').click();
   if(await page.locator('.analytics-disclosure').getAttribute('open')===null)await page.locator('.analytics-disclosure summary').click();
   assert.equal(await page.locator('[data-result]').count(),1);
   await page.locator('#progressCert').selectOption('itil');
   assert.equal(await page.locator('[data-result]').count(),1);
   await page.locator('#progressPeriod').selectOption('7');
   assert.equal(await page.locator('[data-result]').count(),1);
   await page.locator('#resetAnalytics').click();

   const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#backupLearning').click()]);
   const backup=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
   assert.equal(backup.format,'certforge-learning');
   assert.deepEqual(backup.data.plan,{id:'itil',target:10});
   assert.equal(backup.data.history.length,1);
   const before=await page.evaluate(()=>localStorage.getItem('certforge.v2.history'));
   const malformed={...backup,data:{...backup.data,history:[{...backup.data.history[0],score:'<img onerror=alert(1)>'}]}};
   await page.locator('#backupFile').setInputFiles({name:'malformed.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(malformed))});
   await page.waitForFunction(()=>document.querySelector('#backupStatus').textContent.includes('Invalid'));
   assert.equal(await page.evaluate(()=>localStorage.getItem('certforge.v2.history')),before);
   page.on('dialog',d=>d.accept());
   await page.evaluate(()=>localStorage.removeItem('certforge.v2.bookmarks'));
   await page.locator('#backupFile').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});
   await page.waitForFunction(()=>document.querySelector('#backupStatus').textContent.includes('successfully'));
   assert(await page.evaluate(id=>JSON.parse(localStorage.getItem('certforge.v2.bookmarks'))[id],id));
   assert(await page.evaluate(()=>!!localStorage.getItem('certforge.v2')));
   await page.locator('#back').click();
   await page.locator('#discard').click();
   await page.locator('[data-cert="itil"]').click();
   await page.locator('[data-length="10"]').click();
   assert.equal(await page.locator('#length').inputValue(),'10');
   assert.equal(await page.locator('[data-length="10"]').getAttribute('aria-pressed'),'true');
   await page.locator('#timeAllowance').selectOption('1.5');
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   const timed=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')));
   assert.equal(timed.timeAllowance,1.5);
   assert(Math.abs(timed.deadline-timed.started-1350000)<1000);
   await page.locator('[data-answer="0"]').click();
   await page.locator('#flag').click();
   await submitSession(page);
   await page.locator('#attemptReview summary').click();
   assert.equal(await page.locator('[data-review-pos]').count(),10);
   await page.locator('[data-review-pos="1"]').click();
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')).pos),1);
   assert.equal(await page.locator('.feedback').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   await page.evaluate(()=>{const original=Storage.prototype.setItem;window.__cfRestoreStorage=()=>{Storage.prototype.setItem=original};Storage.prototype.setItem=function(k,v){if(k==='certforge.v2')throw new DOMException('Quota','QuotaExceededError');return original.call(this,k,v)}});
   await page.locator('[data-answer="0"]').click();
   assert(await page.locator('#sessionStorageWarning').isVisible());
   await exitSession(page);
   assert(await page.locator('.questionpanel').isVisible());
   await page.evaluate(()=>window.__cfRestoreStorage());
   await page.locator('[data-answer="0"]').click();
   assert(await page.locator('#sessionStorageWarning').isHidden());
   await exitSession(page);
   await page.goto('http://127.0.0.1:'+server.address().port+'/#cert/itil');
   await page.locator('#begin').waitFor();
   assert.equal(await page.locator('#pageTitle').innerText(),await page.evaluate(()=>window.CATALOG.find(x=>x.id==='itil').name));
   await page.locator('#back').click();
   assert.equal(new URL(page.url()).hash,'');
   await page.goBack();
   await page.locator('#begin').waitFor();
   await page.goForward();
   await page.locator('#resume').waitFor();
   await page.locator('#offlinePrepare').waitFor({state:'visible',timeout:30000});
   await page.locator('#offlinePrepare').click();
   await page.waitForFunction(()=>document.querySelector('#offlineStatus').textContent.includes('Offline copy saved'),{},{timeout:120000});
   assert(await page.locator('#offlineRemove').isVisible());
   const snapshot=await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;return new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);r.active.postMessage({action:'status'},[c.port2])})});
   assert(snapshot.ok&&snapshot.data.assets>=20);assert(await page.evaluate(()=>typeof window.CFLoadBank==='function'),'Production lazy loader not present');
   // Refresh failure must preserve the last complete snapshot and leave no staging cache.
   failOfflineAsset=true;
   try{await page.locator('#offlinePrepare').click();await page.waitForFunction(()=>document.querySelector('#offlineStatus').textContent.includes('Unable to cache catalog.js')||document.querySelector('#offlineStatus').textContent.includes('Unable to cache /catalog.js'),{},{timeout:120000});}finally{failOfflineAsset=false}
   const retained=await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;return new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);r.active.postMessage({action:'status'},[c.port2])})});
   assert.equal(retained.data.name,snapshot.data.name);
   await page.context().setOffline(true);
   await page.reload({waitUntil:'load'});
   await page.locator('#resume').waitFor();
   await page.waitForFunction(()=>{const b=document.querySelector('#offlinePrepare');return b&&!b.hidden&&b.disabled&&!navigator.onLine});
   assert(await page.locator('#offlinePrepare').isDisabled());
   await page.locator('#resume').click();
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')).pos),1);
   assert(await page.locator('[data-answer="0"]').isVisible());
   await exitSession(page);
   await page.context().setOffline(false);
   await page.locator('#offlineRemove').click();
   await page.waitForFunction(()=>document.querySelector('#offlineRemove').hidden);
   assert(await page.evaluate(()=>!!localStorage.getItem('certforge.v2')));
   // Forward-only adaptive diagnostics use the published time budget, not a generic 90s/item.
   await page.locator('#discard').click();
   await page.evaluate(()=>{window.CFLoadBank=undefined;window.BANKS.cissp=Array.from({length:160},(_,i)=>({id:'qa-cat-'+i,domain:'QA',question:'Synthetic CAT fixture '+i,options:['A','B','C'],answer:'A',explanation:'A'}))});
   await page.locator('#search').fill('CISSP');
   await page.locator('[data-cert="cissp"]').click();
   assert.equal(await page.locator('#length').inputValue(),'100');
   assert.equal(await page.locator('#length option').last().getAttribute('value'),'150');
   await page.locator('#length').selectOption('150');
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   assert(await page.locator('.exam-rule').isVisible());
   assert(await page.locator('#next').isDisabled());
   assert(await page.locator('#prev').isDisabled());
   assert(Math.abs(await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('certforge.v2'));return s.deadline-s.started})-10800000)<1000);
   await page.locator('[data-answer="0"]').click();
   await page.locator('#next').click();
   assert(await page.locator('#prev').isDisabled());
   await exitSession(page);
   await page.locator('#search').fill('');
   // A synthetic all-study bank must not offer timed practice.
   await page.locator('#discard').click();
   await page.evaluate(()=>{window.BANKS.itil=[{id:'qa-study-only',domain:'QA',studyOnly:true,question:'Supplemental QA item',options:['A','B'],answer:'A',explanation:'A'}]});
   await page.locator('[data-cert="itil"]').click();
   assert(await page.locator('input[value=exam]').isDisabled());
   assert(await page.locator('.tier-details summary').isVisible());
   assert((await page.locator('.tier-details summary').innerText()).includes('excluded from timed exams'));
   assert(await page.locator('.tier-details p').isHidden());
   assert(await page.locator('input[value=study]').isChecked());
   assert(await page.locator('#begin').isEnabled());
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   assert(await page.getByText('Supplemental study draft · not independently reviewed',{exact:true}).isVisible());
   await exitSession(page);
   // Synthetic engineering fixtures: not shipped to the public question banks.
   await page.locator('#discard').click();
   await page.evaluate(()=>{window.BANKS.itil=[
    {id:'itil-test-order',domain:'QA fixture',kind:'ordering',question:'QA: Arrange three stages.',options:['Third','First','Second'],answer:['First','Second','Third'],explanation:'The expected sequence is First, Second, Third.'},
    {id:'itil-test-match',domain:'QA fixture',kind:'matching',question:'QA: Match the labels.',options:['One','Two','Three'],pairs:{Alpha:'One',Beta:'Two',Gamma:'Two'},explanation:'Matches are checked independently.'}
   ]});
   await page.locator('[data-cert="itil"]').click();
   await page.locator('input[value=study]').check();
   await page.locator('#begin').click();await page.locator('.questionpanel').waitFor();
   for(let i=0;i<2;i++){
    const q=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('certforge.v2'));return s.items[s.pos]});
    if(q.kind==='ordering'){
     await page.locator('#orderAdd'+q.options.indexOf('Second')).click();
     assert(await page.locator('#check').isDisabled());
     await page.locator('#orderAdd'+q.options.indexOf('First')).click();
     await page.locator('#orderUp1').click();
     await page.locator('#orderAdd'+q.options.indexOf('Third')).click();
     assert.deepEqual(await page.evaluate(q=>JSON.parse(localStorage.getItem('certforge.v2')).answers[q.id],q),q.answer);
    }else{
     await page.locator('#match0').selectOption(String(q.options.indexOf('One')+1));
     assert(await page.locator('#check').isDisabled());
     await page.locator('#match1').selectOption(String(q.options.indexOf('Two')+1));
     await page.locator('#match2').selectOption(String(q.options.indexOf('Two')+1));
     assert.deepEqual(await page.evaluate(q=>JSON.parse(localStorage.getItem('certforge.v2')).answers[q.id],q),q.pairs);
    }
    await page.locator('#check').click();
    assert(await page.locator('.feedback.correct').isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(i===0)await page.locator('#next').click();
   }
   await page.evaluate(()=>{const original=Storage.prototype.setItem;window.__cfRestoreStorage=()=>{Storage.prototype.setItem=original};Storage.prototype.setItem=function(k,v){if(k==='certforge.v2.history')throw new DOMException('Quota','QuotaExceededError');return original.call(this,k,v)}});
   await submitSession(page);
   await page.locator('#submit').click();
   assert(await page.locator('.storage-dialog').isVisible());
   assert(await page.evaluate(()=>!!localStorage.getItem('certforge.v2')));
   const [rescue]=await Promise.all([page.waitForEvent('download'),page.locator('#rescueResult').click()]);
   const result=JSON.parse(fs.readFileSync(await rescue.path(),'utf8'));assert.equal(result.score,100);assert.equal(result.review.length,2);
   await page.locator('#retryResult').click();assert(await page.locator('.storage-dialog').isVisible());
   await page.evaluate(()=>window.__cfRestoreStorage());await page.locator('#retryResult').click();
   assert.equal(await page.locator('.storage-dialog').count(),0);
   assert.equal(await page.locator('.score').innerText(),'100%');
   await page.locator('#expandReview').click();
   assert.equal(await page.locator('#reviews .feedback.correct').count(),2);
   assert(!(await page.locator('#reviews').innerText()).includes('[object Object]'));
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS UI/UX '+viewport.width+'x'+viewport.height);
  }
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
