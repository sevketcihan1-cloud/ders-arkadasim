# -*- coding: utf-8 -*-
"""ders/detay/<dosya>.js iceriklerini denetler.
Kullanim: python -X utf8 kurulum/detay_denetle.py [3-matematik ...]   (bos: hepsi)"""
import io, json, os, re, sys, glob

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
YASAK = re.compile(r"[\U0001F000-\U0001FAFF]")


def denetle(ad):
    veri = io.open(os.path.join(KOK, "ders", "data", ad + ".js"), encoding="utf8").read()
    idler = re.findall(r'id: *"([34][a-z]+-\d+)"', veri)
    yol = os.path.join(KOK, "ders", "detay", ad + ".js")
    if not os.path.exists(yol):
        return ["DOSYA YOK"], 0
    s = io.open(yol, encoding="utf8").read().strip()
    h = []
    if not s.startswith("DETAY_EKLE(") or not s.endswith(");"):
        return ["Dosya DETAY_EKLE( ile baslayip ); ile bitmeli"], 0
    try:
        d = json.loads(s[len("DETAY_EKLE("):-2])
    except Exception as e:
        return ["JSON bozuk: %s" % e], 0
    for i in idler:
        if i not in d: h.append("%s eksik" % i)
    for i in d:
        if i not in idler: h.append("%s bu derste yok" % i)
    harf = 0
    for i, k in d.items():
        der, orn, hat = k.get("derin", []), k.get("ornekler", []), k.get("hatalar", [])
        if not 3 <= len(der) <= 5: h.append("%s derin %d paragraf (3-5 olmali)" % (i, len(der)))
        if not 3 <= len(orn) <= 4: h.append("%s ornek %d (3-4 olmali)" % (i, len(orn)))
        if not 2 <= len(hat) <= 3: h.append("%s hata %d (2-3 olmali)" % (i, len(hat)))
        for p in der:
            if not isinstance(p, str) or not 120 <= len(p) <= 520: h.append("%s paragraf uzunlugu %s (120-520)" % (i, len(p) if isinstance(p, str) else "?"))
        for o in orn:
            if set(o) != {"soru", "adimlar", "sonuc"}: h.append("%s ornek alanlari yanlis: %s" % (i, sorted(o)))
            elif not 2 <= len(o["adimlar"]) <= 5: h.append("%s ornekte %d adim (2-5)" % (i, len(o["adimlar"])))
        for x in hat:
            if set(x) != {"yanlis", "dogru"}: h.append("%s hata alanlari yanlis: %s" % (i, sorted(x)))
        t = json.dumps(k, ensure_ascii=False)
        harf += len(t)
        if YASAK.search(t): h.append("%s icinde emoji var" % i)
        if t.count("**") % 2: h.append("%s icinde kapanmamis ** var" % i)
        if "<" in t or ">" in t: h.append("%s icinde < veya > var" % i)
    return h, harf


if __name__ == "__main__":
    adlar = sys.argv[1:] or sorted(os.path.basename(f)[:-3] for f in glob.glob(os.path.join(KOK, "ders", "data", "[34]-*.js")))
    kotu = 0
    for ad in adlar:
        h, harf = denetle(ad)
        kotu += len(h)
        print(ad, "TAMAM" if not h else "SORUNLU", harf, "harf")
        for x in h[:40]: print("   -", x)
    sys.exit(1 if kotu else 0)
