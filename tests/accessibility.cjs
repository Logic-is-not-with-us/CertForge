'use strict';
const {chromium,firefox,webkit}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..','.build','lazy'),axe=require.resolve('axe-core/axe.min.js'),report=[];
const types={'.html':'text/html','.js':'application/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep))return res.writeHead(403).end();try{res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(fs.readFileSync(f))}catch{res.writeHead(404).end()}});
async function scan(page,browser,screen){await page.addScriptTag({path:axe});const result=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));report.push({browser,screen,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));try{
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){const browser=await engine.launch();try{for(const viewport of [{width:1280,height:800},{width:390,height:844},{width:320,height:720}]){
  const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port);await page.locator('[data-cert="itil"]').waitFor();assert.equal(await page.locator('[data-cert]').count(),74);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));if(name==='chromium'&&viewport.width===390)await scan(page,name,'library-light');
  await page.locator('#theme').click();if(name==='chromium'&&viewport.width===390)await scan(page,name,'library-dark');
  await page.locator('[data-cert="itil"]').click();if(name==='chromium'&&viewport.width===390)await scan(page,name,'setup-dark');
  await page.locator('input[value=study]').check();await page.locator('#length').selectOption('5');await page.locator('#begin').click();await page.locator('[data-answer="0"]').waitFor();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.locator('[data-answer="0"]').click();await page.locator('#check').click();assert(await page.locator('.feedback').isVisible());if(name==='chromium'&&viewport.width===390)await scan(page,name,'study-feedback');
  const exit=await page.locator('#quickExit').isVisible()?'#quickExit':'#exit';await page.locator(exit).click();await page.reload();await page.locator('#resume').click();assert(await page.locator('.feedback').isVisible());
  assert.deepEqual(errors,[]);await page.close();console.log('PASS '+name+' '+viewport.width+'x'+viewport.height);
 }}finally{await browser.close()}}
 }finally{fs.mkdirSync('qa-audit',{recursive:true});fs.writeFileSync('qa-audit/accessibility.json',JSON.stringify(report,null,2));console.log('ACCESSIBILITY_AUDIT '+JSON.stringify(report.map(r=>({screen:r.screen,violations:r.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length}))}))));server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
