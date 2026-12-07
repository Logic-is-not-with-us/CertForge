'use strict';
const assert=require('node:assert/strict'),{assess,classify,audit}=require('./fidelity-audit.cjs');
const policy={minimumDisjointForms:5,preferredDisjointForms:10};
const p={id:'test',format:'fixed',count:10,minutes:60,weights:{A:50,B:50}};
const bank=Array.from({length:50},(_,i)=>({domain:i<49?'A':'B',answer:'yes',origin:'original draft'}));
const r=assess(p,bank,[],policy);assert.equal(r.minimumRawShortfall,0);assert.equal(r.minimumDepthMet,false);assert.equal(r.disjointFormCapacityEstimate,0);assert.equal(r.domainDepth.find(d=>d.domain==='B').minimumShortfall,24);
const balanced=bank.map((q,i)=>({...q,domain:i<25?'A':'B'}));assert.equal(assess(p,balanced,[],policy).minimumDepthMet,true);assert.equal(assess(p,balanced,[],policy).preferredDepthMet,false);
for(const format of ['adaptive','lab']){const x=assess({...p,format},balanced,[],policy);assert.equal(x.disjointFormCapacityEstimate,null);assert.equal(x.minimumDepthMet,false)}
assert.equal(classify({kind:'ordering',answer:['a','b']}),'ordering');assert.equal(classify({kind:'matching'}),'matching');assert.equal(classify({kind:'true-false'}),'true-false');assert.equal(classify({answer:['a','b']}),'multiple-response');
assert.equal(audit([p],{test:balanced},{},policy).minimumDepthMet,1);

const restricted=balanced.map((q,i)=>({...q,studyOnly:i>=10}));const restrictedAudit=assess(p,restricted,[],policy);assert.equal(restrictedAudit.studyOnlyItems,40);assert.equal(restrictedAudit.examEligibleItems,10);assert.equal(restrictedAudit.minimumRawShortfall,40);assert.equal(restrictedAudit.minimumDepthMet,false);
