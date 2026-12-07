'use strict';
const E=require('../engine.js');
function classify(q){return q.kind==='ordering'?'ordering':q.kind==='matching'?'matching':q.kind==='true-false'?'true-false':Array.isArray(q.answer)?'multiple-response':'single-response'}
function assess(profile,pool,labs=[],policy){
 const fixed=Number.isInteger(profile.count)&&profile.count>0&&!['adaptive','lab'].includes(profile.format);
 const n=fixed?profile.count:null,eligible=E.examPool(pool);
 const types={};for(const q of pool){const k=classify(q);types[k]=(types[k]||0)+1}
 const capacity=fixed?Math.min(profile.id==='pmp'?1:Infinity,E.formCapacity(eligible,n,profile.weights)):null;
 const gaps=[];
 if(!profile.formatVerified)gaps.push('explicit format verification date missing');
 if(!Number.isFinite(profile.minutes)||profile.minutes<=0)gaps.push('duration not configured');
 if(!n)gaps.push(profile.format==='adaptive'?'adaptive range and stopping rules require verified implementation':profile.format==='lab'?'practical task format and grading require verified implementation':'official length or range not configured');
 if(!profile.weights)gaps.push('published domain weighting not configured or not disclosed');
 if(!fixed||capacity<policy.minimumDisjointForms)gaps.push('minimum repeat-free form depth not demonstrated');
 gaps.push('official item-type distribution and independent content review not established by this audit');
 const domains=fixed&&profile.weights?E.blueprint(eligible,n,profile.weights).map(d=>({...d,minimumShortfall:Math.max(0,d.needed*policy.minimumDisjointForms-d.available),preferredShortfall:Math.max(0,d.needed*policy.preferredDisjointForms-d.available)})):null;
 return {id:profile.id,format:profile.format,configuredLength:n,configuredMinutes:profile.minutes??null,formatVerified:profile.formatVerified??null,items:pool.length,examEligibleItems:eligible.length,studyOnlyItems:pool.length-eligible.length,types,linkedCaseItems:pool.filter(q=>q.caseId).length,labTasks:labs.length,externalUnreviewed:pool.filter(q=>q.reviewStatus==='external-unreviewed').length,originalDrafts:pool.filter(q=>q.origin==='original draft').length,disjointFormCapacityEstimate:capacity,minimumRawBankTarget:n===null?null:n*policy.minimumDisjointForms,preferredRawBankTarget:n===null?null:n*policy.preferredDisjointForms,minimumRawShortfall:n===null?null:Math.max(0,n*policy.minimumDisjointForms-eligible.length),preferredRawShortfall:n===null?null:Math.max(0,n*policy.preferredDisjointForms-eligible.length),domainDepth:domains,minimumDepthMet:capacity!==null&&capacity>=policy.minimumDisjointForms,preferredDepthMet:capacity!==null&&capacity>=policy.preferredDisjointForms,fidelityStatus:'not independently established',gaps};
}
function audit(c,b,l,policy){const rows=c.map(p=>assess(p,b[p.id]||[],l?.[p.id]||[],policy));return {tracks:rows.length,configuredCount:c.filter(p=>Number.isInteger(p.count)&&p.count>0).length,configuredDuration:c.filter(p=>Number.isFinite(p.minutes)&&p.minutes>0).length,explicitFormatVerification:c.filter(p=>p.formatVerified).length,domainWeights:c.filter(p=>p.weights).length,minimumDepthMet:rows.filter(r=>r.minimumDepthMet).length,preferredDepthMet:rows.filter(r=>r.preferredDepthMet).length,rawMinimumShortfallKnownLength:rows.reduce((a,r)=>a+(r.minimumRawShortfall||0),0),rows}}
module.exports={classify,assess,audit};
