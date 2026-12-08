'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),E=require('../engine.js');
const root=path.join(__dirname,'..'),get=n=>fs.readFileSync(path.join(root,n),'utf8'),box={window:{}};
for(const m of get('index.html').matchAll(/<script src="([^"?]+)\?[^"]*"/g)){
 if(m[1]==='catalog.js'||m[1]==='labs.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(get(m[1]),box,{filename:m[1]});
}
const policy=JSON.parse(get('imports/REPLICA-ACCEPTANCE.json')),{CATALOG:c,BANKS:b}=box.window;
assert.equal(c.length,policy.scopeTracks);
const rows=c.map(p=>{
 const pool=b[p.id]||[],eligible=E.examPool(pool),variants=policy.profiles[p.id]?.variants||[];
 const n=Number.isInteger(p.count)&&p.count>0?p.count:variants.length===1?(variants[0].count||variants[0].max||null):null;
 const observed=pool.filter(q=>q.reviewEvidence&&q.reviewEvidence.technical===true&&q.reviewEvidence.version===true&&q.reviewEvidence.objective===true&&q.reviewEvidence.distractor===true&&q.reviewEvidence.distinctness===true&&q.reviewEvidence.cognitiveDemand===true&&q.reviewEvidence.reviewer&&q.reviewEvidence.reviewedAt&&q.reviewEvidence.examVersion&&q.familyId&&!q.studyOnly);
 const strictFamilies=new Set(observed.map(q=>q.familyId)).size;
 const approximateForms=n&&!['adaptive','lab'].includes(p.format)&&!variants.some(v=>v.adaptive)?Math.min(p.id==='pmp'?1:Infinity,E.formCapacity(eligible,n,p.weights)):null;
 const domains=n&&p.weights?E.blueprint(eligible,n,p.weights):null;
 const gaps=[];
 if(!n&&!variants.length)gaps.push('verify official length/range');
 if(!p.formatVerified&&!variants.length)gaps.push('verify official current format');
 if(!p.weights)gaps.push('verify/map domain quotas; use official syllabus where weights undisclosed');
 if(!strictFamilies)gaps.push('no independently reviewed distinct families recorded');
 if(p.format==='adaptive'||variants.some(v=>v.adaptive))gaps.push('CAT item calibration and stopping rules unavailable; approximation only');
 if(p.format==='lab')gaps.push('runnable isolated tasks and verified grading required');
 if(p.format==='mixed'||variants.some(v=>v.types?.includes('gradient-scenario')))gaps.push('verify supported item types, exhibits, scoring and section rules');
 gaps.push('empirical difficulty calibration and independent mixed-format form review outstanding');
 return {id:p.id,name:p.name,items:pool.length,timedCandidates:eligible.length,studyOnly:pool.length-eligible.length,reviewedDistinctFamilies:strictFamilies,configuredLength:p.count??null,planningLength:n,planningVariants:variants,approximateForms,minimum2x:n===null?null:Math.max(0,2*n-eligible.length),preferred3x:n===null?null:Math.max(0,3*n-eligible.length),domainGap2x:domains?domains.reduce((s,d)=>s+Math.max(0,2*d.needed-d.available),0):null,domainGap3x:domains?domains.reduce((s,d)=>s+Math.max(0,3*d.needed-d.available),0):null,estimated2x:approximateForms!==null&&approximateForms>=2,estimated3x:approximateForms!==null&&approximateForms>=3,replicaReady:false,gaps};
});
const report={tracks:rows.length,total:rows.reduce((s,r)=>s+r.items,0),estimated2x:rows.filter(r=>r.estimated2x).length,estimated3x:rows.filter(r=>r.estimated3x).length,replicaReady:0,unassessed:rows.filter(r=>r.approximateForms===null).length,knownRawGap2x:rows.reduce((s,r)=>s+(r.minimum2x||0),0),knownRawGap3x:rows.reduce((s,r)=>s+(r.preferred3x||0),0),rows:rows.sort((a,b)=>Number(a.estimated2x)-Number(b.estimated2x)|| (b.domainGap3x??b.preferred3x??0)-(a.domainGap3x??a.preferred3x??0))};
console.log(JSON.stringify(report,null,2));
