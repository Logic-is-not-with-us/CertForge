#!/usr/bin/env python3
"""Read licensed publicly published PassPup domain pages. No upstream code execution."""
import collections, hashlib, json, pathlib, re, subprocess, sys, time, unicodedata, urllib.request, urllib.parse
from bs4 import BeautifulSoup
ROOT=pathlib.Path(__file__).resolve().parents[1]
plan=json.loads((ROOT/"imports/V28A-PASSPUP-PLAN.json").read_text())
out=pathlib.Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
def get(url):
    assert urllib.parse.urlparse(url).netloc=="passpup.com"
    req=urllib.request.Request(url,headers={"User-Agent":"CertForge educational noncommercial content import/1.0 (https://github.com/Logic-is-not-with-us/CertForge)"})
    with urllib.request.urlopen(req,timeout=35) as r:
        assert urllib.parse.urlparse(r.url).netloc=="passpup.com"
        data=r.read(8_000_001)
    assert len(data)<8_000_001
    time.sleep(.4)
    return BeautifulSoup(data,"html.parser"),hashlib.sha256(data).hexdigest()
norm=lambda x:re.sub(r"\s+"," ",unicodedata.normalize("NFKC",x).strip()).casefold()
option_sig=lambda o:tuple(sorted(norm(v) for v in o))
txt=lambda x:x.get_text(" ",strip=True)
terms,terms_hash=get(plan["terms"])
assert "CC BY-NC 4.0" in txt(terms) and "copy, share, and adapt" in txt(terms) and "non-commercial" in txt(terms) and "None are real exam questions" in txt(terms),"Terms changed"
license_path="docs/licenses/passpup-v28a-CC-BY-NC-4.0.txt"
def parse_page(soup):
    heads=[h for h in soup.find_all(["h2","h3","h4"]) if re.match(r"^Question\s+\d+\.\s+",txt(h))]
    result=[]
    for h in heads:
        match=re.match(r"^Question\s+(\d+)\.\s+(.+)$",txt(h),re.S)
        num,stem=match.groups()
        # Locate the smallest containing question block, with one heading and its answer disclosure.
        card=None
        for parent in h.parents:
            if parent.name in ("body","html","[document]"):break
            hs=[z for z in parent.find_all(["h2","h3","h4"]) if re.match(r"^Question\s+\d+\.\s+",txt(z))]
            if len(hs)!=1:break
            if parent.find("details"):card=parent;break
        if card is None:result.append((num,None,"question_layout"));continue
        details=card.find("details")
        options=[]
        for ls in card.find_all(["ol","ul"]):
            if details in ls.parents:continue
            li=ls.find_all("li",recursive=False)
            if 3<=len(li)<=8:options=[txt(z) for z in li];break
        options=[re.sub(r"^[A-H][.)]\s+","",o).strip() for o in options]
        if len(options)<3 or len(set(map(norm,options)))!=len(options) or any(not x for x in options):
            result.append((num,None,"invalid_options"));continue
        # Answer display must match the selected option text, not just a guessed index.
        p=[z for z in details.find_all("p") if re.match(r"^Answers?:",txt(z),re.I)]
        if not p:
            p=[z for z in details.find_all(["div","span"]) if re.match(r"^Answers?:",txt(z),re.I)]
            p=sorted(p,key=lambda z:len(txt(z)))[:1]
        if len(p)!=1:result.append((num,None,"answer_layout"));continue
        key_text=txt(p[0])
        key=re.match(r"^Answer:\s*([A-H])\.\s*(.+)$",key_text,re.I|re.S)
        if not key:result.append((num,None,"unsupported_answer_type"));continue
        idx=ord(key[1].upper())-65
        if idx>=len(options) or norm(key[2])!=norm(options[idx]):
            result.append((num,None,"answer_text_mismatch"));continue
        explanation=" ".join(txt(z) for z in details.find_all("p") if z is not p[0] and not re.match(r"^Answers?:",txt(z),re.I)).strip()
        if not explanation:
            copy=BeautifulSoup(str(details),"html.parser")
            for z in copy.find_all("summary"):z.decompose()
            body=txt(copy)
            if body.startswith(key_text):explanation=body[len(key_text):].strip()
        if not explanation or len(explanation)<18 or card.find(["img","pre","table"]) or re.search(r"refer to (?:the )?(?:exhibit|figure|diagram)|shown in the (?:exhibit|figure|diagram)",stem,re.I):
            result.append((num,None,"missing_context"));continue
        result.append((num,{"question":stem,"options":options,"answer":options[idx],"explanation":explanation},None))
    return result
