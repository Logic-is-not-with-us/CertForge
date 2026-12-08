'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),E=require('../engine.js');
const m=require('../imports/V24A-MANIFEST.json');
let n=0,fields=0;
for(const f of m.files){const pack=JSON.parse(fs.readFileSync(f,'utf8').match(/const packs=([\s\S]*?);const normalize=/)[1]);for(const q of Object.values(pack).flat()){n++;fields+=Object.keys(q.pairs).length;assert(E.validStructuredQuestion(q));assert(E.correct(q,q.pairs));assert(!E.complete(q,{}));assert.equal(E.examPool([q]).length,0);for(const [k,v] of Object.entries(q.pairs)){assert(E.fieldChoices(q,k).includes(v));assert(q.fieldExplanations[k]);const outside=q.options.find(o=>!q.fieldOptions[k].includes(o));if(outside)assert(!E.validResponse(q,{[k]:outside}));const partial={...q.pairs};delete partial[k];assert(!E.complete(q,partial));}assert.equal(Object.keys(q.pairs).length,Object.keys(q.fieldOptions).length);}}
assert.equal(n,m.staged);assert.equal(fields,m.tracks.reduce((s,t)=>s+t.fields,0));console.log('V24A_PBQ_FIELD_TEST PASS '+n+' scenarios '+fields+' fields');
