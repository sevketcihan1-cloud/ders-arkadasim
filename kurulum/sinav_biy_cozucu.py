# AYT Biyoloji denetleyicisi: yapı, tek doğru şık, tekrar, bilgi bankasıyla uyum ve sayı sorularının metinden yeniden çözülmesi.
import json, os, re, collections
import sinav_biy as B
IC = B.IC; ac = lambda a: json.load(open(IC + a + ".json", encoding="utf8"))
K, E, D = ac("ayt-biy")["konular"], ac("ayt-biy-ek"), ac("ayt-biy-deneme"); hata = []
BANKA = B.oku(); DOG = {a for k in BANKA for _, x in k["G"] for a, _ in x}; YAN = {b for k in BANKA for _, x in k["G"] for _, b in x}
if DOG & YAN: hata.append(("hem doğru hem yanlış", DOG & YAN))
if len(DOG) + len(YAN) != 2 * sum(len(x) for k in BANKA for _, x in k["G"]): hata.append("bankada tekrar eden cümle")
sor = [(k["id"], f"{k['id']}-1-{i+1}", q) for k in K for i, q in enumerate(k["soru"])] + [(k, f"{k}-{t+2}-{i+1}", q) for k, x in E.items() for t, l in enumerate(x) for i, q in enumerate(l)] + [(q["k"], f"D{n+1}-{i+1}", q) for n, d in enumerate(D) for i, q in enumerate(d)]
n = lambda s: int(re.sub(r"[  ]", "", s))
def sayi(s):
    m = lambda p: (lambda x: [n(a) for a in x.groups()] if x else None)(re.search(p, s)); S = r"(\d[\d ]*?)"
    x = m(S + r" nükleotit vardır ve bunların (\d+) tanesi adenindir.*hidrojen bağı")
    if x: N, a = x; return a * 2 + (N / 2 - a) * 3
    x = m(r"%(\d+)’i guanin taşıyorsa timin")
    if x: return (100 - 2 * x[0]) / 2
    x = m(S + r" nükleotitli bir DNA molekülü art arda (\d) kez")
    if x: return sum(x[0] * 2 ** i for i in range(x[1]))
    x = m(r"zincirinde (\d+) nükleotit vardır. Birinci zincirde (\d+) adenin ve (\d+) timin")
    if x: return (2 * x[0] - 2 * (x[1] + x[2])) / 2
    x = m(r"içinde olmak üzere (\d+) nükleotittir")
    if x: return len(range(0, x[0] - 3, 3))
    x = m(r"(\d+) amino asitten oluşan tek zincirli"); 
    if x: return x[0] - 1
    x = m(r"ilk hâlinde (\d+) amino asit vardır.*durdurucu kodon da sayılırsa")
    if x: return 3 * x[0] + 3
    x = m(r"Başlangıçta (\d+) bireyi.*?(\d+) doğum, (\d+) ölüm, (\d+) içe göç ve (\d+) dışa")
    if x: return x[0] + (x[1] + x[3]) - (x[2] + x[4])
    x = m(r"(\d+) hektarlık bir ormanda (\d+) sincap")
    if x: return x[1] / x[0]
    x = m(r"gölde (\d+) balık yakalanıp.*yakalanan (\d+) balığın (\d+) tanesi")
    if x: return x[0] / (x[2] / x[1])
    x = m(r"(\d+) glikoz molekülünden etil alkol.*net kaç ATP")
    if x: return x[0] * (4 - 2)
    x = m(r"(\d+) glikoz molekülü oksijenli solunumla tamamen")
    if x: return x[0] * 6
    x = m(r"üretken çekirdeği (\d+) kromozomlu.*endosperm")
    if x: return x[0] + 2 * x[0]
    x = m(r"İnsanda (\d+) birincil oositin"); 
    if x: return x[0]
    x = m(r"(\d+) mL sıvı süzülen.*?(\d+) mL’si geri emiliyor.*bir saatte")
    if x: return (x[0] - x[1]) * 60
    x = m(r"aldığı hava (\d+) mL, dakikadaki soluk sayısı (\d+)’tür.*her solukta (\d+) mL")
    if x: return (x[0] - x[2]) * x[1]
    x = m(r"(\d+) doğum, (\d+) içe göç ve (\d+) dışa göç olduğuna göre ölen")
    if x: return x[0] + x[1] - x[2]
    x = m(r"başlangıçta (\d+) bakteri konuyor ve bakteri sayısı her (\d+) dakikada iki katına çıkıyor.*?(\d) saat sonra")
    if x: return x[0] * 2 ** (x[2] * 60 // x[1])
    x = m(r"mRNA’da (\d+) kodon okunuyor ve bunların \d+.si durdurucudur. Kurulan peptit")
    if x: return x[0] - 2
    x = m(r"başlanarak (\d+) döngü sonunda")
    if x: return 2 ** x[0]
    x = m(r"fotosentezle (\d+) birim.*solunumla (\d+) birim")
    if x: return x[0] - x[1]
say = collections.Counter(); gorulen = {}; cevap = collections.Counter(); uzun = [0, 0]
ters = {v: k for k, v in B.ONC.items()}
for kid, yer, q in sor:
    say["soru"] += 1
    if len(q["sec"]) != 5 or len(set(q["sec"])) != 5: hata.append((yer, "şık sayısı ya da tekrar"))
    if not q["c"] or not q["s"].rstrip().endswith("?"): hata.append((yer, "çözüm ya da soru işareti", q["s"][-40:]))
    a = (q["s"], frozenset(q["sec"]))
    if a in gorulen: hata.append((yer, "tekrar soru", gorulen[a]))
    gorulen[a] = yer
    if re.search(r"ifadelerden hangisi (doğrudur|yanlıştır)\?$", q["s"]) and q["sec"][0] in DOG | YAN:
        say["tek"] += 1; d = q["s"].endswith("doğrudur?"); iyi = (DOG, YAN) if d else (YAN, DOG)
        if q["sec"][0] not in iyi[0] or any(s not in iyi[1] for s in q["sec"][1:]): hata.append((yer, "bankayla uyuşmuyor"))
    m = re.findall(r"^(?:I|II|III)\. (.+)$", q["s"], re.M)
    if m:
        if len(m) != 3 or q["sec"][0] not in ters or any(s not in ters for s in q["sec"]): hata.append((yer, "öncül biçimi"))
        t = [x[:-1] for x in m]
        if all(x in DOG | YAN for x in t):
            say["öncül"] += 1
            if "".join(str(i + 1) for i, x in enumerate(t) if x in DOG) != ters[q["sec"][0]]: hata.append((yer, "öncül cevabı yanlış"))
        else: say["elle öncül"] += 1
    if all(re.fullmatch(r"[\d ,]+", s) for s in q["sec"]):
        v = sayi(q["s"])
        if v is None: say["çözülmeyen sayı"] += 1; print("elle bak:", yer, q["s"], "→", q["sec"][0])
        elif v != n(q["sec"][0]): hata.append((yer, "sayı", v, q["sec"][0]))
        else: say["sayı"] += 1
    elif q["sec"][0] not in DOG | YAN and not m: say["elle tek"] += 1; u = sorted(map(len, q["sec"][1:])); uzun[0] += len(q["sec"][0]) > u[-1]; uzun[1] += 1
for k in K:
    if len(k["anlat"]) < 5 or len(k["ornek"]) != 2 or len(k["hata"]) != 2: hata.append((k["id"], "anlatım eksik"))
if [len(d) for d in D] != [13] * 20 or any([len(x) for x in E[k["id"]]] != [10, 10, 8] or len(k["soru"]) != 6 for k in K): hata.append("adet")
print(dict(say), "elle yazılanlarda doğru şık en uzun:", uzun); print("HATA:" if hata else "TAMAM", hata)
if hata: raise SystemExit(1)
if __name__ == "__main__" and os.environ.get("YAZ"):
    for kid, yer, q in sor[:: int(os.environ["YAZ"])]: print("\n##", yer, q["s"], "\n  ", " | ".join(q["sec"]), "\n  >", q["c"])