fixture=BeautifulSoup('<ol><li><h3>Question 1. Test?</h3><ol><li>One</li><li>Two</li><li>Three</li></ol><details><summary><svg aria-hidden="true"></svg>Show answer</summary><p>Answer: B. Two</p><p>Two is the correct value here.</p></details></li></ol>',"html.parser")
assert parse_page(fixture)[0][1]["answer"]=="Two"
js=r"""const fs=require('fs'),vm=require('vm'),box={window:{}};for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box);console.log(JSON.stringify(box.window.BANKS));"""
active=json.loads(subprocess.check_output(["node","-e",js],cwd=ROOT,text=True))
stems={norm(q["question"]) for qs in active.values() for q in qs}
ids={q["id"] for qs in active.values() for q in qs}
option_sets={option_sig(q["options"]) for qs in active.values() for q in qs if isinstance(q.get("options"),list)}
baseline=sum(map(len,active.values()));assert baseline==26697 and len(active)==74
tracks=[];files=[];staged=0;eligible=0;errors=[]
for track,spec in plan["tracks"].items():
    url=plan["source"]+"/exams/"+spec["slug"]+"/"
    items=[];rows=[];pages=[];local_option_sets=set()
    try:
        overview,oh=get(url)
        if spec.get("versionMarker"):assert norm(spec["versionMarker"]) in norm(txt(overview)), "Source version mismatch"
        for tr in overview.find_all("tr"):
            a=tr.find("a",href=True);td=tr.find_all("td")
            if not a or len(td)!=3:continue
            domain_url=urllib.parse.urljoin(url,a["href"])
            if not re.fullmatch(re.escape(url)+r"[a-z0-9-]+/",domain_url):continue
            d=re.match(r"^\d+\.\s+(.+)$",txt(a))
            if d and re.fullmatch(r"\d+",txt(td[2])):rows.append((d[1],domain_url,int(txt(td[2]))))
        assert len(rows)==spec["domains"] and sum(x[2] for x in rows)==spec["count"],"Domain inventory changed"
        for name,domain_url,count in rows:
            page,hash_=get(domain_url);parsed=parse_page(page)
            assert len(parsed)==count and len({x[0] for x in parsed})==count, f"Question count mismatch {domain_url}: {len(parsed)} expected {count}"
            page_stats=collections.Counter();page_stats["raw"]=count
            for num,q,reason in parsed:
                if reason:page_stats[reason]+=1;continue
                key=norm(q["question"]);source_id=domain_url.split("/")[-2]+"-"+num
                id_=track+"-ext-v28a-passpup-"+source_id
                if key in stems or id_ in ids or any(norm(x["question"])==key for x in items):page_stats["duplicate"]+=1;continue
                domain=name
                if option_sig(q["options"]) in option_sets or option_sig(q["options"]) in local_option_sets:page_stats["repeated_option_set"]+=1;continue
                q.update(id=id_,sourceId=source_id,domain=domain,origin="licensed practice draft",reviewStatus="external-unreviewed",sourceAuthor="PassPup (John Stewart)",sourceURL=domain_url,sourceRevision="sha256:"+hash_,sourceLicense=plan["license"],sourceLicenseURL="https://github.com/Logic-is-not-with-us/CertForge/blob/main/"+license_path,sourceChanges="Extracted published question, options, keyed answer and explanation from domain HTML; normalized formatting and domain labels.",references=[domain_url,plan["terms"],"https://creativecommons.org/licenses/by-nc/4.0/"],sourceVersion=spec["version"],sourceGeneration="PassPup original study material; source version: "+spec["version"],versionStatus="Study only: "+spec["version"]+"; "+spec["reviewReason"],studyOnly=not spec["examEligible"])
                items.append(q);local_option_sets.add(option_sig(q["options"]));page_stats["accepted"]+=1
            assert page_stats["raw"]==sum(n for k,n in page_stats.items() if k!="raw")
            pages.append({"domain":name,"url":domain_url,"sha256":hash_,**page_stats})
        # Fail closed on an incomplete or changed HTML schema; preserve other independent banks.
        assert sum(p.get("accepted",0)+p.get("duplicate",0)+p.get("repeated_option_set",0)+p.get("missing_context",0)+p.get("unsupported_answer_type",0) for p in pages)>=spec["count"]*.90,"More than 10% of items failed extraction"
    except Exception as e:
        errors.append({"track":track,"error":str(e)})
        print("PASSPUP_BANK_SKIPPED",track,str(e),flush=True);continue
    for q in items:stems.add(norm(q["question"]));ids.add(q["id"]);option_sets.add(option_sig(q["options"]))
    tracks.append({"track":track,"source":url,"overviewSha256":oh,"version":spec["version"],"raw":spec["count"],"accepted":len(items),"studyOnly":not spec["examEligible"],"pages":pages})
    staged+=len(items);eligible+=len(items) if spec["examEligible"] else 0
    for i in range(0,len(items),100):
        f=f"questions-licensed-v28a-{track}-{i//100+1}.js";files.append(f)
        body=json.dumps({track:items[i:i+100]},ensure_ascii=True,separators=(",",":"))
        wrapper=";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n"
        (ROOT/f).write_text("/* PassPup (John Stewart), CC BY-NC 4.0. Noncommercial content; see "+license_path+". */\n(function(){const packs="+body+wrapper)
    print("PASSPUP_BANK",track,len(items),flush=True)
