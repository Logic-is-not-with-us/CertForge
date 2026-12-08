'use strict';
const assert=require('node:assert/strict'),{buildStrictForms}=require('./strict-forms.cjs');
const e={reviewer:'test-reviewer',reviewedAt:'2026-12-08',examVersion:'test',technical:true,version:true,objective:true,distractor:true,distinctness:true,cognitiveDemand:true,demand:'application'};
const items=Array.from({length:24},(_,i)=>({id:'i'+i,familyId:'f'+i,domain:i<12?'A':'B',reviewEvidence:e}));
const forms=buildStrictForms(items,8,{A:50,B:50},3);
assert.equal(new Set(forms.flat().map(q=>q.id)).size,24);
for(const f of forms){assert.equal(f.length,8);assert.equal(f.filter(q=>q.domain==='A').length,4)}
assert.throws(()=>buildStrictForms(items.filter(q=>q.domain==='A'),8,{A:50,B:50},1),/Insufficient/);
assert.throws(()=>buildStrictForms(items.map(q=>({...q,familyId:'same'})),8,{A:50,B:50},1),/Insufficient/);
assert.throws(()=>buildStrictForms(items.map(q=>({...q,studyOnly:true})),8,{A:50,B:50},1),/Insufficient/);
assert.throws(()=>buildStrictForms(items.map(q=>({...q,reviewEvidence:null})),8,{A:50,B:50},1),/Insufficient/);
assert.throws(()=>buildStrictForms([...items,items[0]],8,{A:50,B:50},1),/duplicate/);
console.log('Strict form tests PASS');
