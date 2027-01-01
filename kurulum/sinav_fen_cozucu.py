# TYT Fen denetleyicisi: yapı, tek doğru şık, tekrar, bankayla uyum; hesaplı sorular metinden BAĞIMSIZ yöntemle yeniden çözülür.
import json, os, re, collections, itertools, math
from fractions import Fraction as F
import sinav_biy as B, sinav_fen as U
IC = B.IC; ac = lambda a: json.load(open(IC + a + ".json", encoding="utf8"))
K, E, D = ac("tyt-fen")["konular"], ac("tyt-fen-ek"), ac("tyt-fen-deneme"); hata = []
BANKA = B.oku("fen"); DOG = {a for k in BANKA for _, x in k["G"] for a, _ in x}; YAN = {b for k in BANKA for _, x in k["G"] for _, b in x}
if DOG & YAN: hata.append(("hem doğru hem yanlış", DOG & YAN))
if len(DOG) + len(YAN) != 2 * sum(len(x) for k in BANKA for _, x in k["G"]): hata.append("bankada tekrar eden cümle")
sor = [(k["id"], f"{k['id']}-1-{i+1}", q) for k in K for i, q in enumerate(k["soru"])] + [(k, f"{k}-{t+2}-{i+1}", q) for k, x in E.items() for t, l in enumerate(x) for i, q in enumerate(l)] + [(q["k"], f"D{n+1}-{i+1}", q) for n, d in enumerate(D) for i, q in enumerate(d)]
# ---- metin araçları
ALT = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789"); UST = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", "0123456789+-")
def n(s): # "1,8 · 10⁻¹⁰", "−3", "10⁻⁴", "+7", "2 · 10⁻³"
    s = re.sub(r"[  \s]", "", s).replace("−", "-").replace(",", ".")
    k = re.fullmatch(r"\{(\d+)/(\d+)\}", s)
    if k: return F(int(k[1]), int(k[2]))
    if s.endswith("√2"): return n(s[:-2]) * F(2 ** .5)
    m = re.fullmatch(r"(?:([-+]?[\d.]+)·)?10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)", s)
    return F(m[1] or 1) * F(10) ** int(m[2].translate(UST)) if m else F(s)
def sayimi(s):
    try: n(s); return True
    except Exception: return False
SY = r"([−\-+]?\d+(?:,\d+)?(?: · 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?|10[⁻¹²³⁴⁵⁶⁷⁸⁹⁰]+)"
def bol(f, a, b): # ikiye bölme: f(a)<0<f(b)
    for _ in range(200):
        c = (a + b) / 2
        if f(c) < 0: a = c
        else: b = c
    return (a + b) / 2
ONEK = {"yarıya": F(1, 2)}
def capraz(g, h): # gametleri tek tek eşleştir
    return [a + b for a in g for b in h]
NK = "He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca".split() # atom no 2..20
def yuk(f): # bileşikteki yük toplamı sıfır mı: X a+, Y b−
    m = re.fullmatch(r"X([₀-₉]?)Y([₀-₉]?)", f); g = lambda t: int(t.translate(ALT) or 1); return g(m[1]), g(m[2])