manifest="imports/V28A-MANIFEST.json"
report={"batch":"V28A","baseline":baseline,"version":"28a","source":plan["source"],"terms":plan["terms"],"termsSha256":terms_hash,"license":plan["license"],"staged":staged,"examEligibleCandidates":eligible,"studyOnlyCandidates":staged-eligible,"files":files,"tracks":tracks,"errors":errors,"activation":"Candidate branch only until reconciliation and review; external-unreviewed drafts, not real exam items."}
(out/"report.json").write_text(json.dumps(report,indent=2)+"\n")
print("PASSPUP_ACQUISITION "+json.dumps(report,separators=(",",":")),flush=True)
assert staged>0 and eligible==0,"No successfully extracted study-only banks"
(ROOT/manifest).write_text(json.dumps(report,indent=2)+"\n")
(ROOT/license_path).write_text("PassPup question content and explanations, PassPup (John Stewart).\nSource: https://passpup.com/\nTerms: https://passpup.com/terms/ (checked 2026-12-09; SHA-256 "+terms_hash+")\nLicense: Creative Commons Attribution-NonCommercial 4.0 International\nhttps://creativecommons.org/licenses/by-nc/4.0/legalcode\nAdaptation: English HTML extracted and normalized to CertForge data schema. Source URLs and hashes retained. Content remains noncommercial; this license does not apply to unrelated software or content.\n")
regpath=ROOT/"imports/BULK-REGISTRY.json";reg=json.loads(regpath.read_text());assert not any(b["id"]=="V28A" for b in reg["batches"]);reg["batches"].append({"id":"V28A","manifest":manifest,"staged":staged,"files":files});regpath.write_text(json.dumps(reg,indent=2)+"\n")
index=ROOT/"index.html";html=index.read_text();anchor='<script src="labs.js?v=27b">';assert html.count(anchor)==1;index.write_text(html.replace(anchor,"".join(f'<script src="{f}?v=28a"></script>' for f in files)+anchor))
# Only official CEH format facts are updated. No third-party weights imported.
if any(t["track"]=="ceh" and t["accepted"] for t in tracks):
    p=ROOT/"catalog.js";c=json.loads(p.read_text().removeprefix("window.CATALOG = ").strip().removesuffix(";"));ceh=next(x for x in c if x["id"]=="ceh")
    ceh["pass"]=None;ceh.update(count=125,minutes=240,format="fixed",formatVerified="2026-12-09",blueprintSource="https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/",note="CEH knowledge examination: 125 multiple-choice items, four hours. Separate optional CEH Practical exam is not reproduced. Study-only source bank; current difficulty and accuracy require independent review.")
    p.write_text("window.CATALOG = "+json.dumps(c,indent=2)+";\n")
with (ROOT/"docs/SOURCES.md").open("a") as f:f.write(f"\n## V28A PassPup noncommercial source\n\n{staged} structurally screened original practice drafts ({eligible} eligible for timed practice sampling; {staged-eligible} study only). CC BY-NC 4.0; owner confirmed free noncommercial project. PassPup attribution, source URL, source page hash and adaptations preserved. No live exam questions claimed. Independent technical and difficulty review remains pending. See {manifest}.\n")
