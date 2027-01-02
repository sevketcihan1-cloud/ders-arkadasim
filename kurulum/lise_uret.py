"""Lise dersleri üretici ve denetçi.  python -X utf8 kurulum/lise_uret.py
kurulum/lise/<sınıf>-<ders>[-parça].txt -> lise/icerik/<sınıf>-<ders>.json, -ek.json ve liste.json
Satırlar (alanlar " | " ile ayrılır):
  U ünite adı            # no | ad | simge | özet [| üniversite konusu]
  P paragraf             O soru | adım | ... | cevap        H yanlış | doğru
  S soru | doğru şık | 4 yanlış şık | çözüm [| =hesap]      (soruda \\n satır başıdır)
  N not                  dersin üstünde görünen not
=hesap verilen sorularda doğru şık hesapla karşılaştırılır. Son 10 soru 2. testtir."""
import glob, json, math, os, re, collections
M = {a: getattr(math, a) for a in dir(math) if a[0] != "_"}
M["F"] = __import__("fractions").Fraction
K = os.path.dirname(os.path.abspath(__file__)); H = os.path.join(K, "..", "lise", "icerik")
AD = dict(mat="Matematik", fiz="Fizik", kim="Kimya", biy="Biyoloji", ede="Türk Dili ve Edebiyatı", tar="Tarih", cog="Coğrafya", ing="İngilizce", fel="Felsefe", ink="İnkılap Tarihi ve Atatürkçülük", din="Din Kültürü ve Ahlak Bilgisi")
OZEL = {"12-fel": "Psikoloji, Sosyoloji, Mantık"}
SIRA = list(AD); hatalar = []; YKS = set()
for y in glob.glob(os.path.join(K, "..", "sinav", "icerik", "*.json")):
    j = json.load(open(y, encoding="utf8"))
    if isinstance(j, dict) and "konular" in j: YKS |= {k["id"] for k in j["konular"]}
def hata(*a): hatalar.append(" ".join(map(str, a)))
def deger(s):
    s = s.strip().replace("−", "-").replace(" ", "")
    m = re.fullmatch(r"(-?)\{(-?\d+(?:,\d+)?)/(\d+(?:,\d+)?)\}", s)
    if m: return (-1 if m[1] else 1) * float(m[2].replace(",", ".")) / float(m[3].replace(",", "."))
    m = re.fullmatch(r"-?\d+(,\d+)?", s)
    if m: return float(s.replace(",", "."))
    m = re.fullmatch(r"(?:(\d+(?:,\d+)?)·)?10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)", s)
    if m: return float((m[1] or "1").replace(",", ".")) * 10.0 ** int("".join("-" if c == "⁻" else str("⁰¹²³⁴⁵⁶⁷⁸⁹".index(c)) for c in m[2]))
dersler = collections.OrderedDict(); gorulen = {}; uzun = collections.Counter(); hesap = top = 0
def sirala(y): a = os.path.basename(y)[:-4].split("-"); return (int(a[0]), SIRA.index(a[1]), a[2:])
for y in sorted(glob.glob(os.path.join(K, "lise", "*.txt")), key=sirala):
    sinif, kod = os.path.basename(y)[:-4].split("-")[:2]; kim = sinif + "-" + kod
    D = dersler.setdefault(kim, dict(id=kim, sinif=int(sinif), kisa=OZEL.get(kim, AD[kod]), ad=sinif + ". sınıf " + OZEL.get(kim, AD[kod]), konular=[])); u = D["konular"][-1]["u"] if D["konular"] else ""
    for no, s in enumerate(open(y, encoding="utf8").read().split("\n"), 1):
        if not s.strip(): continue
        t, a = s[0], [x.strip().replace("\\n", "\n") for x in s[2:].split(" | ")]; yer = os.path.basename(y) + ":" + str(no)
        if t == "U": u = a[0]
        elif t == "N": D["not"] = a[0]
        elif t == "#":
            if len(a) not in (4, 5) or not re.fullmatch(r"\d\d", a[0]): hata(yer, "konu başlığı"); continue
            if len(a) == 5 and a[4] not in YKS: hata(yer, "üniversite konusu yok:", a[4])
            k = dict(id=kim + "-" + a[0], u=u, ad=a[1], sim=a[2], ozet=a[3], anlat=[], ornek=[], hata=[], soru=[])
            if len(a) == 5: k["yks"] = a[4]
            if any(x["id"] == k["id"] for x in D["konular"]): hata(yer, "aynı numara")
            D["konular"].append(k)
        elif t == "P": k["anlat"].append(s[2:].strip())
        elif t == "O":
            if len(a) < 3: hata(yer, "örnekte adım yok"); continue
            k["ornek"].append(dict(s=a[0], a=a[1:-1], c=a[-1]))
        elif t == "H":
            if len(a) != 2: hata(yer, "hata satırı", len(a)); continue
            k["hata"].append(a)
        elif t == "S":
            h = a.pop()[1:] if a[-1].startswith("=") else None
            if len(a) != 7: hata(yer, "alan sayısı", len(a), a[0][:60]); continue
            sec = a[1:6]; top += 1
            if len({x if "yazı" in a[0] else x.lower() for x in sec}) < 5: hata(yer, "aynı şık", a[0][:60])
            dg = [deger(x) for x in sec]
            for i in range(5):
                for j in range(i):
                    if dg[i] is not None and dg[j] is not None and abs(dg[i] - dg[j]) <= 1e-9 * max(abs(dg[i]), abs(dg[j])) and "bilimsel" not in a[0] + a[6]: hata(yer, "eşit değerli şık", sec[i], sec[j], a[0][:50])
            if h is not None:
                v = float(eval(h, dict(M))); hesap += 1
                if dg[0] is None: hata(yer, "hesap var, şık sayı değil", sec[0])
                elif abs(v - dg[0]) > 1e-6 * abs(v) + 1e-12: hata(yer, "HESAP TUTMUYOR", v, sec[0], a[0][:60])
            an = re.sub(r"\W+", " ", a[0].lower()) + ("" if len(a[0]) > 45 else "|" + "|".join(sorted(sec)))
            if an in gorulen: hata(yer, "yinelenen soru:", gorulen[an], a[0][:60])
            gorulen[an] = yer
            n = [len(x) for x in sec]; uzun[kim, n[0] == max(n) and n[0] > 1.15 * sorted(n)[-2]] += 1
            k["soru"].append(dict(s=a[0], sec=sec, c=a[6]))
        else: hata(yer, "bilinmeyen satır", s[:40])
