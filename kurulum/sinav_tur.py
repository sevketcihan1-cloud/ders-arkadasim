# TYT Türkçe üreteci. Kaynak: kurulum/turkce/*.txt (hepsi özgün metin). Çalıştır: python -X utf8 kurulum/sinav_tur.py
# Ortak satırlar: # konu | P paragraf | O örnek | H hata | ? soru | = doğru | - yanlış | > çözüm
# Etiket bankası: G soru kökü | "hangisi yanlıştır" kökü ; * cümle | etiket. Öteki biçimler ilgili işlevin başında yazılı.
import collections, glob, json, os, random, re
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IC = KOK + "/sinav/icerik/"; TR = KOK + "/kurulum/turkce/"
ROM = ["I", "II", "III", "IV", "V", "VI"]
ONC = {"1": "Yalnız I", "2": "Yalnız II", "3": "Yalnız III", "12": "I ve II", "13": "I ve III", "23": "II ve III", "123": "I, II ve III"}
buyuk = lambda s: ({"i": "İ", "ı": "I"}.get(s[0], s[0].upper()) + s[1:]) if s[0] not in "“‘" else s[0] + buyuk(s[1:])
bol = lambda x: [a.strip() for a in x.split("|")]
def S(s, d, y, c, anah=(), zor=0):
    c = (c if c[-1] in ".!?”" else c + "."); c = ("Çözümleme: " if re.match(r"\S+( →|-\S*-)", c) and c[0].islower() else "") + c; c = c if c.startswith("Çözümleme") else buyuk(c)
    assert len({d, *y}) == 5, (s[:80], d, y); return {"s": s, "sec": [d, *y], "c": c, "_": set(anah), "z": zor}
def oku():
    K = []; q = None
    for f in sorted(glob.glob(TR + "[01]*.txt")):
        for no, s in enumerate(open(f, encoding="utf8").read().split("\n"), 1):
            if not s: continue
            t, x = s[0], s[2:].strip(); b = bol(x)
            if t == "#": k = dict(id=b[0], ad=b[1], sim=b[2], ozet=b[3], anlat=[], ornek=[], hata=[], el=[], G=[], ham=[]); K.append(k); q = None
            elif t == "P": k["anlat"].append(x)
            elif t == "O": k["ornek"].append({"s": b[0], "a": [a.rstrip(".") for a in b[1:-1]], "c": b[-1]}); assert len(b) >= 3, (f, no)
            elif t == "H": k["hata"].append(b); assert len(b) == 2, (f, no)
            elif t == "?": q = {"s": x.replace("\\n", "\n"), "y": []}; k["el"].append(q)
            elif t == "=": q["d"] = x
            elif t == "-" and q: q["y"].append(x)
            elif t == ">": q["c"] = x; q = None
            elif t == "G": k["G"].append((b[0], b[1], []))
            elif t == "*" and k["G"]: k["G"][-1][2].append(tuple(b)); assert len(b) == 2, (f, no)
            else: k["ham"].append((t, x))
    return K
# ---------- etiket bankası ----------
UZAK = [{"sitem", "yakınma"}, {"özlem", "yakınma"}, {"şaşırma", "sitem"}, {"tahmin", "ön yargı"}, {"varsayım", "öneri"}] # birbirine karışabilen etiketler aynı soruda karşılaşmaz
def kisa(e):
    for a, b in (("tamlamasına", "tamlaması"), ("kipiyle", "kipi"), ("kökünden", "kökü"), ("fiildir", "fiil"), ("isimdir", "isim"), ("cümlesidir", "cümlesi")): e = e.replace(a, b)
    return e
