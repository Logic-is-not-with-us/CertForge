(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CFEngine=api})(typeof window==='object'?window:globalThis,function(){
'use strict';
function shuffle(input,random=Math.random){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function answerSet(q){return Array.isArray(q.answer)?q.answer:[q.answer]}
function structured(q){return q.kind==='ordering'||q.kind==='matching'}
function fieldChoices(q,k){return q.fieldOptions&&Object.hasOwn(q.fieldOptions,k)?q.options.filter(o=>q.fieldOptions[k].includes(o)):q.options}
function validStructuredQuestion(q){
 if(!structured(q)||!Array.isArray(q.options)||q.options.length<2||q.options.length>(q.fieldOptions?96:12)||new Set(q.options).size!==q.options.length||!q.options.every(x=>typeof x==='string'&&x.trim()))return false;
 if(q.kind==='ordering')return Array.isArray(q.answer)&&q.answer.length>=2&&q.answer.length<=q.options.length&&new Set(q.answer).size===q.answer.length&&q.answer.every(x=>q.options.includes(x));
 if(!q.pairs||typeof q.pairs!=='object'||Array.isArray(q.pairs))return false;
 const pairs=Object.entries(q.pairs);const base=pairs.length>=2&&pairs.length<=12&&pairs.every(([k,v])=>k.trim()&&!['__proto__','constructor','prototype'].includes(k)&&q.options.includes(v));
 if(!base)return false;
 if(!q.fieldOptions)return true;
 if(q.studyOnly!==true||typeof q.fieldOptions!=='object'||Array.isArray(q.fieldOptions)||Object.keys(q.fieldOptions).length!==pairs.length)return false;
 return pairs.every(([k,v])=>Object.hasOwn(q.fieldOptions,k)&&Array.isArray(q.fieldOptions[k])&&q.fieldOptions[k].length>=2&&q.fieldOptions[k].length<=12&&new Set(q.fieldOptions[k]).size===q.fieldOptions[k].length&&q.fieldOptions[k].every(o=>q.options.includes(o))&&q.fieldOptions[k].includes(v))&&q.options.every(o=>pairs.some(([k])=>q.fieldOptions[k].includes(o)))
}

function validResponse(q,a){
 if(a===null||a===undefined)return true;
 if(q.kind==='matching')return typeof a==='object'&&!Array.isArray(a)&&q.pairs&&Object.entries(a).every(([k,v])=>Object.prototype.hasOwnProperty.call(q.pairs,k)&&fieldChoices(q,k).includes(v));
 if(q.kind==='ordering'||Array.isArray(q.answer))return Array.isArray(a)&&a.length<=q.answer.length&&new Set(a).size===a.length&&a.every(x=>q.options.includes(x));
 return typeof a==='string'&&q.options.includes(a)
}
function complete(q,a){
 if(!validResponse(q,a)||a==null)return false;
 if(q.kind==='matching')return Object.keys(q.pairs).length>0&&Object.keys(q.pairs).every(k=>Object.prototype.hasOwnProperty.call(a,k));
 if(Array.isArray(q.answer))return Array.isArray(a)&&a.length===q.answer.length;
 return answered(a)
}
function correct(q,a){if(!complete(q,a))return false;
 if(q.kind==='ordering')return q.answer.every((v,i)=>a[i]===v);
 if(q.kind==='matching')return Object.entries(q.pairs).every(([k,v])=>a[k]===v);
const chosen=Array.isArray(a)?a:[a],expected=answerSet(q);return chosen.length===expected.length&&new Set(chosen).size===chosen.length&&chosen.every(x=>expected.includes(x))}
function answered(a){return Array.isArray(a)?a.length>0:a!==null&&typeof a==='object'?Object.keys(a).length>0:a!==undefined&&a!==null}
function quotas(n,weights){const domains=Object.entries(weights||{}),sum=domains.reduce((s,[,w])=>s+w,0);if(!domains.length||sum<=0)throw Error('Invalid blueprint');const result=domains.map(([domain,weight])=>({domain,weight,raw:n*weight/sum,needed:Math.floor(n*weight/sum)}));let remaining=n-result.reduce((s,x)=>s+x.needed,0);for(const x of [...result].sort((a,b)=>(b.raw-b.needed)-(a.raw-a.needed)))if(remaining>0){x.needed++;remaining--}return result}
function select(items,n,weights,random=Math.random){if(!Number.isInteger(n)||n<1||n>items.length)throw Error('Insufficient distinct questions');if(!weights)return shuffle(items,random).slice(0,n);
 const chosen=[];for(const x of quotas(n,weights))chosen.push(...shuffle(items.filter(q=>q.domain===x.domain),random).slice(0,x.needed));const used=new Set(chosen.map(q=>q.id));chosen.push(...shuffle(items.filter(q=>!used.has(q.id)),random).slice(0,n-chosen.length));return shuffle(chosen,random);
}
function selectStrict(items,n,weights,random=Math.random){if(!Number.isInteger(n)||n<1||n>items.length)throw Error('Insufficient distinct questions');if(new Set(items.map(q=>q.id)).size!==items.length)throw Error('Duplicate question identities');if(!weights)return shuffle(items,random).slice(0,n);const chosen=[];for(const x of quotas(n,weights)){const pool=items.filter(q=>q.domain===x.domain);if(pool.length<x.needed)throw Error('Insufficient domain '+x.domain+': '+pool.length+'/'+x.needed);chosen.push(...shuffle(pool,random).slice(0,x.needed));}return shuffle(chosen,random)}
function blueprint(items,n,weights){if(!weights)return null;const totals={};for(const q of items)totals[q.domain]=(totals[q.domain]||0)+1;return quotas(n,weights).map(({domain,weight,needed})=>({domain,weight,available:totals[domain]||0,needed}))}
function examPool(items){return items.filter(q=>q.studyOnly!==true)}
// A fixed-length practice form uses the provider's published duration. For CAT,
// a diagnostic within the published item range uses the full published time.
// Shorter CAT diagnostics are prorated against the minimum; no adaptive scoring.
function practiceSeconds(profile,n,allowance=1){const m=Number(profile.minutes),fixed=Number(profile.count),min=Number(profile.minCount);let seconds=90*n;if(m>0&&fixed>0)seconds=m*60*n/fixed;else if(profile.format==='adaptive'&&m>0&&min>0)seconds=m*60*Math.min(1,n/min);return Math.max(1,Math.round(seconds*allowance))}
function practiceLengths(profile,size,mode){if(!Number.isInteger(size)||size<1)return [];const cap=mode==='exam'&&profile.format==='adaptive'&&profile.maxCount?Math.min(size,profile.maxCount):size;return [...new Set([5,10,20,25,30,50,profile.count,profile.minCount,profile.maxCount,cap].filter(n=>Number.isInteger(n)&&n>0&&n<=cap))].sort((a,b)=>a-b)}
function formCapacity(items,n,weights){items=examPool(items);if(!Number.isInteger(n)||n<1)return null;if(!weights)return Math.floor(items.length/n);const rows=blueprint(items,n,weights).filter(x=>x.needed>0);return Math.min(Math.floor(items.length/n),...rows.map(x=>Math.floor(x.available/x.needed)))}
function grade(items,answers){const domains={};let totalCorrect=0,totalAnswered=0;for(const q of items){const d=domains[q.domain]??={n:0,k:0};d.n++;const ok=correct(q,answers[q.id]);d.k+=Number(ok);totalCorrect+=Number(ok);totalAnswered+=Number(complete(q,answers[q.id]))}return{correct:totalCorrect,total:items.length,answered:totalAnswered,score:items.length?Math.round(totalCorrect/items.length*1000)/10:0,domains}}
function caseForm(items,n,weights,random=Math.random){
const cases=items.filter(q=>q.caseId),ordinary=items.filter(q=>!q.caseId),groups=new Map();for(const q of cases){if(!groups.has(q.caseId))groups.set(q.caseId,[]);groups.get(q.caseId).push(q)}
const first=shuffle([...groups.values()],random).flat();if(!first.length||first.length>=n)throw Error('Invalid case section');
const remaining=Object.fromEntries(quotas(n,weights).map(x=>[x.domain,x.needed-first.filter(q=>q.domain===x.domain).length]));if(Object.values(remaining).some(x=>x<0))throw Error('Case quotas exceeded');
const rest=[];for(const [d,k] of Object.entries(remaining)){const pool=ordinary.filter(q=>q.domain===d);if(pool.length<k)throw Error('Insufficient domain '+d);rest.push(...shuffle(pool,random).slice(0,k))}
const result=first.concat(shuffle(rest,random));return {items:result,boundaries:[first.length,first.length+Math.ceil(rest.length/2),n]}
}
function sectionBounds(state){const bounds=state.boundaries||[state.items.length],index=state.section||0;return {start:index?bounds[index-1]:0,end:bounds[index],index,total:bounds.length}}
function startBreak(state,now,duration){const section=sectionBounds(state);if(section.index>=section.total-1||state.breakUntil||state.deadline<=now)return false;state.section=section.index+1;state.pos=section.end;state.breakUntil=now+duration;state.deadline+=duration;return true}
function endBreak(state,now){if(!state.breakUntil)return false;state.deadline-=Math.max(0,state.breakUntil-now);delete state.breakUntil;return true}
return{fieldChoices,examPool,practiceSeconds,practiceLengths,shuffle,answerSet,correct,answered,structured,validStructuredQuestion,validResponse,complete,select,selectStrict,blueprint,formCapacity,grade,caseForm,sectionBounds,startBreak,endBreak};
});
