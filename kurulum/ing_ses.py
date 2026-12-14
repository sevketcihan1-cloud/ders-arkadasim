# -*- coding: utf-8 -*-
"""Ingilizce Okulu'nun kelime, cumle ve kural orneklerini seslendirir.
Cikti: ingilizce/ses/<ozet>.mp3 ve ingilizce/ses/liste.json  ({"dosyalar": {"en|metin": "dosya.mp3"}})
Kullanim:
  python -X utf8 kurulum/ing_ses.py --say
  python -X utf8 kurulum/ing_ses.py --ses <voice_id> --adet 20
  python -X utf8 kurulum/ing_ses.py --ses <voice_id>
"""
import argparse, hashlib, io, json, os, re, sys, threading
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_uret import istek, kota, KOK

ING = os.path.join(KOK, "ingilizce")
SES = os.path.join(ING, "ses")
SATIR = re.compile(r'\["((?:[^"\\]|\\.)+)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)"\]')


def metinler():
    cikti, gor = [], set()

    def ekle(m):
        m = m.replace('\\"', '"').strip()
        if m and re.search("[A-Za-z]", m) and m not in gor:
            gor.add(m); cikti.append(m)
    k = io.open(os.path.join(ING, "kelimeler.js"), encoding="utf8").read()
    for r in SATIR.findall(k):
        ekle(r[0]); ekle(r[3])
    for w in re.findall(r'\["([A-Za-z\' ]+)", "[^"]*", "[^"]*"\]', io.open(os.path.join(ING, "harfler.js"), encoding="utf8").read()):
        ekle(w)
    for dosya in ("kelimeler.js", "kurallar.js"):
        s = io.open(os.path.join(ING, dosya), encoding="utf8").read()
        for dizgi in re.findall(r'"((?:[^"\\]|\\.)*\*(?:[^"\\]|\\.)*)"', s):
            for i, p in enumerate(dizgi.split("*")):
                if i % 2: ekle(p)
    return cikti


def ad(m):
    return hashlib.sha1(m.encode("utf8")).hexdigest()[:12] + ".mp3"


def liste_yaz(hepsi):
    d = {"en|" + m: ad(m) for m in hepsi if os.path.exists(os.path.join(SES, ad(m)))}
    io.open(os.path.join(SES, "liste.json"), "w", encoding="utf8", newline="\n").write(
        json.dumps({"dosyalar": d}, ensure_ascii=False, sort_keys=True, indent=0))
    return len(d)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--say", action="store_true")
    p.add_argument("--ses")
    p.add_argument("--model", default="eleven_v4")
    p.add_argument("--adet", type=int, default=0)
    p.add_argument("--kol", type=int, default=3)
    a = p.parse_args()
    os.makedirs(SES, exist_ok=True)
    hepsi = metinler()
    isler = [m for m in hepsi if not os.path.exists(os.path.join(SES, ad(m)))]
    if a.adet: isler = isler[:a.adet]
    gerek = sum(len(m) for m in isler)
    print(len(hepsi), "metin;", len(isler), "uretilecek,", gerek, "harf")
    if a.say: sys.exit(0)
    if not a.ses: sys.exit("--ses gerekli")
    kalan = kota()[1]
    print("Kalan kredi:", kalan)
    if gerek * 0.6 > kalan: sys.exit("Kredi yetmiyor. Hicbir sey uretilmedi.")
    kilit, dur, say = threading.Lock(), [], [0]

    def calis():
        while not dur:
            with kilit:
                if not isler: return
                m = isler.pop(0)
            kod, v = istek("/text-to-speech/%s?output_format=mp3_44100_64" % a.ses,
                           {"text": m, "model_id": a.model, "language_code": "en",
                            "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
            if kod == 429:
                import time; time.sleep(5)
                with kilit: isler.insert(0, m)
                continue
            if kod != 200 or len(v) < 2500:
                dur.append("%s: %s %s" % (m, kod, v[:300].decode("utf8", "replace"))); return
            io.open(os.path.join(SES, ad(m)), "wb").write(v)
            with kilit:
                say[0] += 1
                if say[0] % 50 == 0: print(say[0], "tamam", flush=True)
    kollar = [threading.Thread(target=calis) for _ in range(a.kol)]
    [t.start() for t in kollar]; [t.join() for t in kollar]
    if dur: print("DURDU", dur[0])
    print("Uretilen:", say[0], "| listede", liste_yaz(hepsi), "| kalan kredi:", kota()[1])
