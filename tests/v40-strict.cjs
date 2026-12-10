'use strict';
const assert=require('node:assert/strict'),E=require('../engine.js');
const pool=[...Array.from({length:8},(_,i)=>({id:'a'+i,domain:'A'})),...Array.from({length:4},(_,i)=>({id:'b'+i,domain:'B'})),{id:'other',domain:'other'}],w={A:60,B:40};
for(let i=0;i<100;i++){const rows=E.selectStrict(pool,10,w);assert.equal(rows.length,10);assert.equal(new Set(rows.map(q=>q.id)).size,10);assert.equal(rows.filter(q=>q.domain==='A').length,6);assert.equal(rows.filter(q=>q.domain==='B').length,4);}
const shortage=pool.filter(q=>q.id!=='b0');assert.throws(()=>E.selectStrict(shortage,10,w),/Insufficient domain B/);assert.equal(E.select(shortage,10,w).length,10);assert.throws(()=>E.selectStrict([pool[0],pool[0]],2,null),/Duplicate question identities/);assert.throws(()=>E.selectStrict(pool,0,w),/Insufficient distinct questions/);assert.equal(E.selectStrict(pool,3,null).length,3);
console.log('PASS V40 strict blueprint quota, shortage, identity and diagnostic fallback tests');
