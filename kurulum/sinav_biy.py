# AYT Biyoloji üreteci. Kaynak: kurulum/biyoloji/*.txt (bilgi bankası, anlatım, elle yazılmış sorular). Çalıştır: python -X utf8 kurulum/sinav_biy.py
# Satır başları: # konu | P paragraf | O örnek | H hata | G grup | + doğru | yanlış hâli | ? soru | ! öncüllü soru | @ çizim | = doğru şık | - yanlış şık | > çözüm | ~ öncüllü sorunun son cümlesi
import glob, json, os, random, collections
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IC = KOK + "/sinav/icerik/"
SVG = lambda yazi, ic, w=300, h=190: f'<svg viewBox="0 0 {w} {h}" width="{w}" role="img" aria-label="{yazi}"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{ic}</g></svg>'
T = lambda x, y, s, b=14, a="middle": f'<text x="{x}" y="{y}" fill="currentColor" stroke="none" font-size="{b}" font-weight="800" text-anchor="{a}">{s}</text>'
EKSEN = '<path d="M40 16V156H286" stroke-width="2"/>'
KESIK = ' stroke-width="1.5" stroke-dasharray="5 5"'
CIZ = {
 "sbuyume": SVG("Zamana göre birey sayısı: önce yavaş artan birinci bölüm, hızlı artan ikinci bölüm, sabit kalan üçüncü bölüm", EKSEN + '<path d="M40 148C90 146 105 138 128 100S170 42 205 40H280"/><path d="M105 16V156M185 16V156"' + KESIK + '/>' + T(72, 30, "I") + T(145, 30, "II") + T(232, 30, "III") + T(163, 180, "Zaman") + T(6, 12, "Birey sayısı", 13, "start")),
 "hayatta": SVG("Yaşa göre hayatta kalan birey sayısı: K eğrisi yaşlılığa kadar yüksek kalır, L doğru biçiminde azalır, M başta hızla düşer", EKSEN + '<path d="M40 30C160 32 225 36 262 152"/><path d="M40 30L262 152"/><path d="M40 30C50 120 70 142 262 152"/>' + T(226, 48, "K") + T(158, 84, "L") + T(70, 128, "M") + T(163, 180, "Yaş") + T(6, 12, "Hayatta kalan birey sayısı", 13, "start")),
 "avavci": SVG("Yıllara göre iki popülasyon: tavşan önce, tilki ondan sonra en yüksek değere ulaşır; ikisi de dönemli artıp azalır", EKSEN + '<path d="M40 120C60 120 70 34 92 34S128 124 150 124S182 34 204 34S240 124 262 124"/><path d="M40 146C80 146 98 84 120 84S156 146 178 146S210 84 232 84S266 140 280 144" stroke-dasharray="7 6"/>' + T(92, 28, "Tavşan") + T(244, 84, "Tilki", 14, "start") + T(163, 180, "Yıllar") + T(6, 12, "Birey sayısı", 13, "start")),
 "isik": SVG("Işık şiddetine göre fotosentez hızı: L noktasına kadar artar, sonra sabit kalır", EKSEN + '<path d="M40 156L150 62Q162 52 180 52H280"/><path d="M166 54V156"' + KESIK + '/>' + T(166, 44, "L") + T(163, 180, "Işık şiddeti") + T(6, 12, "Fotosentez hızı", 13, "start")),
 "stoma": SVG("Açık stoma: iki bekçi hücresi ve aralarındaki açıklık", '<path d="M150 24C60 24 60 150 150 150C112 120 112 54 150 24Z"/><path d="M150 24C240 24 240 150 150 150C188 120 188 54 150 24Z"/><path d="M92 50L66 34M150 88V172" stroke-width="1.5"/>' + T(2, 26, "Bekçi hücresi", 13, "start") + T(150, 187, "Açıklık", 13)),
 "fide": SVG("Sağdan gelen ışığa doğru eğilen fide; sol yan gölgede", '<path d="M110 172C108 110 120 74 168 52"/><path d="M168 52C172 30 192 26 204 34C200 48 186 56 168 52Z"/><path d="M60 172H170" stroke-width="2"/><path d="M288 40H238M248 30L236 40L248 50M288 90H238M248 80L236 90L248 100" stroke-width="2"/>' + T(262, 22, "Işık") + T(64, 104, "Gölge yan", 13)),
}
ONC = {"1": "Yalnız I", "2": "Yalnız II", "3": "Yalnız III", "12": "I ve II", "13": "I ve III", "23": "II ve III", "123": "I, II ve III"}
R3 = ["I", "II", "III"]
def oku(klasor="biyoloji"):
    K = []; q = None
    for f in sorted(glob.glob(KOK + f"/kurulum/{klasor}/*.txt")):
        for no, s in enumerate(open(f, encoding="utf8").read().split("\n"), 1):
            if not s: continue
            t, x = s[0], s[2:].strip(); b = [a.strip() for a in x.split(" | ")]
            if t == "#": K.append(dict(id=b[0], ad=b[1], sim=b[2], ozet=b[3], anlat=[], ornek=[], hata=[], G=[], el=[])); k = K[-1]
            elif t == "P": k["anlat"].append(x)
            elif t == "O": assert len(b) >= 3, (f, no); k["ornek"].append({"s": b[0], "a": [a.rstrip(".") for a in b[1:-1]], "c": b[-1]})
            elif t == "H": k["hata"].append(b); assert len(b) == 2, (f, no)
            elif t == "G": k["G"].append((x, []))
            elif t == "+": assert len(b) == 2, (f, no); k["G"][-1][1].append(tuple(b))
            elif t in "?!": q = {"s": x, "y": [], "on": [], "t": t}; k["el"].append(q)
            elif t == "@": q["g"] = CIZ[x]
            elif t in "123": q["on"].append(x)
            elif t == "~": q["son"] = x
            elif t == "=": q["d"] = x
            elif t == "-": q["y"].append(x)
            elif t == ">": q["c"] = x
            else: raise SystemExit((f, no, s))
    return K
