import collections, hashlib, json, pathlib, re, subprocess, unicodedata, urllib.request
import yaml,json5
P=pathlib.Path
def write(p,d):P(p).write_text(json.dumps(d,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
def norm(s):return re.sub(r"\W+"," ",unicodedata.normalize("NFKC",s).casefold()).strip()
def sig(o):return tuple(sorted(map(norm,o)))
def fetch(repo,rev,path):
    url=f"https://raw.githubusercontent.com/{repo}/{rev}/{path}"
    with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"CertForge licensed practice acquisition"}),timeout=45) as f:b=f.read(4_000_001)
    assert len(b)<=4_000_000
    return b.decode("utf-8-sig")
js=r"""const fs=require('fs'),vm=require('vm'),box={window:{}};for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box);console.log(JSON.stringify(box.window.BANKS));"""
banks=json.loads(subprocess.check_output(["node","-e",js],text=True));baseline=sum(map(len,banks.values()));assert baseline==28352 and len(banks)==74
seen={norm(q["question"]) for a in banks.values() for q in a};opts={sig(q["options"]) for a in banks.values() for q in a if isinstance(q.get("options"),list)}
ids={q["id"] for a in banks.values() for q in a}
capm_domains={"d1":"Project Management Fundamentals and Core Concepts","d2":"Predictive, Plan-Based Methodologies","d3":"Agile Frameworks and Methodologies","d4":"Business Analysis Frameworks"}
capm_names={"FUNDAMENTALS":"d1","PREDICTIVE":"d2","AGILE":"d3","BUSINESS_ANALYSIS":"d4"}
pmi="https://www.pmi.org/certifications/certified-associate-capm"
specs=[
dict(repo="randommarcus/capm-exam-simulator",rev="79c9c7b98ea8649f352ad249208a96440e61202d",key="sudarshan",credit="Sudarshan",notice="Copyright (c) 2026 Sudarshan",expected=524),
dict(repo="aalamkh/capm-prep",rev="a76ef24cc13c70158d45a8305094fefbcdaa460a",key="capm-prep",credit="CAPM Prep contributors",notice="Copyright (c) 2026 CAPM Prep contributors",expected=150),
dict(repo="ThanhNguyxnOrg/awesome-cert-sherpa",rev="80ca48c3d330bf820181d8b7e00722ba792a573e",key="sherpa",credit="ThanhNguyxn and CertSherpa contributors",notice="Copyright (c) 2025 ThanhNguyxn",expected=None)]
rows=collections.defaultdict(list);reports=[];rejects=[];files=[];unsupported=[]
def source_item(s,track,path,sid,stem,o,answer,e,domain,source_obj,difficulty=None,refs=None,kind=None,pairs=None):
    report=reports[-1];report["raw"]+=1;report["byTrack"].setdefault(track,{"raw":0,"accepted":0});report["byTrack"][track]["raw"]+=1
    reason=None
    if not isinstance(stem,str) or len(stem.strip())<20 or not isinstance(e,str) or len(e.strip())<20:reason="insufficient question or explanation"
    elif not isinstance(o,list) or not 3<=len(o)<=8 or any(not isinstance(x,str) or not x.strip() for x in o) or len(set(map(norm,o)))!=len(o):reason="invalid options"
    elif kind=="matching" and (not isinstance(pairs,dict) or len(pairs)<2 or any(v not in o for v in pairs.values())):reason="invalid matching"
    elif kind!="matching" and (not (isinstance(answer,str) and answer in o or isinstance(answer,list) and 0<len(answer)<len(o) and len(set(answer))==len(answer) and all(x in o for x in answer))):reason="invalid key"
    elif norm(stem) in seen:reason="duplicate stem"
    elif sig(o) in opts:reason="repeated option set"
    elif re.search(r"\b(?:actual exam question|exam dump|recalled exam question)\b",stem,re.I):reason="provenance concern"
    if reason:rejects.append(dict(source=s["key"],track=track,sourceId=sid,reason=reason));return
    id_=track+"-ext-v32-"+s["key"]+"-"+hashlib.sha256((path+":"+sid).encode()).hexdigest()[:15]
    assert id_ not in ids
    url=f"https://github.com/{s['repo']}/blob/{s['rev']}/{path}"
    # Explanations sometimes refer to upstream option letters; supply stable original-order legend.
    if kind!="matching" and re.search(r"\b(?:option[s]? [A-H]\b|\([A-H]\))",e,re.I):
        e+="\nOriginal source option order: "+"; ".join(chr(65+i)+": "+x for i,x in enumerate(o))+"."
    item=dict(id=id_,domain=domain,question=stem.strip(),options=o,explanation=e.strip(),sourceAuthor=s["credit"],sourceId=sid,sourceRevision=s["rev"],sourceURL=url,sourceLicense="MIT",sourceLicenseURL="https://github.com/Logic-is-not-with-us/CertForge/blob/main/"+s["licensePath"],sourceChanges="Converted original structured bank to CertForge schema; duplicate screening; source domain/objective retained or mapped provisionally. Original option-letter context retained where needed.",sourceObjective=source_obj,sourceDifficulty=difficulty,origin="licensed practice draft",reviewStatus="external-unreviewed",studyOnly=True,versionStatus="Study only: source objective and technical accuracy require independent review; not a validated timed exam.",references=[url]+[x for x in (refs or []) if isinstance(x,str) and x.startswith("https://")])
    if kind=="matching":item.update(kind=kind,pairs=pairs)
    else:item["answer"]=answer
    rows[track].append(item);seen.add(norm(stem));opts.add(sig(o));ids.add(id_);report["accepted"]+=1;report["byTrack"][track]["accepted"]+=1