def coz_soru(s, sec):
    m = lambda p: re.search(p.replace("#", SY), s); N = lambda x: [n(v) for v in x.groups()]
    s0 = s; s = re.sub(r"(\d{2,3}) (\d{3})\b", r"\1\2", s)
    x = m(r"^# dakika # saniye")
    if x: a, b = N(x); return sum([60] * int(a)) + b
    x = m(r"Kütlesi # ton")
    if x: return N(x)[0] / F(1, 1000)
    x = m(r"Kütlesi # g, hacmi # cm³ olan türdeş")
    if x: a, V = N(x); return bol(lambda d: d * V - a, 0, 1000)
    x = m(r"Özkütlesi # g/cm³ olan sıvıdan # cm³, özkütlesi # g/cm³ olan sıvıdan # cm³")
    if x: a, v, b, w = N(x); return bol(lambda d: (d - a) * v + (d - b) * w, 0, 100)
    x = m(r"silindirde # cm³ su varken içine # g.*düzeyi # cm³")
    if x: a, g, b = N(x); return bol(lambda d: a + g / d - b if d else 1, 1000, .01)
    x = m(r"ayrıtları # katına")
    if x: k = N(x)[0]; return ((k * 1) ** 2 / (k * 1) ** 3)
    x = m(r"doğuya # m, ardından batıya # m(?:.*hareket # saniye)?")
    if x:
        yol = [n(x[1]), -n(x[2])]; return sum(map(abs, yol)) / n(x[3]) if x[3] else abs(sum(yol))
    x = m(r"^# km/h")
    if x: return N(x)[0] * 1000 / 3600
    x = m(r"^# m uzunluğundaki tren # m/s sabit hızla # m")
    if x: L, v, k = N(x); t = 0; return bol(lambda t: v * t - L - k, 0, 1000) # trenin arka ucu tünel sonunda
    x = m(r"Hızı # saniyede # m/s’den # m/s’ye")
    if x: t, a, b = N(x); return bol(lambda i: a + i * t - b, -100, 100)
    x = m(r"sağa # N, sola # N.*kuvveti # N")
    if x: a, b, c = N(x); return sum([a, -b, -c])
    x = m(r"^# kg’lık cisim yatay # N kuvvetle.*ve # N sürtünme")
    if x: k, a, c = N(x); return bol(lambda i: k * i + c - a, -100, 100)
    x = m(r"net kuvvet # katına, cismin kütlesi # katına")
    if x: a, b = N(x); return (7 * a) / (3 * b) / F(7, 3)
    x = m(r"Yatay # N’luk kuvvet, cisme kendi yönünde # m")
    if x: a, b = N(x); return sum(a / 10 for _ in range(int(b * 10)))
    x = m(r"Gücü # W olan aygıt günde # saat.*Aygıtın # günde")
    if x: a, b, c = N(x); return a * b * 3600 * c / 3600000
    x = re.search(r"sürati (3 katına çıkarsa|yarıya inerse) kinetik", s)
    if x: v = 3 if x[1][0] == "3" else F(1, 2); return F(1, 2) * 5 * (8 * F(v)) ** 2 / (F(1, 2) * 5 * 64)
    x = m(r"Ağırlığı # N olan kutunun yere değen alanı # m²")
    if x: a, b = N(x); return bol(lambda p: p * b - a, 0, 1e5)
    x = m(r"küçük pistonun alanı # cm², büyük pistonun alanı # cm².*pistona # N")
    if x: a, b, c = N(x); return bol(lambda Q: Q / b - c / a, 0, 1e5)
    x = m(r"Özkütlesi # kg/m³ olan durgun sıvının # m")
    if x: d, h = N(x); return sum(d * 10 * h / 50 for _ in range(50))
    x = m(r"Hacmi # cm³, özkütlesi # g/cm³ olan cisim, özkütlesi # g/cm³ olan sıvıda yüzüyor")
    if x: V, d, e = N(x); assert d < e; return bol(lambda b: b * e - V * d, 0, V)
    x = m(r"havada # N, tamamen suya batırılınca # N")
    if x: a, b = N(x); return bol(lambda k: k + b - a, 0, a)
    x = m(r"özkütlesi # g/cm³ olan sıvıyla dolu kaba # g")
    if x: d, g = N(x); return bol(lambda V: V * d - g, 0, 1e5)
    x = m(r"Öz ısısı # cal/g°C olan # g maddenin sıcaklığını # °C’den # °C")
    if x: c, g, a, b = N(x); return sum(c * g for _ in range(int(a), int(b)))
    x = m(r"kapta # °C’deki # g su ile # °C’deki # g su")
    if x: a, g, b, h = N(x); return bol(lambda T: g * (T - a) - h * (b - T), 0, 100)
    x = m(r"0 °C’deki # g buzun.*ısısı # cal")
    if x: a, b = N(x); return a * b
    x = m(r"oranı \{(\d)/(\d)\}’dir. Maddelere eşit ısı")
    if x: a, b = N(x); return (600 / (10 * a)) / (600 / (10 * b))
    x = re.search(r"birinin yükü (\S+)q, ötekinin (\S+)q’dur", s)
    if x: d = (n(x[1]) + n(x[2])) / 2; assert d.denominator == 1; return ("+" if d > 0 else "−") + str(abs(d)) + "q"
    x = re.search(r"uzaklı(?:k|ğı) (2 katına|3 katına|yarıya)", s)
    if x: k = F(1, 2) if x[1] == "yarıya" else F(x[1][0]); return 1 / (k * k)
    x = m(r"# V gerilime bağlanan # ohm")
    if x: a, b = N(x); return bol(lambda i: i * b - a, 0, 1e4)
    x = m(r"^# ohm ve # ohm’luk iki direnç paralel")
    if x: a, b = N(x); return 1 / (1 / a + 1 / b)
    x = m(r"^# ohm ve # ohm’luk dirençler birbirine seri bağlanıp # V")
    if x: a, b, V = N(x); return bol(lambda i: i * a + i * b - V, 0, 1e4)
    x = m(r"^# V gerilimle çalışan ve # A")
    if x: a, b = N(x); return a * b
    x = m(r"Dalga boyu # cm, frekansı # Hz")
    if x: a, b = N(x); return a / (1 / b)
    x = m(r"kaynağı # saniyede # tam")
    if x: a, b = N(x); return 1 / (a / b)
    x = m(r"Hızı # m/s, periyodu # s")
    if x: a, b = N(x); return a / (1 / b)
    x = m(r"Işık şiddeti # cd olan noktasal kaynak, # m")
    if x: I, d = N(x); return float(I) * 4 * math.pi / (4 * math.pi * float(d) ** 2) # toplam akı / küre yüzeyi
    x = m(r"ayna yüzeyiyle #° açı")
    if x: a = math.radians(float(N(x)[0])); return math.degrees(math.acos(math.sin(a))) # normal (0,1) ile ışının açısı
    x = m(r"Düzlem aynanın # m önünde duran kişi, aynaya # m")
    if x: a, b = N(x); yer = -(a - b); return -yer - yer
    x = m(r"Eğrilik yarıçapı # cm olan çukur")
    if x: return N(x)[0] / 2
    x = m(r"Kırılma indisi # olan ortamda")
    if x: return bol(lambda v: v * N(x)[0] - 300, 0, 1000)
    x = re.search(r"Beyaz ışıkta (\w+) görünen mat bir kutu, yalnız (\w+) ışık", s)
    if x: R_ = {"yeşil": {"Yeşil"}, "beyaz": {"Kırmızı", "Yeşil", "Mavi"}, "mavi": {"Mavi"}, "sarı": {"Kırmızı", "Yeşil"}}; y = R_[x[1]] & {{"kırmızı": "Kırmızı", "yeşil": "Yeşil", "mavi": "Mavi"}[x[2]]}; return y.pop() if y else "Siyah"
    x = m(r"Atom numarası #, kütle numarası # olan nötr")
    if x: a, b = N(x); return (b - a) - a
    x = m(r"Atom numarası #, kütle numarası # olan atomun (\d)([+−]) yüklü")
    if x: a = n(x[1]); return a - int(x[3]) * (1 if x[4] == "+" else -1)
    x = m(r"^# nötronu olan X²⁺ iyonunda # elektron")
    if x: a, e = N(x); return bol(lambda A: (A - a) - 2 - e, 0, 300)
    x = m(r"Atom numarası # olan element periyodik")
    if x:
        Z = int(n(x[1])); p = 1
        for soy in (2, 10, 18): p += Z > soy
        return f"{p}. periyot, {Z - [0, 2, 10, 18][p - 1]}A grubu"
    if "atom yarıçapı en büyük" in s:
        E_ = re.findall(r"([₀-₉]+)([A-Z][a-z]?)", s); E_ = [(int(a.translate(ALT)), b) for a, b in E_]; assert len(E_) == 4 and all(NK[z - 2] == b for z, b in E_), E_
        PM = dict(Li=145, C=70, F=50, Na=180, Al=125, Cl=100, K=220, Mg=150, P=100, Ca=180); return max((b for _, b in E_), key=PM.get) # Slater yarıçapları (pm)
    x = re.search(r"^(\d)A grubundaki X metali ile (\d)A", s)
    if x: a, b = int(x[1]), 8 - int(x[2]); iyi = [f for f in sec if a * yuk(f)[0] == b * yuk(f)[1]]; assert len(iyi) == 1; return iyi[0]
    x = m(r"^# g (\S+) kaç moldür\? \((\S+) = # g/mol")
    if x:
        AK = dict(H=1, C=12, N=14, O=16, Na=23); M = sum(AK[e] * int(k.translate(ALT) or 1) for e, k in re.findall(r"([A-Z][a-z]?)([₀-₉]*)", x[2])); assert M == n(x[4]), (M, s); return bol(lambda y: y * M - n(x[1]), 0, 1000)
    x = m(r"^# mol oksijen gazı normal")
    if x: return N(x)[0] * F(112, 5)
    x = m(r"göre # mol N₂ ile # mol H₂")
    if x:
        a, b = N(x); u = F(0); h = F(1, 2)
        while a >= h and b >= 3 * h: a -= h; b -= 3 * h; u += 2 * h
        return u
    x = m(r"göre # g ürün vermesi gereken bir tepkimede # g")
    if x: a, b = N(x); return bol(lambda v: a * v / 100 - b, 0, 100)
    x = m(r"kapta # g magnezyum ile # g oksijen")
    if x: a, b = N(x); return max(p for p in range(0, 400) if F(3 * p, 5) <= a and F(2 * p, 5) <= b)
    x = m(r"^# g şeker # g suda")
    if x: a, b = N(x); return bol(lambda p: (a + b) * p / 100 - a, 0, 100)
    x = re.search(r"Kütlece %(\d+)’l\w+ (\d+) g tuzlu suya (\d+) g su", s)
    if x: p, g, e = map(int, x.groups()); return bol(lambda y: (g + e) * y - g * p, 0, 100)
    x = re.search(r"Hacimce %(\d+)’l\w+ (\d+) mL", s)
    if x: return F(x[1]) / 100 * int(x[2])
    x = m(r"^# mol (HCl|H₂SO₄) içeren")
    if x: return n(x[1]) * (2 if "H₂" in x[2] else 1)
    x = re.search(r"^(\S+)’\w+ sulu çözeltisi için aşağıdakilerden hangisi", s)
    if x: return "Mavi turnusolü kırmızıya çevirir." if x[1] in ("HCl", "HNO₃") else "Kırmızı turnusolü maviye çevirir."
    x = m(r"^# amino asitten")
    if x: a = int(N(x)[0]); return len(list(zip(range(a), range(1, a))))
    x = m(r"edilmesi|sindirilmesi için # su")
    if x: return N(x)[0] / 3
    x = m(r"hücreler art arda # kez mitoz")
    if x:
        h = 1
        for _ in range(int(N(x)[0])): h += h
        return h
    x = m(r"^2n = # kromozomlu bir üreme")
    if x: return N(x)[0] / 2
    x = m(r"^2n = # olan bir hücrenin mitoz metafazında")
    if x: return N(x)[0] * 2
    x = m(r"^# sperm ana")
    if x: return N(x)[0] * 2 * 2
    x = re.search(r"^(A|a)(a) × (\w\w) çaprazlamasında (baskın|çekinik)", s)
    if x: y = capraz(x[1] + x[2], x[3]); c = sum(g == "aa" for g in y); return F(c if x[4] == "çekinik" else 4 - c, 4)
    x = re.search(r"olan (\w+) genotipli birey kaç çeşit gamet", s)
    if x: g = x[1]; return len(set(itertools.product(*[g[i:i+2] for i in range(0, len(g), 2)])))
    if "Renk körlüğü alelini taşıyan sağlıklı anne ile sağlıklı baba" in s: y = capraz(["X", "x"], ["X", "Y"]); return F(sum(g in ("xY", "xx") for g in y), 4)
    if "sağlıklı anne ile hemofili baba" in s: y = capraz(["X", "x"], ["x", "Y"]); return F(sum(g in ("xY", "xx") for g in y), 4)
    if "çekinik bir hastalığı taşıyan iki sağlıklı" in s: return F(sum(g != "aa" for g in capraz("Aa", "Aa")), 4)
    if "A0 ve B0 olan çiftin" in s: return F(sum(g == "AB" for g in capraz("A0", "B0")), 4)
    x = re.search(r"üreticilerde (\d+) kJ enerji .*göre (birincil|ikincil|üçüncül)", s)
    if x:
        e = F(x[1])
        for _ in range(("birincil", "ikincil", "üçüncül").index(x[2]) + 1): e *= F(1, 10)
        return e
