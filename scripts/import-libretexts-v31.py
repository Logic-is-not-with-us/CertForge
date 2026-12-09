import collections, hashlib, json, pathlib, re, subprocess, unicodedata, urllib.request, urllib.parse
from bs4 import BeautifulSoup
P=pathlib.Path
root="https://workforce.libretexts.org/Workbench/De_Anza_-_95L/"
chapters=[
("01:_Foundations-_Projects_Programs_and_Portfolios","Foundations: projects, programs and portfolios"),
("02:_Strategic_Alignment","Strategic Alignment"),
("03:_Portfolio_Governance_Decision_Frameworks_and_Authorization","Governance"),
("04:_Portfolio_Planning_Roadmaps_and_Capacity_Optimization","Planning and capacity optimization"),
("05:_Portfolio_Performance_Value_Realization_and_Information_Systems","Portfolio Performance"),
("06:_Portfolio_Risk_Management_and_Strategic_Resilience","Portfolio Risk Management"),
("07:_Portfolio_Communications_and_Stakeholder_Engagement","Communications Management"),
("08:_Portfolio_Performance_Management","Portfolio Performance"),
("09:_The_Human_Side_of_Strategy-_People_Ethics_and_AI","People, ethics and AI")]
def write(p,d):P(p).write_text(json.dumps(d,ensure_ascii=True,indent=2)+"\n",encoding="utf8")
def norm(s):return re.sub(r"\W+"," ",unicodedata.normalize("NFKC",s).casefold()).strip()
def sig(o):return tuple(sorted(map(norm,o)))
def txt(t):return " ".join(t.stripped_strings)
def parse(soup):
    h=soup.find(lambda t:t.name in ("h2","h3","h4") and txt(t).strip().casefold()=="sample questions")
    k=soup.find(lambda t:t.name in ("h2","h3","h4") and txt(t).strip().casefold()=="answer key")
    assert h and k,"Missing section headings"
    qlist=h.find_next("ol")
    assert qlist,"Missing ordered questions"
    qs=[]
    for li in qlist.find_all("li",recursive=False):
        sub=li.find(["ol","ul"]);assert sub,"Missing options"
        choices=[txt(o) for o in sub.find_all("li",recursive=False)]
        sub.extract()
        stem=txt(li)
        assert len(choices)==4 and len(set(map(norm,choices)))==4 and len(stem)>20
        qs.append((stem,choices))
    assert len(qs)==10,("question count",len(qs))
    # Answer keys use either ordered lists or paragraphs with explicit numbering.
    key=[]
    for tag in k.next_elements:
        if getattr(tag,"name",None) in ("h2","h3","h4","hr"):break
        if getattr(tag,"name",None) not in ("li","p"):continue
        if tag.name=="p" and tag.find_parent("li"):continue
        if tag.name=="li" and tag.find_parent("li"):continue
        if tag.name=="li":lines=[txt(tag)]
        else:lines=tag.get_text("\n",strip=True).splitlines()
        for line in lines:
            m=re.match(r"^(?:(\d+)[.)]\s*)?([A-D])[.)]\s*(.+)$",line.strip())
            if m:
                if m[1]:assert int(m[1])==len(key)+1
                key.append((ord(m[2])-65,m[3].strip()))
        if len(key)>=10:break
    assert len(key)==10,("key count",len(key))
    return [(q,o,o[i],e) for (q,o),(i,e) in zip(qs,key)]
