'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),get=p=>fs.readFileSync(path.join(root,p),'utf8');
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const licenses=new Set(['MIT','CC-BY-4.0','CC-BY-SA-4.0','CC-BY-NC-4.0','CC-BY-NC-SA-4.0']);
function validateSource(q,id){assert(q.id.startsWith(id+'-')&&q.domain&&q.question&&q.explanation&&q.sourceAuthor&&q.sourceId&&q.sourceRevision&&licenses.has(q.sourceLicense)&&q.reviewStatus==='external-unreviewed'&&q.origin==='licensed practice draft','invalid provenance '+q.id);
const E=require('../engine.js');if(E.structured(q)){assert(E.validStructuredQuestion(q),'invalid structured source item '+q.id);assert(E.correct(q,q.kind==='matching'?q.pairs:q.answer),'invalid structured source key '+q.id);if(q.kind==='ordering')assert.equal(q.answer.length,q.options.length,'incomplete source ordering '+q.id);}else{assert(Array.isArray(q.options)&&q.options.length>=3&&q.options.length<=8&&new Set(q.options).size===q.options.length&&q.options.every(x=>typeof x==='string'&&x.trim()),'invalid options '+q.id);
const answers=Array.isArray(q.answer)?q.answer:[q.answer];assert(answers.length>0&&answers.length<q.options.length&&new Set(answers).size===answers.length&&answers.every(x=>q.options.includes(x)),'invalid answer '+q.id);}
assert((/^https:\/\/github\.com\//.test(q.sourceURL)||(q.sourceLicense==='CC-BY-NC-4.0'&&/^https:\/\/passpup\.com\/exams\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(q.sourceURL)))&&/^https:\/\/github\.com\//.test(q.sourceLicenseURL),'invalid source URL '+q.id);
const licenseFile=q.sourceLicenseURL.split('/blob/main/')[1];assert(licenseFile&&/^docs\/licenses\/[\w.-]+\.txt$/.test(licenseFile)&&fs.existsSync(path.join(root,licenseFile)),'missing license notice '+q.id);
if(['CC-BY-4.0','CC-BY-SA-4.0','CC-BY-NC-4.0','CC-BY-NC-SA-4.0'].includes(q.sourceLicense))assert(q.sourceChanges,'missing adaptation statement '+q.id);}
function reconcile(box,registry){assert.equal(Object.values(box.window.BANKS).flat().length,registry.baseline,'bulk baseline');const seen=new Set(),summary={staged:0,accepted:0,exactDuplicates:0,byTrack:{},batches:[]};
for(const batch of registry.batches){const stat={id:batch.id,staged:0,accepted:0,exactDuplicates:0,byTrack:{},duplicates:[]};const m=JSON.parse(get(batch.manifest));assert.equal(m.staged,batch.staged);assert.deepEqual(m.files,batch.files);
for(const file of batch.files){assert(/^questions-licensed-v[\w-]+\.js$/.test(file)&&!seen.has(file),'invalid or repeated pack');seen.add(file);
const source=get(file),match=source.match(/const packs=([\s\S]*?);const normalize=/);assert(match,file+' missing pack');const pack=JSON.parse(match[1]);
const previous=Object.values(box.window.BANKS).flat(),stems=new Set(previous.map(q=>norm(q.question))),ids=new Set(previous.map(q=>q.id));let expected=0;
for(const [id,items] of Object.entries(pack)){assert(box.window.BANKS[id],id+' unknown track');for(const q of items){stat.staged++;validateSource(q,id);assert(!ids.has(q.id),'duplicate incoming ID '+q.id);ids.add(q.id);const key=norm(q.question);if(stems.has(key)){stat.exactDuplicates++;stat.duplicates.push(q.id);continue;}stems.add(key);expected++;stat.byTrack[id]=(stat.byTrack[id]||0)+1;summary.byTrack[id]=(summary.byTrack[id]||0)+1;}}
vm.runInNewContext(source,box,{filename:file});assert.equal(Object.values(box.window.BANKS).flat().length,previous.length+expected,file+' activation mismatch');stat.accepted+=expected;}
assert.equal(stat.staged,batch.staged);assert.equal(stat.accepted+stat.exactDuplicates,stat.staged);summary.staged+=stat.staged;summary.accepted+=stat.accepted;summary.exactDuplicates+=stat.exactDuplicates;summary.batches.push(stat);}
return summary;}
module.exports={reconcile,validateSource};
