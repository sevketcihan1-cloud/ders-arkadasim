# YDT İngilizce: 10 tam deneme, 80'er soru. Kaynak: kurulum/ingilizce_tam/*.txt (1-5) ve ingilizce_tam2/*.txt (6-10) (hepsi özgün, kısa denemelerle ortak soru yok). Çalıştır: python -X utf8 kurulum/sinav_ydt_tam.py
# sinav_ydt.py biçimine ek: L okuma parçası, & soru kökü | doğru | 4 yanlış | çözüm. Her kümeden bir denemeye bir soru düşer.
import collections, glob, json, os, random, re, sinav_ydt as Y
N = 5; SAYI = {"ikelime": 5, "igramer": 10, "icloze": 5, "itamam": 8, "iceviri": 12, "iparagraf": 15, "idiyalog": 5, "iyakin": 5, "iparatamam": 5, "idurum": 5, "ibutun": 5}
KLASOR = ["ingilizce_tam", "ingilizce_tam2"]; CIKTI = Y.IC + "-tam-deneme.json"
def oku(klasor):
    K = []
    for f in sorted(glob.glob(os.path.join(Y.KOK, "kurulum", klasor, "*.txt"))):
        for no, s in enumerate(open(f, encoding="utf8").read().split("\n"), 1):
            if not s: continue
            s = re.sub(r'"([^"]*)"', r"“\1”", s).replace("'", "’"); t, x = s[0], s[2:].strip(); b = [a.strip() for a in x.split(" | ")]
            if t == "#": k = {"id": x.split(" ")[0], "kume": []}; K.append(k)
            elif t in "SMRZL": k["kume"].append([t, x, []])
            elif t in "*&12345": assert len(b) == {"*": 3 if k["kume"][-1][0] == "S" else 2, "&": 7}.get(t, 6), (f, no, len(b)); k["kume"][-1][2].append(b)
            elif t in "?X": assert len(b) == 7, (f, no, len(b)); k["kume"].append([t, x, b])
            else: raise SystemExit((f, no, s))
    return K
def kumeler(k, r):
    O = []
    for a in k["kume"]:
        t, x, L = a
        if t == "L": assert len(L) == 3; q = [dict(s=x + "\n" + b[0], sec=b[1:6], c=b[6]) for b in L]
        elif t == "Z": assert len(L) == 5 and all(f"({i})----" in x for i in range(1, 6)), x; q = [dict(s=x + f"\n({i+1}) numaralı boşluğa gelecek ifade aşağıdakilerden hangisidir?", sec=b[:5], c=b[5]) for i, b in enumerate(L)]
        else: q = Y.sorular({"id": k["id"], "kume": [a]}, r)[0]
        for b in q: assert len(b["sec"]) == 5 == len(set(b["sec"])), b
        O.append((t, q))
    return O
def kur(klasor):
    den = [[] for _ in range(N)]
    for no, k in enumerate(oku(klasor)):
        r = random.Random(900 + no); O = kumeler(k, r); D = [[] for _ in range(N)]; tek = [q[0] for t, q in O if t in "?X"]; r.shuffle(tek)
        for s, (t, q) in enumerate((t, q) for t, q in O if t not in "?X"):
            if t in "ZL": D[s % N] += q
            else:
                for n in range(N):
                    if t == "M": D[n] += [q[2 * ((n + s) % 5)], q[2 * ((n + s + 2) % 5) + 1]] # biri Türkçeye, biri İngilizceye
                    else: D[n].append(q[(n + s) % 5])
        if k["id"] == "iceviri": D = [d[::2] + d[1::2] for d in D]
        for i, q in enumerate(tek): D[i % N].append(q)
        for n in range(N): assert len(D[n]) == SAYI[k["id"]], (k["id"], n, len(D[n])); den[n] += [{"k": k["id"], **q} for q in D[n]]
    return den
if __name__ == "__main__":
    den = [d for k in KLASOR for d in kur(k)]; json.dump(den, open(CIKTI, "w", encoding="utf8", newline="\n"), ensure_ascii=False, separators=(",", ":"))
    eski = {q["s"].split("\n")[0] for d in json.load(open(Y.IC + "-deneme.json", encoding="utf8")) for q in d} | {q["s"].split("\n")[0] for t in json.load(open(Y.IC + "-ek.json", encoding="utf8")).values() for q in t[0]} | {q["s"].split("\n")[0] for k in json.load(open(Y.IC + ".json", encoding="utf8"))["konular"] for q in k["soru"]}
    H = []; gor = set(); uz = collections.Counter(); top = collections.Counter()
    for d in den:
        if len(d) != 80 or collections.Counter(q["k"] for q in d) != SAYI: H.append(("dağılım", len(d)))
        for q in d:
            a = (q["s"], frozenset(q["sec"])); tum = q["s"] + "|" + "|".join(q["sec"]) + "|" + q["c"]
            if a in gor: H.append(("tekrar", q["s"][:80]))
            if q["s"].split("\n")[0] in eski: H.append(("kısa denemelerde var", q["s"][:80]))
            gor.add(a); top[q["k"]] += 1; uz[q["k"]] += len(q["sec"][0]) > max(map(len, q["sec"][1:]))
            for z in ("  ", "..", "\\n", " ,", "'", '"', "{", "[", " | "):
                if z in tum and not (z == " ," and "---- ," in tum): H.append((z, tum[max(0, tum.find(z) - 40):tum.find(z) + 30]))
            if tum.count("“") != tum.count("”"): H.append(("tırnak", tum[:90]))
    print(sum(map(len, den)), "soru; doğru şık en uzun (%):", {a: round(100 * uz[a] / top[a]) for a in top}); print("TAMAM" if not H else len(H), *H[:25], sep="\n")
