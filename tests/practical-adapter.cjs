'use strict';
// Standalone review/assessment adapter. Not production UI or vendor scoring.
const crypto=require('node:crypto');
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const validOpts=o=>Array.isArray(o)&&o.length>=2&&o.every(nonempty)&&new Set(o.map(norm)).size===o.length;
const inRange=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
const fail=m=>{throw new Error(m)};
function validatePBQ(q){
 if(!q||q.kind!=='multi-field-exhibit'||![q.id,q.brief,q.exhibitText,q.exhibitTitle,q.domain].every(nonempty)||!Array.isArray(q.fields)||q.fields.length<2)fail('Invalid PBQ');
 const ids=new Set();
 for(const f of q.fields){
  if(!/^f[1-9]\d*$/.test(f.id)||ids.has(f.id)||!nonempty(f.label)||!validOpts(f.options)||!inRange(f.correctIndex,f.options.length)||!nonempty(f.explanation))fail('Invalid PBQ field');
  ids.add(f.id);
 }
 return true;
}
function pbqPublic(q){
 validatePBQ(q);
 return {id:q.id,kind:q.kind,title:q.title,brief:q.brief,exhibitTitle:q.exhibitTitle,exhibitText:q.exhibitText,fields:q.fields.map(f=>({id:f.id,label:f.label,options:[...f.options]}))};
}
function scorePBQ(q,response){
 validatePBQ(q);
 if(!response||typeof response!=='object'||Array.isArray(response))fail('Invalid PBQ response');
 const ids=new Set(q.fields.map(f=>f.id));
 for(const [key,value] of Object.entries(response))if(!ids.has(key)||!inRange(value,q.fields.find(f=>f.id===key).options.length))fail('Unknown field or invalid option');
 const fields=q.fields.map(f=>({id:f.id,answered:Object.hasOwn(response,f.id),correct:response[f.id]===f.correctIndex}));
 const correct=fields.filter(f=>f.correct).length;
 return {itemCount:1,answered:fields.every(f=>f.answered),correctFields:correct,totalFields:fields.length,practiceCredit:correct/fields.length,allCorrect:correct===fields.length,fields};
}
function validateGradient(q){
 if(!q||!nonempty(q.question)||!validOpts(q.options)||q.options.length!==4||!Array.isArray(q.scores)||q.scores.length!==4||[...q.scores].sort((a,b)=>a-b).join(',')!=='0,1,3,5'||!Array.isArray(q.rationales)||q.rationales.length!==4||!q.rationales.every(nonempty)||!inRange(q.answer,4)||q.scores[q.answer]!==5)fail('Invalid gradient item');
 return true;
}
function gradientFamily(q){
 validateGradient(q);
 return crypto.createHash('sha256').update(JSON.stringify(q.options.map(norm).sort())).digest('hex');
}
function gradientPublic(q){
 validateGradient(q);return {id:q.id,kind:'gradient-scenario',question:q.question,options:[...q.options]};
}
function scoreGradient(q,choice){
 validateGradient(q);if(choice===null||choice===undefined)return {points:0,max:5,answered:false};
 if(!inRange(choice,4))fail('Invalid gradient response');
 return {points:q.scores[choice],max:5,answered:true};
}
function scoreGradientForm(items,responses){
 if(items.length!==8||new Set(items.map(gradientFamily)).size!==8)fail('Need eight distinct scenario families');
 const points=items.reduce((s,q)=>s+scoreGradient(q,responses[q.id]).points,0);
 return {points,max:40,practicePass:points>=24};
}
module.exports={validatePBQ,pbqPublic,scorePBQ,validateGradient,gradientFamily,gradientPublic,scoreGradient,scoreGradientForm};
