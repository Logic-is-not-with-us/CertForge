(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CFEngine=api})(typeof window==='object'?window:globalThis,function(){
'use strict';
function shuffle(input,random=Math.random){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function answerSet(q){return Array.isArray(q.answer)?q.answer:[q.answer]}
function correct(q,a){if(a===undefined||a===null)return false;const chosen=Array.isArray(a)?a:[a],expected=answerSet(q);return chosen.length===expected.length&&new Set(chosen).size===chosen.length&&chosen.every(x=>expected.includes(x))}
function answered(a){return Array.isArray(a)?a.length>0:a!==undefined&&a!==null}
function quotas(n,weights){const domains=Object.entries(weights||{}),sum=domains.reduce((s,[,w])=>s+w,0);if(!domains.length||sum<=0)throw Error('Invalid blueprint');const result=domains.map(([domain,weight])=>({domain,weight,raw:n*weight/sum,needed:Math.floor(n*weight/sum)}));let remaining=n-result.reduce((s,x)=>s+x.needed,0);for(const x of [...result].sort((a,b)=>(b.raw-b.needed)-(a.raw-a.needed)))if(remaining>0){x.needed++;remaining--}return result}
function select(items,n,weights,random=Math.random){if(!Number.isInteger(n)||n<1||n>items.length)throw Error('Insufficient distinct questions');if(!weights)return shuffle(items,random).slice(0,n);
 const chosen=[];for(const x of quotas(n,weights))chosen.push(...shuffle(items.filter(q=>q.domain===x.domain),random).slice(0,x.needed));const used=new Set(chosen.map(q=>q.id));chosen.push(...shuffle(items.filter(q=>!used.has(q.id)),random).slice(0,n-chosen.length));return shuffle(chosen,random);
}
function blueprint(items,n,weights){if(!weights)return null;const totals={};for(const q of items)totals[q.domain]=(totals[q.domain]||0)+1;return quotas(n,weights).map(({domain,weight,needed})=>({domain,weight,available:totals[domain]||0,needed}))}
function grade(items,answers){const domains={};let totalCorrect=0,totalAnswered=0;for(const q of items){const d=domains[q.domain]??={n:0,k:0};d.n++;const ok=correct(q,answers[q.id]);d.k+=Number(ok);totalCorrect+=Number(ok);totalAnswered+=Number(answered(answers[q.id]))}return{correct:totalCorrect,total:items.length,answered:totalAnswered,score:items.length?Math.round(totalCorrect/items.length*1000)/10:0,domains}}
return{shuffle,answerSet,correct,answered,select,blueprint,grade};
});