def onculsec(r, d): # doğru + 4 yanlış birleşim; üç "Yalnız" birden ancak gerekirse
    o = [a for a in ONC if a != d]; r.shuffle(o); return [ONC[d]] + [ONC[a] for a in o[:4]]
def elsoru(r, q):
    if q["t"] == "!":
        s = q["s"] + "\n" + "\n".join(f"{R3[i]}. {a}" for i, a in enumerate(q["on"])) + "\n" + q["son"]; sec = onculsec(r, q["d"])
    else: s, sec = q["s"], [q["d"]] + q["y"]
    return dict(s=s, sec=sec, c=q["c"], **({"g": q["g"]} if "g" in q else {}))
def uretTek(r, G): # her bilgi bir kez doğru, bir kez yanlış cevap olur; çeldiriciler dengeli dağılır
    C = []
    for g, (ad, B) in enumerate(G):
        say = collections.Counter()
        for dogru in (1, 0):
            for i in r.sample(range(len(B)), len(B)):
                o = [j for j in range(len(B)) if j != i]; r.shuffle(o); o.sort(key=lambda j: say[j, dogru]); o = o[:4]
                for j in o: say[j, dogru] += 1
                if dogru: q = dict(s=f"{ad} ile ilgili aşağıdaki ifadelerden hangisi doğrudur?", sec=[B[i][0]] + [B[j][1] for j in o], c="Ötekilerin doğrusu: " + "; ".join(kucuk(B[j][0]) for j in o) + ".")
                else: q = dict(s=f"{ad} ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?", sec=[B[i][1]] + [B[j][0] for j in o], c="Doğrusu: " + B[i][0] + ".")
                q["_"] = (g, (i,), {(g, i)} | {(g, j) for j in o}); C.append(q)
    return C
def kucuk(s): # cümle içinde ilk harf küçülür; kısaltmalar ve özel adlar kalır
    a = s.split(" ")[0]
    if a.split("’")[0].rstrip(",") in ("Güneş", "Dünya", "Ay", "Compton", "Doppler", "Planck", "Kepler", "Bohr", "Newton", "Dalton", "Thomson", "Rutherford") or a[1:2] in tuple("’₂₃₄₅₆₇₈"): return s
    if len(a) == 1 or a[1].isupper() or a[0].isupper() and a.rstrip("’") in ("Dalton", "Thomson", "Rutherford", "Lavoisier", "London", "Bowman", "Henle", "Calvin", "Golgi", "Okazaki", "Krebs") or a.startswith(("DNA", "RNA", "ATP", "Ranvier")): return s
    return {"I": "ı", "İ": "i"}.get(s[0], s[0].lower()) + s[1:]
