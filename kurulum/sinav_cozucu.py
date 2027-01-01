"""Yayınlanacak deneme ve ek test sorularını YALNIZ YAZILI METNİNDEN yeniden çözer (üreteçten habersiz).
Ayrıca çözüm metnindeki her 'işlem = sonuç' eşitliğini hesaplar. Kullanım: python -X utf8 kurulum/sinav_cozucu.py"""
import functools, json, math, re, sys, statistics, itertools as I
from collections import Counter
from fractions import Fraction as F
from pathlib import Path
K = Path(__file__).resolve().parent.parent / "sinav" / "icerik"; oku = lambda a: json.loads((K/a).read_text("utf8"))
UST = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻", "0123456789-"); SY = r"\{\d+/\d+\}|\d+,\d+|\d+"
GUN = ["pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi", "pazar"]
def sayi(s):
    s = s.replace("−", "-").replace(",", "."); m = re.fullmatch(r"\{(\d+)/(\d+)\}", s)
    return F(int(m[1]), int(m[2])) if m else F(s)
def N(s): return [sayi(x) for x in re.findall(SY, s)]
@functools.lru_cache(None)
def derle(e):
    e = re.sub(r"(\d) (?=\d{3}(?!\d))", r"\1", e.replace("TL", ""))
    e = re.sub(SY, lambda m: f"F('{sayi(m[0])}')", e); e = re.sub(r"[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+", lambda m: f"**({m[0].translate(UST)})", e)
    e = re.sub(r"(?<=\))x", "*x", e); e = e.replace("·", "*").replace("÷", "/").replace("−", "-")
    e = re.sub(r"(?<=\))√", "*√", e); e = re.sub(r"√(F\('[\d/]+'\))", r"sq(\1)", e).replace("√", "sq"); e = re.sub(r"\|([^|]+)\|", r"abs(\1)", e).replace("π", "*1")
    return compile(e, "ifade", "eval")
def ev(e, **v): return eval(derle(e), {"F": F, "sq": math.sqrt, "abs": abs}, v)
def tek(l): l = list(set(l)); assert len(l) == 1, l; return l[0]
def ara(f, a=0, b=2001): return tek(x for x in range(a, b) if f(x))
def yakin(a, b): return abs(float(a)-float(b)) < 1e-9*max(1, abs(float(b)))
def sifat(m, kel): return next(i for i, k in enumerate(kel) if k in m)
def dikgen(h, a): return ara(lambda v: v*v+a*a == h*h, 1)
def kup(n): return Counter(sum(v in (1, n) for v in p) for p in I.product(range(1, n+1), repeat=3))
def takvim(g, n):
    for _ in range(abs(n)): g = (g+(1 if n > 0 else -1)) % 7
    return GUN[g]
def prizma(a, b, c): return sum(2*p*q for p, q in I.combinations((a, b, c), 2))
def mantik(s, v):
    s = s.strip()
    while s.startswith("(") and s.endswith(")") and ")" not in s[1:-1]: s = s[1:-1]
    der = 0; yer = None
    for i, c in enumerate(s):
        der += (c == "(")-(c == ")")
        if c in "∧∨⇒" and der == 0: yer = i
    if yer is None: return v[s[0]] != s.endswith("′")
    a, b = mantik(s[:yer], v), mantik(s[yer+1:], v); return {"∧": a and b, "∨": a or b, "⇒": b if a else True}[s[yer]]
def parite(q, s, ist):
    pa = 0 if "a çift" in q else 1; pb = 0 if "b çift" in q else 1; f = re.sub(r"(\d)([ab])", r"\1*\2", s.replace("²", "**2").replace("·", "*").replace("−", "-"))
    return all(eval(f, {"a": a, "b": b}) % 2 == ist for a in range(2+pa, 12, 2) for b in range(2+pb, 12, 2))
def kume(q):
    a, b = (set(map(int, re.findall(r"\d+", x))) for x in re.findall(r"\{([^}]+)\}", q)); i = re.search(r"\. (\S) (\S) (\S) kümesi", q)
    l, r = (a, b) if i[1] == "A" else (b, a); return sum({"\\": l-r, "∩": l & r, "∪": l | r}[i[2]])
def zar(q):
    h = tek(x for x in re.findall(r"(?:toplamının|farkının) (\d+)", q)); h = int(h); u = 0
    for a in range(1, 7):
        for b in range(1, 7):
            t = abs(a-b) if "farkının" in q else a+b; u += t > h if "büyük" in q else t < h if "küçük" in q else t == h
    return F(u, 36)
def para(q):
    n = int(re.search(r"art arda (\d)", q)[1]); m = re.search(r"tam (\d) kez", q); u = 0
    for p in I.product("YT", repeat=n):
        h = p.count("T" if "tura gelme" in q else "Y"); u += h == int(m[1]) if m else h > 0 if "en az bir" in q else len(set(p)) == 2
    return F(u, 2**n)
def torba(q):
    a, b = map(int, re.search(r"(\d+) mavi, (\d+) kırmızı", q).groups()); L = list(I.combinations("M"*a+"K"*b, 2))
    return F(sum(x == y == "M" if "ikisinin de mavi" in q else (x != y if "farklı renkte" in q else x == y) for x, y in L), len(L))
def rakam(q):
    L = re.findall(r"\d", q.split(" rakamları")[0]); b = 3 if "üç basamaklı" in q else 4
    return sum(1 for s in range(10**(b-1), 10**b) if len(set(str(s))) == b and set(str(s)) <= set(L) and ("çift" not in q or s % 2 == 0))
def dogrusal(q): m = re.findall(r"f\((\d+)\)(?: = (−?\d+))?", q); (p, A), (r, B), (k, _) = m; p, r, k, A, B = int(p), int(r), int(k), sayi(A), sayi(B); e = (B-A)/(r-p); return A-e*p+e*k
def ikizkenar(q):
    c, a = map(int, N(q)[:2]); return min(min(t) for x in range(1, c) for t in [(x, x, c-2*x)] if t[2] > 0 and 2*x > t[2] and a in t)
