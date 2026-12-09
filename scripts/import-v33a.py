import collections,hashlib,json,pathlib,re,subprocess,time,unicodedata,urllib.request,urllib.parse,urllib.robotparser,urllib.error
import json5
from bs4 import BeautifulSoup
P=pathlib.Path
def write(p,d):P(p).write_text(json.dumps(d,ensure_ascii=True,indent=2)+"\n",encoding="utf8")
def norm(s):return re.sub(r"\W+"," ",unicodedata.normalize("NFKC",s).casefold()).strip()
def sig(o):return tuple(sorted(map(norm,o)))
def sha(b):return hashlib.sha256(b).hexdigest()
def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"CertForge educational open-content acquisition"}),timeout=35) as f:
        b=f.read(5_000_001);final=f.geturl()
    assert len(b)<=5_000_000 and urllib.parse.urlsplit(final).hostname==urllib.parse.urlsplit(url).hostname
    return final,b,BeautifulSoup(b,"html.parser")
def robot(url):
    u=urllib.parse.urlsplit(url);root=u.scheme+"://"+u.netloc
    try:
        _,b,_=fetch(root+"/robots.txt")
        rp=urllib.robotparser.RobotFileParser();rp.parse(b.decode("utf8","replace").splitlines())
        return rp.can_fetch("CertForge",url)
    except urllib.error.HTTPError as e:
        if e.code==404:return True
        raise
def clean(s):
    assert isinstance(s,str)
    # Preserve source strings (including code and Markdown); never evaluate source scripts.
    return s.strip()
def parse_push(js,name):
    pattern=r"\b"+re.escape(name)+r"\.push\s*\("
    out=[]
    for m in re.finditer(pattern,js):
        pos=m.end();stack=["("];quote=None;esc=False;comment=None;i=pos
        while i<len(js) and stack:
            c=js[i];n=js[i+1:i+2]
            if comment=="line":
                if c=="\n":comment=None
            elif comment=="block":
                if c=="*" and n=="/":comment=None;i+=1
            elif quote:
                if esc:esc=False
                elif c=="\\":esc=True
                elif c==quote:quote=None
            elif c in ("'",'"'):quote=c
            elif c=="/" and n=="/":comment="line";i+=1
            elif c=="/" and n=="*":comment="block";i+=1
            elif c in "([{":stack.append(c)
            elif c in ")]}":
                assert stack and "([{".index(stack[-1])==")]}".index(c)
                stack.pop()
            i+=1
        assert not stack
        args=js[pos:i-1]
        # Only parse explicit object literals. Ignore application pushes of variable values.
        if args.lstrip().startswith("{"):
            rows=json5.loads("["+args+"]",allow_duplicate_keys=False)
            assert all(isinstance(x,dict) for x in rows)
            out.extend(rows)
    return out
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
banks=json.loads(subprocess.check_output(["node","-e",js],text=True));baseline=sum(map(len,banks.values()));assert baseline==29005 and len(banks)==74
seen={norm(q["question"]) for a in banks.values() for q in a};opts={sig(q["options"]) for a in banks.values() for q in a if isinstance(q.get("options"),list)}
ids={q["id"] for a in banks.values() for q in a}
rows=collections.defaultdict(list);reports=[];excluded=[];failures=[];files=[]
def add(report,track,stem,o,answer,e,domain,sid,source,rev,credit,lic,notice,version,objective,refs,extras=None):
    report["raw"]+=1
    report["tracks"].setdefault(track,{"raw":0,"accepted":0});report["tracks"][track]["raw"]+=1
    reason=None
    if not isinstance(stem,str) or len(stem.strip())<20 or not isinstance(e,str) or len(e.strip())<18:reason="insufficient content"
    elif not isinstance(o,list) or not 3<=len(o)<=8 or any(not isinstance(x,str) or not x.strip() for x in o) or len(set(map(norm,o)))!=len(o):reason="invalid options"
    elif not (isinstance(answer,str) and answer in o or isinstance(answer,list) and 0<len(answer)<len(o) and len(set(answer))==len(answer) and all(x in o for x in answer)):reason="invalid key"
    elif norm(stem) in seen:reason="duplicate stem"
    elif sig(o) in opts:reason="repeated option set"
    else:
        key=track+"-ext-v33-"+report["key"]+"-"+hashlib.sha256(sid.encode()).hexdigest()[:18]
        if key in ids:reason="repeated source ID"
    if reason:excluded.append(dict(source=report["key"],track=track,sourceId=sid,reason=reason));return
    if re.search(r"\b(?:option[s]? [A-H]\b|\([A-H]\))",e,re.I):
        e+="\nOriginal source option order: "+"; ".join(chr(65+i)+": "+x for i,x in enumerate(o))+"."
    item=dict(id=key,domain=domain,question=clean(stem),options=o,answer=answer,explanation=clean(e),sourceAuthor=credit,sourceId=sid,sourceRevision=rev,sourceURL=source,sourceLicense=lic,sourceLicenseURL="https://github.com/Logic-is-not-with-us/CertForge/blob/main/"+notice,sourceChanges="Converted public source question data to CertForge schema; duplicate screening and whitespace normalization; source option order retained; topic labels provisional.",sourceObjective=objective,origin="licensed practice draft",reviewStatus="external-unreviewed",studyOnly=True,versionStatus="Study only: "+version,references=refs)
    if extras:item.update(extras)
    rows[track].append(item);seen.add(norm(stem));opts.add(sig(o));ids.add(key);report["accepted"]+=1;report["tracks"][track]["accepted"]+=1
