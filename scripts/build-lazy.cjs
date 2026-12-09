'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||path.join(root,'.build','lazy'));
if(out===root||!out.startsWith(root+path.sep+'.build'+path.sep))throw Error('Output must be inside .build/');
const read=name=>fs.readFileSync(path.join(root,name),'utf8'),html=read('index.html');
const tags=[...html.matchAll(/<script src="(questions[^"?]*\.js)(?:\?[^"]*)?"><\/script>/g)];
assert(tags.length&&tags[0][1]==='questions.js','Base bank missing or out of order');
const box={window:{}};vm.runInNewContext(read('catalog.js'),box,{filename:'catalog.js'});
for(const [,name] of tags){assert(/^questions[a-zA-Z0-9.-]*\.js$/.test(name),'Unsafe source path');vm.runInNewContext(read(name),box,{filename:name})}
const {CATALOG,BANKS}=box.window,metadata={},files={},ids=new Set();
fs.mkdirSync(path.join(out,'banks'),{recursive:true});
const profiles=new Map(CATALOG.map(c=>[c.id,c]));
for(const id of Object.keys(BANKS)){const c=profiles.get(id);
 assert(c&&/^[a-z0-9-]+$/.test(c.id)&&Array.isArray(BANKS[c.id]),'Invalid bank '+id);
 const rows=BANKS[c.id],body=JSON.stringify(rows),digest=crypto.createHash('sha256').update(body).digest('hex').slice(0,16),file='banks/'+c.id+'.'+digest+'.json';
 metadata[c.id]=rows.map(q=>{assert(!ids.has(q.id),'Duplicate '+q.id);ids.add(q.id);return {id:q.id,domain:q.domain,...(q.studyOnly===true?{studyOnly:true}:{})}});
 files[c.id]=file;fs.writeFileSync(path.join(out,file),body);
}
assert.equal(Object.keys(BANKS).length,CATALOG.length);
for(const name of ['catalog.js','engine.js','app-v2.js','styles-v2.css','labs.js','pwa.js','sw.js','manifest.webmanifest','bank-loader.js'])fs.copyFileSync(path.join(root,name),path.join(out,name));
fs.cpSync(path.join(root,'icons'),path.join(out,'icons'),{recursive:true});
// Retain source acknowledgements and license notices in the distributable artifact.
fs.mkdirSync(path.join(out,'docs'),{recursive:true});fs.cpSync(path.join(root,'docs','licenses'),path.join(out,'docs','licenses'),{recursive:true});fs.copyFileSync(path.join(root,'docs','SOURCES.md'),path.join(out,'docs','SOURCES.md'));if(fs.existsSync(path.join(root,'docs','source-data')))fs.cpSync(path.join(root,'docs','source-data'),path.join(out,'docs','source-data'),{recursive:true});
const payload='window.BANKS='+JSON.stringify(metadata)+';window.CF_BANK_FILES='+JSON.stringify(files)+';\n',version=crypto.createHash('sha256').update(payload).digest('hex').slice(0,16);
const manifestName='bank-manifest.'+version+'.json';fs.writeFileSync(path.join(out,'bank-index.js'),payload);fs.writeFileSync(path.join(out,manifestName),JSON.stringify({version:1,files:Object.values(files)}));
const first=tags[0][0];let generated=html.replace(first,'<script src="bank-index.js?v='+version+'"></script><script src="bank-loader.js?v=1"></script>');
for(const [tag] of tags.slice(1))generated=generated.replace(tag,'');
for(const name of ['catalog.js','engine.js','app-v2.js','styles-v2.css','labs.js','pwa.js','bank-loader.js']){const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex').slice(0,16);generated=generated.replace(name+generated.slice(generated.indexOf(name)+name.length).match(/^\?[^\"]*/)?.[0],name+'?v='+hash)}
generated=generated.replace('</head>','<link rel="certforge-bank-manifest" href="'+manifestName+'">\n</head>');
assert(!/<script src="questions/.test(generated),'Unexpected eager script');
fs.writeFileSync(path.join(out,'index.html'),generated);
const before=tags.reduce((n,[,file])=>n+fs.statSync(path.join(root,file)).size,0);
console.log('LAZY_BUILD '+JSON.stringify({tracks:CATALOG.length,questions:ids.size,sourceScripts:tags.length,eagerQuestionBytes:before,lazyIndexBytes:Buffer.byteLength(payload),largestBankBytes:Math.max(...Object.values(files).map(f=>fs.statSync(path.join(out,f)).size)),initialBankRequests:0,output:out}));
