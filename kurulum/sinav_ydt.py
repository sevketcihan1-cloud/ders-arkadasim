# YDT İngilizce üreteci. Kaynak: kurulum/ingilizce/*.txt (hepsi özgün). Çalıştır: python -X utf8 kurulum/sinav_ydt.py
# S: 5 cümlelik küme, çeldirici kümenin öteki cevapları; M: 5 İngilizce-Türkçe çift, iki yönlü; R: 5 yakın anlamlı çift; Z: numaralı boşluklu parça; T: okuma parçası + doğru | yanlış; X: akışı bozan cümle; ?: soru | doğru | 4 yanlış | çözüm
# Konu başına 6 + 10 test sorusu, 20 sorudan 20 mini deneme. Gerçek sınav 80 soru, 120 dakika.
import collections, glob, json, os, random
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IC = KOK + "/sinav/icerik/ydt-ing"; ROM = ["I", "II", "III", "IV", "V"]
PAY = {"ikelime": 2, "igramer": 3, "icloze": 2, "itamam": 2, "iceviri": 3, "iparagraf": 3, "idiyalog": 1, "iyakin": 1, "iparatamam": 1, "idurum": 1, "ibutun": 1}
KOKU = {"ikelime": "Boşluğa gelecek sözcük ya da ifade aşağıdakilerden hangisidir?", "igramer": "Boşluğa gelecek sözcük ya da ifade aşağıdakilerden hangisidir?", "itamam": "Cümleyi uygun biçimde tamamlayan aşağıdakilerden hangisidir?", "idiyalog": "Diyaloğu tamamlayan aşağıdakilerden hangisidir?", "iparatamam": "Paragrafı tamamlayan cümle aşağıdakilerden hangisidir?", "idurum": "Bu durumda söylenecek en uygun söz aşağıdakilerden hangisidir?"}
def oku():
    K = []
    for f in sorted(glob.glob(KOK + "/kurulum/ingilizce/*.txt")):
        for no, s in enumerate(open(f, encoding="utf8").read().split("\n"), 1):
            if not s: continue
            t, x = s[0], s[2:].strip(); b = [a.strip() for a in x.split(" | ")]; x = x.replace("\\n", "\n")
            if t == "#": k = dict(zip(("id", "ad", "sim", "ozet"), b)); k.update(anlat=[], ornek=[], hata=[], kume=[]); K.append(k)
            elif t == "P": k["anlat"].append(x)
            elif t == "O": assert len(b) == 4, (f, no); k["ornek"].append({"s": b[0], "a": b[1:3], "c": b[3]})
            elif t == "H": assert len(b) == 2, (f, no); k["hata"].append(b)
            elif t in "SMRZT": k["kume"].append([t, x, []])
            elif t in "*+1234": assert len(b) == {"*": {"S": 3}.get(k["kume"][-1][0], 2), "+": 2}.get(t, 6), (f, no, len(b)); k["kume"][-1][2].append(b)
            elif t in "?X": assert len(b) == 7, (f, no, len(b)); k["kume"].append([t, x, b])
            else: raise SystemExit((f, no, s))
    return K
