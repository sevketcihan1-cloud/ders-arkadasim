# cevap anahtarı denetimi: soruları karışık şıkla, cevapsız yazar (kor), gelen cevapları karşılaştırır (bak)
import json,random,sys,glob,os
K="C:/Users/sevke/Documents/eysaneliz-site-ingilizce/ingilizce-kursu/icerik/"; S=os.path.dirname(os.path.abspath(__file__))+"/kor/"
os.makedirs(S,exist_ok=True)
def sor(u):
    k=json.load(open(K+u+".json",encoding="utf-8")); l=[("g%d"%i,q,"") for i,q in enumerate(k["sorular"])]+[("k%d"%i,dict(y["soru"],s=y["soru"]["s"]+" [BAĞLAM: "+json.dumps(y["bloklar"],ensure_ascii=False)+"]" if y["tur"]=="sahne" else y["soru"]["s"]),"") for i,y in enumerate(k["yollar"])]
    l+=[("o%d"%i,q,"") for i,q in enumerate(k["okuma"]["sorular"])]+[("d%d"%i,q,"") for i,q in enumerate(k["dinleme"]["sorular"])]
    out=[]
    for n,q,_ in l:
        s=list(range(len(q["sec"]))); random.Random(u+n).shuffle(s); out.append((n,q,s))
    return k,out
if sys.argv[1]=="kor":
    for u in sys.argv[3:]:
        k,l=sor(u); t=["## "+u,"OKUMA: "+" ".join(k["okuma"]["metin"]),"DİNLEME ("+k["dinleme"]["ad"]+"): "+" / ".join(a+": "+b for a,b in k["dinleme"]["satir"])]
        for n,q,s in l: t.append("%s) %s\n%s"%(n,q["s"],"\n".join(" %s. %s"%("ABCD"[i],q["sec"][j]) for i,j in enumerate(s))))
        t+=["YAZMALI"]+["y%d) %s"%(i,q["s"]) for i,q in enumerate(k["yazmali"])]
        open(S+sys.argv[2]+".txt","a",encoding="utf-8").write("\n".join(t)+"\n\n")
else:
    import re
    for f in sys.argv[2:]:
        c=json.load(open(S+f,encoding="utf-8"))
        for u,a in c.items():
            k,l=sor(u)
            for n,q,s in l:
                x=a.get(n,"?"); d="ABCD"[s.index(0)]
                if x[:1]!=d or len(x)>1: print(u,n,"|",q["s"].replace("\n"," / "),"| anahtar:",q["sec"][0],"| verilen:",x,q["sec"][s["ABCD".index(x[0])]] if x[:1] in "ABCD" and "ABCD".index(x[0])<len(s) else "")
            for i,q in enumerate(k["yazmali"]):
                x=a.get("y%d"%i,"?"); sd=lambda z:re.sub(r"[^a-z ]","",z.lower().replace("’","'")).strip()
                if sd(x) not in [sd(z) for z in q["c"]]: print(u,"y%d"%i,"|",q["s"],"| anahtar:",q["c"],"| verilen:",x)