def uretOnc(r, G, n):
    C, gor, say = [], set(), collections.Counter(); hedef = ["12", "13", "23", "1", "2", "3", "123"]
    while len(C) < n:
        g = len(C) % len(G); ad, B = G[g]; o = list(range(len(B))); r.shuffle(o); o.sort(key=lambda j: say[g, j]); o = o[:3]; r.shuffle(o)
        if (g, frozenset(o)) in gor:
            o = r.sample(range(len(B)), 3)
            if (g, frozenset(o)) in gor: continue
        gor.add((g, frozenset(o))); d = hedef[len(C) % 7]
        for j in o: say[g, j] += 1
        ifade = [B[j][0] if str(i + 1) in d else B[j][1] for i, j in enumerate(o)]
        c = " ".join(f"{R3[i]} yanlış. Doğrusu: {B[j][0]}." for i, j in enumerate(o) if str(i + 1) not in d) or "Üç ifade de doğrudur."
        C.append(dict(s=f"{ad} ile ilgili,\n" + "\n".join(f"{R3[i]}. {a}." for i, a in enumerate(ifade)) + "\nifadelerinden hangileri doğrudur?", sec=onculsec(r, d), c=c, _=(g, (), {(g, j) for j in o})))
    return C
def b(n): return f"{n:,}".replace(",", " ") if n > 9999 else str(n)
def S(s, d, y, c):
    y = list(dict.fromkeys(a for a in y if a != d and a > 0)); i = 1
    while len(y) < 4:
        a = d + i * (2 if d > 9 else 1); i = -i if i > 0 else -i + 1
        if a > 0 and a != d and a not in y: y.append(a)
    return dict(s=s, sec=[b(a) for a in [d] + y[:4]], c=c)
