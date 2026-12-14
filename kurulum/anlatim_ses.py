# -*- coding: utf-8 -*-
"""Hareketli anlatimlarin (ders/anlatim/veri.js) her sahnesini seslendirir.
Cikti: ders/anlatim/ses/<konu>-<sahne>.mp3, soru cevaplari icin -iyi / -kotu; ders/anlatim/ses/liste.js (sureler).
Kullanim:
  python -X utf8 kurulum/anlatim_ses.py --say                  yalniz harf sayisini goster
  python -X utf8 kurulum/anlatim_ses.py --ses <voice_id> --yalniz 3mat-01
  python -X utf8 kurulum/anlatim_ses.py --ses <voice_id>
"""
import argparse, glob, io, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_uret import istek, kota, KOK

VERI = os.path.join(KOK, "ders", "anlatim", "veri.js")
SES = os.path.join(KOK, "ders", "anlatim", "ses")
KBPS = 64


def oku(m):
    for a, b in (("×", " kere "), ("÷", " bölü "), ("+", " artı "), ("−", " eksi "), ("=", " eşittir "), ("m²", "metrekare")):
        m = m.replace(a, b)
    return re.sub(r"\s+", " ", m).strip()


def parcalar():
    s = io.open(VERI, encoding="utf8").read()
    bol = re.split(r'\n  A\["([^"]+)"\] = ', s)
    cikti = []
    for n in range(1, len(bol), 2):
        kid, govde = bol[n], bol[n + 1]
        sahneler = re.split(r'\n    \{ t: "', govde)[1:]
        for i, sh in enumerate(sahneler):
            cikti.append(("%s-%d" % (kid, i), oku(sh[:sh.index('"')])))
            for ad in ("iyi", "kotu"):
                m = re.search(ad + r': "([^"]+)"', sh)
                if m: cikti.append(("%s-%d-%s" % (kid, i, ad), oku(m.group(1))))
    return cikti


def liste_yaz():
    d = {}
    for f in sorted(glob.glob(os.path.join(SES, "*.mp3"))):
        d[os.path.basename(f)[:-4]] = round(os.path.getsize(f) * 8 / (KBPS * 1000.0), 1)
    io.open(os.path.join(SES, "liste.js"), "w", encoding="utf8", newline="\n").write(
        "/* Hareketli anlatım sesleri: ad -> süre (saniye). Dosya: anlatim/ses/<ad>.mp3 */\nwindow.HA_SES = " +
        json.dumps(d, ensure_ascii=False, sort_keys=True) + ";\n")
    return len(d)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--say", action="store_true")
    p.add_argument("--ses")
    p.add_argument("--model", default="eleven_v4")
    p.add_argument("--yalniz", default="", help="virgulle konu idleri")
    p.add_argument("--oran", type=float, default=0.6)
    a = p.parse_args()
    os.makedirs(SES, exist_ok=True)
    isler = [(k, m) for k, m in parcalar()
             if (not a.yalniz or k.rsplit("-", 2 if k.endswith(("iyi", "kotu")) else 1)[0] in a.yalniz.split(","))
             and not os.path.exists(os.path.join(SES, k + ".mp3"))]
    gerek = sum(len(m) for _, m in isler)
    print(len(isler), "parca,", gerek, "harf")
    if a.say:
        sys.exit(0)
    if not a.ses:
        sys.exit("--ses gerekli")
    kalan = kota()[1]
    print("Kalan kredi:", kalan)
    if gerek * a.oran > kalan:
        sys.exit("Kredi yetmiyor. Hicbir sey uretilmedi.")
    for n, (k, metin) in enumerate(isler, 1):
        kod, v = istek("/text-to-speech/%s?output_format=mp3_44100_%d" % (a.ses, KBPS),
                       {"text": metin, "model_id": a.model, "language_code": "tr",
                        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
        if kod != 200 or len(v) < 4000:
            liste_yaz()
            sys.exit("DURDU %s: %s %s" % (k, kod, v[:400].decode("utf8", "replace")))
        io.open(os.path.join(SES, k + ".mp3"), "wb").write(v)
        print("%3d/%d %s %d harf -> %d KB" % (n, len(isler), k, len(metin), len(v) // 1024), flush=True)
        time.sleep(0.5)
    print("Listede", liste_yaz(), "ses var. Kalan kredi:", kota()[1])
