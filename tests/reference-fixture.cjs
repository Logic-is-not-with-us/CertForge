'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
function referenceFixture(){
 const read=name=>fs.readFileSync(path.join(root,name),'utf8'),html=read('index.html'),tags=[...html.matchAll(/<script src="(questions[^"?]*\.js)(?:\?[^"]*)?"><\/script>/g)];
 assert(tags.length&&tags[0][1]==='questions.js');
 const context={window:{}};vm.runInNewContext(read('catalog.js'),context);
 let sourceBytes=0;
 for(const [,file] of tags){assert(/^questions[a-zA-Z0-9.-]*\.js$/.test(file));const script=read(file);sourceBytes+=Buffer.byteLength(script);vm.runInNewContext(script,context,{filename:file});}
 const banks=context.window.BANKS,ids=Object.keys(banks);assert.equal(ids.length,context.window.CATALOG.length);
 const hashes=Object.fromEntries(ids.map(id=>[id,crypto.createHash('sha256').update(JSON.stringify(banks[id])).digest('hex')]));
 const js=Buffer.from('window.BANKS='+JSON.stringify(banks)+';\n');
 let fixtureHtml=html.replace(tags[0][0],'<script src="__reference-banks.js"></script>');
 for(const [tag] of tags.slice(1))fixtureHtml=fixtureHtml.replace(tag,'');
 assert(!/<script src="questions/.test(fixtureHtml));
 console.log('REFERENCE_FIXTURE '+JSON.stringify({tracks:ids.length,questions:Object.values(banks).reduce((n,q)=>n+q.length,0),sourceScripts:tags.length,sourceBytes,fixtureBytes:js.length}));
 return {html:Buffer.from(fixtureHtml),js,hashes,ids,sourceBytes,sourceScripts:tags.length};
}
module.exports={referenceFixture};
