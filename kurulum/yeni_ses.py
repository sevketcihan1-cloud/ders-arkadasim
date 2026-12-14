# -*- coding: utf-8 -*-
"""'Baska bir yoldan dusun' bolumlerini ve Carpim Tablosu Ustasi'ni seslendirir.
Cikti: ders/baskases/<konu>-a|s|c.mp3  (anlatim, soru, cevap aciklamasi)
       carpim/ses/adim-<n>.mp3, carpim/ses/<a>x<b>.mp3
Kullanim:
  python -X utf8 kurulum/yeni_ses.py --say            harf sayisi
  python -X utf8 kurulum/yeni_ses.py --goster         metinleri yaz
  python -X utf8 kurulum/yeni_ses.py --ses <voice_id>
"""
import argparse, io, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_uret import istek, kota, KOK

KBPS = 64
PAYDA = {2: "ikide", 3: "üçte", 4: "dörtte", 6: "altıda", 8: "sekizde", 12: "on ikide", 16: "on altıda"}
STR = r'"((?:[^"\\]|\\.)*)"'


def oku(m):
    m = m.replace("**", "").replace('\\"', '"')
    for x, y in (("Katı → sıvı (erime)", "Katıdan sıvıya, yani erime"), ("Sıvı → gaz (buharlaşma)", "Sıvıdan gaza, yani buharlaşma"), ("5/8'den", "5/8'ten"), ("2/8'e ", "2/8'ye ")):
        m = m.replace(x, y)
    m = re.sub(r"(\d+)/(\d+)", lambda x: (PAYDA.get(int(x.group(2)), x.group(2) + " bölü") + " " + x.group(1)) if int(x.group(2)) in PAYDA else x.group(0), m)
    m = re.sub(r"\b(\d{1,2})\.00\b", r"\1", m)
    m = re.sub(r"\b(\d{1,2})\.(\d{2})\b", r"\1 \2", m)
    m = re.sub(r"(\d)°", r"\1 derece", m)
    m = re.sub(r"(\d) m\b", r"\1 metre", m)
    m = re.sub(r"(\d) dk\b", r"\1 dakika", m)
    for a, b in ((" → ", ", sonra "), ("→", ", sonra "), ("×", " çarpı "), ("÷", " bölü "), ("+", " artı "), ("−", " eksi "), ("=", " eşittir "), (" · ", ". ")):
        m = m.replace(a, b)
    return re.sub(r"\s+", " ", m).strip()


def nokta(m):
    m = m.strip()
    return m if m[-1:] in ".!?:" else m + "."


def baska():
    s = io.open(os.path.join(KOK, "ders", "baskayol.js"), encoding="utf8").read()
    s = s[s.index("window.BASKA_YOL"):]
    bol = re.split(r'\n    "([34][a-z]+-\d+)": \{', s)
    cikti = []
    for n in range(1, len(bol), 2):
        kid, govde = bol[n], bol[n + 1]
        a = ["Başka bir yoldan düşün."]
        for sat in govde.split("\n"):
            t = sat.strip()
            if t.startswith("ad:"):
                a.append(nokta(re.search(STR, t).group(1)))
            elif t.startswith('{ t: "p"'):
                a.append(nokta(re.search(r"m: " + STR, t).group(1)))
            elif t.startswith('{ t: "ornek"'):
                a.append("Örnek. " + nokta(re.search(r"m: " + STR, t).group(1)))
            elif t.startswith('{ t: "ipucu"'):
                a.append("Unutma. " + nokta(re.search(r"m: " + STR, t).group(1)))
            elif t.startswith('{ t: "liste"'):
                a += [nokta(x) for x in re.findall(STR, t[t.index("m: ["):])]
            elif t.startswith('{ t: "tablo"'):
                for satir in re.finditer(r"\[((?:" + STR.replace('"(', '"(?:') + r"(?:, )?)+)\]", t[t.index("sat: [") + 5:]):
                    a.append(nokta(", ".join(re.findall(STR, satir.group(1)))))
            elif t.startswith("resim("):
                a.append(nokta(re.findall(STR, t)[-1]))
            elif t.startswith("soru:"):
                soru = re.search(r"s: " + STR, t).group(1)
                sec = re.findall(STR, re.search(r"sec: \[(.*?)\]", t).group(1))
                acik = re.search(r", a: " + STR, t).group(1)
                cikti.append(("ders/baskases/%s-s" % kid, oku("Şimdi sen dene. " + nokta(soru) + " Seçenekler: " + ", ".join([sec[1], sec[0], sec[2]]) + ".")))
                cikti.append(("ders/baskases/%s-c" % kid, oku("Doğru! " + acik)))
        cikti.insert(len(cikti) - 2, ("ders/baskases/%s-a" % kid, oku(" ".join(a))))
    return cikti