def report(key):
    d=dict(key=key,raw=0,accepted=0,tracks={},pages=[]);reports.append(d);return d
# Perfectmarks original ITIL 4 material is explicitly share-alike licensed. Keep it separate from v5 questions.
def perfectmarks():
    url="https://perfectmarks.ca/itil4/";about="https://perfectmarks.ca/professional/";assert robot(url)
    _,ab,asoup=fetch(about);t=" ".join(" ".join(asoup.stripped_strings).split())
    assert "CC BY-NC-SA 4.0" in t and "The questions are original" in t
    assert any("creativecommons.org/licenses/by-nc-sa/4.0" in a.get("href","") for a in asoup.find_all("a")) or "Shared under" in t
    final,b,soup=fetch(url);j=next((s.get_text() or s.string or "" for s in soup.find_all("script") if "const Q = []" in (s.get_text() or s.string or "") and "const D = []" in (s.get_text() or s.string or "")),None);assert j
    q,d=parse_push(j,"Q"),parse_push(j,"D")
    assert len(q)==200 and 320<=len(d)<=340,(len(q),len(d))
    raw=q+d
    # Preserve the source's five original 40-item forms for separate review, not runtime exam eligibility.
    counts=collections.Counter(x["m"] for x in q);assert counts=={1:40,2:40,3:40,4:40,5:40},counts
    for k in range(1,6):
        assert collections.Counter(x["lo"] for x in q if x["m"]==k)=={1:5,2:6,3:2,4:1,5:2,6:7,7:17}
    notice="docs/licenses/perfectmarks-v33-CC-BY-NC-SA-4.0.txt"
    P(notice).write_text("Perfectmarks.ca, copyright 2026, original ITIL 4 Foundation practice material.\nSource: "+url+"\nLicense statement: "+about+"\nCC BY-NC-SA 4.0: https://creativecommons.org/licenses/by-nc-sa/4.0/\nAdaptations: structured data conversion, source LO tags and form identity preserved; study-only legacy ITIL 4, not ITIL Foundation Version 5. Adapted source question content remains CC BY-NC-SA 4.0.\n",encoding="utf8")
    rr=report("perfectmarks");rr["pages"].append(dict(url=url,sha256=sha(b),raw=len(raw),paperCounts=dict(counts),licensePageSHA256=sha(ab)))
    los={1:"Key concepts of service management",2:"Guiding principles",3:"Four dimensions",4:"Service value system",5:"Service value chain",6:"Purpose and terms of practices",7:"Seven detailed practices"}
    for x in raw:
        assert x["lo"] in los and isinstance(x["a"],int) and 0<=x["a"]<len(x["o"])
        stem=(str(x["s"]).strip()+"\n\n" if x.get("s") else "")+x["q"]
        sid=str(x["m"])+"-"+str(x["n"])
        add(rr,"itil",stem,x["o"],x["o"][x["a"]],x["e"],f"ITIL 4 LO{x['lo']}: {los[x['lo']]}",sid,url,"sha256:"+sha(b),"Perfectmarks.ca","CC-BY-NC-SA-4.0",notice,"Legacy ITIL 4 Foundation; not Version 5; independent review pending",f"ITIL 4 LO{x['lo']}",[url,about],{"sourceForm":str(x["m"]),"sourcePractice":x.get("p")})
    print("V33_PERFECTMARKS",rr["raw"],rr["accepted"],flush=True)