for s in specs:
    license=fetch(s["repo"],s["rev"],"LICENSE");readme=fetch(s["repo"],s["rev"],"README.md")
    assert "MIT License" in license and s["notice"] in license and "original" in readme.lower()
    if s["key"]=="sudarshan":assert "original code and content" in license and "524 original" in readme
    if s["key"]=="capm-prep":assert "150 original" in readme and "nothing is copied" in readme
    if s["key"]=="sherpa":assert "never ships exam dumps" in readme and "anti-dump" in readme
    s["licensePath"]="docs/licenses/"+s["key"]+"-v32-MIT.txt";P(s["licensePath"]).write_text(license+"\n\nSource: https://github.com/"+s["repo"]+"/tree/"+s["rev"]+"\nChanges: format conversion, duplicate filtering, provisional domain mapping. Original material remains attributed to the source.\n",encoding="utf8")
    reports.append(dict(source=s["repo"],revision=s["rev"],key=s["key"],raw=0,accepted=0,byTrack={},assets=[]))
    report=reports[-1]
    def load(path):
        raw=fetch(s["repo"],s["rev"],path);report["assets"].append(dict(path=path,sha256=hashlib.sha256(raw.encode()).hexdigest()));return raw
    if s["key"]=="sudarshan":
        path="js/questions.js";data=load(path);m=re.search(r"\bconst\s+QB\s*=\s*(\{[\s\S]*\})\s*;\s*// end QB\s*$",data);assert m,"Source literal not found"
        bank=json5.loads(m[1],allow_duplicate_keys=False);assert set(bank)==set(capm_domains)
        assert [len(bank[k]) for k in capm_domains]==[184,93,106,141]
        for d,items in bank.items():
            for i,q in enumerate(items,1):
                o=q["opts"];a=q["ans"];assert isinstance(a,int) and 0<=a<len(o)
                source_item(s,"capm",path,f"{d}-{i:03d}",q["q"],o,o[a],q["rat"],capm_domains[d],d,refs=[pmi])
    elif s["key"]=="capm-prep":
        for filename,expected in [("fundamentals",54),("predictive",26),("agile",30),("business-analysis",40)]:
            path=f"data/questions-{filename}.json";bank=json.loads(load(path));assert len(bank)==expected
            for i,q in enumerate(bank,1):
                sid=f"{filename}-{i:03d}";domain=capm_domains[capm_names[q["domain"]]];kind=q["type"];o=q["options"];a=q["correctAnswer"]
                if kind in ("HOTSPOT","FILL_BLANK"):
                    report["raw"]+=1;report["byTrack"].setdefault("capm",{"raw":0,"accepted":0});report["byTrack"]["capm"]["raw"]+=1
                    unsupported.append(dict(source=s["repo"],revision=s["rev"],path=path,sourceId=sid,item=q,reason="Native type not supported; retained as review material, not converted to MCQ"));continue
                if kind=="MATCHING":
                    assert isinstance(o,dict) and len(o["left"])==len(a) and all(isinstance(x,int) and 0<=x<len(o["right"]) for x in a)
                    source_item(s,"capm",path,sid,q["questionText"],o["right"],None,q["explanation"],domain,q["ecoTask"],q["difficulty"],[pmi],kind="matching",pairs=dict(zip(o["left"],[o["right"][x] for x in a])))
                else:
                    assert kind in ("SINGLE","MULTI")
                    if kind=="SINGLE":assert isinstance(a,int) and 0<=a<len(o);answer=o[a]
                    else:assert all(isinstance(x,int) and 0<=x<len(o) for x in a);answer=[o[x] for x in a]
                    source_item(s,"capm",path,sid,q["questionText"],o,answer,q["explanation"],domain,q["ecoTask"],q["difficulty"],[pmi])
    else:
        sources={"awsassoc":"cloud/aws-saa","az104":"cloud/az-104","az900":"cloud/az-900","gcpeng":"cloud/gcp-ace","cka":"devops/cka","ccna":"networking/ccna","network":"networking/network-plus","cissp":"security/cissp","secplus":"security/security-plus"}
        for track,name in sources.items():
            path="bank/"+name+".yml";data=yaml.safe_load(load(path));assert isinstance(data["questions"],list) and len(data["questions"])>=50
            for q in data["questions"]:
                o=[re.sub(r"^[A-H][.)]\s+","",x) for x in q["choices"]];a=q["answerIndex"];assert isinstance(a,int) and 0<=a<len(o)
                # Avoid inventing current official domain mapping; retain source topic grouping.
                source_obj=" / ".join(q.get("tags") or [q["id"]]);domain="Source topic: "+source_obj
                source_item(s,track,path,q["id"],q["question"],o,o[a],q["explanation"],domain,source_obj,q.get("difficulty"),q.get("refs",[]))
    if s["expected"] is not None:assert report["raw"]==s["expected"],report
