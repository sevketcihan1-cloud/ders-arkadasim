# AYT Kimya denetleyicisi: yapı, tek doğru şık, tekrar, bankayla uyum; hesaplı sorular metinden BAĞIMSIZ yöntemle yeniden çözülür.
import json, os, re, collections, itertools, math
from fractions import Fraction as F
import sinav_biy as B, sinav_kim as U
IC = B.IC; ac = lambda a: json.load(open(IC + a + ".json", encoding="utf8"))
K, E, D = ac("ayt-kim")["konular"], ac("ayt-kim-ek"), ac("ayt-kim-deneme"); hata = []
BANKA = B.oku("kimya"); DOG = {a for k in BANKA for _, x in k["G"] for a, _ in x}; YAN = {b for k in BANKA for _, x in k["G"] for _, b in x}
if DOG & YAN: hata.append(("hem doğru hem yanlış", DOG & YAN))
if len(DOG) + len(YAN) != 2 * sum(len(x) for k in BANKA for _, x in k["G"]): hata.append("bankada tekrar eden cümle")
sor = [(k["id"], f"{k['id']}-1-{i+1}", q) for k in K for i, q in enumerate(k["soru"])] + [(k, f"{k}-{t+2}-{i+1}", q) for k, x in E.items() for t, l in enumerate(x) for i, q in enumerate(l)] + [(q["k"], f"D{n+1}-{i+1}", q) for n, d in enumerate(D) for i, q in enumerate(d)]
# ---- metin araçları
ALT = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789"); UST = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", "0123456789+-")
def n(s): # "1,8 · 10⁻¹⁰", "−3", "10⁻⁴", "+7", "2 · 10⁻³"
    s = re.sub(r"[  ]", "", s).replace("−", "-").replace(",", ".")
    m = re.fullmatch(r"(?:([-+]?[\d.]+)·)?10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)", s)
    return F(m[1] or 1) * F(10) ** int(m[2].translate(UST)) if m else F(s)
def sayimi(s):
    try: n(s); return True
    except Exception: return False
Z = dict(H=1, He=2, Be=4, B=5, C=6, N=7, O=8, F=9, Na=11, Mg=12, Al=13, P=15, S=16, Cl=17, K=19, Ca=20, Cr=24, Mn=25, Fe=26, Cu=29, Zn=30)
AK = {k: F(v) for k, v in dict(H="1", C="12", N="14", O="16", Na="23", S="32", F="19", K="39", Ca="40", Br="80", Cl="35.5", Mg="24", Al="27", He="4", Fe="56", Cu="64", Zn="65", Ag="108", Ni="59", Cr="52", Mn="55", I="127").items()}
def coz(f): # formül → atom sayıları, yük
    f = re.sub(r"\((g|k|s|suda|grafit|elmas)\)$", "", f.strip()); y = 0; m = re.search(r"([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$", f)
    if m: y = int((m[1] or "1").translate(UST)) * (1 if m[2] == "⁺" else -1); f = f[:m.start()]
    f = re.sub(r"[–=≡]", "", f).translate(ALT); yig = [collections.Counter()]
    for a, k, ac_, kp, k2 in re.findall(r"([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)", f):
        if a: yig[-1][a] += int(k or 1)
        elif ac_: yig.append(collections.Counter())
        else:
            t = yig.pop()
            for e, v in t.items(): yig[-1][e] += v * int(k2 or 1)
    return yig[0], y
kut = lambda f: sum(AK[a] * k for a, k in coz(f)[0].items())
def taraf(s): # "2NO + O₂" → [(2,"NO"),(1,"O₂")]
    o = []
    for p in s.split(" + "): m = re.match(r"(\d*)(.+)", p.strip()); o.append((int(m[1] or 1), m[2].strip()))
    return o
def tepk(s, ok="→"): a, b = s.split(f" {ok} "); return taraf(a), taraf(b)
def denkmi(a, b, yuk=True):
    t = collections.Counter(); y = 0
    for i, L in ((1, a), (-1, b)):
        for k, f in L:
            c, q = coz(f); y += i * k * q
            for e, v in c.items(): t[e] += i * k * v
    return not any(t.values()) and (y == 0 or not yuk)