def etiket(r, k):
    Q = []
    for gi, (kok, kok2, L) in enumerate(k["G"]):
        et = sorted({e for _, e in L}); uy = lambda a, b: a != b and {a, b} not in UZAK; say = collections.Counter()
        def sec(ok, n, dis): # en az kullanılan cümlelerden, etiketleri çeşitli n tane
            a = [x for x in L if ok(x) and x not in dis]; r.shuffle(a); a.sort(key=lambda x: say[x]); o = []; es = collections.Counter()
            while len(o) < n: a.sort(key=lambda x: (es[x[1]], say[x])); x = a.pop(0); o.append(x); es[x[1]] += 1
            for x in o: say[x] += 1
            return o
        for c, e in L:
            o = sec(lambda x: uy(x[1], e), 4, [(c, e)]); ot = sorted({kisa(x[1]) for x in o})
            Q.append(S(kok.replace("{}", e), c, [x[0] for x in o], f"Aranan özellik ({kisa(e)}) “{c.replace('“', '‘').replace('”', '’')}” seçeneğinde bulunuyor. Ötekilerde şunlar var: {', '.join(ot)}.", {(gi, c)}))
        if not kok2: continue
        for c, e in L:
            ya = [a for a in et if uy(a, e)]; w = r.choice(ya); o = sec(lambda x: x[0] != c, 4, [])
            Q.append(S(kok2, f"{c} ({kisa(w)})", [f"{a} ({kisa(b)})" for a, b in o], f"“{c.replace('“', '‘').replace('”', '’')}” için doğru bilgi: {kisa(e)}.", {(gi, c)}, 1))
    return Q
# ---------- konuya özgü üreticiler ----------
def parcalar(ham, bas):
    o = []
    for t, x in ham:
        if t == bas: o.append((x, []))
        elif o: o[-1][1].append((t, x))
    return o
def sozcuk(r, k): # S sözcük, s anlam | cümle; D deyim | anlam | cümle; V parça, v söz = doğru anlam / yanlış anlam
    Q = []; A = []; B = []; C = []
    for w, L in parcalar([h for h in k["ham"] if h[0] in "Ss"], "S"):
        L = [bol(x) for _, x in L]; assert len(L) == 5, w
        for i in r.sample(range(5), 3):
            a, c = L[i]; A.append(S(f"“{buyuk(w)}” sözcüğü aşağıdaki cümlelerin hangisinde “{a}” anlamında kullanılmıştır?", c, [y[1] for y in L if y is not L[i]], f"“{c}” cümlesinde sözcük “{a}” anlamındadır. Öteki cümlelerde başka anlamlar taşır.", {w}))
    D = [bol(x) for t, x in k["ham"] if t == "D"]
    for i, (d, a, c) in enumerate(D):
        o = r.sample([x for x in D if x[0] != d], 4); B.append(S(f"{c}.\nBu cümledeki “{d}” deyiminin anlamı aşağıdakilerden hangisidir?", buyuk(a), [buyuk(x[1]) for x in o], f"“{buyuk(d)}”: {a}.", {d}))
        o = r.sample([x for x in D if x[0] != d], 5); B.append(S("Aşağıdaki cümlelerin hangisinde ayraç içindeki açıklama, cümledeki deyimin anlamına uymamaktadır?", f"{c} ({o[4][1]})", [f"{x[2]} ({x[1]})" for x in o[:4]], f"“{buyuk(d)}” deyiminin anlamı: {a}.", {d}, 1))
    for v, L in parcalar([h for h in k["ham"] if h[0] in "Vv"], "V"):
        L = [re.split(" = | / ", x) for _, x in L]; assert len(L) == 5 and all(len(x) == 3 for x in L), v
        for i in r.sample(range(5), 3): C.append(S(v + "\nBu parçada tırnak içinde verilen sözlerle ilgili aşağıdaki açıklamalardan hangisi yanlıştır?", f"{buyuk(L[i][0])}: {L[i][2]}", [f"{buyuk(x[0])}: {x[1]}" for x in L if x is not L[i]], f"“{buyuk(L[i][0])}” burada “{L[i][1]}” anlamındadır.", {v}, 1))
    for X in (A, B, C): r.shuffle(X)
    return A[:40] + B[:44] + C
def cumle(r, k): # @ numaralı parça, + doğru açıklamalar, - yanlışları (aynı sırada)
    Q = etiket(r, k)
    for x, L in parcalar([h for h in k["ham"] if h[0] in "@+-"], "@"):
        d, y = bol(L[0][1]), bol(L[1][1]); assert len(d) == len(y) == 5, x
        for i in r.sample(range(5), 3): Q.append(S(x + "\nBu parçadaki numaralanmış cümlelerle ilgili aşağıdakilerden hangisi yanlıştır?", y[i], [a for j, a in enumerate(d) if j != i], f"Doğrusu: {d[i]}.", {x}, 1))
    return Q
