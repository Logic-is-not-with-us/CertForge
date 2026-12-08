'use strict';
// Candidate form assembly for isolated reviewer use; not an official exam or release gate.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),vm=require('node:vm');
const E=require('../engine.js'),A=require('./practical-adapter.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const ranks=(arr,seed)=>[...arr].sort((a,b)=>hash(seed+'|'+a.id).localeCompare(hash(seed+'|'+b.id)));
const profileBox={window:{}};vm.runInNewContext(fs.readFileSync('catalog.js','utf8'),profileBox);
const profiles=profileBox.window.CATALOG;
const levels=['easy','medium','hard'];
function load(track){
 const mcq=[],pbq=[];
 for(const file of fs.readdirSync('.').filter(x=>x.startsWith('questions-licensed-v16b-'+track+'-')&&x.endsWith('.js')).sort()){
  const m=fs.readFileSync(file,'utf8').match(/const packs=([\s\S]*?);const normalize=/);assert(m);
  for(const q of JSON.parse(m[1])[track]){
   assert(q.studyOnly&&q.reviewStatus==='external-unreviewed');
   assert(q.options.includes(q.answer)&&levels.includes(q.difficulty));
   mcq.push({...q,file,kind:'single-response'});
  }
 }
 const file='imports/review/V17D-'+track+'-pbq.json';
 for(const q of read(file).items){A.validatePBQ(q);pbq.push({...q,file});}
 return {mcq,pbq};
}
function unique(rows,key){
 const seen=new Set(),out=[];
 for(const q of rows){const k=key(q);if(!seen.has(k)){seen.add(k);out.push(q)}}
 return out;
}
function makeForms(profile,mcq,pbq,k=3,pbqsPerForm=3){
 const n=profile.count,weights=profile.weights;
 assert(Number.isInteger(n)&&n>pbqsPerForm&&weights);
 const domains=E.blueprint(mcq,n,weights).map(x=>({name:x.domain,quota:x.needed}));
 // The conservative family key excludes repeated full answer-option sets within a track,
 // even if the stems differ. Semantic near-duplicates still require independent review.
 const uniqueMcq=unique(unique(mcq,q=>norm(q.question)),q=>JSON.stringify(q.options.map(norm).sort()));
 const uniquePbq=unique(pbq,q=>norm(q.brief+'\n'+q.exhibitText));
 const inventory=Object.fromEntries(domains.map(d=>[d.name,{mcq:uniqueMcq.filter(q=>q.domain===d.name).length,pbq:uniquePbq.filter(q=>q.domain===d.name).length,quota:d.quota}]));
 const buckets=Object.fromEntries(domains.map(d=>[d.name,{
  mcq:Object.fromEntries(levels.map(l=>[l,ranks(uniqueMcq.filter(q=>q.domain===d.name&&q.difficulty===l),profile.id+'|'+d.name+'|'+l)])),
  pbq:ranks(uniquePbq.filter(q=>q.domain===d.name),profile.id+'|'+d.name+'|pbq')
 }]));
 const forms=Array.from({length:k},(_,i)=>({id:profile.id+'-review-form-'+(i+1),items:[],domainCounts:Object.fromEntries(domains.map(d=>[d.name,0])),sourceDifficulty:{easy:0,medium:0,hard:0},pbqCount:0}));
 // Reserve PBQs across domains first; prefer domains with aggregate MCQ shortfall.
 // No cross-domain fallback. Abort an entire track if any quota is impossible.
 for(let i=0;i<k;i++){
  const f=forms[i];
  for(let j=0;j<pbqsPerForm;j++){
   const choices=domains.filter(d=>buckets[d.name].pbq.length&&f.domainCounts[d.name]<d.quota).sort((a,b)=>{
    const deficit=d=>Math.max(0,k*d.quota-inventory[d.name].mcq-(inventory[d.name].pbq-buckets[d.name].pbq.length));
    return deficit(b)-deficit(a)||f.domainCounts[a.name]-f.domainCounts[b.name]||((domains.indexOf(a)-i-j+domains.length*4)%domains.length)-((domains.indexOf(b)-i-j+domains.length*4)%domains.length);
   });
   if(!choices.length)throw Error('Insufficient distinct PBQs');
   const d=choices[0],q=buckets[d.name].pbq.shift();
   f.items.push(q);f.domainCounts[d.name]++;f.pbqCount++;
  }
 }
 // Balance source difficulty across forms within each domain in round-robin fashion.
 // Target proportions are inferred from the licensed pool, not vendor exam difficulty.
 for(const d of domains){
  const b=buckets[d.name].mcq,available=levels.reduce((s,l)=>s+b[l].length,0);
  const need=forms.reduce((s,f)=>s+d.quota-f.domainCounts[d.name],0);
  if(available<need)throw Error('Domain deficit '+d.name+': need '+need+', available '+available);
  const shares=Object.fromEntries(levels.map(l=>[l,b[l].length/available]));
  const local=forms.map(()=>({easy:0,medium:0,hard:0}));
  let remaining=need;
  while(remaining){
   for(let i=0;i<k;i++){
    const f=forms[i];if(f.domainCounts[d.name]===d.quota)continue;
    const t=local[i],count=levels.reduce((s,l)=>s+t[l],0);
    const level=levels.filter(l=>b[l].length).sort((a,b)=>((count+1)*shares[b]-t[b])-((count+1)*shares[a]-t[a]))[0];
    if(!level)throw Error('No remaining items in '+d.name);
    const q=b[level].shift();f.items.push(q);f.domainCounts[d.name]++;f.sourceDifficulty[level]++;t[level]++;remaining--;
   }
  }
 }
 const all=forms.flatMap(f=>f.items);
 assert.equal(new Set(all.map(q=>q.id)).size,k*n);
 assert.equal(new Set(all.filter(q=>q.kind==='single-response').map(q=>norm(q.question))).size,k*(n-pbqsPerForm));
 assert.equal(new Set(all.filter(q=>q.kind==='single-response').map(q=>JSON.stringify(q.options.map(norm).sort()))).size,k*(n-pbqsPerForm));
 for(const f of forms){
  assert.equal(f.items.length,n);assert.equal(f.pbqCount,pbqsPerForm);
  for(const d of domains)assert.equal(f.domainCounts[d.name],d.quota);
  assert.equal(levels.reduce((s,l)=>s+f.sourceDifficulty[l],0),n-pbqsPerForm);
  // deterministic randomized ordering; choice order to be shuffled by runtime at each attempt.
  const sorted=ranks(f.items,f.id+'|order');
  f.items=sorted.map(q=>({id:q.id,kind:q.kind,domain:q.domain,file:q.file}));
  f.minutes=profile.minutes;f.length=n;f.releaseEligible=false;
 }
 return {track:profile.id,code:profile.name,maximumLength:n,minutes:profile.minutes,formCount:k,pbqsPerForm,sourceMcq:mcq.length,uniqueMcqAfterOptionScreen:uniqueMcq.length,sourcePbq:pbq.length,uniquePbq:uniquePbq.length,domainInventory:inventory,forms,releaseEligible:false};
}
function run(){
 const reports=[];
 for(const track of ['cysa','pentest','linuxplus']){
  const p=profiles.find(p=>p.id===track),{mcq,pbq}=load(track);
  let result;
  for(const k of [3,2,1]){
   try{result=makeForms(p,mcq,pbq,k);break}catch(e){
    console.error(track+' '+k+' forms blocked: '+e.message);
    if(k===1)result={track,formCount:0,blocked:e.message,releaseEligible:false};
   }
  }
  reports.push(result);
 }
 const summary={batch:'V20B',tracks:reports.length,forms:reports.reduce((s,r)=>s+r.formCount,0),slots:reports.reduce((s,r)=>s+r.formCount*(r.maximumLength||0),0),newRuntimeItems:0,policy:{pbqsPerForm:3,pbqMix:'local simulator convention; official number undisclosed',length:'published maximum exam length',difficulty:'source labels balanced within domains; not calibrated',distinctness:'unique IDs, stems, and exact full option sets; semantic family review still pending',activation:'review-only; never used as live exam form without independent technical and difficulty acceptance'},reports};
 assert(summary.forms>0,'No candidate forms built');
 console.log(JSON.stringify(summary,null,2));
}
if(require.main===module)run();
module.exports={makeForms,load};
