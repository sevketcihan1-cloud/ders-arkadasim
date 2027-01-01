"""Üniversite sınavı içeriğini denetler: biçim + her sorunun cevabını sorudan bağımsız yeniden hesaplar.
Kullanım: python -X utf8 kurulum/sinav_denetle.py [--baglanti]"""
import json, math, re, sys, itertools as I
from fractions import Fraction as F
from pathlib import Path
K = Path(__file__).resolve().parent.parent / "sinav" / "icerik"
D = json.loads((K / "tyt-mat.json").read_text("utf8")); S = json.loads((K / "sinavlar.json").read_text("utf8"))
tam = range(-200, 2001)
def tek(l): l = list(l); assert len(l) == 1, l; return l[0]
def kok(n, k):  # n = k√r yazımı
    d = max(i for i in range(1, 60) if k % (i * i) == 0); return f"{n*d}√{k//(d*d)}"
def boler(n): return [i for i in range(1, n + 1) if n % i == 0]
ab = [(a, b) for a in range(1, 10) for b in range(10)]
def mantik():
    m = {"p ⇒ q": lambda p, q: (not p) or q, "p ∨ q": lambda p, q: p or q, "q ⇒ p": lambda p, q: (not q) or p,
         "p′ ∨ q′": lambda p, q: not p or not q, "p ⇔ q′": lambda p, q: p == (not q), "q′ ⇒ p′": lambda p, q: q or not p,
         "p′ ⇒ q′": lambda p, q: p or not q, "p ∧ q′": lambda p, q: p and not q, "p ∨ q′": lambda p, q: p or not q}
    return m