assert sum(t["raw"] for t in reports)==sum(t["accepted"] for t in reports)+len(rejects)+len(unsupported)
assert len(rows["capm"])>=200
wrapper=";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n"
for track,items in rows.items():
    for start in range(0,len(items),80):
        f=f"questions-licensed-v32a-{track}-{start//80+1}.js";files.append(f);P(f).write_text("/* MIT licensed original source questions; individual attribution and notices retained. */\n(function(){const packs="+json.dumps({track:items[start:start+80]},ensure_ascii=False,separators=(",",":"))+wrapper,encoding="utf8")
staged=sum(map(len,rows.values()));manifest=dict(batch="V32A",baseline=baseline,staged=staged,files=files,sources=reports,tracks=[dict(track=t,baseline=len(banks[t]),accepted=len(items)) for t,items in rows.items()],excluded=len(rejects),unsupported=len(unsupported),activation="Study-only; no current-version or official difficulty claim")
assert staged>=500
write("imports/V32A-MANIFEST.json",manifest);write("imports/review/V32A-EXCLUSIONS.json",rejects);write("imports/review/V32A-UNSUPPORTED.json",unsupported)
p=P("imports/BULK-REGISTRY.json");reg=json.loads(p.read_text());assert not any(x["id"]=="V32A" for x in reg["batches"]);reg["batches"].append(dict(id="V32A",manifest="imports/V32A-MANIFEST.json",staged=staged,files=files));write(p,reg)
p=P("index.html");s=p.read_text();anchor='<script src="labs.js?v=27b">';assert s.count(anchor)==1;p.write_text(s.replace(anchor,"".join(f'<script src="{f}?v=32a"></script>' for f in files)+anchor),encoding="utf8")
with P("docs/SOURCES.md").open("a") as f:f.write(f"\n## V32A multi-source bulk acquisition\n\n{staged} licensed original study questions from Sudarshan, CAPM Prep contributors and CertSherpa contributors, pinned MIT-licensed sources. CAPM sources retain source domain mapping; CertSherpa uses provisional source tags, not official weights. Unsupported hotspots and fill-blank records preserved separately. Source licenses, revisions, exact per-track counts, exclusions and source file hashes are in imports/V32A-MANIFEST.json. All additional items study-only pending independent validation.\n")
print("V32A_RESULT",json.dumps(manifest))
