(function(){
'use strict';
const pending=new Map(),loaded=new Set(),files=window.CF_BANK_FILES,bank=window.BANKS;
window.CFLoadBank=function(id){
 if(!Object.prototype.hasOwnProperty.call(files,id))return Promise.reject(Error('Unknown certification'));
 if(loaded.has(id))return Promise.resolve(bank[id]);
 if(pending.has(id))return pending.get(id);
 const index=bank[id],url=new URL(files[id],document.baseURI);
 const promise=(async()=>{
  const response=await fetch(url);if(!response.ok)throw Error('Question bank unavailable');
  const bytes=await response.arrayBuffer(),expected=files[id].match(/\.([a-f0-9]{16})\.json$/)?.[1];
  if(!expected)throw Error('Invalid question bank filename');
  if(globalThis.crypto?.subtle){const digest=await crypto.subtle.digest('SHA-256',bytes),actual=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('').slice(0,16);if(actual!==expected)throw Error('Question bank integrity check failed')}
  const rows=JSON.parse(new TextDecoder().decode(bytes));
  if(!Array.isArray(rows)||rows.length!==index.length||rows.some((q,i)=>!q||q.id!==index[i].id||q.domain!==index[i].domain||!!q.studyOnly!==!!index[i].studyOnly||typeof q.question!=='string'||!Array.isArray(q.options)))throw Error('Question bank does not match the library index');
  bank[id]=rows;loaded.add(id);return rows;
 })().finally(()=>pending.delete(id));
 pending.set(id,promise);return promise;
};
})();
