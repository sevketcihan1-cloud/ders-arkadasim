# AYT Fizik denetleyicisi: yapı, tek doğru şık, tekrar, bankayla uyum; hesaplı sorular metinden BAĞIMSIZ yöntemle yeniden çözülür.
import json, os, re, collections, itertools, math
from fractions import Fraction as F
import sinav_biy as B, sinav_fiz as U
IC = B.IC; ac = lambda a: json.load(open(IC + a + ".json", encoding="utf8"))
K, E, D = ac("ayt-fiz")["konular"], ac("ayt-fiz-ek"), ac("ayt-fiz-deneme"); hata = []
BANKA = B.oku("fizik"); DOG = {a for k in BANKA for _, x in k["G"] for a, _ in x}; YAN = {b for k in BANKA for _, x in k["G"] for _, b in x}
if DOG & YAN: hata.append(("hem doğru hem yanlış", DOG & YAN))
if len(DOG) + len(YAN) != 2 * sum(len(x) for k in BANKA for _, x in k["G"]): hata.append("bankada tekrar eden cümle")
sor = [(k["id"], f"{k['id']}-1-{i+1}", q) for k in K for i, q in enumerate(k["soru"])] + [(k, f"{k}-{t+2}-{i+1}", q) for k, x in E.items() for t, l in enumerate(x) for i, q in enumerate(l)] + [(q["k"], f"D{n+1}-{i+1}", q) for n, d in enumerate(D) for i, q in enumerate(d)]
# ---- metin araçları
ALT = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789"); UST = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", "0123456789+-")
def n(s): # "1,8 · 10⁻¹⁰", "−3", "10⁻⁴", "+7", "2 · 10⁻³"
    s = re.sub(r"[  ]", "", s).replace("−", "-").replace(",", ".")
    k = re.fullmatch(r"\{(\d+)/(\d+)\}", s)
    if k: return F(int(k[1]), int(k[2]))
    if s.endswith("√2"): return n(s[:-2]) * F(2 ** .5)
    m = re.fullmatch(r"(?:([-+]?[\d.]+)·)?10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)", s)
    return F(m[1] or 1) * F(10) ** int(m[2].translate(UST)) if m else F(s)
def sayimi(s):
    try: n(s); return True
    except Exception: return False
SY = r"([−\-+]?\d+(?:,\d+)?(?: · 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?|10[⁻¹²³⁴⁵⁶⁷⁸⁹⁰]+)"
def sim(x, y, vx, vy, ax=0, ay=0, dt=1e-4, dur=None): # küçük adımlarla hareket: (süre, x, y, en yüksek, vx, vy)
    t = 0; enb = y
    while not dur(t, x, y, vx, vy):
        x += vx * dt + ax * dt * dt / 2; y += vy * dt + ay * dt * dt / 2; vx += ax * dt; vy += ay * dt; t += dt; enb = max(enb, y)
    return t, x, y, enb, vx, vy
def yuv(v): # benzetim sonucunu en yakın binde bire bağla
    w = round(v * 200) / 200; assert abs(v - w) < 3e-3 * max(1, abs(v)) , v; return w
def bol(f, a, b): # ikiye bölme: f(a)<0<f(b)
    for _ in range(200):
        c = (a + b) / 2
        if f(c) < 0: a = c
        else: b = c
    return (a + b) / 2