def fx(q, ad): return re.search(ad+r" = ([^,?]+?) (?:ve|olduğuna)", q)[1]
def esitsizlik(q): return [x for x in range(-300, 301) if (lambda s: ev(s[0], x=x) < ev(s[1], x=x))(re.match(r"(.+?) eşitsizliğini", q)[1].split(" < "))]
def mutlak(q): m = re.match(r"\|(.+?)\| ([=≤]) (\d+)", q); return [x for x in range(-300, 301) if (abs(ev(m[1], x=x)) == int(m[3]) if m[2] == "=" else abs(ev(m[1], x=x)) <= int(m[3]))]
SIRALI = {"beşgen": 5, "altıgen": 6, "yedigen": 7, "sekizgen": 8, "dokuzgen": 9, "ongen": 10, "on ikigen": 12}
def kenar(q): return next(v for k, v in SIRALI.items() if f"Bir {k}in" in q or f"Bir {k}ın" in q)
def isik(a, b, n): return sum(1 for s in range(int(n)) if s % (a+b) < a)
def zil(q): a, b, s = re.search(r"Biri (\d+), diğeri (\d+).*saat (\d+)\.00", q).groups(); t = next(t for t in range(1, 999) if t % int(a) == 0 and t % int(b) == 0); return "%02d.%02d" % (int(s)+t//60, t % 60)
def su(L, a, b, P):
    v = t = 0
    while t < P: t += a if v < L else b; v += 1
    assert t == P; return v
def kare_bol(A, B): return min(F(A*B, k*k) for k in range(1, 400) if A % k == B % k == 0)
def fidan(A, B): return min(F(2*(A+B), k) for k in range(1, 400) if A % k == B % k == 0)
def yeni_hiz(T, v, y1): return (T-y1)/(T/v-1)
# (metinde aranan, çözücü(q, sayılar, şıklar))
C = [
 (r"\) · \(1 [+−].*işleminin", lambda q, n, s: ev(q.split(" işleminin")[0])), (r"bilimsel gösterimi", lambda q, n, s: tek(x for x in s if 1 <= n_ilk(x) < 10 and ev(x) == sayi(q.split(" ")[0]))),
 (r"işleminin sonucu", lambda q, n, s: ("yaklasik", ev(q.split(" işleminin")[0]))),
 (r"kadarı (kullanılınca|gidilince|satılınca)", lambda q, n, s: ara(lambda x: x-x*n[0] == n[1])), (r"ile \S+ arasındadır", lambda q, n, s: tek(x for x in s if min(n) < sayi(x) < max(n))),
 (r"sayfalık bir kitabın", lambda q, n, s: n[0]-n[0]*n[1]-(n[0]-n[0]*n[1])*n[2]),
 (r"[ˣ]", lambda q, n, s: ara(lambda x: (lambda p, t, i, M: p**(x+t)+i*p**x == M)(int(q[0]), int(q[3].translate(UST)), 1 if "+" in q[4:8] else -1, int(re.search(r"= (\d+)", q)[1])), 0, 12)),
 (r"bakteri", lambda q, n, s: tek(x for x in s if ev(x) == ev(re.search(r"Başlangıçta (\S+ · \S+)", q)[1])*2**int(int(re.search(r"(\d+) saat sonra", q)[1])*60/(int(re.search(r"(\d+) dakikada", q)[1]) if "dakikada" in q else 60)))),
 (r"AB sayısı, BA", lambda q, n, s: ara(lambda x: sum(map(int, str(x))) == n[0] and x-int(str(x)[::-1]) == n[1], 10, 100)),
 (r"Ardışık", lambda q, n, s: tek((max if "büyüğü" in q else min)(L) for b in range(1, 99) for a in [1 if " tam sayının" in q else 2] for L in [[b+a*i for i in range({"üç": 3, "beş": 5, "yedi": 7}[q.split()[1]])]] if sum(L) == n[0] and ("tek" not in q or b % 2) and ("çift" not in q or b % 2 == 0))),
 (r"A² \+ B² kaçtır", lambda q, n, s: tek(a*a+b*b for a in range(10) for b in range(10) if a+b == n[0] and a*b == n[1])), (r"kesinlikle", lambda q, n, s: tek(x for x in s if parite(q, x, 1 if "kesinlikle tek" in q else 0))),
 (r"en büyük iki basamaklı sayı ile", lambda q, n, s: (lambda L: max(L)-min(L))([x for x in range(10, 100) if x % 11 and x//10+x % 10 == n[0]])),
 (r"A(\d) sayısı (\d) ile", lambda q, n, s: (lambda L: sum(L) if "toplamı" in q else tek(L))([a for a in range(10) if int(re.search(r"(\d\dA\d)", q)[1].replace("A", str(a))) % int(re.search(r"sayısı (\d) ile", q)[1]) == 0])),
 (r"iki zil", lambda q, n, s: zil(q)), (r"pozitif tam bölen", lambda q, n, s: sum(n[0] % i == 0 for i in range(1, int(n[0])+1))), (r"bölüm \d+, kalan", lambda q, n, s: ara(lambda x: x//n[0] == n[1] and x % n[0] == n[2])),
 (r"bölümünden kalan kaçtır", lambda q, n, s: tek((n[0]*t+n[1]) % n[2] for t in range(99))), (r"kaç kare elde", lambda q, n, s: kare_bol(*map(int, n[:2]))), (r"En az kaç fidan", lambda q, n, s: fidan(*map(int, n[:2]))),
 (r"kalanını veren en küçük üç", lambda q, n, s: next(x for x in range(100, 999) if all(x % b == n[3] for b in n[:3]))),
 (r"^\|.*(denklemini|eşitsizliğini)", lambda q, n, s: math.prod(mutlak(q)) if "çarpımı" in q else sum(mutlak(q)) if "toplamı" in q else len(mutlak(q))), (r"sağlayan en büyük x", lambda q, n, s: max(esitsizlik(q))),
 (r"en büyük tam sayı değeri", lambda q, n, s: (lambda b, e: max(v for v in range(-200, 200) if min(ev(e, x=b[0]), ev(e, x=b[1])) < v < max(ev(e, x=b[0]), ev(e, x=b[1]))))([sayi(x) for x in re.search(r"(−?\d+) < x < (−?\d+)", q).groups()], re.search(r"göre (.+?) ifadesinin", q)[1])),
 (r"x − y farkı", lambda q, n, s: (lambda b: max(x-z for x in range(-20, 20) for z in range(-20, 20) if b[0] < x < b[1] and b[2] < z < b[3]))([int(sayi(x)) for x in re.search(r"(−?\d+) < x < (−?\d+) ve (−?\d+) < y < (−?\d+)", q).groups()])),
 (r"kişilik bir kursta", lambda q, n, s: (lambda o: n[1]-o if "Yalnız" in q else o)(ara(lambda o: n[1]+n[2]-o+n[3] == n[0]))), (r"alt kümesi", lambda q, n, s: sum(1 for k in range(int(n[0])+1) for _ in I.combinations(range(int(n[0])), k) if (k >= n[1] if "en az" in q else k <= n[1]))),
 (r"kümesinin elemanlarının", lambda q, n, s: kume(q)), (r"önermelerden", lambda q, n, s: tek(x for x in s if mantik(x, {a: b == "doğru" for a, b in re.findall(r"([pqs]) önermesi (doğru|yanlış)", q)}) == ("hangisi doğrudur" in q))),
 (r"f∘g", lambda q, n, s: ev(fx(q, r"f\(x\)"), x=ev(fx(q, r"g\(x\)"), x=F(re.search(r"\)\((\d+)\) kaç", q)[1])))), (r"doğrusal", lambda q, n, s: dogrusal(q)),
 (r"f⁻¹", lambda q, n, s: ara(lambda x: ev(fx(q, r"f\(x\)"), x=F(x)) == sayi(re.search(r"f⁻¹\((.+?)\)", q)[1]), -200, 200)),
 (r"^f\(.*x.*\) =", lambda q, n, s: (lambda ic, dis, z: tek(ev(dis, x=F(x)) for x in range(-99, 99) if ev(ic, x=F(x)) == z))(*(lambda m: (m[1], m[2], sayi(m[3])))(re.match(r"f\((.+?)\) = (.+?) olduğuna göre f\((.+?)\)", q)))),
 (r"takside", lambda q, n, s: ara(lambda x: n[0]+n[1]*x == n[2])), (r"katının .* eksiğine", lambda q, n, s: ara(lambda x: n[0]*x+n[1] == n[2]*x-n[3])), (r"Bir anne", lambda q, n, s: ara(lambda t: n[0]+t == n[2]*(n[1]+t), 0, 99)),
 (r"otoparkta", lambda q, n, s: tek((a if "Kaç araba" in q else m) for a in range(99) for m in range(99) if a+m == n[0] and 4*a+2*m == n[1])), (r"salondaki sıra", lambda q, n, s: tek(n[0]*k+n[1] for k in range(1, 200) if n[0]*k+n[1] == n[2]*k-n[3])),
 (r"kalem ile", lambda q, n, s: tek(x for x in range(1, 500) for k in [n[5]-n[4]*x] if k > 0 and n[0]*k+n[1]*x == n[2])), (r"farkları", lambda q, n, s: tek((max if "büyüğü" in q else min)(x, n[0]-x) for x in range(300) if abs(2*x-n[0]) == n[1])),
 (r"^Ece’nin", lambda q, n, s: ara(lambda v: n[0]-v == n[1]+v)), (r"Bir işi Can", lambda q, n, s: next(g for g in range(1, 99) if F(g)/n[0]+F(g)/n[1] >= 1)), (r"yarışmada", lambda q, n, s: ara(lambda d: n[1]*d-n[2]*(n[0]-d) == n[3], 0, int(n[0])+1)),
 (r"müzeye", lambda q, n, s: ara(lambda c: n[1]*c+n[0]*(n[2]-c) == n[3], 0, int(n[2])+1)), (r"Üç kardeş", lambda q, n, s: ara(lambda x: x+(x+n[0])+n[1]*(x+n[0]) == n[2])), (r"ilçede suyun", lambda q, n, s: su(*n[:4])),
 (r"Aklımdan", lambda q, n, s: ara(lambda x: (x+n[0])*n[1]-n[2] == n[3])), (r"b − a", lambda q, n, s: tek(n[1]-2*a for a in range(1, 999) if F(a)/(n[1]-a or 1) == n[0])), (r"çalışan \d+ işçi", lambda q, n, s: n[0]*n[1]/n[2]),
 (r"doğru orantılı olarak", lambda q, n, s: n[0]*(max if "En çok" in q else min)(n[1:4])/sum(n[1:4])), (r"ters orantılıdır", lambda q, n, s: n[0]*n[1]/n[2]),
 (r"Ölçeği", lambda q, n, s: (lambda m: F(int(m[1]+"000"))*int(m[2])/100000)(re.search(r"1 : (\d+) 000 olan.* uzaklık (\d+) cm", q))), (r"zamlı fiyat üzerinden", lambda q, n, s: n[0]*(1+n[1]/100)*(1-n[2]/100)),
 (r"Bir satıcı", lambda q, n, s: n[1]/(1+(n[0] if "kârla" in q else -n[0])/100)), (r"saf su", lambda q, n, s: n[0]*n[1]/(n[1]+n[2])), (r"şerbet", lambda q, n, s: (n[0]*n[1]+n[2]*n[3])/(n[1]+n[3])), (r"^%\d+ kadarı", lambda q, n, s: n[1]*100/n[0]*n[2]/100),
 (r"saat \d+ dakikada kaç kilometre", lambda q, n, s: n[0]*(n[1]+n[2]/60)), (r"birbirine doğru", lambda q, n, s: n[0]/(n[1]+n[2])), (r"saat sonra yetişir", lambda q, n, s: ara(lambda h: n[0]*h == n[1]+n[2]*h)),
 (r"ortalama hızı", lambda q, n, s: 2/(1/n[0]+1/n[1])), (r"bir tren", lambda q, n, s: ara(lambda t: n[2]*t == n[0]+n[1])), (r"planladığı sürede", lambda q, n, s: yeni_hiz(*n[:3])),
 (r"Bugün günlerden", lambda q, n, s: takvim(GUN.index(q.split()[2]), int(n[0])*(1 if "sonra" in q else -1))), (r"sözcüğü boşluk", lambda q, n, s: "".join(q.split()[0][i % len(q.split()[0])] for i in range(int(n[0])))[-1]), (r"Bir ışık", lambda q, n, s: isik(*n[:3])),
 (r"birler basamağındaki rakam", lambda q, n, s: (lambda m: int(str(int(m[1])**int(m[2].translate(UST)))[-1]))(re.match(r"(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)", q))), (r"bir kenarına, iki ucu", lambda q, n, s: len(range(0, int(n[0])+1, int(n[1])))),
 (r"iki kenarına da", lambda q, n, s: 2*len(range(0, int(n[0])+1, int(n[1])))), (r"iki evin arasına", lambda q, n, s: len(range(int(n[1]), int(n[0]), int(n[1])))), (r"Bir ayın", lambda q, n, s: takvim(GUN.index(re.search(r"günü (\S+) olduğuna", q)[1]), int(n[1]-n[0]))),
 (r"ve x sayılarının", lambda q, n, s: ara(lambda x: sum(n[:4])+x == 5*n[4])), (r"medyanı", lambda q, n, s: statistics.median(n)), (r"Bu seçeneği kaç kişi", lambda q, n, s: n[0]*n[1]/360), (r"daire grafiğinde", lambda q, n, s: n[1]*360/n[0]),
 (r"Çıkarılan sayı", lambda q, n, s: ara(lambda x: (n[0]*n[1]-x)/(n[0]-1) == n[2])), (r"sınıfın not", lambda q, n, s: (n[0]*n[1]+n[2]*n[3])/(n[0]+n[2])), (r"açıklığı ile tepe", lambda q, n, s: max(n)-min(n)+tek(statistics.multimode(n))),
 (r"rakamları kullanılarak", lambda q, n, s: rakam(q)), (r"şekilde seçilebilir", lambda q, n, s: sum(1 for _ in I.combinations(range(int(n[0])), int(n[1])))), (r"torbada", lambda q, n, s: torba(q)), (r"İki zar", lambda q, n, s: zar(q)),
 (r"A kentinden B kentine \d", lambda q, n, s: sum(a != d and b != c for a, b, c, d in I.product(range(int(n[0])), range(int(n[1])), range(int(n[1])), range(int(n[0]))))), (r"farklı menü", lambda q, n, s: math.prod(n)), (r"madenî para", lambda q, n, s: para(q)),
 (r"İç açılarının", lambda q, n, s: 180*(max if "en büyük" in q else min)(n)/sum(n)), (r"üçüncü kenarı", lambda q, n, s: sum(2*max(x, *n) < x+sum(n) for x in range(1, 200))), (r"Tepe açısı", lambda q, n, s: (180-n[0])/2), (r"Taban açılarından biri", lambda q, n, s: 180-2*n[0]),
 (r"dış açı \d", lambda q, n, s: 180-(180-n[0])-n[1]), (r"ikizkenar bir üçgenin kenar", lambda q, n, s: ikizkenar(q)), (r"BIC açısı \d", lambda q, n, s: 180-2*(180-n[0])), (r"BIC açısı kaç", lambda q, n, s: 180-(180-n[0])/2),
 (r"doğru sıralama", lambda q, n, s: " < ".join(k for _, k in sorted([(n[0], "a"), (n[1], "b"), (180-n[0]-n[1], "c")]))), (r"üçgenin hipotenüsü", lambda q, n, s: dikgen_h(*n)), (r"Hipotenüsü", lambda q, n, s: F(dikgen(*n), 2)*n[1]), (r"merdiven", lambda q, n, s: dikgen(*n)),
 (r"gemi", lambda q, n, s: dikgen_h(*n)), (r"hipotenüse ait", lambda q, n, s: n[0]*n[1]/dikgen_h(*n[:2])), (r"gölgesi", lambda q, n, s: n[0]/n[1]*n[2]), (r"DE doğru parçası", lambda q, n, s: n[2]/(n[0]/(n[0]+n[1]))), (r"Benzerlik oranı", lambda q, n, s: n[1]/n[0]**2),
 (r"iç açılarının ölçüleri toplamı", lambda q, n, s: 180*(kenar(q)-2)), (r"köşegeni vardır", lambda q, n, s: math.comb(kenar(q), 2)-kenar(q)), (r"kenarlı düzgün", lambda q, n, s: 180-360/n[0]), (r"Bir dış açısının", lambda q, n, s: 360/n[0]), (r"Bir iç açısının", lambda q, n, s: ara(lambda k: (k-2)*180 == n[0]*k, 3)),
 (r"dikdörtgenin köşegeni", lambda q, n, s: dikgen_h(n[0]/2-n[1], n[1])), (r"^Köşegeni", lambda q, n, s: n[1]*dikgen(*n)), (r"yamuğun alanı \d", lambda q, n, s: 2*n[2]/(n[0]+n[1])), (r"yamuğun alanı", lambda q, n, s: (n[0]+n[1])*n[2]/2),
 (r"dörtgenin çevresi", lambda q, n, s: 4*dikgen_h(n[0]/2, n[1]/2)), (r"dörtgenin alanı", lambda q, n, s: n[1]*dikgen(n[0], n[1]/2)), (r"Bir karenin", lambda q, n, s: (100+n[0])**2/100-100), (r"bir kenarı %", lambda q, n, s: (100+n[0])*(100-n[1])/100-100),
 (r"yürüyüş yolu", lambda q, n, s: sum(not (n[2] <= x < n[2]+n[0] and n[2] <= z < n[2]+n[1]) for x in range(int(n[0]+2*n[2])) for z in range(int(n[1]+2*n[2])))), (r"paralelkenarda", lambda q, n, s: n[0]*n[3]/n[1]),
 (r"^Ayrıtları .* yüzey", lambda q, n, s: prizma(*n)), (r"prizmasının iki ayrıtı", lambda q, n, s: prizma(n[1], n[2], n[0]/n[1]/n[2])), (r"küpün yüzey alanı", lambda q, n, s: 6*ara(lambda a: a**3 == n[0])**2), (r"küpün hacmi", lambda q, n, s: ara(lambda a: 6*a*a == n[0])**3),
 (r"silindirin hacmi", lambda q, n, s: f"{n[0]**2*n[1]}π"), (r"silindirin yanal", lambda q, n, s: f"{2*n[0]*n[1]}π"), (r"boş bir kaba", lambda q, n, s: n[2]*1000/(n[0]*n[1])), (r"eş küp, yüzleri", lambda q, n, s: prizma(n[0], n[0], n[0]*n[1])),
 (r"tamamı boyanan", lambda q, n, s: kup(int(n[0]))[sifat(q, ["Hiçbir", "Yalnız bir", "Tam iki"])]),
]
def n_ilk(x): return sayi(x.split(" · ")[0])
def dikgen_h(a, b): return ara(lambda v: v*v == a*a+b*b)
def oncul(q):
    L = re.findall(r"^I+\. (.+)$", q, re.M); pay = lambda s: re.sub(r"\{1/x\}", "(1/x)", s)
    def d(s, **v):
        s = re.sub(r"(\d)([abx])", r"\1*\2", pay(s).replace("²", "**2").replace("³", "**3").replace("·", "*").replace("−", "-")); return eval(s, {}, v)
    if "|a| > |b|" in q: O = [dict(a=-i, b=j) for i in range(1, 30) for j in range(1, 30) if i > j]
    else: u = -1 if "−1 < x < 0" in q else 0; O = [dict(x=u+F(i, 101)) for i in range(1, 101)]
    t = [n for n, s in zip(("I", "II", "III"), L) if all(d(s, **o) for o in O)]
    return "Yalnız "+t[0] if len(t) == 1 else ", ".join(t[:-1])+" ve "+t[-1]
def onerme(q, s):
    on_ = q.split(" önermesi yanlış")[0]; V = [dict(zip("pqs", x)) for x in I.product((True, False), repeat=3)]; v = tek(tuple(x.items()) for x in V if not mantik(on_, x))
    return tek(x for x in s if mantik(x, dict(v)) == ("hangisi doğrudur" in q))
def ikili(q): return [(int(a), int(b)) for a, b in re.findall(r"\((\d+); (\d+)\)", q)]
def grafik(q):
    f = dict(ikili(q)); m = re.search(r"\(f∘f\)\((\d)\)", q)
    if m: return f[f[int(m[1])]]
    a, b = re.search(r"2 · f\((\d)\) \+ f\((\d)\)", q).groups(); return 2*f[int(a)]+f[int(b)]
def izgara(q):
    a, b, c, d = map(int, re.search(r"noktasının (\d) birim sağında ve (\d) .*noktasının (\d) birim sağında ve (\d)", q).groups())
    say = lambda m, n: sum(1 for p in I.product("SY", repeat=m+n) if p.count("S") == m); return say(a, b)*say(c, d)
def kuyruk(a, b, c): return min(n for n in range(1, 99) for m in [n+1-b] if 1 <= m <= n and a <= n and abs(m-a) == c+1)
def sira(q):
    L = re.match(r"(.+) düz bir", q)[1].replace(" ve ", ", ").split(", "); p, r = re.search(r"oturacaktır\. (\S+) ile (\S+) yan", q).groups()
    return sum(("olmayacak" in q) != (abs(s.index(p)-s.index(r)) == 1) for s in I.permutations(L))
def nobet(q):
    a, b = re.search(r"Deniz (\d+) günde bir, Umut (\d+)", q).groups(); g = GUN.index(re.search(r"İkisi (\S+) günü", q)[1]); n = 1+["ilk kez", "ikinci kez", "üçüncü kez"].index(re.search(r"(\S+ kez)", q)[1]); return takvim(g, [s for s in range(1, 999) if s % int(a) == s % int(b) == 0][n-1])
def medyanli(m, o): return max(5*o-a-b-m-c for a in range(1, int(m)) for b in range(a+1, int(m)) for c in range(int(m)+1, int(5*o)) if 5*o-a-b-m-c > c)
def cokgenler(q):
    A = {"eşkenar üçgen": 3, "kare": 4, "düzgün beşgen": 5, "düzgün altıgen": 6, "düzgün sekizgen": 8, "düzgün dokuzgen": 9, "düzgün ongen": 10, "düzgün on ikigen": 12}; m = re.match(r"Bir (.+) ile bir (.+), birer", q); return 360-sum(F((A[x]-2)*180, A[x]) for x in m.groups())
def sk(q): return q.split("¦")[1]  # şeklin yazılı verisi
def baba(k1, t, k2): return tek(o+k1*o for o in range(1, 200) if k1*o+t == k2*(o+t))
# zor sorular: (metinde aranan, çözücü)
ZC = [
 (r"Bir deponun", lambda q, n, s: n[1]/(n[0]-n[2])), (r"en son da kalanın", lambda q, n, s: n[3]/n[2]/(1-n[1])/(1-n[0])), (r"Sayı doğrusunda", lambda q, n, s: n[1]+(n[2]-n[1])*N(sk(q))[0]/n[0]),
 (r"ˣ⁺²ʸ kaçtır", lambda q, n, s: n[1]*n[3]**2), (r"ˣ⁺² \+ .ˣ kaçtır", lambda q, n, s: n[1]*n[0]**2+n[1]), (r"Karenin çevresi", lambda q, n, s: ara(lambda c: F(c, 4)**4 == n[0]*n[1])), (r"ikiye katlanıyor\. Katlanmış kâğıdın kalınlığı", lambda q, n, s: n[0]*2**int(n[1])),
 (r"en küçük değerin farkı", lambda q, n, s: (lambda L: max(L)-min(L))([a+b for a in range(1, 121) for b in range(1, 121) if a*b == n[0]])), (r"kaç farklı AB", lambda q, n, s: sum(x % 10 > 0 and x-int(str(x)[::-1]) == n[0] for x in range(10, 100))), (r"en büyük AB", lambda q, n, s: sum(map(int, str(max(x for x in range(10, 100) if x % 10 and x-int(str(x)[::-1]) == n[0]))))),
 (r"hangileri her zaman", lambda q, n, s: oncul(q)), (r"içi dolu bir küp", lambda q, n, s: next(F(e**3)/math.prod(n) for e in range(1, 999) if all(e % x == 0 for x in n))), (r"Bir kamptaki", lambda q, n, s: tek(x for x in range(int(n[4])+1, int(n[5])) if all(x % k == n[3] for k in n[:3]))),
 (r"En büyük ortak böleni", lambda q, n, s: tek(x for x in range(1, int(n[1])+1) if math.gcd(x, int(n[2])) == n[0] and math.lcm(x, int(n[2])) == n[1])), (r"iki firmadan", lambda q, n, s: next(x for x in range(1, 2000) if n[0]+n[1]*x < n[2]+n[3]*x)),
 (r"kaç farklı x tam", lambda q, n, s: (lambda m: sum(sayi(m[1]) <= ev(m[2], x=x) < sayi(m[3]) for x in range(-99, 99)))(re.match(r"(\S+) ≤ (.+) < (\S+) eş", q))), (r"yalnız ikisini bilen", lambda q, n, s: sum(n[:3])-2*n[3]-3*n[4]), (r"A ∪ B kümesi", lambda q, n, s: 2*n[2]-n[0]-n[1]), (r"önermesi yanlış olduğuna", lambda q, n, s: onerme(q, s)),
 (r"grafiği verilmiştir\. Buna", lambda q, n, s: grafik(q)), (r"f∘f", lambda q, n, s: (lambda A, B, k: tek(a*k+b for a in range(1, 30) for b in range(-60, 60) if a*a == A and a*b+b == B))(*(lambda m: (int(m[1]), sayi(m[2].replace(" ", "").replace("+", "")), int(m[3])))(re.search(r"= (\d+)x ([+−] \d+) olduğuna göre f\((\d+)\)", q)))), (r"iki mum", lambda q, n, s: (n[0]-n[1])/(n[2]-n[3])),
 (r"üç musluk", lambda q, n, s: 1/(1/n[0]+1/n[1]-1/n[2])), (r"Arda ayrılıyor", lambda q, n, s: (1-n[2]/n[0]-n[2]/n[1])*n[1]), (r"Bugün bir babanın", lambda q, n, s: baba(*map(int, n[:3]))), (r"bir kalem, bir silgi", lambda q, n, s: sum(map(int, re.findall(r"(\d+) TL", sk(q))))/F(2)), (r"Bir kuyrukta", lambda q, n, s: kuyruk(*map(int, n[:3]))),
 (r"kampanyası", lambda q, n, s: n[2]*sum(i % n[0] != 0 for i in range(1, int(n[3])+1))), (r"Kumbarasına", lambda q, n, s: sum(n[0]+i*n[1] for i in range(int(n[2])))), (r"dişli çarktan", lambda q, n, s: n[2]*n[3]/n[4] if n[0] == n[2] and n[1] == n[4] else None), (r"c kaçtır", lambda q, n, s: n[2]/(n[0]*n[1]+n[1]+1)),
 (r"kek tarifi", lambda q, n, s: n[0]*min(F(int(b), int(a)) for a, b in re.findall(r"(\d+) g gerekir (\d+) g", sk(q)))), (r"toplam yüzde kaç indirim", lambda q, n, s: 100-(100-n[0])*(1-n[1]/100)), (r"etiket fiyatı koyuyor", lambda q, n, s: n[2]/((1+n[0]/100)*(1-n[1]/100)-1)),
 (r"zeytinyağı", lambda q, n, s: (lambda V: (V[int(n[1])]/F(V[int(n[0])])-1)*100)({int(a): int(b) for a, b in re.findall(r"(20\d\d) (\d+)", sk(q))})), (r"ortalama hızı", lambda q, n, s: (lambda p: F(p[-1][1], p[-1][0]))([(int(a), int(b)) for a, b in re.findall(r"(\d+)\. saatte (\d+) km", sk(q))])), (r"İki kent arası", lambda q, n, s: n[3]*n[2]/n[1]*(n[0]+n[1]) if n[2] == n[0] else None),
 (r"zıt yönde", lambda q, n, s: n[0]/(n[1]+n[2])), (r"aynı yönde koş", lambda q, n, s: n[0]/(n[1]-n[2])), (r"Kaçıncı adımda", lambda q, n, s: (lambda v: 1+(n[0]-v[0])/(v[1]-v[0]))([int(x) for x in re.findall(r"adımda (\d+)", sk(q))])), (r"adımda kaç çubuk", lambda q, n, s: (lambda v: v[0]+(n[0]-1)*(v[2]-v[1]))([int(x) for x in re.findall(r"adımda (\d+)", sk(q))])),
 (r"nöbet", lambda q, n, s: nobet(q)), (r"kendi değeri kadar", lambda q, n, s: [i for i in range(1, 60) for _ in range(i)][int(re.search(r"(\d+)\. terimi", q)[1])-1]), (r"cumartesi günü kaç", lambda q, n, s: 6*n[0]-sum(N(sk(q)))), (r"en büyüğü en çok", lambda q, n, s: medyanli(*n[:2])), (r"yanlışlıkla", lambda q, n, s: (n[0]*n[1]+n[2]-n[3])/n[0]),
 (r"oturacaktır", lambda q, n, s: sira(q)), (r"en az bir kadın", lambda q, n, s: sum(math.comb(int(n[0]), i)*math.comb(int(n[1]), int(n[2])-i) for i in range(1, int(n[2])+1))), (r"sokaklarıdır", lambda q, n, s: izgara(q)), (r"x açısı kaç", lambda q, n, s: 360-(180-n[0])-(180-n[1])), (r"ABD açısı", lambda q, n, s: (180-n[0])/2-n[0]), (r"açıortayı BC", lambda q, n, s: n[2]+n[2]*n[1]/n[0]),
 (r"kırılıyor", lambda q, n, s: tek(h for h in range(1, int(n[0])) if math.isqrt(h*h+int(n[1])**2)**2 == h*h+n[1]**2 == (n[0]-h)**2)), (r"iki direğin", lambda q, n, s: dikgen_h(n[2], n[1]-n[0]) if N(sk(q)) == n[:3] else None), (r"indirilen dikme", lambda q, n, s: (n[1]+n[2])*ara(lambda h: h*h == n[1]*n[2])/2),
 (r"kesilip çıkarılıyor. Kalan şeklin alanı", lambda q, n, s: n[0]*n[1]-n[2]*n[3] if N(sk(q)) == n[:4] else None), (r"Kalan şeklin çevresi", lambda q, n, s: 2*(n[0]+n[1]) if N(sk(q)) == n[:4] else None), (r"açık hâlinin", lambda q, n, s: 2*(n[0]/2-n[1])*n[1]), (r"dışında kalan açı", lambda q, n, s: cokgenler(q)),
 (r"üstü açık", lambda q, n, s: (n[0]-2*n[1])**2*n[1]), (r"ağzına kadar", lambda q, n, s: n[0]**2*n[1]/n[2]**2), (r"cismin yüzey", lambda q, n, s: 6*n[0]**2-3*n[1]**2+3*n[1]**2), (r"cismin hacmi", lambda q, n, s: n[0]**3-n[1]**3)]
def sy(q): return [int(x.replace("−", "-")) for x in re.findall(r"−?\d+", q.split("¦")[0])]
def sirali(q):
    L = re.match(r"Üzerinde (.+) yazan", q)[1].replace(" ve ", ", ").split(", "); a, b, c = re.search(r"(\w) kitabı (\w) kitabının solunda .*, (\w) kitabı ise", q).groups(); u = -1 if "en sağda" in q else 0
    return sum(s.index(a) < s.index(b) and s[u] != c for s in I.permutations(L))
def serit(q):
    R_, H_ = [m.split(", ") for m in re.findall(r"sırayla (.+?) (?:renklerine|harfleri)", q)]; n, a, b = re.search(r"İlk (\d+) karenin kaç tanesi hem (\S+) renklidir hem de (\S+) harfi", q).groups()
    return sum(x == a and z == b for x, z, _ in zip(I.cycle(R_), I.cycle(H_), range(int(n))))
def aralik(q, s):
    a, b = re.search(r"en az (\d+)°C, en çok (\d+)", q).groups(); return tek(x for x in s for u, v in [sy(x.replace("− ", ""))] if [z for z in range(-99, 199) if abs(z-u) <= v] == list(range(int(a), int(b)+1)))
AD = {"ikişer ikişer": 2, "üçer üçer": 3, "dörder dörder": 4, "beşer beşer": 5}
def merdiven(q): u, v = [AD[x] for x in re.findall("|".join(AD), q)]; n = sy(q)[0]; return n/(F(1, u)+F(1, v))
C += [(r"π cm olan dairenin alanı", lambda q, n, s: f"{(sy(q)[0]//2)**2}π"), (r"olan dilimin alanı", lambda q, n, s: f"{F(sy(q)[0]**2*sy(q)[1], 360)}π"), (r"merkeze uzaklığı \d+ cm olan kiriş", lambda q, n, s: 2*math.isqrt(sy(q)[0]**2-sy(q)[1]**2)), (r"çemberin çapı, C", lambda q, n, s: F(math.isqrt(sy(q)[0]**2+sy(q)[1]**2), 2)),
 (r"noktaları arasındaki uzaklık kaç birim", lambda q, n, s: (lambda a, b, c, d: F(round(math.dist((a, b), (c, d)))))(*sy(q))), (r"orta noktası M", lambda q, n, s: (lambda m, k, a, b: 2*(m+k)-a-b)(*sy(q))), (r"büyük AB yayı", lambda q, n, s: F(sy(q)[0], 2))]
YZ = [(r"kesir sadeleştirildiğinde", lambda q, n, s: (lambda T, a, b: abs(T-2*F(T*a, a+b)))(*sy(q))), (r"√n sayısı", lambda q, n, s: sum(sy(q)[0] < math.sqrt(x) < sy(q)[1] for x in range(1, 999))), (r"A · C çarpımı", lambda q, n, s: (lambda b, f, t: tek(a*c for a in range(1, 10) for c in range(1, 10) if a+c == t and int(f"{a}{b}{c}")-int(f"{c}{b}{a}") == f))(int(re.search(r"A(\d)C", q)[1]), *sy(q)[-2:])),
 (r"hem 5 hem 9 ile", lambda q, n, s: sum({a for a in range(10) for b in range(10) if int(re.search(r"(\d\d)AB", q)[1]+f"{a}{b}") % 45 == 0})), (r"gösteren eşitsizlik", lambda q, n, s: aralik(q, s)), (r"müzeye hem kaleye", lambda q, n, s: (lambda N_, a, b: max(0, a+b-N_))(*sy(q))), (r"f ve g fonksiyonları için", lambda q, n, s: (lambda t, f: (t*t-f*f)//4)(*[int(x) for x in re.findall(r"= (\d+)", q)])),
 (r"merdivenin basamaklarını", lambda q, n, s: merdiven(q)), (r"işçi ayrılıyor", lambda q, n, s: (lambda w, g, c, d: F(w*g-w*c, w-d))(*sy(q))), (r"kütüphanenin üyelerinin", lambda q, n, s: (lambda p, a, b: F(p*a+(100-p)*b, 100))(*sy(q))), (r"akıntının hızı", lambda q, n, s: (lambda d, a, d2: (F(d, a)-F(d, d2))/2)(*sy(q))), (r"^Bir şeritteki", lambda q, n, s: serit(q)),
 (r"veri grubunun medyanı \d+, aritmetik", lambda q, n, s: (lambda a, b, c, m, o: 5*o-a-b-c-m)(*sy(q))), (r"bir rafa soldan", lambda q, n, s: sirali(q)), (r"kaç üçgen çizilebilir", lambda q, n, s: sum(a+b > c for a in range(1, 30) for b in range(a, 30) for c in [sy(q)[0]-a-b] if c >= b)), (r"Düz bir arazide", lambda q, n, s: (lambda d, k, b, k2: F(round(math.hypot(d-b, k+k2))))(*sy(q))),
 (r"birlikte kapladığı bölge", lambda q, n, s: (lambda a, b, u, v: a*a+b*b-u*v)(*[int(x) for x in re.findall(r"\d+", sk(q))])), (r"kapalı bir dikdörtgenler", lambda q, n, s: (lambda L: F(L[0]*L[1]*L[5], L[6]*L[7]))(sy(q))), (r"dört kenarına da teğet", lambda q, n, s: f"{sy(q)[0]**2} − {sy(q)[0]**2//4}π"), (r"tekerlek kaymadan", lambda q, n, s: F(2*3*sy(q)[0]*sy(q)[1], 100)), (r"küçük çembere teğet", lambda q, n, s: 2*math.isqrt(sy(sk(q))[0]**2-sy(sk(q))[1]**2)), (r"yansıması B noktasıdır", lambda q, n, s: (lambda a, b, c, d: -(a+c)+b+d)(*sy(q)))]
ZC = YZ+ZC
C = [(re.compile(a), f) for a, f in C]; ZC = [(re.compile(a), f) for a, f in ZC]; C += ZC; ZB = len(C)-len(ZC)
def esitlikler(c):  # çözümdeki sayısal eşitlikler
    for parca in re.split(r"\.(?= |$)|;|:|, |°|(?<=[\d})]) (?:olur|ise|ve|tanedir|cm|m|g|TL|km|dakika)\b", c):
        L = [p.strip() for p in parca.split("=")]
        for a, b in zip(L, L[1:]):
            if re.fullmatch(r"[\d{}/,·÷+−() √⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+", a) and re.fullmatch(r"[\d{}/,·÷+−() √⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+", b) and re.search(r"[·÷+−√⁰-⁹²³]", a+b): yield a, b
def main():
    T = oku("tyt-mat.json"); D = oku("tyt-mat-deneme.json"); E = oku("tyt-mat-ek.json"); PL = [next(t["konu"] for t in x["testler"] if t["ders"] == "tyt-mat") for x in oku("sinavlar.json")["yillar"][:5]]
    hata = []; kul = Counter(); es = 0; id = {k["id"] for k in T["konular"]}
    if len(D) != 20 or any([q["k"] for q in d] != PL[i % 5] for i, d in enumerate(D)): hata.append("deneme düzeni")
    if set(E) != id or any(list(map(len, t)) != [10, 10, 8] for t in E.values()): hata.append("ek test düzeni")
    hep = [(f"deneme {i+1}/{j+1}", q) for i, d in enumerate(D) for j, q in enumerate(d)]+[(f"{k} test {i+2}/{j+1}", q) for k, t in E.items() for i, x in enumerate(t) for j, q in enumerate(x)]
    mt = Counter(q["s"]+q.get("g", "") for _, q in hep)+Counter(q["s"] for k in T["konular"] for q in k["soru"]); hata += [("tekrar", s) for s, n in mt.items() if n > 1]
    import time; sure = Counter()
    for ad, q in hep:
        s = q["sec"]
        if len(set(s)) != 5: hata.append((ad, "şık tekrarı"))
        if "g" in q: q = dict(q, s=q["s"]+" ¦"+re.search(r'aria-label="([^"]+)"', q["g"])[1])
        for i, (a, f) in enumerate(C):
            if (i >= ZB) == ("z" in q) and a.search(q["s"]): break
        else: hata.append((ad, "çözücü yok", q["s"])); continue
        kul[i] += 1; b0 = time.perf_counter()
        try:
            c = f(q["s"], N(q["s"].split("¦")[0]), s)
            sure[i] += time.perf_counter()-b0
            if isinstance(c, tuple): uy = [x for x in s if yakin(ev(x), c[1])]
            elif isinstance(c, str): uy = [x for x in s if x == c]
            else: uy = [x for x in s if sayi(x) == c]
            if uy != [s[0]]: hata.append((ad, q["s"], s, str(c)))
            for a, b in esitlikler(q["c"]):
                es += 1
                if not yakin(ev(a), ev(b)): hata.append((ad, "çözümde", a, b))
            if s[0] not in q["c"] and s[0].replace("−", "") not in q["c"]: hata.append((ad, "çözümde cevap yok", s[0], q["c"]))
        except Exception as e: hata.append((ad, type(e).__name__, str(e), q["s"], q["c"]))
    print(len(hep), "soru metninden yeniden çözüldü;", es, "çözüm eşitliği hesaplandı; kullanılmayan çözücü:", [C[i][0].pattern for i in range(len(C)) if not kul[i]] or "yok")
    if "--sure" in sys.argv: print([(C[i][0].pattern, round(s, 1)) for i, s in sure.most_common(6)])
    print(len(hata), "HATA:", *hata[:25], sep="\n") if hata else print("TAMAM"); sys.exit(bool(hata))
if __name__ == "__main__": main()
