# -*- coding: utf-8 -*-
"""Detay metinlerindeki 'a islem b = c' esitliklerini yeniden hesaplar; tutmayanlari yazar."""
import io, json, re, sys, glob, os
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = r"(\d{1,3}(?: \d{3})+|\d+)"
def n(x): return int(x.replace(" ", ""))
for f in sorted(glob.glob(os.path.join(KOK, "ders", "detay", "*.js"))):
    s = io.open(f, encoding="utf8").read(); d = json.loads(s[s.index("(") + 1:s.rindex(")")])
    say = kotu = 0
    for kid, k in d.items():
        hatalar_metni = json.dumps([x["yanlis"] for x in k["hatalar"]], ensure_ascii=False)
        t = json.dumps(k, ensure_ascii=False).replace("**", "")
        for m in re.finditer(r"(?<![\d/,.])" + S + r" ([×÷+−]) " + S + r"(?: ([×÷+−]) " + S + r")? = " + S + r"(?![\d/,]| \d{3})", t):
            a, o1, b, o2, c, r = m.groups()
            if o2: continue
            a, b, r = n(a), n(b), n(r)
            v = {"×": a * b, "+": a + b, "−": a - b, "÷": a // b if b and a % b == 0 else None}[o1]
            say += 1
            if v != r and m.group(0) not in hatalar_metni:
                kotu += 1; print("  ", kid, "|", t[max(0, m.start() - 60):m.end() + 40])
    print(os.path.basename(f), say, "esitlik,", kotu, "tutmayan")