KARE = {3: "2 × 3 = 6, bir 3 daha: 9", 4: "İki katının iki katı: 4 → 8 → 16", 6: "5 × 6 = 30, bir 6 daha: 36",
        7: "5 × 7 = 35, iki 7 daha, yani 14: 49", 8: "İki katı, iki katı, iki katı: 8 → 16 → 32 → 64"}


def adim_no(a, b):
    if a == 1 or b == 10: return 0
    if a == 2: return 1
    if a == 5 or b == 5: return 2
    if b == 9: return 3
    if a == b: return 4
    if a == 4 or b == 4: return 5
    if a == 3: return 6
    if a == 6: return 7
    return 8


def ipucu(a, b):
    n = adim_no(a, b)
    if n == 0: return "1 ile çarpınca sayı aynı kalır." if a == 1 else "10 ile çarpınca sayının sonuna 0 gelir: %d → %d" % (a, a * 10)
    if n == 1: return "İki katı: %d + %d = %d" % (b, b, 2 * b)
    if n == 2:
        o = b if a == 5 else a
        return "10 katının yarısı: 10 katı %d, yarısı %d" % (o * 10, o * 5)
    if n == 3: return "10 katından bir tane çıkar: %d − %d = %d" % (a * 10, a, a * 9)
    if n == 4: return KARE[a]
    if n == 5:
        o = b if a == 4 else a
        return "İki katının iki katı: %d → %d → %d" % (o, 2 * o, 4 * o)
    if n == 6: return "İki katı artı kendisi: %d + %d = %d" % (2 * b, b, 3 * b)
    if n == 7: return "5 katı artı kendisi: %d + %d = %d" % (5 * b, b, 6 * b)
    return "Sırayla say: 5, 6, 7, 8. 56 = 7 × 8"


def carpim():
    s = io.open(os.path.join(KOK, "carpim", "index.html"), encoding="utf8").read()
    cikti = []
    for i, m in enumerate(re.finditer(r'\{ ad: ' + STR + r', sim: "[^"]*", yol: ' + STR + r', ornek: \[(.*?)\]', s)):
        ad, yol, orn = m.group(1), m.group(2), re.findall(STR, m.group(3))
        cikti.append(("carpim/ses/adim-%d" % i, oku("%d. adım. %s. %s Örnekler. %s." % (i + 1, ad.replace(":", "."), yol, ". ".join(orn)))))
    for a in range(1, 11):
        for b in range(a, 11):
            cikti.append(("carpim/ses/%dx%d" % (a, b), oku("%d × %d = %d. %s" % (a, b, a * b, nokta(ipucu(a, b))))))
    return cikti


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--say", action="store_true")
    p.add_argument("--goster", action="store_true")
    p.add_argument("--ses")
    p.add_argument("--model", default="eleven_v4")
    a = p.parse_args()
    hepsi = baska() + carpim()
    isler = [(k, m) for k, m in hepsi if not os.path.exists(os.path.join(KOK, k + ".mp3"))]
    gerek = sum(len(m) for _, m in isler)
    print(len(hepsi), "parca;", len(isler), "eksik,", gerek, "harf")
    if a.goster:
        for k, m in hepsi: print(k, "|", m)
    if a.say or a.goster: sys.exit(0)
    if not a.ses: sys.exit("--ses gerekli")
    kalan = kota()[1]
    print("Kalan kredi:", kalan)
    if gerek * 0.6 > kalan: sys.exit("Kredi yetmiyor. Hicbir sey uretilmedi.")
    for n, (k, metin) in enumerate(isler, 1):
        kod, v = istek("/text-to-speech/%s?output_format=mp3_44100_%d" % (a.ses, KBPS),
                       {"text": metin, "model_id": a.model, "language_code": "tr",
                        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
        if kod != 200 or len(v) < 3000:
            sys.exit("DURDU %s: %s %s" % (k, kod, v[:400].decode("utf8", "replace")))
        yol = os.path.join(KOK, k + ".mp3")
        os.makedirs(os.path.dirname(yol), exist_ok=True)
        io.open(yol, "wb").write(v)
        print("%3d/%d %s %d harf -> %d KB" % (n, len(isler), k, len(metin), len(v) // 1024), flush=True)
        time.sleep(0.4)
    print("Bitti. Kalan kredi:", kota()[1])