def sayisal(r): # sayı soruları; kurulum/sinav_biy_cozucu.py metinden yeniden çözer
    K = collections.defaultdict(list)
    for N, a in ((1200, 240), (2000, 360), (3000, 800), (1600, 500)):
        g = (N - 2 * a) // 2; K["dna"].append(S(f"Çift zincirli bir DNA molekülünde {N} nükleotit vardır ve bunların {a} tanesi adenindir. Bu DNA’da kaç hidrojen bağı bulunur?", 2 * a + 3 * g, [3 * a + 2 * g, N, 2 * a + 2 * g + a, 5 * g], f"T = {a}. G + C = {N} − {2*a} = {2*g}, yani G = C = {g}. Bağ sayısı 2 · {a} + 3 · {g} = {2*a+3*g}."))
    for y in (18, 22, 34): K["dna"].append({**S(f"Bir DNA molekülündeki nükleotitlerin %{y}’i guanin taşıyorsa timin taşıyanların oranı yüzde kaçtır?", 50 - y, [y, 100 - y, 100 - 2 * y, 50 + y], f"G = C = {y}, toplamı {2*y}. A + T = 100 − {2*y} = {100-2*y}, timin bunun yarısıdır: {50-y}.")})
    for N, n in ((1000, 3), (600, 4)): K["dna"].append(S(f"{N} nükleotitli bir DNA molekülü art arda {n} kez eşleniyor. Bu süreçte ortamdan kaç nükleotit kullanılır?", N * (2 ** n - 1), [N * 2 ** n, N * n, N * (2 ** n - 2), N * 2 ** (n - 1)], f"{n} eşlenmede {2**n} DNA oluşur. Baştaki DNA’nın nükleotitleri korunur: {N} · ({2**n} − 1) = {b(N*(2**n-1))}."))
    for x, y, N in ((150, 250, 1000), (220, 180, 1200)): K["dna"].append(S(f"Çift zincirli bir DNA’nın her zincirinde {N//2} nükleotit vardır. Birinci zincirde {x} adenin ve {y} timin bulunduğuna göre DNA’nın tamamında kaç guanin vardır?", N // 2 - x - y, [x + y, N - x - y, (N // 2 - x - y) * 2, x], f"Birinci zincirdeki timin, ikinci zincirdeki adenin sayısına eşittir. Toplam A = {x} + {y} = {x+y}. G = {N//2} − {x+y} = {N//2-x-y}."))
    for n in (360, 630, 900): K["protein"].append(S(f"Bir mRNA’nın başlama kodonundan durdurucu kodonuna kadar olan bölümü, bu kodonlar içinde olmak üzere {n} nükleotittir. Bu bölümden üretilen polipeptitte en çok kaç amino asit bulunur?", n // 3 - 1, [n // 3, n // 3 + 1, n - 1, n // 3 - 2], f"{n} : 3 = {n//3} kodon vardır. Sonuncusu durdurucu olduğu için {n//3-1} amino asit bağlanır."))
    for a in (120, 250): K["protein"].append(S(f"{a} amino asitten oluşan tek zincirli bir polipeptit sentezlenirken kaç su molekülü açığa çıkar?", a - 1, [a, a + 1, 3 * a, a - 2], f"Her peptit bağında bir su çıkar. {a} amino asit arasında {a-1} bağ vardır."))
    for x in ("A %30", ): K["protein"].append(S("Bir polipeptidin ilk hâlinde 200 amino asit vardır. Bu polipeptidi şifreleyen mRNA bölümünde, durdurucu kodon da sayılırsa en az kaç nükleotit bulunur?", 603, [600, 597, 200, 201], "200 amino asit için 200 kodon, bir de durdurucu kodon gerekir: 201 · 3 = 603."))
    for p, d, o, i, g in ((1200, 300, 180, 60, 90), (800, 150, 210, 40, 20), (2500, 420, 380, 110, 150), (640, 96, 72, 15, 31)):
        v = p + d - o + i - g; K["ekoloji"].append(S(f"Başlangıçta {p} bireyi olan bir popülasyonda bir yılda {d} doğum, {o} ölüm, {i} içe göç ve {g} dışa göç oluyor. Yıl sonunda popülasyonda kaç birey bulunur?", v, [p + d - o, p + d - o - i + g, p - d + o - i + g, p + d + i], f"{p} + {d} + {i} − {o} − {g} = {v}."))
    for al, bi in ((40, 1000), (25, 750)): K["ekoloji"].append(S(f"{al} hektarlık bir ormanda {bi} sincap yaşıyor. Bu popülasyonun yoğunluğu hektar başına kaç bireydir?", bi // al, [al, bi, bi // al * 2, bi // al + 5], f"Yoğunluk birey sayısının alana bölümüdür: {bi} : {al} = {bi//al}."))
    for m, t, i in ((60, 50, 10), (80, 60, 12)): K["ekoloji"].append(S(f"Bir gölde {m} balık yakalanıp işaretlenerek geri bırakılıyor. Bir süre sonra yakalanan {t} balığın {i} tanesi işaretli çıkıyor. Bu sürede göle giren, gölden çıkan ve ölen balık olmadığına göre göldeki balık sayısı yaklaşık kaçtır?", m * t // i, [m + t, m * t // i // 2, m * i, t * i], f"İşaretlilerin oranı {i}/{t}’dir. Toplam = {m} · {t} : {i} = {m*t//i}."))
    for n in (4, 7): K["hucresol"].append(S(f"Bir maya hücresinde {n} glikoz molekülünden etil alkol fermantasyonuyla net kaç ATP kazanılır?", 2 * n, [4 * n, n, 2 * n + 2, 30 * n], f"Her glikozda net 2 ATP kazanılır: {n} · 2 = {2*n}."))
    for n in (3, 5): K["hucresol"].append(S(f"{n} glikoz molekülü oksijenli solunumla tamamen parçalanırsa kaç karbondioksit molekülü oluşur?", 6 * n, [2 * n, 3 * n, 12 * n, 6 * n + 2], f"Bir glikozda 6 karbon vardır, hepsi karbondioksit olarak çıkar: {n} · 6 = {6*n}."))
    for n in (18, 22, 14): K["bitkiure"].append(S(f"Polenindeki üretken çekirdeği {n} kromozomlu olan çiçekli bir bitkinin endosperm hücresinde kaç kromozom bulunur?", 3 * n, [n, 2 * n, 4 * n, 3 * n - n // 2], f"Üretken çekirdek n = {n}’dir. Endosperm 3n olduğundan 3 · {n} = {3*n}."))
    for n in (15, 40): K["ureme"].append(S(f"İnsanda {n} birincil oositin mayozu tamamlanırsa en çok kaç yumurta oluşur?", n, [4 * n, 2 * n, 3 * n, n // 5], f"Her birincil oositten bir yumurta oluşur, öteki hücreler kutup hücresidir: {n}."))
    return K
def uret(klasor, ders, sayisal, adet=13, bos="sinir"): # konu testleri ve denemeler; dağılım dokuz yılın eşlemesinden
    K = oku(klasor); Y = json.load(open(IC + "sinavlar.json", encoding="utf8"))["yillar"]
    plan = [p for p in ([k for t in (y.get("testler") or []) if t["ders"] == ders for k in t["konu"]] for y in Y) if p]; assert len(plan) == 9 and all(len(p) == adet for p in plan)
    plan = [[k or bos for k in p] for p in plan]; plan = (plan * 3)[:20]
    gerek = collections.Counter(k for p in plan for k in p); SY = sayisal; DEN = {}; konular, ekler = [], {}
    for no, k in enumerate(K):
        r = random.Random(900 + no); E = gerek[k["id"]]; el = [elsoru(r, q) for q in k["el"]] + SY.get(k["id"], []); r.shuffle(el)
        tek = uretTek(r, k["G"]); nd = min(E, max(E * 2 // 3, len(el) - 16) if E * 2 // 3 < len(el) - 12 else len(el) // 2)
        d, te = el[:nd], el[nd:]
        # denemenin kalanı: yarısı tek cevaplı, yarısı öncüllü
        kal = E - nd; to = 34 - len(te); onT = min(9, to // 3); onD = max((kal + 1) // 2, kal - len(tek) + to - onT) # tek cevaplı soru yetmezse öncüllü artar
        onc = uretOnc(r, k["G"], onT + onD)
        # aynı bilginin iki sorusundan biri konu testine, öteki denemeye gitsin
        r.shuffle(tek); tt = tek[:to - onT]; dd = tek[to - onT:][:kal - onD]; assert len(dd) == kal - onD, k["id"]
        D = d + onc[onT:] + dd; r.shuffle(D); DEN[k["id"]] = D
        # testler: 6, 10, 10, 8. Elle yazılan ve öncüllü sorular sona doğru yoğunlaşır
        H = tt + onc[:onT] + te; zor = te[:] ; r.shuffle(zor); oo = onc[:onT]
        pay = [1, 2, 3, 99]; B = [[], [], [], []]; say = [6, 10, 10, 8]
        for i, n in enumerate([1, 2, 2]): B[i] += oo[:n]; oo = oo[n:]
        kz = len(zor); pz = [max(1, kz * w // 12) for w in (1, 2, 3)]
        for i, n in enumerate(pz): B[i] += zor[:n]; zor = zor[n:]
        B[3] += (zor + oo)[:8]; art = (zor + oo)[8:]
        for q in art + tt: # aynı bilgi aynı testte iki kez cevap olmasın
            uy = [i for i in (3, 2, 1, 0) if len(B[i]) < say[i]]; uy.sort(key=lambda i: (sum(bool(q.get("_") and x.get("_") and q["_"][1] and q["_"][:2] == x["_"][:2]) for x in B[i]), -(say[i] - len(B[i])))); B[uy[0]].append(q)
        for x in B: r.shuffle(x)
        assert [len(x) for x in B] == say, (k["id"], [len(x) for x in B])
        tem = lambda q: {a: v for a, v in q.items() if a != "_"}
        konular.append({**{a: k[a] for a in ("id", "ad", "sim", "ozet", "anlat", "ornek", "hata")}, "soru": [tem(q) for q in B[0]]}); ekler[k["id"]] = [[tem(q) for q in x] for x in B[1:]]
    den = []
    for p in plan:
        bil, D = set(), []
        for kid in p:
            L = DEN[kid]; L.sort(key=lambda q: len({(kid,) + a for a in q["_"][2]} & bil) if "_" in q else 0); q = L.pop(0)
            if "_" in q: bil |= {(kid,) + a for a in q["_"][2]}
            D.append({"k": kid, **{a: v for a, v in q.items() if a != "_"}})
        den.append(D)
    assert not any(DEN.values())
    for ad, v in ((ders, {"konular": konular}), (ders + "-ek", ekler), (ders + "-deneme", den)):
        json.dump(v, open(IC + ad + ".json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, separators=(",", ":"))
    print(len(konular), "konu;", sum(6 + 28 for _ in konular), "test sorusu;", sum(map(len, den)), "deneme sorusu;", dict(gerek))
if __name__ == "__main__": uret("biyoloji", "ayt-biy", sayisal(random.Random(5)))
