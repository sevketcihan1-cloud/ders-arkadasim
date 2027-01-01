# AYT Edebiyat, Tarih, Coğrafya, Felsefe Grubu, Din üreteci. Kaynak: kurulum/<klasör>/*.txt (hepsi özgün). Çalıştır: python -X utf8 kurulum/sinav_sozel.py [klasör...] ; denetleyen: sinav_sozel_denetle.py
# Satırlar sinav_sos.py ile aynı; ek olarak: T okuma parçası, altındaki + doğru | yanlış satırları parçaya dayanır ve parçadan üç soru çıkar
import collections, glob, io, os, random, sys, sinav_biy as B
DERS = {"edebiyat": ("ayt-ede", 24), "tarih": ("ayt-tar", 21), "cografya": ("ayt-cog", 17), "felsefe": ("ayt-fel", 18), "din": ("ayt-din", 6)}
ONC = {"1": "Yalnız I", "2": "Yalnız II", "3": "Yalnız III", "12": "I ve II", "13": "I ve III", "23": "II ve III", "123": "I, II ve III"}
def ayir(klasor): # (biyoloji okuyucusunun satırları, {konu: E grupları}, {konu: parçalar})
    duz, G, T = [], [], []; k = None; par = False
    for f in sorted(glob.glob(B.KOK + f"/kurulum/{klasor}/*.txt")):
        for s in open(f, encoding="utf8").read().split("\n"):
            t, x = s[:1], s[2:].strip()
            if t in "#GE?!T": par = t == "T"
            if t == "T": T.append((k, x, []))
            elif t == "+" and par: T[-1][2].append([a.strip() for a in x.split(" | ")])
            elif t == "E": G.append((k, x, [], set(), []))
            elif t == "D": G[-1][4].extend(a.strip() for a in x.split("|")) # yalnız çeldirici olan adlar
            elif t == "C": # çakışma: konunun o ana kadarki bütün öbeklerinde geçerli
                a, b = [a.strip() for a in x.split("|")]; n = 0
                for g in G:
                    if g[0] == k and {a, b} <= {c[1] for c in g[2]}: g[3].update({(a, b), (b, a)}); n += 1
                assert n, (k, x)
            elif t == "*": G[-1][2].append([a.strip() for a in x.split("|")]); assert len(G[-1][2][-1]) == 3, x
            else:
                if t == "#": k = x.split(" | ")[0]
                duz.append(s)
    return duz, G, T
def ekler(G, T):
    K = collections.defaultdict(list); r = random.Random(41)
    for k, kok, L, CAK, EKC in G:
        ad = sorted({a[1] for a in L} | set(EKC)); say = collections.Counter(); assert len(ad) >= 5, (k, kok, ad)
        ILK = {d: m.replace("\\n", " / ").rstrip(".") for m, d, _ in reversed(L)}
        for m, d, c in L:
            m = m.replace("\\n", "\n"); y = [a for a in ad if a != d and (a, d) not in CAK]; assert len(y) >= 4, (k, d); r.shuffle(y); y.sort(key=lambda a: say[a]); y = y[:4]; say.update(y)
            o = m if m[-1] in ".!?…”)" else m + "."
            K[k].append(dict(s=f"{o}\n{kok}", sec=[d] + y, c=(c + f" Doğru yanıt: {d}." if c else f"Doğru yanıt: {d}. Ötekileri de hatırla: " + "; ".join(f"{a}: {ILK[a]}" for a in y if a in ILK).rstrip("?!") + ".")))
    say = collections.Counter(); sira = ["12", "13", "23", "1", "2", "3", "123"]
    for n, (k, x, L) in enumerate(T):
        assert len(L) == 5 and all(len(a) == 2 for a in L), (k, x[:50], L); i, j = r.sample(range(5), 2); u = (None, (), {("T", n)})
        K[k].append(dict(s=x + "\nBu parçadan aşağıdakilerin hangisine ulaşılamaz?", sec=[L[i][1]] + [a[0] for z, a in enumerate(L) if z != i], c="Parçaya göre doğrusu: " + L[i][0] + ".", _=u))
        K[k].append(dict(s=x + "\nBu parçadan aşağıdakilerin hangisine ulaşılabilir?", sec=[L[j][0]] + [a[1] for z, a in enumerate(L) if z != j], c="Öteki seçenekler parçayla çelişir. Parçaya göre: " + "; ".join(a[0] for z, a in enumerate(L) if z != j) + ".", _=u))
        d = sira[say[k] % 7]; say[k] += 1; o = r.sample(range(5), 3); s = [L[a][0 if str(z + 1) in d else 1] for z, a in enumerate(o)]; R = ["I", "II", "III"]
        K[k].append(dict(s=x + "\nBu parçadan hareketle,\n" + "\n".join(f"{R[z]}. {a}." for z, a in enumerate(s)) + "\nyargılarından hangilerine ulaşılabilir?", sec=B.onculsec(r, d), c=" ".join(f"{R[z]} ulaşılamaz. Parçaya göre: {L[a][0]}." for z, a in enumerate(o) if str(z + 1) not in d) or "Üç yargının da parçada dayanağı vardır.", _=u))
    return K
if __name__ == "__main__":
    oku, B.kucuk = B.oku, lambda s: s
    for klasor in sys.argv[1:] or DERS:
        duz, G, T = ayir(klasor); duz = "\n".join(duz)
        def sade(_): # E, *, C, T satırları ayıklanmış metni biyoloji okuyucusuna verir
            B.open = lambda p, *a, **b: io.StringIO(duz)
            B.glob = type("G", (), {"glob": staticmethod(lambda p: ["tek"])})
            try: K = oku(klasor)
            finally: del B.open; B.glob = glob
            for k in K:
                for q in k["el"]: q["s"] = q["s"].replace("\\n", "\n")
            return K
        B.oku = sade; d, n = DERS[klasor]; print(d, end=": "); B.uret(klasor, d, ekler(G, T), n)