def sesb(r, k): # @ parça, + bulunan ses olayları, - bulunmayanlar
    Q = etiket(r, k)
    for x, L in parcalar([h for h in k["ham"] if h[0] in "@+-"], "@"):
        d, y = bol(L[0][1]), bol(L[1][1])
        for a in y: Q.append(S(x + "\nBu parçada aşağıdaki ses olaylarından hangisi yoktur?", a, d, f"Parçada {', '.join(b.lower() for b in d).replace('i̇', 'i')} örnekleri var; {a[0].lower() + a[1:]} yok.".replace("Ü", "ü"), {x}, 1))
    return Q
def oge(r, k): # R söz=öge / söz=öge ...
    Q = etiket(r, k)
    for x in [x for t, x in k["ham"] if t == "R"]:
        L = [a.split("=") for a in x.split(" / ")]; c = " ".join(a[0] for a in L) + "."; o = [a[1].strip() for a in L]; y = set(); tum = ["özne", "belirtili nesne", "belirtisiz nesne", "yer tamlayıcısı", "zarf tamlayıcısı"]
        while len(y) < 4:
            z = o[:]; i = r.randrange(len(z) - 1)
            if r.random() < .5 and len(z) > 3: j = r.choice([a for a in range(len(z) - 1) if a != i]); z[i], z[j] = z[j], z[i]
            else: z[i] = r.choice(tum)
            if z != o and z.count("özne") < 2: y.add(" - ".join(z))
        Q.append(S(f"“{c}” cümlesinin ögeleri aşağıdakilerin hangisinde sırasıyla verilmiştir?", " - ".join(o), sorted(y), "; ".join(f"“{a[0].strip()}” {a[1].strip()}" for a in L) + ".", {c}, 1))
    return Q
def cift(x): # "… [doğru|yanlış] … ; açıklama"
    g, a = x.rsplit(" ; ", 1); m = re.findall(r"\[([^\]|]*)\|([^\]]*)\]", g); assert len(m) == 1, x
    return re.sub(r"\[([^\]|]*)\|([^\]]*)\]", lambda z: z[1], g), re.sub(r"\[([^\]|]*)\|([^\]]*)\]", lambda z: z[2], g), a, m[0]
def hatali(r, L, kok):
    Q = []; say = collections.Counter()
    for d, y, a, _ in L:
        o = [x for x in L if x[0] != d]; r.shuffle(o); o.sort(key=lambda x: say[x[0]]); o = o[:4]
        for x in o: say[x[0]] += 1
        Q.append(S(kok, y, [x[0] for x in o], f"{a}. Doğrusu: {d}", {d}))
    return Q
def yazim(r, k): # * çift; V parça, v doğru = yanlış | ...
    L = [cift(x) for t, x in k["ham"] if t == "*"]; Q = hatali(r, L, "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?")
    for v, (h,) in parcalar([h for h in k["ham"] if h[0] in "Vv"], "V"):
        W = [x.split(" = ") for x in bol(h[1])]; assert len(W) == 5
        for d, _ in W: assert v.count(f"“{d}”") == 1, (v, d)
        for i in r.sample(range(5), 3):
            s = v
            for j, (d, y) in enumerate(W): s = s.replace(f"“{d}”", f"“{y if i == j else d}” ({ROM[j]})")
            # numaralar metindeki sırayla verilsin
            sira = sorted(range(5), key=lambda j: s.index(f"({ROM[j]})")); t = s
            for n, j in enumerate(sira): t = t.replace(f"({ROM[j]})", f"(#{n})")
            for n in range(5): t = t.replace(f"(#{n})", f"({ROM[n]})")
            c = ROM[sira.index(i)]; Q.append(S(t + "\nBu parçada tırnak içinde verilen sözcüklerden hangisinin yazımı yanlıştır?", c, [a for a in ROM[:5] if a != c], f"“{W[i][1]}” değil “{W[i][0]}” yazılmalıdır.", {v}, 1))
    return Q
