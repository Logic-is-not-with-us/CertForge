'use strict';
const {chromium}=require('playwright'), assert=require('node:assert/strict'), http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 try{res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css'})[path.extname(file)]||'text/plain'});res.end(fs.readFileSync(file))}catch{res.writeHead(404).end()}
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
   await page.locator('[data-favorite="itil"]').click();
   assert.equal(await page.locator('[data-favorite="itil"]').getAttribute('aria-pressed'),'true');
   await page.locator('#coverageFilter').selectOption('favorites');
   assert.equal(await page.locator('[data-cert]').count(),1);
   await page.reload();
   assert.equal(await page.locator('[data-favorite="itil"]').getAttribute('aria-pressed'),'true');
   await page.locator('#coverageFilter').selectOption('full');
   assert.equal(await page.locator('.certcard .tag:not(.length-ready)').count(),0);
   await page.locator('#resetFilters').click();
   await page.locator('#search').fill('foundation itil');
   await page.locator('[data-cert="itil"]').click();
   await page.locator('input[value=study]').check();
   const domain=await page.locator('#studyDomain option').nth(1).getAttribute('value');
   await page.locator('#studyDomain').selectOption(domain);
   await page.locator('#unseenOnly').check();
   await page.locator('#begin').click();
   const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('certforge.v2')));
   assert(state.items.length>0&&state.items.every(q=>q.domain===domain));
   await page.locator('[data-answer="0"]').focus();
   await page.locator('[data-answer="0"]').click();
   assert.equal(await page.locator('[data-answer="0"]').getAttribute('aria-pressed'),'true');
   assert.equal(await page.evaluate(()=>document.activeElement.dataset.answer),'0');
   await page.locator('#flag').click();
   if(await page.locator('#navigator').getAttribute('open')===null)await page.locator('#navigator summary').click();
   await page.locator('#navFilter').selectOption('flagged');
   assert.equal(await page.locator('[data-pos]:visible').count(),1);
   await page.locator('.shortcuthelp summary').click();
   await page.locator('#shortcutsEnabled').check();
   await page.locator('#pageTitle').focus();
   await page.keyboard.press('f');
   assert.equal(await page.locator('#flag').getAttribute('aria-pressed'),'false');
   assert.equal(await page.locator('[data-pos]:visible').count(),0);
   assert(await page.locator('#navEmpty').isVisible());
   assert(await page.locator('#navigator').getAttribute('open')!==null);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('#exit').click();
   await page.locator('#history').click();
   assert(await page.locator('.progressmetrics').isVisible());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS UI/UX '+viewport.width+'x'+viewport.height);
  }
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
