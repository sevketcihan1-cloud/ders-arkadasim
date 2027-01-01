# AYT sözel derslerin bağımsız denetimi: çıktıyı kaynak metinle üreteçten ayrı karşılaştırır. Çalıştır: python -X utf8 kurulum/sinav_sozel_denetle.py edebiyat
import collections, glob, json, os, re, sys
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KL = sys.argv[1]; DK, ADET = {"edebiyat": ("ayt-ede", 24), "tarih": ("ayt-tar", 21), "cografya": ("ayt-cog", 17), "felsefe": ("ayt-fel", 18), "din": ("ayt-din", 6)}[KL]; IC = KOK + "/sinav/icerik/" + DK
oku = lambda e: json.load(open(IC + e + ".json", encoding="utf8")); A, EK, DEN = oku(""), oku("-ek"), oku("-deneme"); H = []
def hata(*a): H.append(" ".join(map(str, a))[:260])
DOG, YAN, ORN, EL, k, PAR, pr = collections.defaultdict(set), collections.defaultdict(set), {}, {}, None, {}, None
for f in glob.glob(KOK + "/kurulum/" + KL + "/*.txt"):
    for s in open(f, encoding="utf8"):
        x = s[2:].rstrip("\n"); b = [a.strip() for a in x.split("|")]
        if s[0] in "#GE?!T": pr = None
        if s[0] == "#": k = b[0]
        elif s[0] == "T": pr = PAR[x.strip()] = (set(), set())
        elif s[0] == "+" and pr: pr[0].add(b[0]); pr[1].add(b[1])
        elif s[0] == "+": DOG[k].add(b[0]); YAN[k].add(b[1])
        elif s[0] == "E": kok = x.strip()
        elif s[0] == "*": ORN[b[0].replace("\\n", "\n").rstrip("."), kok] = b[1]
        elif s[0] == "?": son = x.strip().replace("\\n", "\n")
        elif s[0] == "=": EL[son] = x.strip()
SEC = {"Yalnız I": "1", "Yalnız II": "2", "Yalnız III": "3", "I ve II": "12", "I ve III": "13", "II ve III": "23", "I, II ve III": "123"}
B = [(k["id"], f"{k['id']}/test{i}", t) for k in A["konular"] for i, t in enumerate([k["soru"], *EK[k["id"]]])] + [(None, f"deneme{i+1}", d) for i, d in enumerate(DEN)]
gor, uzun, top, tur = {}, collections.Counter(), collections.Counter(), collections.Counter()
for kid, ad, L in B:
    for i, q in enumerate(L):
        k = kid or q["k"]; y = f"{ad}#{i+1}({k})"; s = q["sec"]; son = q["s"].split("\n")[-1]; m = "\n".join(q["s"].split("\n")[:-1])
        if len(s) != 5 or len(set(a.lower() for a in s)) != 5: hata(y, "şık", s)
        if not son.endswith("?"): hata(y, "soru işareti", son)
        if (q["s"], frozenset(s)) in gor or (m and q["s"] in {a for a, _ in gor}): hata(y, "tekrar", q["s"][:90])
        gor[q["s"], frozenset(s)] = y
        if q["s"].split("\n")[0] in PAR:
            t = "parça"; D, N = PAR[q["s"].split("\n")[0]]
            if "hangilerine" in son:
                o = [re.sub(r"^I+\. ", "", a)[:-1] for a in q["s"].split("\n")[2:5]]; dog = all(a in D | N for a in o) and "".join(str(n + 1) for n, a in enumerate(o) if a in D) == SEC[s[0]]
            elif "ulaşılabilir" in son: dog = s[0] in D and all(a in N for a in s[1:])
            else: dog = "ulaşılamaz" in son and s[0] in N and all(a in D for a in s[1:])
        elif q["s"] in EL: t = "el"; dog = EL[q["s"]] == s[0]
        elif (m.rstrip("."), son) in ORN: t = "örnek"; dog = ORN[m.rstrip("."), son] == s[0]
        elif son.startswith("ifadelerinden"):
            t = "öncül"; o = [re.sub(r"^I+\. ", "", a)[:-1] for a in q["s"].split("\n")[1:4]]
            if any(a not in DOG[k] | YAN[k] for a in o): hata(y, "kaynakta yok", o)
            dog = "".join(str(n + 1) for n, a in enumerate(o) if a in DOG[k]) == SEC[s[0]]
        elif son.endswith("hangisi doğrudur?"): t = "tek"; dog = s[0] in DOG[k] and all(a in YAN[k] for a in s[1:])
        else: t = "tek"; dog = s[0] in YAN[k] and all(a in DOG[k] for a in s[1:])
        tur[t] += 1
        if not dog: hata(y, "CEVAP", q["s"][:80], s)
        tum = q["s"] + "|" + "|".join(s) + "|" + q["c"]
        for z in ("  ", " .", " ,", "..", "undefined", "None", "[", "{", "?.", "!.", "|.", "\\n", "i̇"):
            if z in tum: hata(y, "iz", repr(z), tum[max(0, tum.find(z) - 50):tum.find(z) + 30])
        if any(a.endswith(".") for a in s): hata(y, "şıkta nokta", s)
        if tum.count("“") != tum.count("”"): hata(y, "tırnak", tum[:100])
        if not q["c"].endswith((".", "!", "?", "”")): hata(y, "çözüm sonu", q["c"][-60:])
        if t != "öncül" and "hangilerine" not in son: top[k] += 1; uzun[k] += len(s[0]) > max(map(len, s[1:]))
    if kid is None and len(L) != ADET: hata(ad, "sayı", len(L))
print("soru", sum(len(L) for _, _, L in B), dict(tur), "| doğru şık en uzun (%):", {k: round(100 * uzun[k] / top[k]) for k in top})
print("TAMAM" if not H else f"{len(H)} HATA"); print("\n".join(H[:45]))