M = mantik(); DB = [(p, q) for p in (True, False) for q in (True, False)]
GUN = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]
def denk(l, f): return tek(x for x in l if all(bool(M[x](p, q)) == bool(f(p, q)) for p, q in DB))
sec = lambda id, i: next(k for k in D["konular"] if k["id"] == id)["soru"][i]["sec"]
def medyan(l): l = sorted(l); n = len(l); return F(l[(n-1)//2] + l[n//2], 2)
H = {
"kesir": [F(2,3)+F(5,6)-F(1,2), F(2,3)*F(3,4)*F(4,5), F(3,10)+F(125,100)/F(1,2), tek(x for x in tam if x*F(3,5)==42),
  lambda: tek(s for s in sec("kesir",4) if F(7,12) < F(s.strip("{}")) < F(3,4)), F(36,10)+F(285,100)-F(15,100)],
"uslu-koklu": [F(2**5*4**3, 8**2), lambda: "6√2" if abs(math.sqrt(50)+math.sqrt(18)-math.sqrt(8)-6*math.sqrt(2))<1e-9 else "?", tek(x for x in range(9) if 3**(x+1)+3**x==108),
  lambda: "3,6 · 10⁻⁴" if abs(3.6e-4-0.00036)<1e-12 else "?", lambda: "2√3" if abs(6/math.sqrt(3)-2*math.sqrt(3))<1e-9 else "?", lambda: "5 · 2⁷" if 5*2**3*2**4==5*2**7 else "?"],
"temel": [lambda: tek(n for n, f in {"a² + b": lambda a,b:a*a+b, "a · b": lambda a,b:a*b, "a + b + 1": lambda a,b:a+b+1, "3a + 1": lambda a,b:3*a+1, "b² + 2a": lambda a,b:b*b+2*a}.items() if all(f(a,b)%2 for a in range(-9,10,2) for b in range(-8,9,2))),
  tek(10*a+b for a,b in ab if a+b==10 and 9*(a-b)==36), tek(x+2 for x in range(1,99,2) if 3*x==81),
  max(n for n in range(100,1000) if n%2==0 and len(set(str(n)))==3)-min(n for n in range(100,1000) if len(set(str(n)))==3), -3-(-5)*2+F(4**2,-8), sum(10*a+b==7*(a+b) for a,b in ab)],
"bolunebilme": [tek(a for a in range(10) if (502+10*a)%9==0), math.gcd(48,72), lambda: "09.%02d" % next(t for t in range(1,999) if t%12==0 and t%18==0), len(boler(360)), 8*13+5, (84//math.gcd(84,60))*(60//math.gcd(84,60))],
"esitsizlik": [sum(x for x in tam if abs(2*x-6)==10), max(x for x in tam if 3*x-5<2*x+4), sum(-2<x<=3 for x in tam), max(math.floor(2-F(x,100)) for x in range(-299,500)), sum(x for x in tam if abs(x-4)<=3), tek({abs(x)+abs(x-3)-abs(2*x) for x in range(-50,0)})],
"kume-mantik": [sum({1,2,3,4}-{3,4,5}), 18+15-(30-4), sum(1 for r in range(2,6) for _ in I.combinations(range(5),r)), lambda: tek(s for s in sec("kume-mantik",3) if not M[s](True,False)), None, lambda: denk(sec("kume-mantik",5), lambda p,q: (not p) or q)],
"fonksiyon": [(3*4-2)+(3*0-2), 2*(5-3)+1, tek(4*x+3 for x in tam if 2*x-1==5), 4-F(10-4,3-1), tek(x for x in tam if 5*x-4==11), tek(x for x in tam if 25*x+40==190)],
"problem": [tek(x for x in tam if 3*x+7==5*x-9), tek(t for t in range(99) if 38+t==3*(8+t)), tek(a for a in range(21) if 4*a+2*(20-a)==64), tek(6*s+4 for s in range(1,99) if 6*s+4==7*s-3), 120*F(3,4)*F(2,3), tek(d for k in range(1,99) for d in range(1,99) if 3*k+2*d==95 and k+4*d==115)],
"oran": [tek(b-a for a in range(1,64) for b in [64-a] if 5*a==3*b), F(6*10,4), F(2400*5,12), F(4*9,6), F(6*250000,100000), F(300*20,12)],
"yuzde": [F(80*15,100), 400*F(12,10)*F(8,10), 500/F(125,100), F(300*20,400), F(40*60,50), F(45*100,30)*F(8,10)],
"hareket": [90*F(7,3), F(360,120), F(50,20), 2/(F(1,60)+F(1,90)), F(500,20), F(240-60, 240//80-1)],
"tekrar": [lambda: GUN[(1+100)%7], lambda: ("KALEM"*20)[72], sum((g-1)%7==1 for g in range(1,31)), 3**50%10, sum(t%7<4 for t in range(60)), len(range(0,21,2))],
"istatistik": [5*8-(4+7+9+12), medyan([3,8,5,12,8,6]), 45*360//90, 60-40, lambda: "Açıklık", F(12*70+8*80,20)],
"olasilik": [sum(1 for _ in I.permutations(range(5),3)), sum(1 for _ in I.combinations(range(6),2)), F(sum(a<3 and b<3 for a,b in I.combinations(range(8),2)),28), F(sum(a+b==9 for a in range(1,7) for b in range(1,7)),36), 3*4*2, F(sum(any(x) for x in I.product((0,1),repeat=3)),8)],
"ucgen": [F(180*4,9), sum(x<14 and x+5>9 for x in range(1,99)), F(180-40,2), 110-45, min(min(12,b,30-12-b) for b in range(1,18) if len({12,b,18-b})<3 and max(12,b,18-b)*2<30), lambda: " < ".join(k for _,k in sorted([(50,"a"),(60,"b"),(70,"c")]))],
"dik-ucgen": [math.isqrt(81+144), math.isqrt(169-25), F(60,2), F(16,10)*10/2, lambda: "9√3" if abs(math.sqrt(3)/4*36-9*math.sqrt(3))<1e-9 else "?", F(6*10,4)],
"cokgen": [4*180, 360//40, math.isqrt(144+(17-12)**2), F(16,2)*5, math.isqrt(36+64), F(120*120,100)-100],
"daire": [lambda: f"{7*7}π", F(20,2), lambda: f"{144*30//360}π", 2*math.isqrt(10**2-6**2), F(110,2), math.isqrt(6**2+8**2)],
"kati": [2*(12+15+20), 6*tek(a for a in range(20) if a**3==64)**2, lambda: f"{3*3*10}π", 2**3, F(6000,600), 2*(3*3+3*6+3*6)]}
def sayi(s):
    s = s.replace("−", "-").replace(",", "."); m = re.fullmatch(r"\{(-?\d+)/(\d+)\}", s)
    return F(int(m[1]), int(m[2])) if m else F(s)
hata = []; n = 0; elle = 0
for k in D["konular"]:
    if not (len(k["anlat"]) >= 5 and len(k["ornek"]) == 2 and len(k["hata"]) == 2 and len(k["soru"]) == 6): hata.append((k["id"], "eksik bölüm"))
    for i, q in enumerate(k["soru"]):
        n += 1; h = H[k["id"]][i]
        if len(set(q["sec"])) != 5 or not q["c"]: hata.append((k["id"], i+1, "şık/çözüm"))
        if h is None: elle += 1; continue
        h = h() if callable(h) else h
        try: esit = q["sec"][0] == h if isinstance(h, str) else sayi(q["sec"][0]) == h
        except ValueError: esit = False
        if not esit: hata.append((k["id"], i+1, q["sec"][0], str(h)))
        deger = []
        for s in q["sec"]:
            try: deger.append(sayi(s))
            except ValueError: pass
        if len(set(deger)) != len(deger): hata.append((k["id"], i+1, "iki şık eş değerde"))
kimlik = {k["id"] for k in D["konular"]}
for y in S["yillar"]:
    for t in y.get("testler", []):
        if t["ders"] != "tyt-mat": continue  # AYT: sinav_ayt_cozucu.py
        if len(t["konu"]) != 40 or set(t["konu"]) - kimlik: hata.append((y["y"], "eşleme"))
        print(y["y"], t["ad"], "konusuz kalan:", kimlik - set(t["konu"]) or "yok")
if "--baglanti" in sys.argv:
    from concurrent.futures import ThreadPoolExecutor; import urllib.request
    def bak(u):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}, method="HEAD"), timeout=20) as r: return u, r.status, r.headers.get("Content-Type")
        except Exception as e: return u, str(e), ""
    L = [y[a] for y in S["yillar"] for a in ("sayfa", "tyt", "ayt")]
    for u, d, t in ThreadPoolExecutor(6).map(bak, L):
        if d != 200: hata.append((u, d))
    print(len(L), "bağlantı denendi")
print(n, "soru,", elle, "elle denetlenen"); print("HATA:", *hata, sep="\n") if hata else print("TAMAM"); sys.exit(bool(hata))
