'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');
const get = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const box = {window:{}};
vm.runInNewContext(get('catalog.js'),box);
vm.runInNewContext(get('questions.js'),box);
const {CATALOG:c,BANKS:b}=box.window;
const ids=new Set(), stems=new Set(), certs=new Set();
for(const x of c){assert(!certs.has(x.id),'duplicate certification '+x.id);certs.add(x.id);assert(x.name&&x.provider&&x.category&&x.note);assert(/^https:\/\//.test(x.source));if(x.count!==null)assert(Number.isInteger(x.count)&&x.count>0);if(x.minutes!==null)assert(Number.isFinite(x.minutes)&&x.minutes>0);if(x.pass!==null)assert(x.pass>0&&x.pass<=100);}
for(const [key,items] of Object.entries(b)){assert(certs.has(key),'unknown bank '+key);assert(items.length>0);for(const q of items){assert(q.id.startsWith(key+'-'));assert(!ids.has(q.id),'duplicate ID '+q.id);ids.add(q.id);const s=q.question.trim().toLowerCase().replace(/\s+/g,' ');assert(!stems.has(s),'duplicate question '+q.id);stems.add(s);assert(q.domain&&q.question&&q.explanation&&q.origin==='original draft');assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.options.every(x=>typeof x==='string'&&x.trim()));}}
new vm.Script(get('app.js'));
const html=get('index.html');
for(const file of ['catalog.js','questions.js','app.js'])assert(html.includes('src="'+file+'"'));
console.log(JSON.stringify({tracks:c.length,active:Object.keys(b).length,questions:ids.size,fullLength:c.filter(x=>x.count&&(b[x.id]?.length||0)>=x.count).map(x=>x.id)},null,2));