AD = {",": "virgül", ".": "nokta", ":": "iki nokta", ";": "noktalı virgül", "?": "soru işareti", "!": "ünlem", "...": "üç nokta"}
def noktalama(r, k): # * çift; N parça [doğru/yanlış]
    L = [cift(x) for t, x in k["ham"] if t == "*"]; Q = hatali(r, L, "Aşağıdaki cümlelerin hangisinde noktalama yanlışı yapılmıştır?")
    for x in [x for t, x in k["ham"] if t == "N"]:
        P = re.findall(r"\[([^/\]]+)/([^\]]+)\]", x); n = min(4, len(P)); i = iter(range(99))
        s = re.sub(r"\[([^/\]]+)/([^\]]+)\]", lambda m: " ( )" if next(i) < n else m[1], x); d = [a for a, _ in P[:n]]; y = set()
        while len(y) < 4:
            z = [b if r.random() < .45 else a for a, b in P[:n]]
            if z != d: y.add(" ".join(f"({a})" for a in z))
        Q.append(S(s + "\nBu parçada ayraçla gösterilen yerlere aşağıdakilerin hangisinde verilen noktalama işaretleri sırasıyla getirilmelidir?", " ".join(f"({a})" for a in d), sorted(y), "Sırasıyla " + ", ".join(AD[a] for a in d) + " gelmelidir.", {x}, 1))
        # ikinci tür: beş işaret numaralanır; köşeli ayraçta dört tane varsa metnin kendi işaretlerinden biri de katılır
        M = [m for m in re.finditer(r"\[([^/\]]+)/([^\]]+)\]|(?<!\.)[,.?!:;](?!\.)", re.sub(r"\[[^\]]*\]", lambda m: m[0], x)) if m[1] or not any(a.start() < m.start() < a.end() for a in re.finditer(r"\[[^\]]*\]", x))]
        ko, dz = [m for m in M if m[1]], [m for m in M if not m[1]]
        if len(ko) + len(dz) < 5: continue
        ko = ko[:5]; ko += r.sample(dz, 5 - len(ko)); ko.sort(key=lambda m: m.start()); y = [i for i, m in enumerate(ko) if m[1]]
        for w in r.sample(y, 2):
            s, son = "", 0
            for m in M:
                s += x[son:m.start()]; son = m.end()
                if m in ko: j = ko.index(m); s += ((m[2] if j == w else m[1]) if m[1] else m[0]) + f"({ROM[j]})"
                else: s += m[1] or m[0]
            s += x[son:]; Q.append(S(s + "\nBu parçada numaralanmış noktalama işaretlerinden hangisi yanlış kullanılmıştır?", ROM[w], [a for a in ROM[:5] if a != ROM[w]], f"{ROM[w]} numaralı yerde {AD[ko[w][2]]} değil {AD[ko[w][1]]} bulunmalıdır.", {x}, 1))
    return Q
def anlatim(r, k): # @ parça, + kullanılan dört yol, - kullanılmayan dört yol
    Q = []
    for x, L in parcalar([h for h in k["ham"] if h[0] in "@+-"], "@"):
        d, y = bol(L[0][1]), bol(L[1][1]); assert len(d) == len(y) == 4 and not set(d) & set(y), x
        a, b = r.sample(y, 2); e = r.choice(d)
        Q.append(S(x + "\nBu parçanın anlatımında aşağıdakilerden hangisi yoktur?", a, d, f"{a} bu parçada bulunmuyor; öteki dört özelliğin hepsinin örneği var.", {x}))
        Q.append(S(x + "\nBu parçanın anlatımında aşağıdakilerden hangisine başvurulmuştur?", e, y, f"{e} parçada var; öteki dördünün örneği yok.", {x}))
        uc = r.sample(d, 2) + [b]; r.shuffle(uc); c = "".join(str(i + 1) for i in range(3) if uc[i] != b); o = [v for v in ONC if v != c]; r.shuffle(o)
        Q.append(S(x + "\nBu parçanın anlatımında,\n" + "\n".join(f"{ROM[i]}. {u}" for i, u in enumerate(uc)) + "\nözelliklerinden hangileri vardır?", ONC[c], [ONC[v] for v in o[:4]], f"{b} bu parçada yok; öteki ikisi var.", {x}, 1))
    return Q