say = collections.Counter(); gorulen = {}; uzun = [0, 0]; ters = {v: k for k, v in B.ONC.items()}; kalip = {q["s"] for l in U.sayisal().values() for q in l}; bakil = []
for kid, yer_, q in sor:
    say["soru"] += 1
    if len(q["sec"]) != 5 or len(set(q["sec"])) != 5: hata.append((yer_, "şık sayısı ya da tekrar"))
    if not q["c"] or not (q["s"].rstrip().endswith("?") or re.search(r"\? \([^?]*\)$", q["s"])): hata.append((yer_, "çözüm ya da soru işareti", q["s"][-60:]))
    a = (q["s"], frozenset(q["sec"]))
    if a in gorulen: hata.append((yer_, "tekrar soru", gorulen[a]))
    gorulen[a] = yer_
    if re.search(r"ifadelerden hangisi (doğrudur|yanlıştır)\?$", q["s"]) and q["sec"][0] in DOG | YAN:
        say["tek"] += 1; iyi = (DOG, YAN) if q["s"].endswith("doğrudur?") else (YAN, DOG)
        if q["sec"][0] not in iyi[0] or any(s not in iyi[1] for s in q["sec"][1:]): hata.append((yer_, "bankayla uyuşmuyor"))
        continue
    m = re.findall(r"^(?:I|II|III)\. (.+)$", q["s"], re.M)
    if m:
        if len(m) != 3 or q["sec"][0] not in ters or any(s not in ters for s in q["sec"]): hata.append((yer_, "öncül biçimi"))
        t = [x[:-1] for x in m]
        if all(x in DOG | YAN for x in t):
            say["öncül"] += 1
            if "".join(str(i + 1) for i, x in enumerate(t) if x in DOG) != ters[q["sec"][0]]: hata.append((yer_, "öncül cevabı yanlış"))
        else: say["elle öncül"] += 1
        continue
    try: v = coz_soru(q["s"], q["sec"])
    except Exception as h: hata.append((yer_, "çözülemedi", repr(h), q["s"])); continue
    if v is None:
        say["elle tek"] += 1; u = sorted(map(len, q["sec"][1:])); uzun[0] += len(q["sec"][0]) > u[-1]; uzun[1] += 1
        if all(map(sayimi, q["sec"])): bakil.append((yer_, q["s"], q["sec"][0]))
    elif isinstance(v, str): say["formülle"] += 1; (v == q["sec"][0]) or hata.append((yer_, "cevap", v, q["sec"][0], q["s"]))
    else:
        say["sayı"] += 1; es = lambda s: abs(float(n(s)) - float(v)) <= 1e-9 * max(1e-30, abs(float(v)))
        if not es(q["sec"][0]) or any(map(es, q["sec"][1:])): hata.append((yer_, "sayı", float(v), q["sec"], q["s"]))
for k in K:
    if len(k["anlat"]) < 5 or len(k["ornek"]) != 2 or len(k["hata"]) != 2: hata.append((k["id"], "anlatım eksik"))
if [len(d) for d in D] != [20] * 20 or any([len(x) for x in E[k["id"]]] != [10, 10, 8] or len(k["soru"]) != 6 for k in K): hata.append("adet")
for b in bakil: print("elle bak:", *b)
print(dict(say), "elle yazılanlarda doğru şık en uzun:", uzun); print("HATA:" if hata else "TAMAM"); [print("  ", h) for h in hata[:40]]; print(len(hata), "hata") if hata else 0
if os.environ.get("YAZ"):
    for kid, y, q in sor[:: int(os.environ["YAZ"])]: print("\n##", y, q["s"], "\n  ", " | ".join(q["sec"]), "\n  >", q["c"])
if hata: raise SystemExit(1)