AC = {}; AW = {}; acn = vn = 0 # açık uçlu sorular: kurulum/lise/acik/<ders>.txt  (# konu, S soru, C puanlama adımı | puan, V python denetimi, W sınav no ve konu ağırlıkları)
for y in sorted(glob.glob(os.path.join(K, "lise", "acik", "*.txt"))):
    kim = os.path.basename(y)[:-4]; A = AC[kim] = {}; AW[kim] = {}; gor = set()
    for no, s in enumerate(open(y, encoding="utf8").read().split("\n"), 1):
        if not s.strip(): continue
        t, x = s[0], s[2:].strip(); yer = os.path.basename(y) + ":" + str(no)
        if t == "#": L = A.setdefault(kim + "-" + x, [])
        elif t == "W": x = x.split(); AW[kim][x[0]] = [int(n) for n in x[1:]]
        elif t == "S":
            if x in gor: hata(yer, "yinelenen açık uçlu soru")
            gor.add(x); L.append(dict(s=x.replace("\\n", "\n"), c=[])); acn += 1
        elif t == "C": a, b = x.rsplit(" | ", 1); L[-1]["c"].append([a.strip(), int(b)])
        elif t == "V":
            vn += 1
            if eval(x, dict(M)) is not True: hata(yer, "AÇIK UÇLU DENETİM TUTMUYOR", x[:70])
        else: hata(yer, "bilinmeyen satır", s[:40])
    for k, L in A.items():
        if len(L) < 4: hata(k, "açık uçlu soru az", len(L))
        for q in L:
            if sum(p for _, p in q["c"]) != 10 or not 3 <= len(q["c"]) <= 6: hata(k, "puan toplamı 10 değil ya da adım sayısı", q["s"][:50])
DT = {}; dn = 0 # zengin anlatım: kurulum/lise/detay/<ders>.txt  (# konu, D ayrıntılı paragraf, Y başlık | başka yol, W yaklaşım kodu | uygulama, Q soru | doğru | yanlış | yanlış | açıklama, O, H)
YAK = set(re.findall(r'^    ([a-z]{3}): \["', open(os.path.join(K, "..", "lise", "lise.js"), encoding="utf8").read(), re.M)); gord = {}
for y in sorted(glob.glob(os.path.join(K, "lise", "detay", "*.txt"))):
    kim = os.path.basename(y)[:-4]; A = DT[kim] = {}
    for no, s in enumerate(open(y, encoding="utf8").read().split("\n"), 1):
        if not s.strip(): continue
        t, a = s[0], [x.strip() for x in s[2:].split(" | ")]; yer = "detay/" + os.path.basename(y) + ":" + str(no)
        if t == "#": X = A[kim + "-" + a[0]] = dict(d=[], y=[], w=[], q=None, o=[], h=[]); dn += 1; continue
        if s[2:] in gord: hata(yer, "yinelenen satır", gord[s[2:]])
        gord[s[2:]] = yer
        if s[:2] != "V " and s.count("**") % 2: hata(yer, "kalın yazı kapanmamış")
        if "" in a: hata(yer, "boş alan")
        if t == "D" and len(a) == 1: X["d"].append(a[0])
        elif t == "Y" and len(a) == 2: X["y"].append(a)
        elif t == "W" and len(a) == 2:
            X["w"].append(a)
            if a[0] not in YAK: hata(yer, "bilinmeyen yaklaşım", a[0])
        elif t == "Q" and len(a) == 5 and not X["q"]:
            X["q"] = dict(s=a[0], sec=a[1:4], c=a[4])
            if len({x.lower() for x in a[1:4]}) < 3: hata(yer, "aynı şık")
        elif t == "O" and len(a) >= 3: X["o"].append(dict(s=a[0], a=a[1:-1], c=a[-1]))
        elif t == "H" and len(a) == 2: X["h"].append(a)
        elif t == "V":
            if eval(s[2:], dict(M)) is not True: hata(yer, "DETAY HESABI TUTMUYOR", s[2:80])
        else: hata(yer, "satır biçimi", s[:60])
    for k, X in A.items():
        if not (2 <= len(X["d"]) <= 5 and X["y"] and X["w"] and X["q"] and X["o"] and len(X["h"]) >= 2): hata(k, "detay eksik", len(X["d"]), len(X["y"]), len(X["w"]), bool(X["q"]), len(X["o"]), len(X["h"]))
        if sum(map(len, X["d"])) < 350 or not any("**" in p for p in X["d"]): hata(k, "detay kısa ya da kalın kavram yok", sum(map(len, X["d"])))
