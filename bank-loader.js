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
  const rows=await response.json();
  if(!Array.isArray(rows)||rows.length!==index.length||rows.some((q,i)=>!q||q.id!==index[i].id||q.domain!==index[i].domain||!!q.studyOnly!==!!index[i].studyOnly||typeof q.question!=='string'||!Array.isArray(q.options)))throw Error('Question bank does not match the library index');
  bank[id]=rows;loaded.add(id);return rows;
 })().finally(()=>pending.delete(id));
 pending.set(id,promise);return promise;
};
})();
