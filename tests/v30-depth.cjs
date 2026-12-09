'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),E=require('../engine.js'),A=require('./practical-adapter.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),box={window:{}};
for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||m[1]==='labs.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box,{filename:m[1]});
const policy=read('imports/REPLICA-ACCEPTANCE.json'),{CATALOG:c,BANKS:b}=box.window;
assert.equal(c.length,74);
const review=read('imports/V17D-MANIFEST.json');
const togaf=read('imports/review/V17B-togaf-gradient-quarantine.json').records;
const tfamilies=new Set(togaf.map(x=>A.gradientFamily(x.item))).size;
const rows=[];
for(const p of c){
 const pool=b[p.id]||[],variants=policy.profiles[p.id]?.variants||[{code:p.name,count:p.count,minutes:p.minutes,adaptive:p.format==='adaptive',weights:p.weights}];
 for(const v of variants){
  const n=v.count||v.max||null,eligible=E.examPool(pool);
  // TOGAF variants must not share a generic or unrelated pool.
  const variantPool=p.id==='togaf'?(v.code==='OGEA-101'?pool.filter(q=>q.id.startsWith('togaf-ext-sahli-')):[]):pool;
  const candidates=E.examPool(variantPool),weights=v.weights||p.weights||null;const mappedCandidates=v.domainAliases?candidates.map(q=>({...q,domain:v.domainAliases[q.domain]||q.domain})):candidates;
  const pbqs=review.tracks.find(t=>t.track===p.id)?.accepted||0;
  const rawGradient=v.code==='OGEA-102'?tfamilies:0;
  const activatedPbqs=variantPool.filter(q=>q.id.startsWith(p.id+'-pbq-rizwan-')).length;const reviewInventory=variantPool.length+rawGradient+Math.max(0,pbqs-activatedPbqs);
  const fixed=n!==null&&!v.adaptive&&p.format!=='lab'&&!v.types?.includes('CyberLive')&&!v.types?.includes('gradient-scenario');
  const estimate=fixed&&weights?Math.min(p.id==='pmp'?1:Infinity,E.formCapacity(mappedCandidates,n,weights)):null;
  const domains=n&&weights?E.blueprint(mappedCandidates,n,weights):null;
  rows.push({track:p.id,code:v.code,officialLength:v.count??null,range:v.min&&v.max?[v.min,v.max]:null,planningLength:n,minutes:v.minutes??p.minutes??null,source:v.source??null,weights,domainAliases:v.domainAliases??null,adaptive:!!v.adaptive,types:v.types??null,rawBank:variantPool.length,timedCandidates:candidates.length,studyOnly:variantPool.length-candidates.length,pbqReviewScenarios:pbqs,activatedPbqs,gradientReviewFamilies:rawGradient,reviewInventory,minimum2x:n?2*n:null,preferred3x:n?3*n:null,inventoryGap2x:n?Math.max(0,2*n-reviewInventory):null,inventoryGap3x:n?Math.max(0,3*n-reviewInventory):null,timedGap2x:n?Math.max(0,2*n-candidates.length):null,timedGap3x:n?Math.max(0,3*n-candidates.length):null,domainGap3x:domains?domains.reduce((s,d)=>s+Math.max(0,3*d.needed-d.available),0):null,weightedMcqFormEstimate:estimate,replicaReady:false});
 }
}
const report={tracks:c.length,variants:rows.length,totalRuntime:Object.values(b).flat().length,knownPlanningVariants:rows.filter(r=>r.planningLength).length,unknownPlanningVariants:rows.filter(r=>!r.planningLength).length,inventoryGap2x:rows.reduce((s,r)=>s+(r.inventoryGap2x||0),0),inventoryGap3x:rows.reduce((s,r)=>s+(r.inventoryGap3x||0),0),timedGap2x:rows.reduce((s,r)=>s+(r.timedGap2x||0),0),timedGap3x:rows.reduce((s,r)=>s+(r.timedGap3x||0),0),replicaReady:0,rows:rows.sort((a,b)=>(b.inventoryGap3x??-1)-(a.inventoryGap3x??-1))};
const registry=read('imports/BULK-REGISTRY.json');
const comp=read('imports/review/V20B-CANDIDATE-FORMS.json'),ckad=read('imports/V21B-CKAD-MANIFEST.json'),rh=read('imports/V22A-RHCSA-MANIFEST.json');
report.studyOnly=Object.values(b).flat().filter(q=>q.studyOnly===true).length;
report.timedCandidates=E.examPool(Object.values(b).flat()).length;
report.practicalReview={comptia:{candidateForms:comp.forms,itemSlots:comp.slots,independentlyValidatedForms:0},ckad:{copiedSets:ckad.copiedSets,copiedTasks:ckad.copiedTasks,verifiedRunnableForms:0},rhcsa:{copiedMockSets:rh.current.mockSets,copiedLabs:rh.current.labs,taskSlots:rh.current.allTaskSlots,exactUniqueTaskTexts:rh.current.exactUniqueTaskTexts,verifiedRunnableForms:0},togaf:{distinctGradientFamilies:tfamilies,structuralForms:Math.floor(tfamilies/8),independentlyVerifiedForms:0}};
report.notes=['Activated PBQs counted only once in inventory.','Raw inventory includes study-only candidates, not accepted replicas.','Planning gaps omit unknown-length tracks and practical-task banks.','Practical task counts remain separate from runtime MCQs.','Domain aliases are provisional coverage mappings, not review approvals. Domain quotas and source difficulty need independent review.'];
assert.equal(report.totalRuntime, report.studyOnly+report.timedCandidates);
assert.equal(report.variants,75);console.log(JSON.stringify(report,null,2));
