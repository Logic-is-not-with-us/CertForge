'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),input=path.resolve(process.argv[2]),get=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' '),sig=q=>q.options.map(norm).sort().join('\0');
const report=JSON.parse(fs.readFileSync(path.join(input,'report.json'),'utf8'));
assert.equal(report.source.repo,'mchittineni/certops');assert.equal(report.source.revision,'7dbbcd0ee318799a6454ee2ba5d2dcf2f0257522');
assert.equal(report.source.license,'CC-BY-SA-4.0');assert.equal(report.activation,'quarantine only; zero automatically activated');
const box={window:{}};let html=get('index.html');
for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(get(m[1]),box);
const b=box.window.BANKS,active=Object.values(b).flat(),seen=new Set(active.map(q=>norm(q.question))),ids=new Set(active.map(q=>q.id));
const licensePath='docs/licenses/certops-CC-BY-SA-4.0.txt',license=get(licensePath);assert(license.includes('CC BY-SA 4.0'));
const groups=['awsdevops','awsassoc','awssec','az104','az400','az900','gcpeng','gcpca','cka','ckad','cks'];
const hosts={aws:['docs.aws.amazon.com','aws.amazon.com'],az:['learn.microsoft.com','azure.microsoft.com','docs.microsoft.com'],gcp:['cloud.google.com','docs.cloud.google.com'],k8s:['kubernetes.io','k8s.io','helm.sh','etcd.io','github.com']};
const batch='V15A',files=[],tracks=[],all=[];
for(const track of groups){
 const j=JSON.parse(fs.readFileSync(path.join(input,track+'.json'),'utf8'));assert.equal(j.activation,'quarantine only');
 assert.equal(j.source.revision,report.source.revision);
 const choices=new Set(b[track].filter(q=>Array.isArray(q.options)&&q.options.length>=3).map(sig)),items=[],counts={raw:j.items.length,existing:0,duplicate_options:0,weak:0,invalid_reference:0,accepted:0};
 const vendor=track.startsWith('aws')?'aws':track.startsWith('az')?'az':track.startsWith('gcp')?'gcp':'k8s';
 for(const q of j.items){
  assert(q.id.startsWith(track+'-ext-certops-')&&q.sourceLicense==='CC-BY-SA-4.0'&&q.reviewStatus==='external-unreviewed'&&q.origin==='licensed practice draft');
  const key=norm(q.question),s=sig(q);
  if(seen.has(key)||ids.has(q.id)){counts.existing++;continue}
  if(choices.has(s)){counts.duplicate_options++;continue}
  if(q.question.length<45||q.explanation.length<50||/refer to (?:the )?(?:exhibit|diagram|figure)|shown in the (?:exhibit|diagram|figure)|\b(?:correct answer is [A-D]\.?\s*$|option [A-D] is correct\.?\s*$)/i.test(q.question+'\n'+q.explanation)){counts.weak++;continue}
  let ref;try{ref=new URL(q.references[0])}catch{}if(!ref||ref.protocol!=='https:'||!hosts[vendor].includes(ref.hostname)){counts.invalid_reference++;continue}
  if(vendor==='k8s'&&ref.hostname==='github.com'&&!/^\/(?:kubernetes|kubernetes-sigs|etcd-io|helm|cilium|projectcalico|falco|aquasecurity|open-policy-agent|kyverno)\//.test(ref.pathname)){counts.invalid_reference++;continue}
  choices.add(s);ids.add(q.id);seen.add(key);
  const item={...q,studyOnly:true,sourceLicenseURL:'https://github.com/Logic-is-not-with-us/CertForge/blob/main/'+licensePath,versionStatus:'Study only: source answer, version and technical accuracy not independently reviewed; excluded from timed mock exams',references:[q.sourceURL,...q.references]};
  items.push(item);counts.accepted++;
 }
 assert.equal(counts.raw,counts.existing+counts.duplicate_options+counts.weak+counts.invalid_reference+counts.accepted);tracks.push({track,...counts});all.push(...items);
 for(let i=0;i<items.length;i+=100){
  const file='questions-licensed-v15a-'+track+'-'+(i/100+1)+'.js';files.push(file);
  write(file,'/* CertOps supplemental study drafts, Manideep Chittineni and contributors, CC BY-SA 4.0. See '+licensePath+'. */\n(function(){const packs='+JSON.stringify({[track]:items.slice(i,i+100)})+";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n");
 }
}
const staged=all.length;console.log('SCREENED_TOTAL '+staged);assert(staged>=2000,'Minimum supplemental acquisition not reached: '+staged);
const manifest='imports/V15A-MANIFEST.json',m={version:'15a',source:report.source.repo,revision:report.source.revision,license:report.source.license,staged,files,tracks,activation:'Supplemental study only. No timed mock exam or capacity credit. Independent technical and version review pending.',excludedSourceTracks:['az305 (already imported)','ccsp (source filler and version problems)'],sourceScreenTotals:report.totals};
write(manifest,JSON.stringify(m,null,2)+'\n');
const registry=JSON.parse(get('imports/BULK-REGISTRY.json'));assert(!registry.batches.some(x=>x.id===batch));registry.batches.push({id:batch,manifest,staged,files});write('imports/BULK-REGISTRY.json',JSON.stringify(registry,null,2)+'\n');
const anchor='<script src="labs.js?v=11">';assert(html.includes(anchor));write('index.html',html.replace(anchor,files.map(f=>'<script src="'+f+'?v=15a"></script>').join('')+anchor));
fs.appendFileSync(path.join(root,'docs/SOURCES.md'),'\n## V15A supplemental study collection\n\n'+staged+' screened CertOps licensed practice drafts from pinned revision '+m.revision+'. Supplemental study only; not eligible for timed mock exams or weighted capacity. Repeated options, existing items, weak/missing text and non-provider reference hosts screened; no item-level technical review claimed. CC BY-SA 4.0 attribution and adaptation notices preserved. CCSP excluded. See '+manifest+'.\n');
console.log('V15A_SUPPLEMENTAL '+JSON.stringify(m));
