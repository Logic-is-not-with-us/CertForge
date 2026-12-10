'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{validateSource}=require('../tests/bulk-acquisition.cjs');
const source='imports/authored/V40A-specialists.json',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n'),norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),sig=o=>JSON.stringify(o.map(norm).sort());
const html=fs.readFileSync('index.html','utf8'),box={window:{}};
for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box,{filename:m[1]});
const {BANKS:b,CATALOG:c}=box.window,all=Object.values(b).flat(),baseline=all.length,seen=new Set(all.map(q=>norm(q.question))),ids=new Set(all.map(q=>q.id)),optionSets=new Set(all.filter(q=>Array.isArray(q.options)).map(q=>sig(q.options))),files=[],tracks=[];
assert.equal(c.length,74);assert(baseline===36463);
const stagedData=read(source);assert.equal(stagedData.batch,'V40A');assert.deepEqual(Object.keys(stagedData.items).sort(),['cgrc','csslp','pfmp']);
for(const [track,items] of Object.entries(stagedData.items)){
 const profile=c.find(x=>x.id===track);assert(profile&&profile.weights);assert.equal(items.length,20);
 const domainCounts={},answerPositions=[0,0,0,0];
 for(const q of items){validateSource(q,track);assert(Object.hasOwn(profile.weights,q.domain));assert(!seen.has(norm(q.question))&&!ids.has(q.id)&&!optionSets.has(sig(q.options)),'Duplicate '+q.id);assert(q.question.length>=100&&q.explanation.length>=90);assert.equal(new Set(q.options.map(norm)).size,4);seen.add(norm(q.question));ids.add(q.id);optionSets.add(sig(q.options));domainCounts[q.domain]=(domainCounts[q.domain]||0)+1;answerPositions[q.options.indexOf(q.answer)]++;}
 assert(answerPositions.every(x=>x===5),'Unbalanced answer placement');assert.equal(Object.keys(domainCounts).length,Object.keys(profile.weights).length);
 const f='questions-original-v40a-'+track+'-1.js';files.push(f);fs.writeFileSync(f,'/* Original CertForge AI-assisted study drafts, not official exam items. */\n(function(){const packs='+JSON.stringify({[track]:items})+';const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g," ");const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n');
 tracks.push({track,baseline:b[track].length,accepted:items.length,domainCounts,answerPositions,officialWeights:profile.weights,source:profile.source});
}
const staged=tracks.reduce((a,t)=>a+t.accepted,0);assert.equal(staged,60);
const manifest='imports/V40A-MANIFEST.json';write(manifest,{batch:'V40A',baseline,staged,files,tracks,sourceFile:source,sourceSha256:crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),activation:'Study only: original AI-assisted decision scenarios; independent review and difficulty calibration pending.'});
const reg=read('imports/BULK-REGISTRY.json');assert(!reg.batches.some(x=>x.id==='V40A'));reg.batches.push({id:'V40A',manifest,staged,files});write('imports/BULK-REGISTRY.json',reg);
const anchor='<script src="labs.js?v=27b">';assert.equal(html.split(anchor).length,2);fs.writeFileSync('index.html',html.replace(anchor,files.map(f=>'<script src="'+f+'?v=39b"></script>').join('')+anchor));
fs.appendFileSync('docs/SOURCES.md','\n## V40A original specialist scenarios\n\n60 original AI-assisted study-only scenario questions, 20 each for PfMP, CSSLP and CGRC, covering every catalog domain. Balanced key positions; original scenarios, rationales and quantitative portfolio decisions, no confidential or recalled items. Public PMI, ISC2 and NIST references retained; independent review and difficulty calibration pending. See imports/V40A-MANIFEST.json.\n');
console.log('V40A_RECONCILED',JSON.stringify({baseline,staged,tracks}));
