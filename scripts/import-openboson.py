#!/usr/bin/env python3
"""Normalize pinned OpenBoson source data, never execute upstream code."""
import json, pathlib, re, subprocess, sys, collections
import yaml
ROOT=pathlib.Path(__file__).resolve().parents[1]
plan=json.loads((ROOT/"imports/OPENBOSON-PLAN.json").read_text())
src=pathlib.Path(sys.argv[1]).resolve()
out=pathlib.Path(sys.argv[2]).resolve()
out.mkdir(parents=True,exist_ok=True)
assert subprocess.check_output(["git","-C",str(src),"rev-parse","HEAD"],text=True).strip()==plan["revision"]
notice=(src/"LICENSE").read_text()
assert notice.startswith("MIT License") and "OpenBoson contributors" in notice
readme=(src/"README.md").read_text()
assert "All content shipped with the repository is original demo material" in readme
norm=lambda s: re.sub(r"\s+"," ",s.strip().lower())
def goodstr(s): return isinstance(s,str) and bool(s.strip())
def strings(v,lo=2,hi=12): return isinstance(v,list) and lo<=len(v)<=hi and all(goodstr(x) for x in v) and len(set(map(norm,v)))==len(v)
def normalize(q,track,domain):
    if q.get("license")!="MIT" or q.get("provenance")!="original" or q.get("provider")!="openboson":return None,"missing_item_provenance"
    if q.get("id") in plan["explicitExcludedIds"]:return None,"known_ambiguous_stem"
    if not re.fullmatch(r"(ccna|encor)-[1-6]-\d+",str(q.get("id",""))):return None,"generated_family_excluded"
    if track not in q.get("cert_tags",[]):return None,"track_mismatch"
    stem=q.get("stem");ex=q.get("explanation");typ=q.get("type");key=q.get("correct") or {}
    if not goodstr(stem) or not goodstr(ex) or not goodstr(q.get("id")):return None,"missing_text"
    if q.get("media_url") or re.search(r"refer to (?:the )?(?:exhibit|diagram|figure)|shown in the (?:exhibit|diagram|figure)|!\[",stem,re.I):return None,"missing_exhibit"
    if re.search(r"Not correct for this scenario\.|Optimal recommended solution|requirement #\d+",ex,re.I):return None,"generic_rationale"
    item={"question":stem,"explanation":ex,"domain":domain}
    if typ in ("single_choice","multiple_choice"):
        choices=q.get("choices") or []
        if any(c.get("media_url") for c in choices):return None,"missing_exhibit"
        ids=[c.get("id") for c in choices];options=[c.get("text") for c in choices]
        if not strings(options,3,8) or not strings(ids,3,8):return None,"invalid_choices"
        keys=[key.get("answer")] if typ=="single_choice" else key.get("answers")
        if not isinstance(keys,list) or not keys or len(keys)>=len(options) or len(set(keys))!=len(keys) or any(k not in ids for k in keys):return None,"invalid_key"
        answers=[options[ids.index(k)] for k in keys]
        item.update(options=options,answer=answers[0] if len(answers)==1 else answers)
    elif typ=="ordered_list":
        options=q.get("ordered_items");answers=key.get("order")
        if not strings(options) or not strings(answers) or set(options)!=set(answers):return None,"invalid_ordering"
        item.update(kind="ordering",options=options,answer=answers)
    elif typ=="drag_match":
        raw=key.get("pairs");display=q.get("drag_pairs")
        if not isinstance(raw,list) or not isinstance(display,list):return None,"invalid_matching"
        left=[p.get("left") for p in raw];right=[p.get("right") for p in raw]
        if not strings(left) or not strings(right) or any(k in ("__proto__","constructor","prototype") for k in left):return None,"invalid_matching"
        if {(p.get("left"),p.get("right")) for p in display}!=set(zip(left,right)):return None,"invalid_matching"
        item.update(kind="matching",options=right,pairs=dict(zip(left,right)))
    else:return None,"unsupported_sim_or_type"
    return item,None
def run_tests():
    base={"id":"ccna-1-999","type":"single_choice","stem":"Which control?","explanation":"The correct control is A.","license":"MIT","provenance":"original","provider":"openboson","cert_tags":["ccna"],"choices":[{"id":"a","text":"A"},{"id":"b","text":"B"},{"id":"c","text":"C"}],"correct":{"answer":"a"}}
    assert normalize(base,"ccna","D")[0]["answer"]=="A"
    assert normalize({**base,"type":"sim"},"ccna","D")[1]=="unsupported_sim_or_type"
    assert normalize({**base,"correct":{"answer":"z"}},"ccna","D")[1]=="invalid_key"
    order={**base,"type":"ordered_list","ordered_items":["a","b"],"correct":{"order":["b","a"]}}
    assert normalize(order,"ccna","D")[0]["answer"]==["b","a"]
    pairs=[{"left":"a","right":"1"},{"left":"b","right":"2"}]
    match={**base,"type":"drag_match","drag_pairs":pairs,"correct":{"pairs":pairs}}
    assert normalize(match,"ccna","D")[0]["pairs"]=={"a":"1","b":"2"}
