'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),plan=JSON.parse(fs.readFileSync(path.join(root,'imports/BULK-SOURCE-SCREEN.json'),'utf8'));
const norm=s=>String(s??'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const signature=options=>options.map(norm).sort().join('\u0000');
// Deliberately parse the supported literal grammar without executing upstream code.
// Strings are consumed before keys and trailing commas; unrecognized syntax fails JSON.parse.
function parsePack(source){
 const m=source.match(/^\s*export const ([A-Za-z0-9_]+)\s*=\s*(\[[\s\S]*\]);\s*export default \1;\s*$/);
 if(!m)throw Error('Unsupported pack wrapper');
 const data=m[2].replace(/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|[A-Za-z_$][\w$]*(?=\s*:)|,(?=\s*[}\]])/g,t=>{
   if(t[0]==='"')return t;
   if(t[0]==="'"){const content=t.slice(1,-1);if(/\\(?!['\\])/.test(content))throw Error('Unsupported single quoted escape');return JSON.stringify(content.replace(/\\'/g,"'").replace(/\\\\/g,"\\"))}
   return t===','?'':JSON.stringify(t)
 });
 const parsed=JSON.parse(data);if(!Array.isArray(parsed))throw Error('Non-array pack');return parsed;
}
// Derived from the pinned CertOps generator-signals documentation. These are
// conservative triage rules, not a correctness or psychometric guarantee.
const filler=[/is evaluating .+ practices specifically regarding/i,/Operational Strategy \(Part \d+\)/i,/^Deploy native automation for /im,/^Implementing declarative automation and native policy guardrails/im,/best addresses requirement #\d+/i,/Comprehensive .*explanation for .*topic #\d+/i,/Optimal recommended solution/i,/^Option [A-F]:/m,/requirement #\d+/i];
function screen(q,sourceTrack){
 if(!q||q.certId!==sourceTrack||!q.id||!q.domainName||!['single','multiple','multi'].includes(q.type)||!q.question?.trim()||!q.explanation?.trim()||!q.referenceUrl?.startsWith('https://'))return {reason:'invalid_or_unsupported'};
 const question=[q.scenario,q.question].filter(Boolean).join('\n\n'),options=q.options?.map(o=>o.text),answers=q.correctAnswers?.map(k=>q.options?.find(o=>o.id===k)?.text);
 if(!options||options.length<3||options.length>8||options.some(o=>typeof o!=='string'||!o.trim())||new Set(options.map(norm)).size!==options.length||!answers?.length||answers.length>=options.length||answers.some(a=>!options.includes(a))||new Set(answers).size!==answers.length||(q.type==='single'&&answers.length!==1))return {reason:'invalid_or_unsupported'};
 if(filler.some(re=>re.test([q.title,question,q.explanation,...options].join('\n'))))return {reason:'template_filler'};
 return {question,options,answers,signature:signature(options)};
}
function selftest(){
 const literal='export const EXAMPLE = [{id:"a",options:[{id:\'A\',text:"A, {literal}"}],},];\nexport default EXAMPLE;';
 assert.equal(parsePack(literal)[0].options[0].text,'A, {literal}');
 assert.throws(()=>parsePack('export const BAD = [process.exit()]; export default BAD;'));
 const q={id:'x',certId:'t',domainName:'D',type:'single',question:'Which action?',scenario:'A company needs a control.',options:[{id:'A',text:'Correct'},{id:'B',text:'Wrong 1'},{id:'C',text:'Wrong 2'}],correctAnswers:['A'],explanation:'A control exists.',referenceUrl:'https://example.com/'};
 assert.equal(screen(q,'t').answers[0],'Correct');
 assert.equal(screen({...q,question:'What best addresses requirement #4?'},'t').reason,'template_filler');
 assert.equal(screen({...q,correctAnswers:['Z']},'t').reason,'invalid_or_unsupported');
 assert.equal(signature(['One','two']),signature([' TWO ','one']));
 console.log('BULK_SOURCE_SCREEN_SELFTEST PASS');
}
function activeBanks(){
 const box={window:{}},html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]*"/g)){
  if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(path.join(root,m[1]),'utf8'),box,{filename:m[1]});
 }
 return box.window.BANKS;
}
function main(sourceDir,out){
 const lic=fs.readFileSync(path.join(sourceDir,plan.source.licensePath),'utf8');
 if(!lic.includes('CC BY-SA 4.0')||!lic.includes('questions, scenarios, answer options, explanations'))throw Error('Content license missing');
 const active=activeBanks(),activeStems=new Set(Object.values(active).flat().map(q=>norm(q.question))),activeIds=new Set(Object.values(active).flat().map(q=>q.id));
 const rows=[],globalStems=new Set(),globalIds=new Set();
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'LICENSE-CONTENT.txt'),lic);
 for(const [sourceTrack,track] of Object.entries(plan.tracks)){
  assert(Array.isArray(active[track]),'Unknown CertForge track '+track);
  const dir=path.join(sourceDir,'src/data/certs',sourceTrack,'questions');
  const names=fs.readdirSync(dir).filter(x=>/^pack-\d+\.js$/.test(x)).sort((a,b)=>Number(a.match(/\d+/)[0])-Number(b.match(/\d+/)[0]));
  const stats={sourceTrack,track,raw:0,invalid_or_unsupported:0,template_filler:0,existing:0,duplicate_stem_or_id:0,repeated_option_set:0,quarantined:0,reviewNotes:plan.reviewNotes?.[sourceTrack]??'Upstream bank has documented repetition or version gaps; independent technical review required.'};
  const seenOptions=new Set(),candidates=[];
  for(const name of names){
   const rel='src/data/certs/'+sourceTrack+'/questions/'+name,records=parsePack(fs.readFileSync(path.join(dir,name),'utf8'));
   for(const q of records){
    stats.raw++;const s=screen(q,sourceTrack);if(s.reason){stats[s.reason]++;continue}
    const id=track+'-ext-certops-'+q.id,key=norm(s.question);
    if(activeIds.has(id)||activeStems.has(key)){stats.existing++;seenOptions.add(s.signature);continue}
    if(globalIds.has(id)||globalStems.has(key)){stats.duplicate_stem_or_id++;continue}
    if(seenOptions.has(s.signature)){stats.repeated_option_set++;continue}
    seenOptions.add(s.signature);globalIds.add(id);globalStems.add(key);
    candidates.push({id,sourceId:q.id,domain:q.domainName,question:s.question,options:s.options,answer:s.answers.length===1?s.answers[0]:s.answers,explanation:q.explanation,origin:'licensed practice draft',reviewStatus:'external-unreviewed',sourceAuthor:plan.source.author,sourceURL:'https://github.com/'+plan.source.repo+'/blob/'+plan.source.revision+'/'+rel,sourceRevision:plan.source.revision,sourceLicense:plan.source.license,sourceLicenseURL:'https://github.com/'+plan.source.repo+'/blob/'+plan.source.revision+'/'+plan.source.licensePath,sourceChanges:'Normalized static data into CertForge candidate schema; adapted content remains CC BY-SA 4.0.',references:[q.referenceUrl,'https://creativecommons.org/licenses/by-sa/4.0/'],versionStatus:'Quarantined: version and independent technical review required',sourceDifficulty:q.difficulty});
   }
  }
  stats.quarantined=candidates.length;
  assert.equal(stats.raw,stats.invalid_or_unsupported+stats.template_filler+stats.existing+stats.duplicate_stem_or_id+stats.repeated_option_set+stats.quarantined);
  fs.writeFileSync(path.join(out,track+'.json'),JSON.stringify({license:plan.source.license,activation:'quarantine only',source:plan.source,items:candidates},null,2)+'\n');rows.push(stats);
 }
 const keys=['raw','invalid_or_unsupported','template_filler','existing','duplicate_stem_or_id','repeated_option_set','quarantined'],totals=Object.fromEntries(keys.map(k=>[k,rows.reduce((n,r)=>n+r[k],0)]));
 const report={source:plan.source,activation:'quarantine only; zero automatically activated',totals,rows};fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');console.log('BULK_SOURCE_SCREEN '+JSON.stringify(report));
}
if(process.argv[2]==='--self-test')selftest();else{assert(process.argv[2]&&process.argv[3],'Usage: node scripts/bulk-source-screen.cjs SOURCE_DIR OUTPUT_DIR');selftest();main(path.resolve(process.argv[2]),path.resolve(process.argv[3]))}
