# -*- coding: utf-8 -*-
"""Yeni seri metnini (video/yeni-seri/<dosya>.md) paragraf paragraf seslendirir.
Cikti: video/yeni-seri/ses/<ad>-NN.mp3 ve <ad>.json (paragraf metinleri, bekleme isaretleri).
Kullanim: python -X utf8 kurulum/yeni_seri_ses.py saatler-metin 1 saat1 [--say]
"""
import io, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_uret import istek, kota, KOK

SES_ID = "AtCqglsS9sXaXLbu0Zco"  # Sultan
KLAS = os.path.join(KOK, "video", "yeni-seri")


def paragraflar(dosya, no):
    t = io.open(os.path.join(KLAS, dosya + ".md"), encoding="utf8").read()
    v = t.split("## Video")[no].split("\n", 1)[1].split("\n---")[0]
    cik = []
    for p in re.split(r"\n\s*\n", v.strip()):
        parca = p.split("*(5 saniye bekleme)*")
        for j, q in enumerate(parca):
            m = re.sub(r"\*\(.*?\)\*", "", q).replace("**", "").replace("*", "")
            m = re.sub(r"\s+", " ", m).strip()
            if m: cik.append({"metin": m, "bekle": j < len(parca) - 1})
    return cik


if __name__ == "__main__":
    dosya, no, ad = sys.argv[1], int(sys.argv[2]), sys.argv[3]
    P = paragraflar(dosya, no)
    os.makedirs(os.path.join(KLAS, "ses"), exist_ok=True)
    io.open(os.path.join(KLAS, "ses", ad + ".json"), "w", encoding="utf8").write(json.dumps(P, ensure_ascii=False, indent=1))
    isler = [(i, p["metin"]) for i, p in enumerate(P) if not os.path.exists(os.path.join(KLAS, "ses", "%s-%02d.mp3" % (ad, i)))]
    gerek = sum(len(m) for _, m in isler)
    kalan = kota()[1]
    print(len(isler), "paragraf,", gerek, "harf; kalan kredi", kalan)
    if "--say" in sys.argv: sys.exit(0)
    if gerek * 0.4 > kalan: sys.exit("Kredi yetmiyor. Hicbir sey uretilmedi.")
    for i, m in isler:
        k, v = istek("/text-to-speech/%s?output_format=mp3_44100_128" % SES_ID,
                     {"text": m, "model_id": "eleven_v4", "language_code": "tr",
                      "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
        if k != 200 or len(v) < 3000: sys.exit("DURDU %d: %s %s" % (i, k, v[:300].decode("utf8", "replace")))
        io.open(os.path.join(KLAS, "ses", "%s-%02d.mp3" % (ad, i)), "wb").write(v)
        print(i, len(m), "harf", flush=True); time.sleep(0.4)
    print("Kalan kredi:", kota()[1])
