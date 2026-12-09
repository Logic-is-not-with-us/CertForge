'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),he=require('he');
const source='prof-rizwan/cissp',revision='7010ef9191da272e05ecacd50d7e19272f0500ec',author='Rizwan Virani',license='CC-BY-NC-SA-4.0',notice='docs/licenses/rizwan-cissp-v36a-CC-BY-NC-SA-4.0.txt';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n'),norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),sig=o=>JSON.stringify(o.map(norm).sort()),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const plain=s=>he.decode(s.replace(/<br\s*\/?>/gi,'\n\n').replace(/<span\b[^>]*>/gi,'\n').replace(/<\/span>/gi,'\n').replace(/<\/?(?:b|strong|em|i|code)\b[^>]*>/gi,'')).replace(/\n{3,}/g,'\n\n').trim();
assert.equal(plain('<strong>Correct</strong><br><span class="qd"><b>Wrong</b>: &amp;</span>'),'Correct\n\nWrong: &');
const domains=['Security and Risk Management','Asset Security','Security Architecture and Engineering','Communication and Network Security','Identity and Access Management (IAM)','Security Assessment and Testing','Security Operations','Software Development Security'];
const box={window:{}},html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box,{filename:m[1]});
const {CATALOG:c,BANKS:b}=box.window,profile=c.find(x=>x.id==='cissp'),all=Object.values(b).flat(),baseline=all.length,seen=new Set(all.map(q=>norm(q.question))),opts=new Set(b.cissp.filter(q=>Array.isArray(q.options)).map(q=>sig(q.options))),ids=new Set(all.map(q=>q.id));
assert.equal(c.length,74);assert.equal(Object.keys(b).length,74);assert(baseline>=29259);assert(profile);assert(fs.readFileSync(notice,'utf8').includes('practice question banks, flashcards, and lab scenarios, is licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License'));
const paths=['imports/staging/V36A/cissp-1.json','imports/staging/V36A/cissp-2.json'],stages=paths.map(read),rawIds=new Set(),exclusions=[],files=[],tracks=[],assets=[],sourceIds=new Set();
assert(stages.every(s=>s.source===source&&s.revision===revision));
for(const pack of stages.flatMap(s=>s.packs)){
 const d=pack.domain;assert(Number.isInteger(d)&&d>=1&&d<=8&&!sourceIds.has(d));sourceIds.add(d);assert.equal(pack.path,'assets/js/content/quiz'+d+'.js');assert(/^[a-f0-9]{40}$/.test(pack.sourceBlob));assert.equal(pack.rows.length,100);
 const url='https://github.com/'+source+'/blob/'+revision+'/'+pack.path,items=[],report={domain:d,raw:100,accepted:0,excluded:0,difficulty:{},objectiveCounts:{}};
 assets.push({path:pack.path,sourceBlob:pack.sourceBlob,raw:100});
 for(const q of pack.rows){
  assert(typeof q.id==='string'&&q.id.startsWith('D'+d+'-')&&!rawIds.has(q.id));rawIds.add(q.id);
  assert(q.domain===d&&typeof q.obj==='string'&&q.obj.startsWith(d+'.')&&['easy','medium','hard'].includes(q.diff));
  assert(typeof q.q==='string'&&q.q.trim().length>10&&typeof q.explain==='string'&&q.explain.trim().length>20);
  assert(Array.isArray(q.options)&&q.options.length===4&&q.options.every(o=>typeof o==='string'&&o.trim())&&new Set(q.options.map(norm)).size===4&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
  const question=he.decode(q.q).trim(),options=q.options.map(o=>he.decode(o).trim()),answer=options[q.answer],explanation=plain(q.explain);
  assert(explanation.length>20&&options.includes(answer));
  const reject=reason=>{report.excluded++;exclusions.push({sourceId:q.id,domain:d,reason,sourceURL:url});};
  if(seen.has(norm(question))){reject('duplicate normalized stem');continue;}
  if(opts.has(sig(options))){reject('duplicate option set within CISSP');continue;}
  const id='cissp-ext-v36a-rizwan-'+q.id.toLowerCase();assert(!ids.has(id));
  const shift=parseInt(hash(q.id).slice(0,8),16)%options.length,rotated=options.slice(shift).concat(options.slice(0,shift));
  items.push({id,domain:domains[d-1],question,options:rotated,answer,explanation,sourceAuthor:author,sourceId:q.id,sourceRevision:revision,sourceURL:url,sourceLicense:license,sourceLicenseURL:'https://github.com/Logic-is-not-with-us/CertForge/blob/main/'+notice,sourceChanges:'Converted static source to JSON; plain-text rationale with original distractor analysis; deterministic option rotation; deduplication.',sourceObjective:q.obj,sourceDifficulty:q.diff,sourceVersion:'2026 source; eight-domain CISSP outline; not independently version-mapped',origin:'licensed practice draft',reviewStatus:'external-unreviewed',studyOnly:true,versionStatus:'Study only: source objective and difficulty labels retained; independent technical, version and difficulty review pending.',references:[url,profile.source]});
  seen.add(norm(question));opts.add(sig(options));ids.add(id);report.accepted++;report.difficulty[q.diff]=(report.difficulty[q.diff]||0)+1;report.objectiveCounts[q.obj]=(report.objectiveCounts[q.obj]||0)+1;
 }
 assert.equal(report.raw,report.accepted+report.excluded);tracks.push(report);
 for(let i=0;i<items.length;i+=80){const name='questions-licensed-v36a-cissp-d'+d+'-'+(i/80+1)+'.js';files.push(name);fs.writeFileSync(name,'/* Rizwan Virani; adapted question content CC BY-NC-SA 4.0. See '+notice+'. */\n(function(){const packs='+JSON.stringify({cissp:items.slice(i,i+80)})+';const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g," ");const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n');}
}
assert.equal(rawIds.size,800);assert.equal(sourceIds.size,8);const staged=tracks.reduce((n,t)=>n+t.accepted,0);assert(staged>0);assert.equal(staged+exclusions.length,800);
const manifest={batch:'V36A',baseline,staged,raw:800,source,revision,credit:author,license,notice,files,tracks,assets,staging:paths.map(path=>({path,sha256:hash(fs.readFileSync(path))})),excluded:exclusions.length,activation:'Study-only; no CAT replica, official scoring or independent calibration claim'};
write('imports/V36A-MANIFEST.json',manifest);write('imports/review/V36A-EXCLUSIONS.json',exclusions);
const reg=read('imports/BULK-REGISTRY.json');assert(!reg.batches.some(x=>x.id==='V36A'));reg.batches.push({id:'V36A',manifest:'imports/V36A-MANIFEST.json',staged,files});write('imports/BULK-REGISTRY.json',reg);
const anchor='<script src="labs.js?v=27b">';assert.equal(html.split(anchor).length,2);fs.writeFileSync('index.html',html.replace(anchor,files.map(f=>'<script src="'+f+'?v=36a"></script>').join('')+anchor));
fs.appendFileSync('docs/SOURCES.md','\n## V36A CISSP licensed curriculum\n\n'+staged+' distinct screened study-only questions from Rizwan Virani (CC BY-NC-SA 4.0). All 800 source records were extracted without executing upstream JavaScript from pinned revision '+revision+'. Original answer keys, objective IDs, difficulty tags and explanations retained; HTML rationale converted to plain text, options rotated, duplicates excluded. Source JSON and source blob identities preserved under imports/staging/V36A. No CAT replica or official passing-score claim. See imports/V36A-MANIFEST.json.\n');
console.log('V36A_RECONCILIATION',JSON.stringify({baseline,staged,raw:800,excluded:exclusions.length,tracks}));