def denkle(a, b): # en küçük katsayılar: doğrusal denklem, kesirli Gauss
    T = [f for _, f in a] + [f for _, f in b]; C = [coz(f) for f in T]; el = sorted({e for c, _ in C for e in c}); isr = [1] * len(a) + [-1] * len(b)
    M = [[F(c[e] * s) for (c, _), s in zip(C, isr)] for e in el] + [[F(y * s) for (_, y), s in zip(C, isr)]]; piv = []; r = 0
    for j in range(len(T)):
        p = next((i for i in range(r, len(M)) if M[i][j]), None)
        if p is None: continue
        M[r], M[p] = M[p], M[r]; M[r] = [v / M[r][j] for v in M[r]]
        for i in range(len(M)):
            if i != r and M[i][j]: M[i] = [v - M[i][j] * w for v, w in zip(M[i], M[r])]
        piv.append(j); r += 1
    ser = [j for j in range(len(T)) if j not in piv]; assert len(ser) == 1, T
    x = [F(0)] * len(T); x[ser[0]] = F(1)
    for i, j in enumerate(piv): x[j] = -M[i][ser[0]]
    l = math.lcm(*(v.denominator for v in x)); x = [v * l for v in x]; g = math.gcd(*(int(v) for v in x)); return {f: int(v) // g for f, v in zip(T, x)}
def orb(z, cikar=0): # her elektronu tek tek yerleştirir: (n, l, m, s)
    alt = sorted(((a, l) for a in range(1, 6) for l in range(a)), key=lambda t: (t[0] + t[1], t[0])); o = []
    for a, l in alt:
        for s in (1, -1):
            for m in range(-l, l + 1): o.append((a, l, m, s))
    o = o[:z]
    if z in (24, 29): o.remove((4, 0, 0, -1)); o.append((3, 2, [m for m in range(-2, 3) if (3, 2, m, 1 if z == 24 else -1) not in o][0], 1 if z == 24 else -1))
    for _ in range(cikar): o.remove(max(o, key=lambda e: (e[0], e[1], -e[3], e[2])))
    return o
def yer(z):
    o = orb(z); N = max(e[0] for e in o); s = sum(e[0] == N and e[1] == 0 for e in o); p = sum(e[0] == N and e[1] == 1 for e in o); d = sum(e[:2] == (N - 1, 2) for e in o)
    if p: return N, f"{s+p}A"
    if d: t = s + d; return N, (f"{t}B" if t < 8 else "8B" if t < 11 else f"{t-10}B")
    return N, f"{s}A"
IYON = {"HCl": 1, "HNO₃": 1, "H₂SO₄": 2, "NaOH": 1, "KOH": 1, "Ba(OH)₂": 2, "Ca(OH)₂": 2}
def iyons(f): return {"NaCl": 2, "KNO₃": 2, "CaCl₂": 3, "AlCl₃": 4, "C₆H₁₂O₆": 1, "CO(NH₂)₂": 1}[f]
def ph(s): # pH’ı verilen şıktan değil, derişimden
    return -round(math.log10(s), 6)
BAG = { # bağ enerjisi soruları için moleküllerin bağları
 "H₂": {"H–H": 1}, "Cl₂": {"Cl–Cl": 1}, "HCl": {"H–Cl": 1}, "CH₄": {"C–H": 4}, "CH₃Cl": {"C–H": 3, "C–Cl": 1}, "Br₂": {"Br–Br": 1}, "HBr": {"H–Br": 1}, "C₂H₄": {"C=C": 1, "C–H": 4}, "C₂H₆": {"C–C": 1, "C–H": 6}, "O₂": {"O=O": 1}, "H₂O": {"O–H": 2}}
def yapi(f): # CH₂=CH–C≡CH: karbonların bağları
    P = re.split(r"([–=≡])", re.sub(r"\(CH₃\)", "", f)); d = {"–": 1, "=": 2, "≡": 3}; C = P[::2]; L = [d[x] for x in P[1::2]]; H = [coz(c)[0]["H"] for c in C]
    for i, c in enumerate(C): assert H[i] + (L[i-1] if i else 0) + (L[i] if i < len(L) else 0) + 0 == 4, f
    return sum(H) + len(L), sum(L) - len(L), [{0: "sp³", 1: "sp²", 2: "sp"}[(L[i-1] - 1 if i else 0) + (L[i] - 1 if i < len(L) else 0)] for i in range(len(C))]
SY = r"([−\-+]?\d[\d  ]*(?:,\d+)?(?: · 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?|10[⁻][¹²³⁴⁵⁶⁷⁸⁹⁰]+)"
MET = "şüç"
def coz_soru(s, sec):
    m = lambda p: re.search(p.replace("#", SY), s); N = lambda x, *i: [n(x[j]) for j in i] if len(i) > 1 else n(x[i[0]])
    a = lambda *v: v[0] if len(v) == 1 else v
    z = lambda t: int(t.translate(ALT))
    x = m(r"Temel hâldeki ([₀-₉]+)\w+ atomunda (.*)\?")
    if x:
        o = orb(z(x[1])); q = x[2]; say = collections.Counter(e[:3] for e in o)
        y = re.search(r"\(ℓ\) (\d)", q)
        if y: return sum(e[1] == int(y[1]) for e in o)
        if "(mℓ) 0" in q: return sum(e[2] == 0 for e in o)
        if "yarı dolu" in q: return sum(v == 1 for v in say.values())
        if "tam dolu" in q: return sum(v == 2 for v in say.values())
    x = m(r"^([₀-₉]+)\w\w(\d|[²³])⁺ iyonunun temel hâldeki.*3d")
    if x: return sum(e[:2] == (3, 2) for e in orb(z(x[1]), int(x[2].translate(UST))))
    x = m(r"baş kuantum sayısı (\d), açısal momentum kuantum sayısı (\d) olan en çok")
    if x: return len([(mm, t) for mm in range(-int(x[2]), int(x[2]) + 1) for t in (0, 1)])
    x = m(r"Baş kuantum sayısı (\d) olan katmanda toplam kaç orbital")
    if x: return sum(2 * l + 1 for l in range(int(x[1])))
    x = m(r"Atom numarası (\d+) olan element periyodik")
    if x: p, g = yer(int(x[1])); return f"{p}. periyot, {g} grubu"
    x = m(r"^(\S+) (bileşiğinde|iyonunda) (\S+) yükseltgenme basamağı")
    if x:
        c, y = coz(x[1]); ad = dict(mang="Mn", kükürd="S", azot="N", oksijen="O", karbon="C", fosfor="P", klor="Cl", krom="Cr"); e = next(v for k, v in ad.items() if x[3].startswith(k)); b = dict(H=1, O=-2, Na=1, K=1)
        return F(y - sum(b[t] * v for t, v in c.items() if t != e), c[e])
    x = m(r"^(\S+) iyonunda toplam kaç elektron")
    if x: c, y = coz(x[1]); return sum(Z[t] * v for t, v in c.items()) - y
    x = m(r"^# L’lik kapalı bir kapta # °C’de # mol ideal gaz.*basıncı kaç")
    if x: V, t, mol = N(x, 1, 2, 3); return mol * F("0.082") * (t + 273) / V
    x = m(r"^# °C’de # L hacim.*basıncı # atm.*hacmi # L, sıcaklığı # °C yapılırsa")
    if x: t, V, P, V2, t2 = N(x, 1, 2, 3, 4, 5); return P * V / (t + 273) * (t2 + 273) / V2
    x = m(r"hızı X gazınınkinin # katıdır.*\((\S+) = # g/mol\)")
    if x: assert AK.get(x[2], 0) == n(x[3]) or kut(x[2]) == n(x[3]); return n(x[3]) * n(x[1]) ** 2
    x = m(r"^# cm uzunluğundaki.*karşılaşır\? \((\S+) = (\d+), (\S+) = (\d+)")
    if x: assert kut(x[2]) == int(x[3]) and kut(x[4]) == int(x[5]); v1, v2 = 1 / math.sqrt(int(x[3])), 1 / math.sqrt(int(x[5])); return F(round(float(n(x[1])) * v1 / (v1 + v2), 6)).limit_denominator(1000)
    x = m(r"birincisi # L hacimli ve # atm basınçlı, ikincisi # L hacimli ve # atm")
    if x: a1, b1, a2, b2 = N(x, 1, 2, 3, 4); return (a1 * b1 + a2 * b2) / (a1 + a2)
    x = m(r"kapta # mol He, # mol Ne ve # mol Ar.*Toplam basınç # atm")
    if x: h, e, r, P = N(x, 1, 2, 3, 4); return P / (h + e + r) * e
    x = m(r"Normal koşullarda yoğunluğu # g/L")
    if x: return n(x[1]) * F("22.4")
    x = m(r"toplam basınç # mmHg.*buhar basıncı # mmHg")
    if x: return n(x[1]) - n(x[2])
    x = m(r"^# gram (\S+) ile hazırlanan # mL.*\(\S+ = # g/mol\)")
    if x: g, v, M = N(x, 1, 3, 4); assert kut(x[2]) == M, x[2]; return g / M / v * 1000
    x = m(r"^# mL # M çözeltinin derişimini # M yapmak için kaç mL su ekl")
    if x: v, c, c2 = N(x, 1, 2, 3); return v * (c / c2 - 1)
    x = m(r"^# mL # M tuz çözeltisinden.*derişim # M olur")
    if x: v, c, c2 = N(x, 1, 2, 3); return v * (1 - c / c2)
    x = m(r"^# mL # M ile # mL # M NaCl çöz")
    if x: v, c, w, e = N(x, 1, 2, 3, 4); return (v * c + w * e) / (v + w)
    x = m(r"^# mL # M NaCl ile # mL # M CaCl₂")
    if x: v, c, w, e = N(x, 1, 2, 3, 4); return (v * c + w * e + w * e) / (v + w)
    x = m(r"Yoğunluğu # g/mL olan kütlece %#’l\S+ (\S+) çözeltisinin.*= # g/mol")
    if x:
        d, y, M = N(x, 1, 2, 4)
        if x[3] != "X": assert kut(x[3]) == M
        return d * 1000 * y / 100 / M
    x = m(r"^# g suda # g (\S+) çözülerek.*molaldir\? \(\S+ = # g/mol")
    if x: w, g, M = N(x, 1, 2, 4); assert kut(x[3]) == M; return g / M / w * 1000
    x = m(r"^Kütlece %#’l\S+ # g şekerli su ile kütlece %#’l\S+ # g")
    if x: p, a1, q, b1 = N(x, 1, 2, 3, 4); return (p * a1 + q * b1) / (a1 + b1)
    x = m(r"^# L içme suyunda # mg")
    if x: return n(x[2]) / n(x[1])
    x = m(r"^1 atm basınçta # g suda # mol (\S+) çözülüyor.*= # °C/m")
    if x: w, mol, k = N(x, 1, 2, 4); d = mol / w * 1000 * iyons(x[3]) * k; return 100 + d if "kaynamaya" in s else -d
    x = m(r"70 °C’de # g, 20 °C’de # g / 100 g su.*70 °C’de # g su")
    if x: h, l, w = N(x, 1, 2, 3); return (h - l) * w / 100
    x = m(r"çözünürlüğü # g / 100 g su olan tuzun # g doymuş")
    if x: c, w = N(x, 1, 2); return w - w / (1 + c / 100)
    x = m(r"^# g suda # g tuz çözünmüştür.*çözünürlüğü # g / 100")
    if x: w, g, c = N(x, 1, 2, 3); return w * c / 100 - g
    x = m(r"bir katının # gramı # g suda.*atm’de # °C’de.*= # °C/m")
    if x: g, w, t, k = N(x, 1, 2, 3, 4); return g * 1000 * k / (w * (t - 100))
    x = m(r"^(.+ → .+) tepkimesinin standart entalpi değişimi.*kJ/mol: (.+)\)$")
    if x:
        g, u = tepk(x[1]); assert denkmi([(k, re.sub(r"\([gs]\)$", "", f)) for k, f in g], [(k, re.sub(r"\([gs]\)$", "", f)) for k, f in u]), x[1]
        H = {p.rsplit(" ", 1)[0]: n(p.rsplit(" ", 1)[1]) for p in x[2].split("; ")}; elem = {"O₂", "H₂", "Fe", "N₂"}; h = lambda f: H[f] if f in H else 0 if f in elem else 1 / 0
        return sum(k * h(f) for k, f in u) - sum(k * h(f) for k, f in g)
    x = m(r"^(.+ → .+) tepkimesinin entalpi değişimi bağ.*kJ/mol: (.+?)\. Madde")
    if x:
        g, u = tepk(x[1]); assert denkmi(g, u); H = {p.rsplit(" ", 1)[0]: n(p.rsplit(" ", 1)[1]) for p in x[2].split("; ")}
        t = collections.Counter()
        for i, L in ((1, g), (-1, u)):
            for k, f in L:
                for b, v in BAG[f].items(): t[b] += i * k * v
        return sum(v * H[b] for b, v in t.items() if v)
    x = m(r"^# g suyun sıcaklığını # °C’den # °C’ye.*c = #")
    if x: w, t, t2, c = N(x, 1, 2, 3, 4); return w * (t2 - t) * c / 1000
    x = m(r"X → Y tepkimesinin entalpi değişimi # kJ, Z → Y tepkimesinin entalpi değişimi # kJ.*X → Z")
    if x: return n(x[1]) - n(x[2])
    x = m(r"X \+ Y → Z için ΔH = # kJ, Z \+ Y → T için ΔH = # kJ.*2X \+ 4Y → 2T")
    if x: return 2 * n(x[1]) + 2 * n(x[2])
    x = m(r"yanma entalpisi # kJ/mol olduğuna göre # g (\S+) tamamen.*= # g/mol")
    if x: h, g, M = N(x, 1, 2, 4); assert kut(x[3]) == M; return -h * g / M
    if "üç deneyin sonuçları" in s:
        v = [[n(t) for t in re.search(rf"\[X\] = {SY} M, \[Y\] = {SY} M, hız = {SY} M/s", l).groups()] for l in s.split("\n")[1:4]]
        uy = [f for f in sec if len({h / (1 / F(1) * X ** {"": 0, "x": 1, "xx": 2}["x" * (("[X]" in f) + ("[X]²" in f))] * Y ** (("[Y]" in f) + ("[Y]²" in f))) for X, Y, h in v}) == 1]
        assert len(uy) == 1; return uy[0]
    x = m(r"^(.+ → \S+) tepkimesi tek basamakta.*hacmi \{1/(\d)\}’")
    if x: return int(x[2]) ** sum(k for k, _ in tepk(x[1])[0])
    x = m(r"^(\d?)X\(g\) \+ (\d?)Y\(g\) → .*tek basamaklı.*X’in derişimi # katına(?:, Y’nin derişimi # katına)? çıkarılırsa")
    if x: return n(x[3]) ** int(x[1] or 1) * (n(x[4]) if x[4] else 1) ** int(x[2] or 1)
    x = m(r"^(.+ → .+) tepkimesinde (\S+?)’\S+ harcanma hızı # mol.*Aynı anda (\S+?)’\S+ oluşma")
    if x: g, u = tepk(x[1]); assert denkmi(g, u); return n(x[3]) / dict((f, k) for k, f in g)[x[2]] * dict((f, k) for k, f in u)[x[4]]
    x = m(r"^# L’lik kapta X’in miktarı # saniyede # mol\S+ # mol")
    if x: V, t, a1, b1 = N(x, 1, 2, 3, 4); return (a1 - b1) / V / t
    x = m(r"girenlerin potansiyel enerjisi # kJ, aktifleşmiş kompleksinki # kJ, ürünlerinki # kJ.*Geri")
    if x: return n(x[2]) - n(x[3])
    x = m(r"^İleri aktivasyon enerjisi # kJ, geri aktivasyon enerjisi # kJ")
    if x: return n(x[1]) - n(x[2])
    x = m(r"^# L’lik kapalı kapta (.+ ⇌ .+) tepkimesi dengedeyken (.+) bulunuyor.*Kc")
    if x:
        g, u = tepk(x[2], "⇌"); g, u = [[(k, f[:-3]) for k, f in L] for L in (g, u)]; assert denkmi(g, u); C = {p.split(" mol ")[1]: n(p.split(" mol ")[0]) / n(x[1]) for p in x[3].split(", ")}; r = F(1)
        for k, f in u: r *= C[f] ** k
        for k, f in g: r /= C[f] ** k
        return r
    x = m(r"^# L’lik kapta # mol H₂ ile # mol I₂.*kurulduğunda # mol HI")
    if x: V, h, i, p = N(x, 1, 2, 3, 4); return (p / V) ** 2 / ((h - p / 2) / V * ((i - p / 2) / V))
    x = m(r"^# L’lik kapta # mol PCl₅.*PCl₅’in %#’")
    if x: V, h, y = N(x, 1, 2, 3); q = h * y / 100; return q * q / V / (h - q)
    x = m(r"X\(g\) ⇌ 2Y\(g\) tepkimesinin denge sabiti #’.*4Y\(g\) ⇌ 2X")
    if x: return (1 / n(x[1])) ** 2
    x = m(r"X ⇌ Y için denge sabiti #, Y ⇌ Z için #")
    if x: return n(x[1]) * n(x[2])
    x = m(r"^(.+ ⇌ .+) dengesi için Kp ile Kc")
    if x: g, u = tepk(x[1], "⇌"); assert denkmi(g, u); gz = lambda L: sum(k for k, f in L if f.endswith("(g)")); d = gz(u) - gz(g); return "Kp = Kc" + {0: "", 1: " · (RT)", 2: " · (RT)²", -1: " · (RT)⁻¹", -2: " · (RT)⁻²"}[d]
    x = m(r"^25 °C’de # M (\S+) çözeltisinin pH değeri kaçtır")
    if x: c = n(x[1]) * IYON[x[2]]; h = c if x[2][0] == "H" else F(1, 10 ** 14) / c; return ph(h)
    x = m(r"(asitlik|bazlık) sabiti # olan # M zayıf")
    if x: h = math.sqrt(n(x[2]) * n(x[3])); return ph(h) if x[1] == "asitlik" else ph(1e-14 / h)
    x = m(r"^# mL # M (\S+) çözeltisini tam nötrleştirmek için # M (\S+) ")
    if x: v, c, e = N(x, 1, 2, 4); return v * c * IYON[x[3]] / (e * IYON[x[5]])
    x = m(r"# mL # M HCl ile # mL # M NaOH")
    if x: v, c, w, e = N(x, 1, 2, 3, 4); f = (v * c - w * e) / (v + w); return ph(f) if f > 0 else ph(F(1, 10 ** 14) / -f)
    x = m(r"pH’si # olan # mL HCl çözeltisi suyla # mL’ye")
    if x: p, v, w = N(x, 1, 2, 3); return ph(F(10) ** -int(p) * v / w)
    x = m(r"# M HX asidi çözeltisinin pH değeri (\d+)’")
    if x: return F(10) ** (-2 * int(x[2])) / n(x[1])
    x = m(r"sabiti # olan HX asidinden # mol ile NaX tuzundan # mol")
    if x: k, a1, t = N(x, 1, 2, 3); return ph(k * a1 / t)
    x = m(r"pH değeri (\d+) olan sulu çözeltide OH⁻")
    if x: return F(10) ** (int(x[1]) - 14)
    x = m(r"çözünürlük çarpımı # olan XY(₂?) tuzunun saf su")
    if x: uy = [t for t in sec if (n(t) ** 2 if not x[2] else 4 * n(t) ** 3) == n(x[1])]; assert len(uy) == 1; return n(uy[0])
    x = m(r"Saf sudaki çözünürlüğü # mol/L olan XY([₂₃]?) tuz")
    if x: k = int(x[2].translate(ALT) or 1); t = n(x[1]); return t * (k * t) ** k
    x = m(r"Çözünürlük çarpımı # olan XY(₂?) tuzunun # M NaY")
    if x: return n(x[1]) / n(x[3]) ** (2 if x[2] else 1)
    x = m(r"derişimi # M olan çözeltide (\S+?)’\S+ çökelmeye.*Kçç = #\)")
    if x: return n(x[3]) / n(x[1])
    x = m(r"X\(OH\)₂ bazının doymuş çözeltisinin pH değeri (\d+)’")
    if x: o = F(10) ** (int(x[1]) - 14); return o ** 3 / 2
    x = m(r"standart galvanik hücrenin potansiyeli.*potansiyelleri: \S+ # V; \S+ # V")
    if x: return abs(n(x[1]) - n(x[2]))
    x = m(r"(\w\w?)\(k\) \| [A-Z][a-z]?(²|³)?⁺\(# M\) \|\| [A-Z][a-z]?(²|³)?⁺\(# M\) \| (\w\w?)\(k\) hücresinin standart potansiyeli # V")
    if x:
        y1, y2 = [int((t or "1").translate(UST)) for t in (x[2], x[4])]; l = math.lcm(y1, y2); q = n(x[3]) ** (l // y1) / n(x[5]) ** (l // y2); return n(x[7]) - F("0.059") / l * round(math.log10(q))
    x = m(r"^(.+ → .+) tepkimesi en küçük tam sayılarla denkleştirildiğinde (\S+?)’")
    if x: return denkle(*tepk(x[1]))[x[2]]
    x = m(r"^(\w+)–(\w+) galvanik hücresi.*devreden # mol elektron geçiyor\. (\w+) elektrodunun.*= # g/mol")
    if x: assert AK[x[4]] == n(x[5]) and (x[4] == x[2]) == ("artar" in s); return n(x[3]) / {"Ag": 1}.get(x[4], 2) * n(x[5])
    yk = {"Cu": 2, "Ag": 1, "Al": 3, "Ni": 2, "Zn": 2, "Cr": 3}
    x = m(r"^.+?’?\S* # A’l\S+ akım # saniye geçiriliyor\. Katotta kaç gram (\w+) .*= # g/mol")
    if x: assert AK[x[3]] == n(x[4]); return n(x[1]) * n(x[2]) / 96500 / yk[x[3]] * n(x[4])
    x = m(r"# A’l\S+ akım geçirilerek katotta # g (\w+) biriktirilmek.*= # g/mol")
    if x: return n(x[2]) / n(x[4]) * yk[x[3]] * 96500 / n(x[1])
    x = m(r"Birincide # g (\w+) biriktiğinde ikincide kaç gram (\w+) birikir\? \(\w+ = #, \w+ = # g/mol")
    if x: return n(x[1]) / n(x[4]) * yk[x[2]] / yk[x[3]] * n(x[5])
    x = m(r"Suyun elektrolizinde devreden # mol.*litre (hidrojen|oksijen)")
    if x: return n(x[1]) / (2 if x[2][0] == "h" else 4) * F("22.4")
    x = m(r"eriyikten # mol elektron geçirildiğinde # mol X")
    if x: return n(x[1]) / n(x[2])
    x = m(r"içeren # g organik bileşik.*yakılınca # g CO₂ ve # g H₂O")
    if x:
        g, c, h = N(x, 1, 2, 3); c, h = c / 44, h / 9; o = (g - 12 * c - h) / 16; uy = []
        for f in sec:
            t = coz(f)[0]; k = c / t["C"]
            if h == k * t["H"] and o == k * t["O"] and math.gcd(*t.values()) == 1: uy.append(f)
        assert len(uy) == 1; return uy[0]
    x = m(r"Basit formülü (\S+) olan bileşiğin mol kütlesi # g")
    if x:
        b = coz(x[1])[0]; uy = [f for f in sec if kut(f) == n(x[2]) and len({F(v, b[e]) for e, v in coz(f)[0].items()}) == 1]; assert len(uy) == 1; return uy[0]
    x = m(r"^# mol (\S+) bileşiğini tamamen yakmak")
    if x: t = coz(x[2])[0]; return n(x[1]) * (t["C"] + F(t["H"], 4) - F(t["O"], 2))
    x = m(r"^(\S+) molekülünde kaç sigma ve kaç pi")
    if x: y = yapi(x[1]); return f"{y[0]} sigma, {y[1]} pi"
    x = m(r"^(\S+) molekülünde kaç karbon atomu (sp[²³]?) hib")
    if x: return yapi(x[1])[2].count(x[2])
    x = m(r"^# mol (\S+) bileşiğini doyurmak")
    if x: return n(x[1]) * yapi(x[2])[1]
    x = m(r"göre (\S+) molekülünün geometrisi")
    if x:
        c = coz(x[1])[0]; val = dict(Be=2, B=3, C=4, N=5, P=5, O=6, S=6); mm = next(e for e in c if e in val and c[e] == 1); b = sum(v for e, v in c.items() if e != mm); y = (val[mm] - b) // 2
        return {(2, 0): "Doğrusal", (3, 0): "Düzlem üçgen", (4, 0): "Düzgün dörtyüzlü", (3, 1): "Üçgen piramit", (2, 2): "Kırık doğru"}[b, y]
    x = m(r"Mol kütlesi # g olan düz zincirli bir (\w+?)[ıi]n mol") or m(r"Mol kütlesi # g olan (doymuş bir monoalkol)ün")
    if x:
        ek = {"alken": (0, 0), "alkan": (2, 0), "alkin": (-2, 0)}.get(x[2], (2, 1)); uy = [f for f in sec if kut(f) == n(x[1]) and (lambda t: t["H"] == 2 * t["C"] + ek[0] and t["O"] == ek[1])(coz(f)[0])]; assert len(uy) == 1; return uy[0]
    x = m(r"^# g (\S+) yeterince sodyum.*= # g/mol")
    if x: assert kut(x[2]) == n(x[3]), x[2]; k = re.search(r"\(OH\)([₂₃])", x[2]); return n(x[1]) / n(x[3]) * (int(k[1].translate(ALT)) if k else 1) / 2
    x = m(r"^# g .+? ile # g .+? tam verimle.*\(.+? = #, .+? = #, .+? = # g/mol")
    if x: g, h, M1, M2, M3 = N(x, 1, 2, 3, 4, 5); assert M1 + M2 - 18 == M3; return min(g / M1, h / M2) * M3
    x = m(r"^# g hidrojen gazı tamamen yandığında")
    if x: return n(x[1]) * 9
    x = m(r"^Kalınlığı # nanometre")
    if x: return n(x[1]) / 10 ** 9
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
if [len(d) for d in D] != [13] * 20 or any([len(x) for x in E[k["id"]]] != [10, 10, 8] or len(k["soru"]) != 6 for k in K): hata.append("adet")
for b in bakil: print("elle bak:", *b)
print(dict(say), "elle yazılanlarda doğru şık en uzun:", uzun); print("HATA:" if hata else "TAMAM"); [print("  ", h) for h in hata[:40]]; print(len(hata), "hata") if hata else 0
if os.environ.get("YAZ"):
    for kid, y, q in sor[:: int(os.environ["YAZ"])]: print("\n##", y, q["s"], "\n  ", " | ".join(q["sec"]), "\n  >", q["c"])
if hata: raise SystemExit(1)
