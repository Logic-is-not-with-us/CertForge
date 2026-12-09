import hashlib,json,re,urllib.request,urllib.parse
from bs4 import BeautifulSoup
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"CertForge educational acquisition"}),timeout=25) as f:
        data=f.read(5_000_001); final=f.geturl()
    assert len(data)<=5_000_000
    return final,data
def probe(name,url):
    try:
        final,b=get(url);s=BeautifulSoup(b,"html.parser");txt=" ".join(s.stripped_strings)
        print("PAGE",name,final,len(b),hashlib.sha256(b).hexdigest(),s.title.get_text(strip=True) if s.title else None,flush=True)
        if name=="pfmp":
            print("PFMP_LICENSE",[(m.start(),b[max(0,m.start()-80):m.start()+180].decode("utf8","replace")) for m in list(re.finditer(rb"license:ccby|licenseversion:40|CC BY 4\.0|creativecommons.org/licenses/by/4.0",b,re.I))[:6]])
            for h in s.find_all(["h2","h3","h4"]):
                if re.search("sample questions|answer key",h.get_text(" ",strip=True),re.I):print("PFMP_HEADING",h.name,h.get_text(" ",strip=True),str(h.find_next_sibling())[:1200])
        for sc in s.find_all("script"):
            if sc.get("src"):
                u=urllib.parse.urljoin(final,sc["src"])
                if urllib.parse.urlsplit(u).hostname==urllib.parse.urlsplit(final).hostname:
                    _,js=get(u); j=js.decode("utf8","replace")
                    print("STATIC_SCRIPT",name,u,len(js),j[:700])
                    for m in list(re.finditer(r"\b(?:const|let|var)\s+(\w+)\s*=\s*([\[\{])",j))[:20]:print("STATIC_LITERAL",m[1],j[m.start():m.start()+300].replace("\n"," "))
            else:
                j=sc.get_text() or sc.string or ""
                if len(j)>500:print("INLINE_SCRIPT",name,sc.get("type"),sc.get("id"),len(j),j[:1500])
                for m in list(re.finditer(r"\b(?:const|let|var)\s+(\w+)\s*=\s*([\[\{])",j))[:20]:print("INLINE_LITERAL",m[1],j[m.start():m.start()+400].replace("\n"," "))
        if name=="examlab":
            print("EXAMLAB_PUBLIC_LINKS",[(a.get_text(" ",strip=True)[:60],a.get("href")) for a in s.find_all("a",href=True) if "practice/session" in a["href"] or "mock/session" in a["href"]])
    except Exception as e:print("PROBE_ERROR",name,type(e).__name__,str(e))
probe("perfectmarks","https://perfectmarks.ca/itil4/")
probe("pfmp","https://workforce.libretexts.org/Workbench/De_Anza_-_95L/01:_Foundations-_Projects_Programs_and_Portfolios/1.04:_PfMP_style_questions")
probe("examlab","https://examlab.net/en/certs/gcp/pcd/practice/session?ids=q_pcd_log_b3_004,q_pcd_msa_b3_006,q_pcd_iac_002,q_pcd_sec_005,q_pcd_cnd_b3_002,q_pcd_run_b2_003,q_pcd_ar_004,q_pcd_cnd_006,q_pcd_gae_007,q_pcd_gke_b3_004,q_pcd_psub_b3_003,q_pcd_smkms_b3_002,q_pcd_iam_b2_003,q_pcd_iap_b3_005,q_pcd_fsbt_002,q_pcd_cache_007,q_pcd_gae_002,q_pcd_cep_b3_005,q_pcd_cnd_b3_005,q_pcd_sqlspn_b3_002")
