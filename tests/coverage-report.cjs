'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),E=require('../engine.js');
const root=path.join(__dirname,'..'),get=n=>fs.readFileSync(path.join(root,n),'utf8'),html=get('index.html'),box={window:{}};
for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]*"/g)){if(m[1]==='catalog.js'||m[1]==='labs.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(get(m[1]),box,{filename:m[1]});}
const {CATALOG:c,BANKS:b,LABS:l}=box.window;const items=Object.values(b).flat();
const rows=c.map(p=>({id:p.id,name:p.name,items:b[p.id].length,examEligible:E.examPool(b[p.id]).length,studyOnly:b[p.id].filter(q=>q.studyOnly===true).length,external:b[p.id].filter(q=>q.origin==='licensed practice draft').length,configuredLength:p.count,forms:p.count&&!['adaptive','lab'].includes(p.format)?Math.min(p.id==='pmp'?1:Infinity,E.formCapacity(b[p.id],p.count,p.weights)):null,labs:l?.[p.id]?.length||0}));
const fidelity=require('./fidelity-audit.cjs').audit(c,b,l,JSON.parse(get('imports/FIDELITY-TARGETS.json')));
console.log(JSON.stringify({fidelity,total:items.length,examEligible:E.examPool(items).length,studyOnly:items.filter(q=>q.studyOnly===true).length,internal:items.filter(q=>q.origin==='original draft').length,external:items.filter(q=>q.origin==='licensed practice draft').length,tracks:rows.length,fullLength:rows.filter(r=>r.forms>0).length,rows},null,2));