KAT = {"yarıya": F(1, 2), "üçte birine": F(1, 3), "dörtte birine": F(1, 4)}
def coz_soru(s, sec):
    m = lambda p: re.search(p.replace("#", SY), s); N = lambda x: [n(v) for v in x.groups()]
    def kat(p): # "… 3 katına" ya da "… yarıya" ; yoksa 1
        x = re.search(p + r"[^,.]*?(?:(\d+) katına|(yarıya|üçte birine|dörtte birine))", s); return (F(x[1]) if x[1] else KAT[x[2]]) if x else F(1)
    x = m(r"Birbirine dik # N ve # N")
    if x: a, b = N(x); return abs(complex(a, b))
    x = m(r"Yatayla #° açı yapan # N’luk kuvvetin (düşey|yatay)")
    if x: A, P = n(x[1]), n(x[2]); t = math.radians({37: math.degrees(math.atan2(3, 4)), 53: math.degrees(math.atan2(4, 3)), 30: 30}[int(A)]); return float(P) * (math.sin(t) if x[3] == "düşey" else math.cos(t))
    x = m(r"doğuya # N, batıya # N ve doğuya # N")
    if x: a, b, c = N(x); return abs(a - b + c)
    x = m(r"K aracı doğuya # m/s, L aracı (doğuya|batıya) # m/s")
    if x: return abs(n(x[1]) - n(x[3]) * (1 if x[2] == "doğuya" else -1))
    x = m(r"K aracı kuzeye # m/s, L aracı doğuya # m/s")
    if x: a, b = N(x); return abs(complex(b, 0) - complex(0, a))
    x = m(r"Suya göre hızı # m/s olan tekne, # m genişliğindeki .* Akıntı hızı # m/s")
    if x: v, w, a = map(float, N(x)); return yuv(sim(0, 0, a, v, dt=1e-3, dur=lambda t, x, y, *_: y >= w - 1e-6)[1])
    x = m(r"Suya göre hızı # m/s olan tekne, # m/s hızla akan nehirde akıntıya karşı # m")
    if x: v, a, L = N(x); return L / (v - a)
    x = m(r"duran # kg’lık cisme yatay # N kuvvet.*katsayısı # olduğuna")
    if x: M, P, mu = N(x); assert P > mu * M * 10; return P / M - mu * 10
    x = m(r"iple bağlı # kg ve # kg’lık .* # kg’lık cisim yatay # N")
    if x: a, b, c, P = N(x); assert b == c; return P - b * P / (a + b)
    x = m(r"Yatayla #° açı yapan sürtünmesiz eğik düzlemde.*sin\d+° = #\)")
    if x: return 10 * n(x[2])
    x = m(r"Asansördeki # kg .* (yukarı|aşağı) yönde # m/s²")
    if x: return n(x[1]) * (10 + n(x[3]) * (1 if x[2] == "yukarı" else -1))
    x = m(r"makaradan geçen ipin uçlarına # kg ve # kg")
    if x: a, b = N(x); return bol(lambda i: float(b) * (10 + i) - float(a) * (10 - i), 0, 10)
    x = m(r"Hızı # m/s olan araç, hareket yönünde # m/s² sabit ivmeyle # saniye")
    if x: v, a, t = map(float, N(x)); return yuv(sim(0, 0, v, 0, ax=a, dur=lambda u, *_: u >= t - 1e-7)[1])
    x = m(r"^# m/s hızla giden araç # m/s² büyüklüğünde sabit ivmeyle yavaşlıyor")
    if x: v, a = map(float, N(x)); return yuv(sim(0, 0, v, 0, ax=-a, dur=lambda t, x, y, vx, vy: vx <= 1e-7)[1])
    x = m(r"ortamda # m yükseklikten serbest bırakılan cisim yere kaç m/s")
    if x: h = float(n(x[1])); return yuv(-sim(0, h, 0, 0, ay=-10, dur=lambda t, x, y, *_: y <= 1e-6)[5])
    x = m(r"hızlanan araç # saniyede # m/s hıza ulaşıyor, sonra # saniye sabit")
    if x: a, v, b = N(x); return v / a * a * a / 2 + v * b
    x = m(r"ortamda # m yükseklikten # m/s hızla yatay atılan")
    if x: h, v = map(float, N(x)); return yuv(sim(0, h, v, 0, ay=-10, dur=lambda t, x, y, *_: y <= 1e-6)[1])
    x = m(r"yatayla #° açı yapacak biçimde # m/s hızla atılan cisim (kaç metre uzağa|kaç saniye havada|en çok)")
    if x:
        A, v = int(n(x[1])), float(n(x[2])); a, b = {37: (.6, .8), 53: (.8, .6)}[A]; assert f"sin{A}° = {str(a).replace('.', ',')}; cos{A}° = {str(b).replace('.', ',')}" in s
        r = sim(0, 0, v * b, v * a, ay=-10, dur=lambda t, x, y, *_: t > .01 and y <= 1e-6); return yuv({"kaç metre uzağa": r[1], "kaç saniye havada": r[0], "en çok": r[3]}[x[3]])
    x = m(r"yerden # m/s hızla yukarı düşey")
    if x: return yuv(sim(0, 0, 0, float(n(x[1])), ay=-10, dur=lambda t, x, y, vx, vy: vy <= 0)[3])
    x = m(r"Sürtünme katsayısı # olan yatay düzlemde # m/s ilk hızla fırlatılan # kg")
    if x: mu, v, _ = map(float, N(x)); return yuv(sim(0, 0, v, 0, ax=-10 * mu, dur=lambda t, x, y, vx, vy: vx <= 1e-7)[1])
    x = m(r"düzlemde # m/s hızla giden # kg’lık cisim, yay sabiti # N/m")
    if x: v, M, k = map(float, N(x)); return v / (k / M) ** .5
    x = m(r"^# kg’lık yükü sabit hızla # saniyede # m")
    if x: M, t, h = N(x); return 10 * M * (h / t)
    x = m(r"yolda # m/s hızla geçen cisim, geçtiği noktadan # m aşağıdaki")
    if x: v, h = map(float, N(x)); return bol(lambda w: (w - v) / 10 * (w + v) / 2 - h, v, 1000)
    x = m(r"duran # kg’lık cisme # saniye boyunca yatay # N")
    if x: M, t, P = N(x); return P / M * t
    x = m(r"Kütlesi # kg olan top .* # m/s hızla çarpıp # m/s hızla geri")
    if x: M, a, b = N(x); return abs(M * -b - M * a)
    x = m(r"düzlemde # m/s hızla giden # kg’lık cisim, (duran|aynı yönde # m/s hızla giden|karşıdan # m/s hızla gelen) # kg’lık cisimle")
    if x: v, a, b = n(x[1]), n(x[2]), n(x[6]); w = n(x[4]) if x[4] else -n(x[5]) if x[5] else 0; return v - b * (v - w) / (a + b)
    x = m(r"iç patlamayla # kg ve # kg’lık .* # kg’lık parçanın hızı # m/s")
    if x: a, b, c, v = N(x); assert a == c; return a * v / b
    x = m(r"doğuya # m/s hızla giden # kg’lık cisim ile kuzeye # m/s hızla giden # kg")
    if x: v, a, w, b = map(float, N(x)); return abs((a * complex(v, 0) + b * complex(0, w)) / (a + b))
    x = m(r"desteğin # m soluna asılan # N.* # m sağına")
    if x: a, P, b = N(x); return P * a / b
    x = m(r"Uzunluğu # m, ağırlığı # N olan türdeş çubuk .* Sol uçtan # m uzağa # N")
    if x: L, G, a, P = N(x); sag = (G * L / 2 + P * a) / L; return G + P - sag
    x = m(r"önemsiz # cm’lik çubuğun sol ucuna # kg, sağ ucuna # kg")
    if x: L, a, b = N(x); return bol(lambda c: float(a) * c - float(b) * (float(L) - c), 0, float(L))
    x = m(r"Ağırlığı # N olan tek hareketli makarayla # N")
    if x: return sum(N(x)) / 2
    x = m(r"Ağırlığı # N olan yük, uzunluğu # m, yüksekliği # m")
    if x: P, L, h = N(x); return P * (h / L)
    x = m(r"çarktan # dişli olan # tur atıyor. # dişli")
    if x: a, t, b = N(x); return a * t / b
    x = m(r"yarıçapı # cm, kolunun uzunluğu # cm olan çıkrıkla # N")
    if x: r, L, P = N(x); return P / (L / r)
    if s.startswith("Noktasal iki yük arasındaki kuvvet F’dir"):
        x = re.search(r"büyüklükleri (\d+) ve (\d+) katına|birinin büyüklüğü (\d+) katına", s); c = F(x[1]) * F(x[2]) if x[1] else F(x[3]); return c / kat("aralarındaki uzaklık") ** 2
    x = m(r"Aralarında # cm bulunan # C ve # C’luk")
    if x: r, a, b = N(x); return 9 * F(10) ** 9 * a * b / (r / 100) ** 2
    x = re.search(r"Aralarında (\d+) cm bulunan \+(\d*)q ve \+(\d*)q .*\+(\d*)q yükünden", s)
    if x: L, a, b = float(x[1]), float(x[2] or 1), float(x[3] or 1); assert x[2] == x[4]; return bol(lambda r: b / (L - r) ** 2 - a / r ** 2, 1e-6, L - 1e-6)
    x = m(r"Sığası # μF olan sığaç # V’luk")
    if x: a, b = N(x); return a * b
    x = m(r"Sığası # μF olan sığaç # V gerilimle")
    if x: C, V = map(float, N(x)); return sum(C * V * (i + .5) / 1000 * V / 1000 for i in range(1000))
    x = m(r"Aralarında # cm bulunan paralel levhalara # V")
    if x: d, V = N(x); return V / (d / 100)
    if s.startswith("Sığası C olan"): return kat("levha alanı") / kat("uzaklığı")
    x = m(r"^# μC’luk yük, aralarında # V")
    if x: a, b = N(x); return a * b
    x = m(r"Büyüklüğü # T .* duran # m uzunluğundaki telden # A")
    if x: a, b, c = N(x); return a * b * c
    x = re.search(r"Akım (\d*)I, uzaklık (?:(\d*)r|\{r/2\}) olursa", s)
    if x: return F(x[1] or 1) / (F(x[2] or 1) if x[2] is not None else F(1, 2))
    x = re.search(r"Yükü (\d*)q, kütlesi (\d*)m olan parçacık aynı alana (?:(\d*)v|\{v/2\}) süratiyle", s)
    if x: return F(x[2] or 1) * (F(x[3] or 1) if x[3] is not None else F(1, 2)) / F(x[1] or 1)
    x = re.search(r"uzun telin .* (?:Akımlar (\d+) ve (\d+) katına|Akımlardan biri (\d+) katına), teller arası uzaklık (\d+) katına", s)
    if x: return (F(x[1]) * F(x[2]) if x[1] else F(x[3])) / F(x[4])
    x = m(r"^# sarımlı bobinden geçen manyetik akı # saniyede # Wb’den # Wb’ye")
    if x: a, t, b, c = N(x); return a * abs(c - b) / t
    x = m(r"^# m uzunluğundaki iletken çubuk, # T.* # m/s hızla")
    if x: a, b, c = N(x); return a * b * c
    x = m(r"Yüzey alanı # m² olan halka # T.*?(dik olduğuna|dikmesi alanla 60°)")
    if x: return float(n(x[1]) * n(x[2])) * math.cos(0 if x[3].startswith("dik o") else math.pi / 3)
    x = m(r"direnç # Ω, indüktans # Ω, kapasitans # Ω’dur. Devrenin emp")
    if x: r, a, b = map(float, N(x)); return abs(complex(r, a - b))
    x = m(r"Etkin gerilimi # V .* bağlı # Ω’luk direnç, indüktansı # Ω olan bobin ve kapasitansı # Ω")
    if x: V, r, a, b = map(float, N(x)); return V / abs(complex(r, a - b))
    x = m(r"Seri RLC devresinde direnç # Ω, indüktans ve kapasitans .*er Ω.* # V")
    if x: r, V = N(x); return V / r
    x = m(r"Frekansı # Hz olan kaynağa bağlı bir (bobinin|sığacın) \w+ # Ω’dur. Frekans # Hz")
    if x: a, X, b = n(x[1]), n(x[3]), n(x[4]); return X / a * b if x[2] == "bobinin" else X * a / b
    x = m(r"en büyük değeri #√2 V")
    if x: V = float(n(x[1])) * 2 ** .5; return math.sqrt(sum((V * math.sin(2 * math.pi * i / 1000)) ** 2 for i in range(1000)) / 1000)
    x = m(r"Birincil bobini #, ikincil bobini # sarımlı .* # V")
    if x: a, b, V = N(x); return V / a * b
    x = m(r"transformatör # V’luk gerilimi # V’a .*?# A")
    if x: V, W, i = N(x); assert ("yükseltiyor" in s) == (W > V); return V * i / W
    x = m(r"girişinde gerilim # V, akım # A; çıkışında gerilim # V, akım # A")
    if x: a, b, c, d = N(x); return 100 * c * d / (a * b)
    x = m(r"^# W’lık güç, toplam direnci # Ω olan iletim hattına # V")
    if x: P, r, V = N(x); return (P / V) ** 2 * r
    x = m(r"^# m yarıçaplı çembersel yörüngede # m/s süratle dönen # kg")
    if x: # hız vektörünün küçük açıda değişiminden ivme
        r, v, M = map(float, N(x)); e = 1e-5; return round(M * abs(v * (complex(math.cos(e), math.sin(e)) - 1)) / (e * r / v), 6)
    x = m(r"Yarıçapı # m olan çarkın periyodu # s")
    if x: r, T = N(x); return 2 * 3 * r / T
    x = m(r"katsayısı # olan # m yarıçaplı yatay viraj")
    if x: mu, r = map(float, N(x)); return bol(lambda v: v * v / r - mu * 10, 0, 500)
    x = m(r"^# m uzunluğundaki ipin ucuna bağlı # kg.* (En alt|En üst) noktadaki sürati # m/s")
    if x: r, M, v = n(x[1]), n(x[2]), n(x[4]); return M * v * v / r + (10 * M if x[3] == "En alt" else -10 * M)
    x = m(r"kasnağın yarıçapları # cm ve # cm.* # tur attığında")
    if x: a, b, t = N(x); return t * a / b
    x = m(r"ortamda # rad/s .* momenti # kg · m²’den # kg")
    if x: w, a, b = N(x); return w * a / b
    x = m(r"momenti # kg · m² olan tekerlek # rad/s")
    if x: I, w = N(x); return I * w * w / 2
    x = m(r"^# kg kütleli dolu disk, merkezinin hızı # m/s")
    if x: # diski halkalara bölüp toplar
        M, v = map(float, N(x)); K_ = 2000; return round(M * v * v / 2 + sum(M * ((i + 1) ** 2 - i ** 2) / K_ ** 2 * (v * (i + .5) / K_) ** 2 / 2 for i in range(K_)), 4)
    x = m(r"tekerleğin merkezinin hızı # m/s")
    if x: return 2 * n(x[1])
    x = re.search(r"Kütleler (\d*)m₁ ve (\d*)m₂, aralarındaki uzaklık eskisinin (?:(\d+) katı|yarısı)", s)
    if x: return F(x[1] or 1) * F(x[2] or 1) / (F(x[3]) if x[3] else F(1, 2)) ** 2
    x = re.search(r"Kütlesi Dünya’nınkin(?:in (\d+) katı|e eşit), yarıçapı Dünya’nınkinin (?:(\d+) katı|yarısı)", s)
    if x: return F(x[1] or 1) / (F(x[2]) if x[2] else F(1, 2)) ** 2
    x = re.search(r"periyodu (\d+) yıldır.*X’inkinin (?:(\d+) katı|dörtte biri)", s)
    if x: return bol(lambda T: T * T / int(x[1]) ** 2 - (int(x[2]) if x[2] else .25) ** 3, 0, 10 ** 4)
    x = re.search(r"uydunun sürati v’dir. Yarıçapı (\d+)r", s)
    if x: return bol(lambda v: v * v * int(x[1]) - 1, 0, 10)
    x = re.search(r"Yüzeyden (\d*)R yükseklikte", s)
    if x: return 1 / F(1 + int(x[1] or 1)) ** 2
    x = m(r"Yay sabiti # N/m olan yaya bağlı # kg")
    if x: k, M = map(float, N(x)); return bol(lambda T: (6 / T) ** -2 * k - M, 1e-6, 100)
    x = m(r"Uzunluğu # m olan basit sarkaç")
    if x: L = float(n(x[1])); return bol(lambda T: 10 * (T / 6) ** 2 - L, 1e-6, 100)
    if s.startswith("Periyodu T olan"): return float((kat("ip uzunluğu") if "basit sarkacın" in s else kat("kütlesi") / kat("yay sabiti"))) ** .5
    x = m(r"Genliği # m, periyodu # s")
    if x: a, T = N(x); return 2 * 3 * a / T
    x = m(r"Genliği # cm, periyodu # s .* # saniyede")
    if x: # konumu adım adım izleyip yolu toplar
        a, T, t = map(float, N(x)); K_ = 24000; k = lambda u: a * math.cos(2 * math.pi * u / T); return round(sum(abs(k(t * (i + 1) / K_) - k(t * i / K_)) for i in range(K_)), 4)
    x = m(r"Yay sabiti # N/m olan yaya bağlı cisim # m genlikle")
    if x: k, a = map(float, N(x)); return round(sum(k * a * (i + .5) / 1000 * a / 1000 for i in range(1000)), 8)
    if "saçak genişliği Δx’tir" in s: return kat("dalga boyu") * kat("(?:e|E)kranla yarıklar") / kat("arıklar arası uzaklık")
    x = m(r"Dalga boyu # nm .* yarıklar arası # mm, yarıklarla ekran arası # m’dir")
    if x: l, d, L = N(x); return l / F(10) ** 9 * L / (d / 1000) * 1000
    x = m(r"dalga boyu # cm’dir. .* farkı # cm")
    if x: l, y = N(x); t = y / l; return f"{U.f(t)} dalga boyu, " + ("yapıcı" if math.cos(2 * math.pi * float(t)) > .99 else "yıkıcı")
    x = m(r"genişliği # mm olan çift yarık düzeneği, kırılma indisi #")
    if x: a, b = N(x); return a / b
    x = m(r"Frekansı # Hz olan elektromanyetik|dalga boyu # m olan radyo")
    if x: return 3 * F(10) ** 8 / n(x[1] or x[2])
    x = m(r"Yarı ömrü # gün .* başlangıçta # g vardır. # gün")
    if x: T, M, t = map(float, N(x)); return M * 2 ** (-t / T)
    x = m(r"Yarı ömrü # saat olan # g .* # saatte")
    if x: T, M, t = map(float, N(x)); return M - M * 2 ** (-t / T)
    x = m(r"Kütle numarası #, atom numarası # olan çekirdek # alfa(?: ve # beta eksi)?")
    if x:
        A, Z_, a = int(x[1]), int(x[2]), int(x[3]); p, no = Z_, A - Z_
        for _ in range(a): p -= 2; no -= 2
        for _ in range(int(x[4] or 0)): p += 1; no -= 1
        return f"{p + no} ve {p}"
    x = re.search(r"Elektron n = (\d) düzeyinden n = (\d)", s)
    if x: E_ = {int(a): n(b) for a, b in re.findall(r"n = (\d) için (−[\d,]+) eV", s)}; return E_[int(x[1])] - E_[int(x[2])]
    x = re.search(r"Hidrojen atomları n = (\d)", s)
    if x: return len({(a, b) for a in range(1, int(x[1]) + 1) for b in range(1, a)})
    x = m(r"Bağlanma enerjisi # eV olan metal yüzeye # eV")
    if x: a, b = N(x); return b - a
    x = m(r"Dalga boyu # Å olan ışık, bağlanma enerjisi # eV")
    if x: a, b = N(x); return F(12400) / a - b
    x = m(r"Enerjisi # keV .* Elektron # keV")
    if x: a, b = N(x); return a - b
    x = m(r"Dünya’ya göre #c hızla giden uzay gemisindeki saatle # yıl")
    if x: v, t = map(float, N(x)); return t / math.sqrt(1 - v * v)
    x = m(r"Durgunken boyu # m .* #c hızla")
    if x: L, v = map(float, N(x)); return L * math.sqrt(1 - v * v)
    x = m(r"mutlak sıcaklığı # katına")
    if x: return 1 / n(x[1])
    x = re.search(r"Kütlesi (\d*)m, sürati (?:(\d*)v|\{v/2\}) olan taneciğin dalga boyu", s)
    if x: return 1 / (F(x[1] or 1) * (F(x[2] or 1) if x[2] is not None else F(1, 2)))
    x = m(r"yansıyıp # saniye sonra .* hızı # m/s")
    if x: t, v = N(x); return v * t / 2
    x = m(r"yansıyıp # s sonra")
    if x: return 3 * F(10) ** 5 * n(x[1]) / 2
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
if [len(d) for d in D] != [14] * 20 or any([len(x) for x in E[k["id"]]] != [10, 10, 8] or len(k["soru"]) != 6 for k in K): hata.append("adet")
for b in bakil: print("elle bak:", *b)
print(dict(say), "elle yazılanlarda doğru şık en uzun:", uzun); print("HATA:" if hata else "TAMAM"); [print("  ", h) for h in hata[:40]]; print(len(hata), "hata") if hata else 0
if os.environ.get("YAZ"):
    for kid, y, q in sor[:: int(os.environ["YAZ"])]: print("\n##", y, q["s"], "\n  ", " | ".join(q["sec"]), "\n  >", q["c"])
if hata: raise SystemExit(1)