SIRALI = {0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15, 16, 21, 22, 23}
def pyapi(r, k): # yapi.txt: T altı sıralı cümle (* yerleştirilecek cümle), X yabancı cümle; B / ikinci paragrafın başı
    Q = []; T = []; B = []
    for s in open(TR + "yapi.txt", encoding="utf8").read().split("\n"):
        if s.startswith("T "): T.append([a.strip() for a in s[2:].split("|")])
        elif s.startswith("X "): T[-1].append(s[2:].strip())
        elif s.startswith("B "): B.append([a.strip() for a in s[2:].split("|")])
    nk = lambda c: c if c[-1] in ".!?”" else c + "."
    for n, t in enumerate(T):
        w = next(i for i in range(6) if t[i][0] == "*"); c = [nk(a.lstrip("*")) for a in t]; X = c.pop(); ana = {t[0]}
        p = n % 4 + 2 # yabancı cümlenin sırası (ilk ve son cümle numarasız)
        m = c[:p] + [X] + c[p:]; m = [m[0]] + [f"({ROM[i]}) {a}" for i, a in enumerate(m[1:6])] + m[6:]; d = ROM[p - 1]
        Q.append(S(" ".join(m) + "\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?", d, [a for a in ROM[:5] if a != d], f"“{X}” cümlesi konuyu başka yöne kaydırıyor. Çıkarılınca önceki ve sonraki cümle birbirine bağlanıyor.", ana))
        kal = c[:w] + c[w + 1:]; bas = n % 2; yer = w - 1 + bas # bas: ilk cümleden önce de numara var mı
        m = [("(I) " if bas else "") + kal[0]] + kal[1:]; no = bas
        for i in range(5):
            if no < 5: m[i] += f" ({ROM[no]})"; no += 1
        d = ROM[yer]; Q.append(S(" ".join(m) + f"\nBu parçada numaralanmış yerlerin hangisine düşüncenin akışına göre “{c[w]}” cümlesi getirilmelidir?", d, [a for a in ROM[:5] if a != d], f"Cümle, kendinden önceki “{c[w-1]}” cümlesine bağlanıyor ve sonrakine hazırlıyor.", ana))
        if n in SIRALI:
            for hangi, ad in ((2, "baştan üçüncü"), (r.choice([0, 1, 3, 4]), None)):
                ad = ad or ["baştan birinci", "baştan ikinci", "", "sondan ikinci", "sonuncu"][hangi]
                while True:
                    o = list(range(5)); r.shuffle(o)
                    if o != sorted(o): break
                d = ROM[o.index(hangi)]; Q.append(S("\n".join(f"({ROM[i]}) {c[j]}" for i, j in enumerate(o)) + f"\nNumaralanmış cümleler anlamlı bir bütün oluşturacak biçimde sıralandığında hangisi {ad} olur?", d, [a for a in ROM[:5] if a != d], "Doğru sıra: " + " - ".join(ROM[o.index(j)] for j in range(5)) + ".", ana, 1))
    for b in B:
        i = next(i for i, a in enumerate(b) if a.startswith("/")); c = [nk(a.lstrip("/ ")) for a in b]; assert len(c) == 6 and i > 0, b
        Q.append(S(" ".join(f"({ROM[j]}) {a}" for j, a in enumerate(c)) + "\nBu parça iki paragrafa bölünmek istense ikinci paragraf hangi cümleyle başlar?", ROM[i], [a for a in ROM[1:] if a != ROM[i]], f"{ROM[i]}. cümleyle birlikte yazar yeni bir konuya ya da bakış açısına geçiyor.", {b[0]}))
    return Q
