'use strict';
const E=require('../engine.js');
function fail(message){throw new Error(message)}
// A strict alternative to the diagnostic selector. Never silently fills missing domains.
function buildStrictForms(items,n,weights,k,random=Math.random){
 if(!Number.isInteger(n)||n<1||!Number.isInteger(k)||k<1||!weights)fail('Explicit length, domain weights and form count required');
 const ids=new Set(),families=new Set(),pool=[];
 for(const q of items){
   if(!q.id||ids.has(q.id))fail('Missing or duplicate item ID');
   ids.add(q.id);
   if(q.studyOnly||!q.domain||!q.reviewEvidence||!q.familyId)continue;
   const e=q.reviewEvidence;
   if(!e.reviewer||!e.reviewedAt||!e.examVersion||!['technical','version','objective','distractor','distinctness','cognitiveDemand'].every(x=>e[x]===true))continue;
   if(!['recall','application','analysis'].includes(e.demand))continue;
   if(families.has(q.familyId))continue; // conservative: one family across all forms
   families.add(q.familyId);pool.push(q);
 }
 const forms=Array.from({length:k},()=>[]);
 for(const d of E.blueprint(pool,n,weights)){
   const candidates=E.shuffle(pool.filter(q=>q.domain===d.domain),random);
   if(candidates.length<d.needed*k)fail('Insufficient reviewed distinct items in '+d.domain);
   for(let i=0;i<k;i++)forms[i].push(...candidates.slice(i*d.needed,(i+1)*d.needed));
 }
 if(forms.some(f=>f.length!==n))fail('Form length mismatch');
 return forms.map(f=>E.shuffle(f,random));
}
module.exports={buildStrictForms};