run_tests()
# Read existing bank only via trusted local application source, not upstream.
js=r"""const fs=require('fs'),vm=require('vm'),box={window:{}};for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box);console.log(JSON.stringify(box.window.BANKS));"""
active=json.loads(subprocess.check_output(["node","-e",js],cwd=ROOT,text=True))
stems={norm(q["question"]) for qs in active.values() for q in qs};ids={q["id"] for qs in active.values() for q in qs}
licpath="docs/licenses/openboson-MIT.txt";files=[];tracks=[];packs={}
for track,spec in plan["tracks"].items():
    assert track in active
    items=[];option_signatures=set()
    for i,domain in enumerate(spec["domains"],1):
        rel=f'content/questions/{spec["path"]}/domain-{i}.yaml'
        file=src/rel
        assert file.stat().st_size<1_000_000
        data=yaml.safe_load(file.read_text())
        assert data["provider"]=="openboson" and data["license"]=="MIT" and data["provenance"]=="original"
        stats=collections.Counter();stats["raw"]=len(data["questions"])
        for q in data["questions"]:
            item,reason=normalize(q,track,domain)
            if reason:stats[reason]+=1;continue
            if str(q.get("topic_code","")).split(".")[0]!=str(i):stats["domain_mismatch"]+=1;continue
            itemid=f'{track}-ext-openboson-{q["id"]}'
            key=norm(item["question"])
            if itemid in ids or key in stems:stats["existing_or_duplicate"]+=1;continue
            sig=(item.get("kind","choice"),tuple(sorted(map(norm,item["options"]))))
            if sig in option_signatures:stats["repeated_option_set"]+=1;continue
            option_signatures.add(sig);ids.add(itemid);stems.add(key)
            url=f'https://github.com/{plan["source"]}/blob/{plan["revision"]}/{rel}'
            item.update(id=itemid,sourceId=q["id"],origin="licensed practice draft",reviewStatus="external-unreviewed",sourceAuthor="OpenBoson contributors",sourceURL=url,sourceRevision=plan["revision"],sourceLicense="MIT",sourceLicenseURL="https://github.com/Logic-is-not-with-us/CertForge/blob/main/"+licpath,references=[url],sourceObjective=q.get("topic_code"),sourceDifficulty=q.get("difficulty"),versionStatus=f'Source {spec["version"]}; original demo practice, independent review pending')
            items.append(item);stats["accepted"]+=1
            stats["type_"+item.get("kind","multiple-response" if isinstance(item.get("answer"),list) else "single-response")]+=1
        assert stats["raw"]==sum(v for k,v in stats.items() if k!="raw" and not k.startswith("type_"))
        tracks.append({"track":track,"path":rel,**stats})
    packs[track]=items
for track,items in packs.items():
    for start in range(0,len(items),80):
        f=f"questions-licensed-v14k-{track}-{start//80+1}.js";files.append(f)
        body=json.dumps({track:items[start:start+80]},ensure_ascii=True,separators=(",",":"))
        wrapper=";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n"
        (ROOT/f).write_text("/* MIT original OpenBoson practice drafts; see "+licpath+". */\n(function(){const packs="+body+wrapper)
staged=sum(len(x) for x in packs.values())
assert staged>0
manifest="imports/V14K-MANIFEST.json"
report={"version":"14k","baseline":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"source":plan["source"],"revision":plan["revision"],"license":"MIT","staged":staged,"files":files,"tracks":tracks,"activation":"Candidate branch; structural QA required. Independent technical review pending."}
(ROOT/manifest).write_text(json.dumps(report,indent=2)+"\n")
(out/"report.json").write_text(json.dumps(report,indent=2)+"\n")
(ROOT/licpath).write_text(notice)
regpath=ROOT/"imports/BULK-REGISTRY.json";reg=json.loads(regpath.read_text())
assert not any(b["id"]=="V14K" for b in reg["batches"])
reg["batches"].append({"id":"V14K","manifest":manifest,"staged":staged,"files":files});regpath.write_text(json.dumps(reg,indent=2)+"\n")
index=ROOT/"index.html";html=index.read_text();anchor='<script src="labs.js?v=11">';assert html.count(anchor)==1
index.write_text(html.replace(anchor,"".join(f'<script src="{f}?v=14k"></script>' for f in files)+anchor))
with (ROOT/"docs/SOURCES.md").open("a") as f:f.write(f"\n## V14K OpenBoson Cisco practice\n\n{staged} original MIT practice draft candidates, source https://github.com/{plan['source']} pinned {plan['revision']}. CCNA v1.1 and ENCOR v1.2 only. Excluded unsupported simulations, missing exhibits, known ambiguous stem and repeated option sets. Source mapping, matching and ordering preserved where structurally supported. Independent technical review pending; no official exam or practical fidelity claim. See {manifest}.\n")
print("OPENBOSON_IMPORT "+json.dumps(report,separators=(",",":")))
