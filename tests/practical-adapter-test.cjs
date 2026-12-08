'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),A=require('./practical-adapter.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
let pbqs=0,fields=0;
for(const track of ['cysa','pentest','linuxplus']){
 const items=read('imports/review/V17D-'+track+'-pbq.json').items;
 for(const q of items){
  A.validatePBQ(q);pbqs++;fields+=q.fields.length;
  const publicItem=A.pbqPublic(q);
  for(const f of publicItem.fields)assert.deepEqual(Object.keys(f).sort(),['id','label','options']);
  assert(!Object.hasOwn(publicItem,'summary'));
  const exact=Object.fromEntries(q.fields.map(f=>[f.id,f.correctIndex]));
  const s=A.scorePBQ(q,exact);assert.equal(s.practiceCredit,1);assert.equal(s.itemCount,1);
  assert.equal(A.scorePBQ(q,{}).practiceCredit,0);
  assert.throws(()=>A.scorePBQ(q,{unknown:0}),/Unknown/);
  assert.throws(()=>A.scorePBQ(q,{[q.fields[0].id]:999}),/invalid option/);
  const partial={[q.fields[0].id]:q.fields[0].correctIndex};
  assert.equal(A.scorePBQ(q,partial).practiceCredit,1/q.fields.length);
 }
}
assert.equal(pbqs,209);assert.equal(fields,697);
const rows=read('imports/review/V17B-togaf-gradient-quarantine.json').records;
const families=new Map();
for(const {item:q} of rows){
 A.validateGradient(q);assert.equal(A.scoreGradient(q,q.answer).points,5);
 assert.equal(A.scoreGradient(q,null).points,0);
 assert(!Object.hasOwn(A.gradientPublic(q),'scores'));
 assert(!Object.hasOwn(A.gradientPublic(q),'rationales'));
 assert.throws(()=>A.scoreGradient(q,9),/Invalid/);
 const key=A.gradientFamily(q);if(!families.has(key))families.set(key,q);
}
assert.equal(rows.length,128);assert.equal(families.size,16);
const forms=[...families.values()],first=forms.slice(0,8),second=forms.slice(8);
for(const f of [first,second]){
 const best=Object.fromEntries(f.map(q=>[q.id,q.answer]));
 const grade=A.scoreGradientForm(f,best);assert.equal(grade.points,40);assert.equal(grade.practicePass,true);
 const third=Object.fromEntries(f.map(q=>[q.id,q.scores.indexOf(3)]));
 assert.equal(A.scoreGradientForm(f,third).points,24);
 assert.equal(A.scoreGradientForm(f,third).practicePass,true);
 const low=Object.fromEntries(f.map(q=>[q.id,q.scores.indexOf(1)]));
 assert.equal(A.scoreGradientForm(f,low).practicePass,false);
}
assert.throws(()=>A.scoreGradientForm(Array(8).fill(first[0]),{}),/distinct/);
console.log(JSON.stringify({pbqs,fields,gradientVariants:rows.length,distinctGradientFamilies:families.size,structuralGradientForms:2}));