fixture="<h2>Sample Questions</h2><ol>"+ "".join(f"<li>Example scenario number {i} asks which action is appropriate?<ol><li>First</li><li>Second</li><li>Third</li><li>Fourth</li></ol></li>" for i in range(10))+"</ol><h3>Answer Key</h3><ol>"+ "".join("<li>B. This is the source explanation.</li>" for _ in range(10))+"</ol><hr>"
assert len(parse(BeautifulSoup(fixture,"html.parser")))==10
js=r"""const fs=require('fs'),vm=require('vm'),box={window:{}};for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)\?[^"]*"/g))if(m[1]==='catalog.js'||/^questions(?:-[\w-]+)?\.js$/.test(m[1]))vm.runInNewContext(fs.readFileSync(m[1],'utf8'),box);console.log(JSON.stringify(box.window.BANKS));"""
banks=json.loads(subprocess.check_output(["node","-e",js],text=True));baseline=sum(map(len,banks.values()));assert baseline in (28292,28352) and len(banks)==74
seen={norm(q["question"]) for a in banks.values() for q in a};opts={sig(q["options"]) for a in banks.values() for q in a if isinstance(q.get("options"),list)}
rows=[];pages=[];rejected=[];notice="docs/licenses/libretexts-pfmp-v31-CC-BY-4.0.txt"
for i,(chapter,domain) in enumerate(chapters,1):
    u=root+chapter+f"/{i}.04:_PfMP_style_questions"
    with urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"CertForge educational open-resource acquisition"}),timeout=45) as f:
        assert urllib.parse.urlsplit(f.geturl()).hostname=="workforce.libretexts.org"
        b=f.read(3_000_001)
    assert len(b)<=3_000_000
    soup=BeautifulSoup(b,"html.parser")
    t=txt(soup)
    assert "CC BY 4.0" in t and re.search(r"shared under a CC BY 4\.0 license and was authored, remixed, and/or curated by LibreTexts",t,re.I),("license not verified",u)
    digest=hashlib.sha256(b).hexdigest()
    parsed=parse(soup);accepted=0
    for n,(stem,o,answer,e) in enumerate(parsed,1):
        sid=f"de-anza-95l-{i:02d}-{n:02d}"
        reason=None
        if norm(stem) in seen:reason="duplicate stem"
        elif sig(o) in opts:reason="repeated option set"
        elif len(e)<20:reason="insufficient explanation"
        if reason:rejected.append({"sourceId":sid,"reason":reason});continue
        row=dict(id="pfmp-ext-v31-"+sid,domain=domain,question=stem,options=o,answer=answer,explanation=e,sourceAuthor="LibreTexts (De Anza - 95L)",sourceId=sid,sourceRevision="sha256:"+digest,sourceURL=u,sourceLicense="CC-BY-4.0",sourceLicenseURL="https://github.com/Logic-is-not-with-us/CertForge/blob/main/"+notice,sourceChanges="Converted public HTML question and answer key to structured data, normalized whitespace, assigned provisional chapter-level labels. Wording and answer selection retained.",sourceObjective=chapter,origin="licensed practice draft",reviewStatus="external-unreviewed",studyOnly=True,versionStatus="Study only: textbook chapter classification; current PMI objective mapping and technical review pending.",references=[u,"https://www.pmi.org/certifications/portfolio-management-pfmp"])
        rows.append(row);accepted+=1;seen.add(norm(stem));opts.add(sig(o))
    pages.append(dict(chapter=chapter,sourceURL=u,sha256=digest,raw=len(parsed),accepted=accepted,domain=domain))
    print("V31_PAGE",i,len(parsed),accepted,flush=True)
assert sum(p["raw"] for p in pages)==90 and len(rows)+len(rejected)==90 and len(rows)>0
P(notice).write_text("LibreTexts, De Anza - 95L, PfMP style questions (chapters 1–9).\nEach page states: shared under a CC BY 4.0 license and authored, remixed, and/or curated by LibreTexts.\nLicense: https://creativecommons.org/licenses/by/4.0/\nAdaptations: HTML to structured question records, whitespace normalization, duplicate filtering, provisional chapter labels. No official PMI endorsement or exam-item claim.\nSource pages:\n"+"\n".join(p["sourceURL"] for p in pages)+"\n",encoding="utf8")
files=[]
wrapper=";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n"
for start in range(0,len(rows),50):
    f=f"questions-licensed-v31a-pfmp-{start//50+1}.js";files.append(f);P(f).write_text("/* LibreTexts, De Anza - 95L. CC BY 4.0; see source attribution. */\n(function(){const packs="+json.dumps({"pfmp":rows[start:start+50]},ensure_ascii=True,separators=(",",":"))+wrapper,encoding="utf8")
manifest=dict(batch="V31A",baseline=baseline,staged=len(rows),files=files,track="pfmp",raw=90,excluded=rejected,pages=pages,license="CC-BY-4.0",activation="Study-only; source chapter labels are provisional")
write("imports/V31A-MANIFEST.json",manifest)
p=P("imports/BULK-REGISTRY.json");reg=json.loads(p.read_text());assert not any(x["id"]=="V31A" for x in reg["batches"]);reg["batches"].append(dict(id="V31A",manifest="imports/V31A-MANIFEST.json",staged=len(rows),files=files));write(p,reg)
p=P("index.html");s=p.read_text();anchor='<script src="labs.js?v=27b">';assert s.count(anchor)==1;p.write_text(s.replace(anchor,"".join(f'<script src="{f}?v=31a"></script>' for f in files)+anchor),encoding="utf8")
# Extend provenance validation narrowly for this explicitly licensed source.
old=r"(q.sourceLicense==='CC-BY-NC-4.0'&&/^https:\/\/passpup\.com\/exams\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(q.sourceURL))"
new=old+r"||(q.sourceLicense==='CC-BY-4.0'&&q.sourceAuthor==='LibreTexts (De Anza - 95L)'&&/^https:\/\/workforce\.libretexts\.org\/Workbench\/De_Anza_-_95L\/0[1-9]:_[A-Za-z0-9_-]+\/[1-9]\.04:_PfMP_style_questions$/.test(q.sourceURL))"
for path in ["tests/bulk-acquisition.cjs","tests/validate.cjs"]:
    p=P(path);s=p.read_text();assert s.count(old)==1,path;p.write_text(s.replace(old,new),encoding="utf8")
with P("docs/SOURCES.md").open("a") as f:f.write(f"\n## V31A PfMP open educational resources\n\n{len(rows)} of 90 candidates from LibreTexts De Anza - 95L chapters 1–9, CC BY 4.0. Source answer keys and rationales retained, duplicate filtering applied. Chapter labels are provisional, not a claim of official domain alignment. Study-only pending review. Attribution and page URLs in {notice}; manifest imports/V31A-MANIFEST.json.\n")
print(json.dumps(manifest,indent=2))
