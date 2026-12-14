# -*- coding: utf-8 -*-
"""ses-metin/<konu-id>.txt dosyalarini ElevenLabs ile seslendirir, ders/ses/<konu-id>.mp3 olarak kaydeder.

Anahtar depoda DURMAZ: C:\\Users\\<kullanici>\\elevenlabs-anahtar.txt dosyasindan okunur (tek satir).
Kullanim:
  python -X utf8 kurulum/ses_uret.py --kota                 yalniz kalan krediyi goster
  python -X utf8 kurulum/ses_uret.py --ses <voice_id> --adet 1   bir konu dene
  python -X utf8 kurulum/ses_uret.py --ses <voice_id>            eksik olanlarin hepsi
"""
import argparse, glob, io, json, os, sys, time, urllib.request, urllib.error

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
METIN = os.path.join(KOK, "ses-metin")
SES = os.path.join(KOK, "ders", "ses")
ANAHTAR_DOSYA = os.path.join(os.path.expanduser("~"), "elevenlabs-anahtar.txt")
API = "https://api.elevenlabs.io/v1"


def anahtar():
    if not os.path.exists(ANAHTAR_DOSYA):
        sys.exit("Anahtar dosyasi yok: " + ANAHTAR_DOSYA)
    return io.open(ANAHTAR_DOSYA, encoding="utf-8-sig").read().strip()


def istek(yol, govde=None):
    r = urllib.request.Request(API + yol, headers={"xi-api-key": anahtar(), "Content-Type": "application/json"},
                               data=json.dumps(govde).encode("utf8") if govde is not None else None)
    try:
        with urllib.request.urlopen(r, timeout=300) as c:
            return c.status, c.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def kota():
    k, v = istek("/user/subscription")
    if k != 200:
        sys.exit("Kota okunamadi: %s %s" % (k, v[:300].decode("utf8", "replace")))
    j = json.loads(v)
    return j.get("tier"), j["character_limit"] - j["character_count"]


def liste_yaz():
    idler = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(SES, "*.mp3")))
    io.open(os.path.join(SES, "liste.js"), "w", encoding="utf8", newline="\n").write(
        "/* Sesi hazır olan konular. Dosya: ses/<konu-id>.mp3 */\nwindow.SESLER = {" +
        ", ".join('"%s": 1' % i for i in idler) + "};\n")
    return len(idler)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--kota", action="store_true")
    p.add_argument("--ses")
    p.add_argument("--model", default="eleven_v4")
    p.add_argument("--adet", type=int, default=0)
    p.add_argument("--yalniz", default="", help="virgulle konu idleri")
    p.add_argument("--oran", type=float, default=1.0, help="harf basina kredi tahmini")
    p.add_argument("--yeniden", action="store_true", help="var olan dosyanin uzerine yaz")
    a = p.parse_args()

    tur, kalan = kota()
    print("Plan:", tur, "| kalan kredi:", kalan)
    if a.kota:
        sys.exit(0)
    if not a.ses:
        sys.exit("--ses <voice_id> gerekli")

    isler = []
    for f in sorted(glob.glob(os.path.join(METIN, "*.txt"))):
        kid = os.path.basename(f)[:-4]
        if kid.startswith("_"): continue
        if a.yalniz and kid not in a.yalniz.split(","): continue
        if os.path.exists(os.path.join(SES, kid + ".mp3")) and not a.yeniden: continue
        isler.append((kid, io.open(f, encoding="utf8").read().strip()))
    if a.adet: isler = isler[:a.adet]
    gerek = sum(len(m) for _, m in isler)
    print(len(isler), "konu,", gerek, "harf uretilecek")
    if gerek * a.oran > kalan:
        sys.exit("Kredi yetmiyor: gereken %d, kalan %d. Hicbir sey uretilmedi." % (gerek * a.oran, kalan))

    for n, (kid, metin) in enumerate(isler, 1):
        k, v = istek("/text-to-speech/%s?output_format=mp3_44100_128" % a.ses,
                     {"text": metin, "model_id": a.model, "language_code": "tr",
                      "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
        if k != 200 or len(v) < 20000:
            liste_yaz()
            sys.exit("DURDU %s: %s %s" % (kid, k, v[:400].decode("utf8", "replace")))
        io.open(os.path.join(SES, kid + ".mp3"), "wb").write(v)
        print("%3d/%d %s %d harf -> %d KB" % (n, len(isler), kid, len(metin), len(v) // 1024), flush=True)
        time.sleep(1)
    print("Listede", liste_yaz(), "ses var. Kalan kredi:", kota()[1])