def paragraf(r): # p1-p5: @ metin, A ana düşünce | 4 yanlış, + 5 doğru, - 5 yanlış ; neden
    M = []
    for f in sorted(glob.glob(TR + "p[1-5].txt")):
        for s in open(f, encoding="utf8").read().split("\n"):
            if s.startswith("@ "): M.append({"s": s[2:].strip()})
            elif s: M[-1][s[0]] = bol(s[2:])
    for s in open(TR + "ana_celdirici.txt", encoding="utf8").read().split("\n"): # metin no | güçlü çeldirici(ler): son yanlışların yerine geçer
        if s and int(s.split("|")[0]) % 6: n, *c = bol(s); a = M[int(n)]["A"]; a[5 - len(c):] = c
    uz = len; ana, yar = {}, {}
    for n, m in enumerate(M):
        x = m["s"]; D = m["+"]; Y = [a.split(" ; ") for a in m["-"]]; ana[n] = S(x + "\n" + r.choice(["Bu parçada asıl anlatılmak istenen aşağıdakilerden hangisidir?", "Bu parçanın ana düşüncesi aşağıdakilerden hangisidir?", "Bu parçada vurgulanmak istenen aşağıdakilerden hangisidir?"]), m["A"][0], m["A"][1:], f"Parçanın bütünü şu yargıya bağlanıyor: {m['A'][0]}. Öteki seçenekler parçanın söylediğini karşılamıyor.", {n})
        w = r.choice([a for a in Y if uz(a[0]) <= max(map(uz, D))]); d = r.sample(D, 4)
        kokA = r.choice(["Bu parçadan aşağıdakilerin hangisine ulaşılamaz?", "Bu parçaya göre aşağıdakilerden hangisi söylenemez?", "Bu parçada aşağıdakilerin hangisine değinilmemiştir?" if 0 else "Bu parçadan aşağıdaki yargıların hangisi çıkarılamaz?"])
        q1 = S(x + "\n" + kokA, w[0], d, buyuk(w[1]) + ".", {n})
        v = [a for a in Y if a is not w]; U = sorted(D, key=uz); uy = [a for a in U if uz(a) <= max(uz(b[0]) for b in v)] or U[:1]; uy = U if r.random() < .4 else uy; dg = r.choice(uy)
        q2 = S(x + "\n" + r.choice(["Bu parçadan aşağıdakilerin hangisine ulaşılabilir?", "Bu parçaya göre aşağıdakilerden hangisi söylenebilir?", "Bu parçadan aşağıdaki yargıların hangisi çıkarılabilir?"]), dg, [b[0] for b in v], f"Doğru yargı parçada karşılığını buluyor. Ötekilere gelince: " + "; ".join(b[1] for b in v) + ".", {n}, 1)
        def onc(bd, by, nd):
            uc = [(a, None) for a in bd[:nd]] + [(b[0], b[1]) for b in by[:3 - nd]]; r.shuffle(uc); c = "".join(str(i + 1) for i in range(3) if not uc[i][1]); o = [v for v in ONC if v != c]; r.shuffle(o)
            return S(x + "\nBu parçadan,\n" + "\n".join(f"{ROM[i]}. {a}" for i, (a, _) in enumerate(uc)) + "\nyargılarından hangilerine ulaşılabilir?", ONC[c], [ONC[v] for v in o[:4]], " ".join(f"{ROM[i]}: {(b or 'parçada karşılığı var')}." for i, (a, b) in enumerate(uc)), {n}, 1)
        d2 = [a for a in D if a != dg]; r.shuffle(d2); y2 = Y[:]; r.shuffle(y2)
        q3 = onc(d2, y2, r.choice([1, 2, 2, 2, 3])); q4 = onc([dg] + d2[2:], y2[2:], r.choice([1, 2])); yar[n] = [q1, q2, q3, q4]
    return M, ana, yar
