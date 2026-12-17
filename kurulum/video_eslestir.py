# -*- coding: utf-8 -*-
"""YouTube'daki videolari konulara esler, ders/videolar.js dosyasini yazar.

Girdi: kurulum/youtube_videolar.json  ->  {"<video kodu>": "<YouTube basligi>", ...}
  (kanalin yukleme listesinden okunur: https://www.youtube.com/playlist?list=UUjmvVkezlQnERYvcIfsg7IA)
Basliklar su dosyalardaki basliklarla eslenir (video/ klasoru depoda degil):
  video/youtube-metinleri.txt        ilk 12 hikayeli video
  video/konu/_yukle.json             165 konu anlatimi videosu
  video/yeni-seri/cikti/_yukle.json  yeni "Adim Adim" serisi
Kullanim:
  python -X utf8 kurulum/video_eslestir.py [--video C:/.../eysaneliz-site/video]
"""
import argparse, difflib, io, json, os, re, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def temiz(b):
    b = re.sub(r"(\s+\d+\s+(saat|dakika|saniye))+\s*$", "", b.strip())
    return re.sub(r"\s+", " ", b).strip().casefold()


def basliklar(vk):
    t = {}
    yol = os.path.join(vk, "youtube-metinleri.txt")
    if os.path.exists(yol):
        s = io.open(yol, encoding="utf8").read()
        for m in re.finditer(r"Dosya:\s*([34][a-z]+-\d+)\.mp4\s*\nBaşlık:\s*(.+)", s):
            t[temiz(m.group(2))] = (m.group(1), "hikaye", m.group(2).strip())
    for yol, tur in ((os.path.join(vk, "konu", "_yukle.json"), "anlatim"),
                     (os.path.join(vk, "yeni-seri", "cikti", "_yukle.json"), "adim")):
        if os.path.exists(yol):
            for x in json.load(io.open(yol, encoding="utf8")):
                t.setdefault(temiz(x["baslik"]), (x["id"], tur, x["baslik"]))
    return t


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--video", default=os.path.join(KOK, "video"))
    a = p.parse_args()
    yt = json.load(io.open(os.path.join(KOK, "kurulum", "youtube_videolar.json"), encoding="utf8"))
    tb = basliklar(a.video)
    if not tb: sys.exit("Baslik dosyalari bulunamadi: " + a.video)
    V, eslesmeyen = {}, []
    for kod, b in yt.items():
        e = tb.get(temiz(b))
        if not e:  # YouTube'da baslik elle biraz farkli yazilmis olabilir (Tarihi/Tarihî, Organlarim/Organlarimiz)
            yakin = difflib.get_close_matches(temiz(b), list(tb), n=1, cutoff=0.9)
            if yakin:
                e = tb[yakin[0]]; print("YAKIN ESLESME:", b, "->", e[0])
        if not e:  # baslik kisaltilmis olabilir: ayni "N. Sinif Ders" icinde yalniz konu adini karsilastir
            par = [x.strip() for x in b.split("|")]
            if len(par) >= 2:
                aday = {temiz(v[2].split("|")[0]): v for k2, v in tb.items() if temiz(par[1]) in k2}
                yakin = difflib.get_close_matches(temiz(par[0]), list(aday), n=1, cutoff=0.75)
                if yakin:
                    e = aday[yakin[0]]; print("YAKIN ESLESME (konu adi):", b, "->", e[0])
        if not e:
            eslesmeyen.append(b); continue
        vid, tur, baslik = e
        m = re.match(r"([34][a-z]+-\d+)(?:-y(\d+))?$", vid)
        if not m:
            eslesmeyen.append(b); continue
        ad = baslik.split(" | ")[0].strip()
        V.setdefault(m.group(1), []).append({"id": kod, "ad": ad, "tur": tur, "sira": int(m.group(2) or 0)})
    SIRA = {"hikaye": 0, "anlatim": 1, "adim": 2}
    for k in V:
        V[k].sort(key=lambda x: (SIRA[x["tur"]], x["sira"]))
        for x in V[k]: del x["sira"]
    yaz = "/* YouTube videolari, konuya gore. kurulum/video_eslestir.py uretir; elle duzenleme. */\nwindow.VIDEOLAR = " + \
          json.dumps(dict(sorted(V.items())), ensure_ascii=False, separators=(",", ":")) + ";\n"
    io.open(os.path.join(KOK, "ders", "videolar.js"), "w", encoding="utf8", newline="\n").write(yaz)
    print(len(yt), "video;", sum(len(v) for v in V.values()), "eslesti,", len(V), "konu.")
    for b in eslesmeyen: print("ESLESMEDI:", b)
