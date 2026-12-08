'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),A=require('./practical-adapter.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),out=[];
for(const track of ['cysa','pentest','linuxplus']){
 for(const file of fs.readdirSync('.').filter(x=>x.startsWith('questions-licensed-v16b-'+track+'-')&&x.endsWith('.js')).sort()){
  const match=fs.readFileSync(file,'utf8').match(/const packs=([\s\S]*?);const normalize=/);
  assert(match);for(const q of JSON.parse(match[1])[track])out.push({track,id:q.id,file,kind:'mcq',domain:q.domain,sourceObjective:q.sourceObjective??null,sourceDifficulty:q.difficulty??null,review:{status:'pending',technical:null,version:null,objective:null,distractors:null,distinctness:null,cognitiveDemand:null}});
 }
 const file='imports/review/V17D-'+track+'-pbq.json';
 for(const q of read(file).items)out.push({track,id:q.id,file,kind:'pbq',domain:q.domain,fields:q.fields.length,review:{status:'pending',technical:null,version:null,objective:null,distractors:null,distinctness:null,cognitiveDemand:null}});
}
const tf='imports/review/V17B-togaf-gradient-quarantine.json',seen=new Set();
for(const r of read(tf).records){
 const key=A.gradientFamily(r.item);if(seen.has(key))continue;seen.add(key);
 out.push({track:'togaf',variant:'OGEA-102',id:r.sourceId,file:tf,kind:'gradient',familyKey:key,domain:r.item.topic,review:{status:'pending',technical:null,version:null,objective:null,distractors:null,distinctness:null,cognitiveDemand:null}});
}
assert.equal(out.length,1592);
assert.equal(new Set(out.map(x=>x.track+':'+x.id)).size,out.length);
console.log(JSON.stringify({count:out.length,reviewed:0,items:out},null,2));