def pfmp():
    root="https://workforce.libretexts.org/Workbench/De_Anza_-_95L/"
    chapters=[("01:_Foundations-_Projects_Programs_and_Portfolios","Foundations: projects, programs and portfolios"),("02:_Strategic_Alignment","Strategic Alignment"),("03:_Portfolio_Governance_Decision_Frameworks_and_Authorization","Governance"),("04:_Portfolio_Planning_Roadmaps_and_Capacity_Optimization","Planning and capacity optimization"),("05:_Portfolio_Performance_Value_Realization_and_Information_Systems","Portfolio Performance"),("06:_Portfolio_Risk_Management_and_Strategic_Resilience","Portfolio Risk Management"),("07:_Portfolio_Communications_and_Stakeholder_Engagement","Communications Management"),("08:_Portfolio_Performance_Management","Portfolio Performance"),("09:_The_Human_Side_of_Strategy-_People_Ethics_and_AI","People, ethics and AI")]
    notice="docs/licenses/libretexts-pfmp-v33-CC-BY-4.0.txt";rr=report("libretexts");urls=[]
    for i,(chapter,domain) in enumerate(chapters,1):
        u=root+chapter+f"/{i}.04:_PfMP_style_questions"
        try:
            assert robot(u)
            _,b,soup=fetch(u);t=" ".join(txt(soup).split());holder=soup.find(id="pageTagsHolder")
            tags=json.loads(holder.get_text()) if holder else []
            assert "license:ccby" in tags and "licenseversion:40" in tags and re.search(r"shared under a CC BY\s+4\.0 license and was authored, remixed, and/or curated by LibreTexts",t,re.I)
            assert soup.find("a",href=re.compile(r"^https://creativecommons\.org/licenses/by/4\.0/?$"))
            parsed=parse(soup);assert len(parsed)==10
            urls.append(u);rr["pages"].append(dict(url=u,sha256=sha(b),raw=10,domain=domain))
            for n,(stem,o,answer,e) in enumerate(parsed,1):add(rr,"pfmp",stem,o,answer,e,domain,f"chapter-{i:02d}-{n:02d}",u,"sha256:"+sha(b),"LibreTexts (De Anza - 95L)","CC-BY-4.0",notice,"Textbook chapter labels provisional; independent PMI objective and answer review pending",chapter,[u,"https://www.pmi.org/certifications/portfolio-management-pfmp"])
        except Exception as exc:failures.append(dict(source="libretexts",page=u,error=str(exc)))
        time.sleep(.5)
    if urls:P(notice).write_text("LibreTexts (De Anza - 95L), original page attribution; CC BY 4.0: https://creativecommons.org/licenses/by/4.0/\nConverted public HTML to question records, retained chapter classification, normalized whitespace, deduplicated.\nSource pages:\n"+"\n".join(urls)+"\n",encoding="utf8")
    print("V33_PFMP",rr["raw"],rr["accepted"],flush=True)
