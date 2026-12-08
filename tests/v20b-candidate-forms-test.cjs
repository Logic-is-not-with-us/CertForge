'use strict';
const assert=require('node:assert/strict'),{makeForms}=require('./v20b-candidate-forms.cjs');
const p={id:'fixture',name:'Fixture',count:8,minutes:10,weights:{A:50,B:50}};
const items=Array.from({length:24},(_,i)=>({id:'q'+i,domain:i<12?'A':'B',question:'Question '+i,options:['a'+i,'b'+i,'c'+i,'d'+i],difficulty:['easy','medium','hard'][i%3],kind:'single-response',file:'fixture'}));
const pbqs=Array.from({length:12},(_,i)=>({id:'pbq'+i,domain:i<6?'A':'B',brief:'PBQ '+i,exhibitText:'Example '+i,kind:'multi-field-exhibit',file:'fixture'}));
const a=makeForms(p,items,pbqs,3,2);
assert.equal(a.forms.length,3);assert.equal(a.forms.flatMap(x=>x.items).length,24);
assert.equal(new Set(a.forms.flatMap(f=>f.items.map(q=>q.id))).size,24);
assert.deepEqual(a,makeForms(p,items,pbqs,3,2));
for(const f of a.forms){assert.equal(f.domainCounts.A,4);assert.equal(f.domainCounts.B,4);assert.equal(f.pbqCount,2);assert(f.items.every(q=>!Object.hasOwn(q,'answer')));}
assert.throws(()=>makeForms(p,items.filter(q=>q.domain==='A'),pbqs.filter(q=>q.domain==='A'),3,2),/Domain deficit/);
assert.throws(()=>makeForms(p,items,[],3,2),/Insufficient distinct PBQs/);
assert.throws(()=>makeForms(p,items.map(q=>({...q,options:['same','a','b','c']})),pbqs,3,2),/Domain deficit/);
console.log('V20B candidate-form tests PASS');
