# TYT Sosyal Bilimler üreteci. Kaynak: kurulum/sosyal/*.txt (hepsi özgün). Çalıştır: python -X utf8 kurulum/sinav_sos.py ; denetleyen: sinav_sos_denetle.py
# Biyolojiyle aynı satır başları; ek olarak: E soru kökü, * örnek metin | doğru kavram | açıklama, C aynı soruda karşılaşmayacak iki kavram
import collections, glob, random, sinav_biy as B
def eslestirme(): # her örnek metinden bir soru: kavramı bul; çeldiriciler aynı öbeğin öteki kavramları
    K = collections.defaultdict(list); r = random.Random(41); k = g = None; G = []
    for f in sorted(glob.glob(B.KOK + "/kurulum/sosyal/*.txt")):
        for s in open(f, encoding="utf8").read().split("\n"):
            if s[:1] == "#": k = s[2:].split(" | ")[0]
            elif s[:1] == "E": g = (k, s[2:].strip(), [], set()); G.append(g)
            elif s[:1] == "C": a, b = [x.strip() for x in s[2:].split("|")]; g[3].update({(a, b), (b, a)})
            elif s[:1] == "*": g[2].append([a.strip() for a in s[2:].split("|")])
    for k, kok, L, CAK in G:
        ad = sorted({a[1] for a in L}); say = collections.Counter(); assert {a for a, _ in CAK} <= set(ad), CAK; assert len(ad) >= 5 and all(len(a) == 3 for a in L), (k, kok, len(ad))
        ILK = {d: m.rstrip(".") for m, d, _ in reversed(L)} # boş açıklamada öteki kavramlar da anlatılır
        for m, d, c in L:
            y = [a for a in ad if a != d and (a, d) not in CAK]; assert len(y) >= 4, (k, d); r.shuffle(y); y.sort(key=lambda a: say[a]); y = y[:4]; say.update(y)
            o = m if m[-1] in ".!?”)" else m + "."
            K[k].append(dict(s=f"{o}\n{kok}", sec=[d] + y, c=(c + f" Doğru yanıt: {d}." if c else f"Doğru yanıt: {d}. Ötekileri de hatırla: " + "; ".join(f"{a}: {ILK[a]}" for a in y) + ".")))
    return K
if __name__ == "__main__":
    oku = B.oku
    def sade(klasor): # E ve * satırlarını biyoloji okuyucusuna göstermeden geçir
        import builtins, io; ac = builtins.open
        def oz(p, *a, **b):
            h = ac(p, *a, **b)
            return io.StringIO("\n".join(s for s in h.read().split("\n") if s[:1] not in ("E", "*", "C"))) if "/sosyal" in str(p).replace("\\", "/") else h
        B.open = oz
        try: K = oku(klasor)
        finally: del B.open
        for k in K:
            for q in k["el"]: q["s"] = q["s"].replace("\\n", "\n")
        return K
    B.oku = sade; B.kucuk = lambda s: s
    B.uret("sosyal", "tyt-sos", eslestirme(), 25)