def examlab():
    about="https://examlab.net/en/about";_,ab,soup=fetch(about);t=" ".join(" ".join(soup.stripped_strings).split())
    assert "CC BY-NC 4.0" in t and "share, and adapt non-commercially" in t and "Then I wrote the practice questions" in t and "KY" in t
    notice="docs/licenses/examlab-v33-CC-BY-NC-4.0.txt"
    P(notice).write_text("ExamLab (KY), https://examlab.net. Original educational practice content. CC BY-NC 4.0: https://creativecommons.org/licenses/by-nc/4.0/\nLicense and original-author statement: "+about+"\nAdaptations: public mock/practice question data converted to CertForge schema; source option explanations and source objective tags retained; independent review pending; prior exam versions explicitly marked.\n",encoding="utf8")
    rr=report("examlab")
    # Bounded use of published exam/practice links. No ID guessing, hidden APIs, access bypass or repeated sampling to exhaust a source.
    plans=[("gcpdev","gcp/pcd","PCD",3),("gcpnet","gcp/pcne","PCNE",3),("awsdevops","aws/dop-c02","DOP-C02",3),("awsassoc","aws/saa-c03","SAA-C03",1),("awspro","aws/sap-c02","SAP-C02 legacy relative to CertForge SAP-C03",1),("awssec","aws/scs-c02","SCS-C02 legacy relative to CertForge SCS-C03",1),("gcpeng","gcp/ace","ACE",1),("gcpca","gcp/pca","PCA",1),("gcpsec","gcp/pse","PSE",1)]
    for track,slug,version,nforms in plans:
        for form in range(nforms+1):
            mode="exam" if form<nforms else "practice";u="https://examlab.net/en/certs/"+slug+"/"+mode
            try:
                assert robot(u)
                _,_,landing=fetch(u)
                label="start mock exam" if mode=="exam" else "start a 20-question session"
                link=next(a for a in landing.find_all("a",href=True) if label in " ".join(a.stripped_strings).lower())
                start=urllib.parse.urljoin(u,link["href"]);assert urllib.parse.urlsplit(start).hostname=="examlab.net" and urllib.parse.urlsplit(start).path.startswith("/en/certs/"+slug+"/")
                final,b,soup=fetch(start);assert urllib.parse.urlsplit(final).path=="/en/certs/"+slug+"/"+mode+"/session"
                s=next((sc.get_text() or sc.string or "" for sc in soup.find_all("script") if re.search(r"\bconst questions\s*=\s*\[",sc.get_text() or sc.string or "")),None);assert s
                m=re.search(r"\bconst questions\s*=\s*",s);data,_=json.JSONDecoder().raw_decode(s[m.end():])
                assert isinstance(data,list) and (len(data)==20 if mode=="practice" else 40<=len(data)<=85)
                actual=urllib.parse.parse_qs(urllib.parse.urlsplit(final).query).get("ids",[])
                assert len(actual)==1 and set(actual[0].split(","))=={x["id"] for x in data}
                digest=sha(b);rr["pages"].append(dict(url=final,entry=u,raw=len(data),sha256=digest,track=track,sourceVersion=version,mode=mode,sourceIds=[x["id"] for x in data]))
                for x in data:
                    o=[clean(v["text"]) for v in x["options"]];keys=[i for i,v in enumerate(x["options"]) if v["isCorrect"] is True];assert all(isinstance(v["isCorrect"],bool) for v in x["options"])
                    if not keys or len(keys)==len(o):answer=[]
                    else:answer=o[keys[0]] if len(keys)==1 else [o[i] for i in keys]
                    e="\n".join(("Correct: " if v["isCorrect"] else "Incorrect: ")+clean(v["text"])+"\n"+clean(v.get("explanation","")) for v in x["options"])
                    if any(not v.get("explanation") for v in x["options"]):e=""
                    objective=x["domainSlug"]+" / "+x["topicName"]
                    add(rr,track,x["stem"],o,answer,e,"Source domain: "+x["domainSlug"],slug+"-"+x["id"],u,"sha256:"+digest,"ExamLab (KY)","CC-BY-NC-4.0",notice,version+"; independent objective mapping and technical/difficulty review pending",objective,[u,about],{"sourceTopic":x["topicName"],"sourceVersion":version})
                print("V33_EXAMLAB_PAGE",track,mode,len(data),rr["accepted"],flush=True)
            except Exception as exc:failures.append(dict(source="examlab",page=u,error=repr(exc)))
            time.sleep(1.1)
    print("V33_EXAMLAB",rr["raw"],rr["accepted"],flush=True)