say4 = [0]
def sorular(k, r): # kümeler: her küme, birlikte kalabilecek soruların listesi
    O = []
    for t, x, L in k["kume"]:
        q = []
        if t == "?": q.append(dict(s=L[0].replace("\\n", "\n") + "\n" + KOKU[k["id"]], sec=L[1:6], c=L[6]))
        elif t == "X":
            n = int(L[5])
            if n == 4: # kaynakta 4 çok; yabancı cümlenin yeri dengelenir
                say4[0] += 1; n = (2, 3, 4, 5, 2, 4, 3)[say4[0] % 7]; c = L[:5]; c.insert(n - 1, c.pop(3)); L = c + L[5:]
            q.append(dict(s=" ".join(f"({ROM[i]}) {a}" for i, a in enumerate(L[:5])) + "\nNumaralanmış cümlelerden hangisi parçanın anlam bütünlüğünü bozmaktadır?", sec=[ROM[n - 1]] + [a for i, a in enumerate(ROM) if i != n - 1], c=L[6]))
        elif t == "Z":
            assert len(L) == 4 and all(f"({i})----" in x for i in range(1, 5)), x
            for i, a in enumerate(L): q.append(dict(s=x + f"\n({i+1}) numaralı boşluğa gelecek ifade aşağıdakilerden hangisidir?", sec=a[:5], c=a[5]))
        elif t == "T":
            assert len(L) == 5, x; i, j, m = r.sample(range(5), 3)
            q.append(dict(s=x + "\nParçaya göre aşağıdakilerden hangisi doğrudur?", sec=[L[i][0]] + [a[1] for n, a in enumerate(L) if n != i], c="Parçada bu bilgi verilir; öteki seçenekler parçayla çelişir. Parçaya göre doğruları: " + "; ".join(a[0] for n, a in enumerate(L) if n != i) + "."))
            q.append(dict(s=x + "\nParçaya göre aşağıdakilerden hangisi yanlıştır?", sec=[L[j][1]] + [a[0] for n, a in enumerate(L) if n != j], c="Parçaya göre doğrusu: " + L[j][0] + "."))
            d = r.choice([p for p in ((m, a) for a in range(5) if a != m)]); iki = [L[d[0]][0] + ". " + L[d[1]][0]]
            o = [a for a in range(5) if a not in d]; r.shuffle(o)
            Y = [L[d[0]][0] + ". " + L[d[1]][1], L[d[0]][1] + ". " + L[d[1]][0], L[o[0]][1] + ". " + L[o[1]][0], L[o[2]][0] + ". " + L[o[0]][1]]
            q.append(dict(s=x + "\nAşağıdaki cümle çiftlerinden hangisinin ikisi de parçaya göre doğrudur?", sec=iki + Y, c="Öteki çiftlerin her birinde parçayla çelişen bir cümle vardır. Parçaya göre doğruları: " + "; ".join(a[0] for a in L) + "."))
        else:
            assert len(L) == 5 and len({a[1] for a in L}) == 5, (k["id"], x, L[0])
            for i, a in enumerate(L):
                o = [b for n, b in enumerate(L) if n != i]
                bas = lambda w: w[0].upper() + w[1:] if a[0].startswith("----") else w[0].lower() + w[1:] # büyük harf ipucu vermesin
                if t == "S": q.append(dict(s=a[0] + "\n" + KOKU[k["id"]], sec=[bas(a[1])] + [bas(b[1]) for b in o], c=a[2]))
                elif t == "R": q.append(dict(s=a[0] + "\nBu cümleye anlamca en yakın cümle aşağıdakilerden hangisidir?", sec=[a[1]] + [b[1] for b in o], c=f"“{a[0]}” ile “{a[1]}” aynı durumu anlatır. Öteki seçenekler başka bir zamanı, kişiyi ya da olasılığı bildirir."))
                else:
                    q.append(dict(s=a[0] + "\nBu cümlenin Türkçe karşılığı aşağıdakilerden hangisidir?", sec=[a[1]] + [b[1] for b in o], c="Kip, zaman ve bağlaç yalnız bu seçenekte tam karşılanır. Ötekilerin İngilizcesi: " + " ".join(b[0] for b in o)))
                    q.append(dict(s=a[1] + "\nBu cümlenin İngilizce karşılığı aşağıdakilerden hangisidir?", sec=[a[0]] + [b[0] for b in o], c="Kip, zaman ve bağlaç yalnız bu seçenekte tam karşılanır. Ötekilerin Türkçesi: " + " ".join(b[1] for b in o)))
        for a in q: assert len(a["sec"]) == 5 and len(set(a["sec"])) == 5, a
        O.append(q)
    return O
if __name__ == "__main__":
    konular, ekler, den = [], {}, [[] for _ in range(20)]
    for no, k in enumerate(oku()):
        r = random.Random(700 + no); p = PAY[k["id"]]; O = sorular(k, r); r.shuffle(O); D = []
        if k["id"] in ("iparagraf", "icloze"): # bir deneme bir parçadan p soru alır; cloze'da parçanın öteki iki sorusu başka denemeye gider
            if k["id"] == "iparagraf": D, O = O[:20], O[20:]
            else: a = O[:10]; O = O[10:]; D = [q[:2] for q in a] + [q[2:] for q in a]
            te = [q for o in O for q in o]
        else: # kümenin soruları denemelere ve testlere yayılır, aynı denemede aynı kümeden iki soru olmaz
            for o in O: r.shuffle(o)
            sira = [o[i] for i in range(max(map(len, O))) for o in O if i < len(o)]; assert len(sira) >= 20 * p + 16, (k["id"], len(sira), 20 * p + 16)
            D = [[sira[n * p + i] for i in range(p)] for n in range(20)]; te = sira[20 * p:]
        assert len(te) >= 16, (k["id"], len(te))
        for n in range(20): den[n] += [{"k": k["id"], **q} for q in D[n]]
        te = te[:16]
        konular.append({**{a: k[a] for a in ("id", "ad", "sim", "ozet", "anlat", "ornek", "hata")}, "ek": [10], "soru": te[:6]}); ekler[k["id"]] = [te[6:]]
    assert len(konular) == 11 and all(len(d) == 20 for d in den), [len(d) for d in den]
    for ad, v in (("", {"konular": konular}), ("-ek", ekler), ("-deneme", den)): json.dump(v, open(IC + ad + ".json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, separators=(",", ":"))
    H = []; gor = set(); uz = collections.Counter(); top = collections.Counter() # son denetim
    for kid, L in [(k["id"], k["soru"] + ekler[k["id"]][0]) for k in konular] + [(None, d) for d in den]:
        for q in L:
            a = (q["s"], frozenset(q["sec"])); tum = q["s"] + "|" + "|".join(q["sec"]) + "|" + q["c"]; kk = kid or q["k"]
            if a in gor: H.append(("tekrar", q["s"][:80]))
            gor.add(a); top[kk] += 1; uz[kk] += len(q["sec"][0]) > max(map(len, q["sec"][1:]))
            for z in ("  ", "..", "\\n", " ,", " .", "'", '"', "{", "["):
                if z in tum: H.append((z, tum[max(0, tum.find(z) - 40):tum.find(z) + 30]))
            if tum.count("“") != tum.count("”"): H.append(("tırnak", tum[:90]))
    print(len(konular), "konu;", 16 * len(konular), "test;", sum(map(len, den)), "deneme sorusu; doğru şık en uzun (%):", {a: round(100 * uz[a] / top[a]) for a in top}); print("TAMAM" if not H else len(H), *H[:25], sep="\n")
