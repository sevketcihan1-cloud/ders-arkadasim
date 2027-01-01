# TYT Türkçe bağımsız denetimi: çıktı JSON'larını üreteçten ayrı olarak inceler. Çalıştır: python -X utf8 kurulum/sinav_tur_denetle.py
import collections, json, os, re
IC = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/sinav/icerik/tyt-tur"
oku = lambda e: json.load(open(IC + e + ".json", encoding="utf8")); A, EK, DEN = oku(""), oku("-ek"), oku("-deneme"); H = []
def hata(*a): H.append(" ".join(map(str, a))[:230])
B = [(k["id"], f"{k['id']}/test{i}", t) for k in A["konular"] for i, t in enumerate([k["soru"], *EK[k["id"]]])] + [(None, f"deneme{i+1}", d) for i, d in enumerate(DEN)]
gor = {}; uzun = collections.Counter(); top = collections.Counter(); kok = lambda q: q["s"].split("\n")[-1]
RK = {"I", "II", "III", "IV", "V", "VI"}
for kid, ad, L in B:
    met = collections.defaultdict(list)
    for i, q in enumerate(L):
        k = kid or q["k"]; y = f"{ad}#{i+1}({k})"; s = q["sec"]; tum = q["s"] + "|" + "|".join(s) + "|" + q["c"]
        if len(s) != 5 or len(set(a.lower() for a in s)) != 5: hata(y, "şık", s)
        if not q["s"].rstrip().endswith("?"): hata(y, "soru işareti", q["s"][-60:])
        an = (q["s"], s[0]); 
        if an in gor: hata(y, "tekrar", gor[an], q["s"][:70])
        gor[an] = y
        for z in ("  ", " .", " ,", "..”", ". .", "undefined", "None", "[", "]", "{}", "|.", "i̇", "?.", "!."):
            if z in q["s"] + "\n".join(s) + q["c"] and not (z in (" .", " ,") and "( )" in q["s"]) and not (k == "noktalama"): hata(y, "iz", repr(z), (q["s"] + " # " + q["c"])[:0] + tum[max(0, tum.find(z) - 40):tum.find(z) + 30])
        if q["s"].count("“") != q["s"].count("”") or any(a.count("“") != a.count("”") for a in s): hata(y, "tırnak", q["s"][:80], s)
        if not q["c"].endswith((".", "!", "?", "”")): hata(y, "çözüm sonu", q["c"][-50:])
        if not q["c"][0].isupper() and q["c"][0] not in "“": hata(y, "çözüm başı", q["c"][:50])
        if not RK >= set(s) and "ve" not in s[0].split(): top[k] += 1; uzun[k] += len(s[0]) > max(map(len, s[1:]))
        if "\n" in q["s"] and len(q["s"].split("\n")[0]) > 150: met[q["s"].split("\n")[0]].append(i)
    for m, v in met.items():
        if len(v) > 1 and not (len(v) == 2 and v[1] == v[0] + 1 and v[0] >= 34 and not kid): hata(ad, "aynı metin", v, m[:60])
    if kid is None and [len(L)] != [40]: hata(ad, "soru sayısı")
print("soru", sum(len(L) for _, _, L in B), "| en uzun şık doğru (%):", {k: round(100 * uzun[k] / top[k]) for k in top})
print("TAMAM" if not H else f"{len(H)} HATA"); print("\n".join(H[:45]))