for name,fn in [("perfectmarks",perfectmarks),("libretexts",pfmp),("examlab",examlab)]:
    try:fn()
    except Exception as e:failures.append(dict(source=name,error=repr(e)))
raw=sum(r["raw"] for r in reports);staged=sum(map(len,rows.values()))
assert raw==staged+len(excluded)
assert staged>=100,("No meaningful acquisition",failures)
wrapper=";const normalize=s=>s.toLowerCase().trim().replace(/\\s+/g,' ');const seen=new Set(Object.values(window.BANKS).flat().map(q=>normalize(q.question)));for(const [id,items] of Object.entries(packs)){for(const item of items){const key=normalize(item.question);if(!seen.has(key)){window.BANKS[id].push(item);seen.add(key);}}}})();\n"
for track,items in rows.items():
    for start in range(0,len(items),80):
        f=f"questions-licensed-v33a-{track}-{start//80+1}.js";files.append(f);P(f).write_text("/* Licensed original practice material. Attribution, license notices and source version retained per question. */\n(function(){const packs="+json.dumps({track:items[start:start+80]},ensure_ascii=True,separators=(",",":"))+wrapper,encoding="utf8")
manifest=dict(batch="V33A",baseline=baseline,staged=staged,raw=raw,files=files,sources=reports,tracks=[dict(track=t,baseline=len(banks[t]),accepted=len(items)) for t,items in rows.items()],excluded=len(excluded),failures=failures,activation="Study-only; ITIL 4 and older AWS versions explicitly marked; no replica claim")
write("imports/V33A-MANIFEST.json",manifest);write("imports/review/V33A-EXCLUSIONS.json",excluded)
p=P("imports/BULK-REGISTRY.json");reg=json.loads(p.read_text());assert not any(x["id"]=="V33A" for x in reg["batches"]);reg["batches"].append(dict(id="V33A",manifest="imports/V33A-MANIFEST.json",staged=staged,files=files));write(p,reg)
p=P("index.html");s=p.read_text();anchor='<script src="labs.js?v=27b">';assert s.count(anchor)==1;p.write_text(s.replace(anchor,"".join(f'<script src="{f}?v=33a"></script>' for f in files)+anchor),encoding="utf8")
old=r"(q.sourceLicense==='CC-BY-NC-4.0'&&/^https:\/\/passpup\.com\/exams\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(q.sourceURL))"
new=old+r"||(q.sourceLicense==='CC-BY-4.0'&&q.sourceAuthor==='LibreTexts (De Anza - 95L)'&&/^https:\/\/workforce\.libretexts\.org\/Workbench\/De_Anza_-_95L\/0[1-9]:_[A-Za-z0-9_-]+\/[1-9]\.04:_PfMP_style_questions$/.test(q.sourceURL))||(q.sourceLicense==='CC-BY-NC-SA-4.0'&&q.sourceAuthor==='Perfectmarks.ca'&&q.sourceURL==='https://perfectmarks.ca/itil4/')||(q.sourceLicense==='CC-BY-NC-4.0'&&q.sourceAuthor==='ExamLab (KY)'&&/^https:\/\/examlab\.net\/en\/certs\/(?:gcp|aws)\/[a-z0-9-]+\/(?:exam|practice)$/.test(q.sourceURL))"
for path in ["tests/bulk-acquisition.cjs","tests/validate.cjs"]:
    p=P(path);s=p.read_text();assert s.count(old)==1,path;p.write_text(s.replace(old,new),encoding="utf8")
with P("docs/SOURCES.md").open("a") as f:f.write(f"\n## V33A licensed multi-source acquisition\n\n{staged} new study-only questions of {raw} retrieved candidates, from public licensed Perfectmarks ITIL 4, LibreTexts De Anza PfMP and ExamLab practice material where retrieval and validation succeeded. Explicit source-version labels; no current-version or timed-exam approval. Item source IDs, per-page hashes, source failures and duplicate exclusions are preserved in imports/V33A-MANIFEST.json and imports/review/V33A-EXCLUSIONS.json. No upstream scripts executed.\n")
print("V33A_RECONCILED",json.dumps({k:v for k,v in manifest.items() if k!="sources"}),flush=True)