def main():
    K = oku(); Y = json.load(open(IC + "sinavlar.json", encoding="utf8"))["yillar"]
    plan = [t["konu"] for y in Y for t in (y.get("testler") or []) if t["ders"] == "tyt-tur"]; assert len(plan) == 9 and all(len(p) == 40 for p in plan)
    plan = (plan * 3)[:20]; gerek = collections.Counter(k for p in plan for k in p); assert set(gerek) == {k["id"] for k in K}, set(gerek) ^ {k["id"] for k in K}
    say = [6, 10, 10, 8]; den = [[None] * 40 for _ in plan]; TEST = {}
    OZ = dict(sozcuk=sozcuk, cumle=cumle, sesb=sesb, oge=oge, yazim=yazim, noktalama=noktalama, anlatim=anlatim, pyapi=pyapi)
    def sec(r, L, dolu, siki=True): # L'den, anahtarı dolu kümesiyle çakışmayan ilk soru
        for i, q in enumerate(L):
            if not q["_"] & dolu: dolu |= q["_"]; return L.pop(i)
        i = min(range(len(L)), key=lambda i: len(L[i]["_"] & dolu)); dolu |= L[i]["_"]; return L.pop(i)
    def testle(r, L): # 6, 10, 10, 8: zorlar sona
        r.shuffle(L); L.sort(key=lambda q: q["z"] + r.random() * 1.1); B = []
        for n in say:
            d = set(); B.append([sec(r, L, d) for _ in range(n)]); r.shuffle(B[-1])
        return B
    for no, k in enumerate(K):
        if k["id"] in ("pana", "pyardim"): continue
        r = random.Random(70 + no); el = [S(q["s"], q["d"], q["y"], q["c"], {q["s"]}, 1) for q in k["el"]]; Q = OZ.get(k["id"], etiket)(r, k); r.shuffle(Q)
        E = gerek[k["id"]]; top = E + 34; print(k["id"], "gerek", top, "havuz", len(Q) + len(el)); assert len(Q) + len(el) >= top
        az = [q for q in Q if q["z"]]; ko = [q for q in Q if not q["z"]]; nz = min(len(az), max(top - len(el) - len(ko), (top - len(el)) * 55 // 100)); H = el + az[:nz] + ko[:top - len(el) - nz]; r.shuffle(H); H.sort(key=lambda q: -q["z"] * r.random())
        # denemeye gidenler ve testler karışsın
        r.shuffle(H); D, t = H[:E], H[E:]; TEST[k["id"]] = testle(r, t)
        for i, p in enumerate(plan):
            d = set()
            for j, kid in enumerate(p):
                if kid == k["id"]: den[i][j] = sec(r, D, d)
        assert not D
    r = random.Random(7); M, ana, yar = paragraf(r); kul = collections.Counter(); N = len(M); sonk = collections.defaultdict(lambda: -99)
    for L in yar.values(): r.shuffle(L)
    def al(kid, n):
        if kid == "pana": return ana.pop(n)
        return yar[n].pop()
    var = lambda kid, n: (n in ana) if kid == "pana" else bool(yar[n])
    PAR = ("pana", "pyardim")
    sira = list(range(20)) + ["pana", "pyardim"]
    for i in sira:
        if i in PAR: # konu testleri: bir testte aynı metin yinelenmez
            B = []
            for n in say:
                d = set(); b = []
                for _ in range(n):
                    a = [x for x in range(N) if x not in d and var(i, x)]; x = min(a, key=lambda x: (kul[x] - (len(yar[x]) if i == "pyardim" else 0), r.random())); d.add(x); kul[x] += 1; b.append(al(i, x))
                B.append(b)
            TEST[i] = B; continue
        p = plan[i]; d = set(); j = 0
        while j < 40:
            if p[j] not in PAR: j += 1; continue
            cf = j >= 34 and j % 2 == 0 and p[j + 1] in PAR and not (p[j] == p[j + 1] == "pana")
            a = [x for x in range(N) if x not in d and var(p[j], x) and (not cf or (var(p[j + 1], x) and (p[j] != p[j + 1] or len(yar[x]) > 1)))]
            x = min(a, key=lambda x: (kul[x], r.random())); d.add(x); kul[x] += 1 + cf; den[i][j] = al(p[j], x)
            if cf: den[i][j + 1] = al(p[j + 1], x); j += 1
            j += 1
    tem = lambda q: {a: v for a, v in q.items() if a not in "_z"}
    konular = [{**{a: k[a] for a in ("id", "ad", "sim", "ozet", "anlat", "ornek", "hata")}, "soru": [tem(q) for q in TEST[k["id"]][0]]} for k in K]; ek = {k["id"]: [[tem(q) for q in b] for b in TEST[k["id"]][1:]] for k in K}
    den = [[{"k": kid, **tem(q)} for kid, q in zip(p, D)] for p, D in zip(plan, den)]
    for ad, v in (("tyt-tur", {"konular": konular}), ("tyt-tur-ek", ek), ("tyt-tur-deneme", den)):
        json.dump(v, open(IC + ad + ".json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, separators=(",", ":"))
    print(len(konular), "konu;", 34 * len(konular), "test sorusu;", sum(map(len, den)), "deneme sorusu; metin kullanımı", min(kul.values()), max(kul.values()))
if __name__ == "__main__": main()