print("zengin anlatım", dn, "konu")
print("açık uçlu", acn, "soru,", vn, "denetim")
liste = []; YAZ = {} # yazılı provalarının konuları: lise_yazili.txt
for s in open(os.path.join(K, "lise_yazili.txt"), encoding="utf8").read().split("\n"):
    if not s.strip() or s[0] == "#": continue
    a = [x.strip() for x in s.split("|")]
    YAZ[a[0]] = ([[n for p in x.split(",") for n in range(int(p.split("-")[0]), int(p.split("-")[-1]) + 1)] for x in a[1:5]], a[5])
for D in dersler.values():
    EK = {}
    for k in D["konular"]:
        if len(k["soru"]) != 20: hata(k["id"], k["ad"], len(k["soru"]), "soru (20 olmalı)")
        if not (5 <= len(k["anlat"]) <= 9 and len(k["ornek"]) >= 2 and len(k["hata"]) >= 2): hata(k["id"], "anlatım/örnek/hata sayısı", len(k["anlat"]), len(k["ornek"]), len(k["hata"]))
        EK[k["id"]] = [k["soru"][10:]]; k["soru"] = k["soru"][:10]; k["ek"] = [10]
    yaz = lambda ad, v: open(os.path.join(H, ad + ".json"), "w", encoding="utf8", newline="\n").write(json.dumps(v, ensure_ascii=False, separators=(",", ":")))
    yaz(D["id"], dict(ders=D["ad"], konular=[{a: k[a] for a in ("id", "anlat", "ornek", "hata", "soru")} for k in D["konular"]])); yaz(D["id"] + "-ek", EK)
    L = {a: D[a] for a in ("id", "sinif", "kisa", "ad", "not") if a in D}; L["konular"] = [dict({a: k[a] for a in ("id", "u", "ad", "sim", "ozet", "yks", "ek") if a in k}, n=len(k["soru"])) for k in D["konular"]]; liste.append(L)
    if D["id"] in AC:
        if set(AC[D["id"]]) != {k["id"] for k in D["konular"]}: hata(D["id"], "açık uçlu konu eksiği")
        yaz(D["id"] + "-acik", AC[D["id"]]); L["ac"] = [len(AC[D["id"]].get(k["id"], [])) for k in D["konular"]]
        if AW[D["id"]]: L["acw"] = AW[D["id"]]
    if D["id"] in DT:
        if set(DT[D["id"]]) != {k["id"] for k in D["konular"]}: hata(D["id"], "detay konu eksiği", sorted({k["id"] for k in D["konular"]} ^ set(DT[D["id"]])))
        yaz(D["id"] + "-detay", DT[D["id"]]); L["det"] = 1
    if D["id"] not in YAZ: hata(D["id"], "lise_yazili.txt satırı yok")
    else:
        L["yaz"], L["yazk"] = YAZ[D["id"]]
        for x in L["yaz"]:
            if not x or x != sorted(set(x)) or x[0] < 1 or x[-1] > len(D["konular"]): hata(D["id"], "yazılı konu aralığı", x)
    a, b = uzun[D["id"], True], uzun[D["id"], False]
    print(D["id"], len(D["konular"]), "konu", a + b, "soru, doğru şık belirgin en uzun: %%%d" % (100 * a / max(1, a + b)))
yaz("liste", liste)
print("toplam", top, "soru,", hesap, "hesapla doğrulandı"); print("\n".join(hatalar[:60]) or "TAMAM"); raise SystemExit(bool(hatalar))
