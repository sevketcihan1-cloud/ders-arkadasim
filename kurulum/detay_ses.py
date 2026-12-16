# -*- coding: utf-8 -*-
"""'Daha ayrintili calis' bolumundeki adim adim cozumlu ornekleri ve sik yapilan hatalari seslendirir.
Cikti: ders/detayses/<konu>-o<n>.mp3 (her ornek), ders/detayses/<konu>-h.mp3 (konunun butun hatalari),
       --derin ile ders/detayses/<konu>-d.mp3 (Daha ayrintili anlatim)
Kullanim:
  python -X utf8 kurulum/detay_ses.py --say
  python -X utf8 kurulum/detay_ses.py --goster --yalniz 3mat-01
  python -X utf8 kurulum/detay_ses.py --ses <voice_id> [--yalniz 3mat-01] [--bol 1/3]
"""
import argparse, glob, io, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_uret import istek, kota, KOK
from yeni_ses import oku, nokta

KBPS = 64
CIKTI = os.path.join(KOK, "ders", "detayses")


def duzelt(m):
    m = re.sub(r"(^|[\s,])\?(?=[\s,.]|$)", r"\1soru işareti", m)
    return oku(m)


def parcalar(derin=False):
    cikti = []
    for f in sorted(glob.glob(os.path.join(KOK, "ders", "detay", "*.js"))):
        s = io.open(f, encoding="utf8").read()
        for kid, D in json.loads(s[s.index("(") + 1:s.rindex(")")]).items():
            if derin:
                if D.get("derin"):
                    cikti.append((kid, "%s-d" % kid, duzelt(" ".join(["Daha ayrıntılı anlatım."] + [nokta(x) for x in D["derin"]]))))
                continue
            for i, o in enumerate(D.get("ornekler", []), 1):
                a = ["Örnek %d." % i, nokta(o["soru"])]
                a += ["%d. adım. %s" % (n, nokta(re.sub(r"^\s*\d+\.\s*[aA]d[ıi]m\s*[:.]?\s*", "", x))) for n, x in enumerate(o["adimlar"], 1)]
                a.append("Sonuç. " + nokta(o["sonuc"]))
                cikti.append((kid, "%s-o%d" % (kid, i), duzelt(" ".join(a))))
            if D.get("hatalar"):
                a = ["Sık yapılan hatalar."]
                for x in D["hatalar"]:
                    a += ["Yanlış: " + nokta(x["yanlis"]), "Doğrusu: " + nokta(x["dogru"])]
                cikti.append((kid, "%s-h" % kid, duzelt(" ".join(a))))
    return cikti


def liste_yaz():
    idler = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(CIKTI, "*.mp3")))
    io.open(os.path.join(CIKTI, "liste.js"), "w", encoding="utf8", newline="\n").write(
        "/* Sesi hazir olan ornek (-oN) ve hata (-h) parcalari. */\nwindow.DETAY_SES = {" + ", ".join('"%s": 1' % i for i in idler) + "};\n")
    return len(idler)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--say", action="store_true")
    p.add_argument("--goster", action="store_true")
    p.add_argument("--ses")
    p.add_argument("--model", default="eleven_v4")
    p.add_argument("--yalniz", default="")
    p.add_argument("--bol", default="1/1")
    p.add_argument("--liste", action="store_true")
    p.add_argument("--derin", action="store_true", help="ornek/hata yerine 'Daha ayrintili anlatim' (-d)")
    p.add_argument("--sinif", default="", help="3 ya da 4")
    a = p.parse_args()
    if a.liste: sys.exit(print(liste_yaz(), "parca listede"))
    hepsi = parcalar(a.derin)
    if a.sinif: hepsi = [x for x in hepsi if x[0].startswith(a.sinif)]
    if a.yalniz:
        sec = set(a.yalniz.split(","))
        hepsi = [x for x in hepsi if x[0] in sec]
    i, n = map(int, a.bol.split("/"))
    hepsi = [x for j, x in enumerate(hepsi) if j % n == i - 1]
    isler = [x for x in hepsi if not os.path.exists(os.path.join(CIKTI, x[1] + ".mp3"))]
    gerek = sum(len(m) for _, _, m in isler)
    print(len(hepsi), "parca;", len(isler), "eksik,", gerek, "harf", flush=True)
    if a.goster:
        for _, k, m in hepsi: print(k, "|", m)
    if a.say or a.goster: sys.exit(0)
    if not a.ses: sys.exit("--ses gerekli")
    kalan = kota()[1]
    print("Kalan kredi:", kalan, flush=True)
    if gerek * 0.6 > kalan: sys.exit("Kredi yetmiyor. Hicbir sey uretilmedi.")
    os.makedirs(CIKTI, exist_ok=True)
    for s, (_, k, metin) in enumerate(isler, 1):
        for deneme in range(5):
            try:
                kod, v = istek("/text-to-speech/%s?output_format=mp3_44100_%d" % (a.ses, KBPS),
                               {"text": metin, "model_id": a.model, "language_code": "tr",
                                "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
            except Exception as e:
                kod, v = 0, str(e).encode("utf8")
            if kod == 200 and len(v) > 3000: break
            time.sleep(15)
        else:
            sys.exit("DURDU %s: %s %s" % (k, kod, v[:400].decode("utf8", "replace")))
        yol = os.path.join(CIKTI, k + ".mp3")
        io.open(yol + ".yarim", "wb").write(v); os.replace(yol + ".yarim", yol)
        print("%3d/%d %s %d harf -> %d KB" % (s, len(isler), k, len(metin), len(v) // 1024), flush=True)
        time.sleep(0.3)
    print("Bitti.", liste_yaz(), "parca listede. Kalan kredi:", kota()[1])
