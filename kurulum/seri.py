# -*- coding: utf-8 -*-
"""Yeni seri (adim adim, sorulu) videolari: video/yeni-seri/metin/<konu>.json -> ses, video, kapak.
  python -X utf8 kurulum/seri.py ses   <konu ...|hepsi>      paragraf paragraf seslendirir (Sultan, eleven_v4)
  python -X utf8 kurulum/seri.py video <konu ...|hepsi> [--yeniden] [--bol=i/n]
  python -X utf8 kurulum/seri.py kapak <konu ...|hepsi>
  python -X utf8 kurulum/seri.py liste                      yukleme listesi (cikti/_yukle.json)
Site yerelde acik olmali (http://localhost:8948)."""
import asyncio, glob, io, json, os, re, shutil, subprocess, sys, tempfile, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import konu_video as kv
KOK = kv.KOK; KLAS = os.path.join(KOK, "video", "yeni-seri"); METIN = os.path.join(KLAS, "metin")
SES = os.path.join(KLAS, "ses"); CIKTI = os.path.join(KLAS, "cikti"); FF = kv.FF; KARE = 25
GIRIS, ARA, BEKLE, SON = 3.0, 0.55, 5.6, 5.0
SES_ID = "AtCqglsS9sXaXLbu0Zco"  # Sultan
DERS = kv.DERS
SON_YAZI = "\n\nBu konunun testleri ve yeni sorular: eysaneliz.com\nDers Arkadaşım, 3. ve 4. sınıf öğrencileri için ücretsiz bir çalışma sitesidir."


def konu_bilgi():
    return {k["id"]: k for k in kv.konular()}


def dosyalar(arg):
    ids = [a for a in arg if not a.startswith("--")]
    hepsi = sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(METIN, "*.json")))
    L = hepsi if "hepsi" in ids else [i for i in ids if i in hepsi]
    p = [a for a in arg if a.startswith("--bol=")]
    if p: i, n = map(int, p[0][6:].split("/")); L = L[i::n]
    return L


def oku(konu):
    return json.load(io.open(os.path.join(METIN, konu + ".json"), encoding="utf8"))


def temiz(m):
    m = re.sub(r"[*_#`]", "", m)
    return re.sub(r"\s+", " ", m).strip()


def ses(arg):
    from ses_uret import istek, kota
    os.makedirs(SES, exist_ok=True)
    isler = []
    for k in dosyalar(arg):
        for v, vid in enumerate(oku(k)["videolar"], 1):
            for p, par in enumerate(vid["paragraflar"]):
                f = os.path.join(SES, "%s-y%d-%02d.mp3" % (k, v, p))
                if not os.path.exists(f): isler.append((f, temiz(par["metin"])))
    gerek = sum(len(m) for _, m in isler); kalan = kota()[1]
    print(len(isler), "paragraf,", gerek, "harf; kalan kredi", kalan, flush=True)
    if gerek * 0.6 > kalan: sys.exit("Kredi yetmeyebilir. Hicbir sey uretilmedi.")
    for n, (f, m) in enumerate(isler, 1):
        for deneme in range(4):
            k, v = istek("/text-to-speech/%s?output_format=mp3_44100_128" % SES_ID,
                         {"text": m, "model_id": "eleven_v4", "language_code": "tr",
                          "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}})
            if k == 200 and len(v) > 2000: break
            time.sleep(5 * (deneme + 1))
        else:
            sys.exit("DURDU %s: %s %s" % (f, k, v[:300].decode("utf8", "replace")))
        io.open(f, "wb").write(v)
        if n % 25 == 0: print(" ", n, "/", len(isler), flush=True)
    print("Bitti. Kalan kredi:", kota()[1], flush=True)


def sure(f):
    r = subprocess.run([FF, "-hide_banner", "-i", f], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r); return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])


class Adim(kv.Tarayici):
    async def __aenter__(self):
        await super().__aenter__()
        await self.g("Page.navigate", url="http://localhost:8948/kurulum/adim-video.html"); await asyncio.sleep(2.5)
        await self.js(kv.cizim_js() + "\n;1")
        await self.js("document.fonts.ready.then(()=>Promise.all(['800 40px \"Baloo 2\"','900 40px Nunito','40px \"Noto Color Emoji\"'].map(f=>document.fonts.load(f,'ğşİa🕗🚌')))).then(()=>1)")
        return self


def ust_yazi(K):
    return "%d. Sınıf %s" % (K["sinif"], DERS[K["ders"]])


async def video_yap(t, konu, v, vid, K):
    t0 = time.time(); ad = "%s-y%d" % (konu, v)
    P = vid["paragraflar"]; mp3 = [os.path.join(SES, "%s-%02d.mp3" % (ad, i)) for i in range(len(P))]
    eksik = [f for f in mp3 if not os.path.exists(f)]
    if eksik: print("SES EKSIK", ad, len(eksik), flush=True); return None
    seg, c = [], GIRIS
    for i, p in enumerate(P):
        d = sure(mp3[i]); seg.append({"bas": round(c, 3), "son": round(c + d, 3), "bekle": bool(p.get("bekle"))}); c += d + (BEKLE if p.get("bekle") else ARA)
    T = {"giris": GIRIS, "seg": seg, "cikis": round(c + 0.4, 3)}; toplam = T["cikis"] + SON
    V = {"ust": ust_yazi(K) + " · " + K["ad"], "ad": vid["ad"], "ders": K["ders"], "simge": vid.get("simge", K.get("simge", "⭐")),
         "sahne": [p.get("sahne", {}) for p in P]}
    yazi = json.dumps(V, ensure_ascii=False)
    await t.js("KUR(%s,%s)" % (yazi, json.dumps(T)))
    await t.js(kv.FONT % json.dumps(json.dumps(yazi + "🕗⭐🗣️✅"), ensure_ascii=False))
    d = tempfile.mkdtemp(prefix="seri-kare-")
    try:
        N = int(toplam * KARE)
        for k in range(0, N, 2):
            await t.js("CIZ(%.3f)" % (k / KARE)); await t.cek(os.path.join(d, "%05d.jpg" % (k // 2)))
        g = []; fl = ""
        for i, f in enumerate(mp3):
            g += ["-i", f]; fl += "[%d:a]adelay=%d:all=1[a%d];" % (i + 1, int(seg[i]["bas"] * 1000), i)
        fl += "".join("[a%d]" % i for i in range(len(mp3))) + "amix=inputs=%d:normalize=0,apad[s]" % len(mp3)
        cikti = os.path.join(CIKTI, ad + ".mp4"); tmp = cikti + ".yarim.mp4"
        subprocess.check_call([FF, "-y", "-loglevel", "error", "-framerate", str(KARE / 2), "-i", os.path.join(d, "%05d.jpg")] + g +
                              ["-filter_complex", fl, "-map", "0:v", "-map", "[s]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                               "-pix_fmt", "yuv420p", "-r", str(KARE), "-c:a", "aac", "-b:a", "160k", "-t", "%.2f" % toplam, "-movflags", "+faststart", tmp])
        os.replace(tmp, cikti)
    finally: shutil.rmtree(d, ignore_errors=True)
    print("%s: %.0f sn, %.1f MB, %d sn surdu" % (ad, toplam, os.path.getsize(cikti) / 1e6, time.time() - t0), flush=True)
    return toplam


def kilit_al(ad):
    k = os.path.join(CIKTI, ad + ".kilit")
    if os.path.exists(k) and time.time() - os.path.getmtime(k) > 3600: os.remove(k)  # eski (yarim kalmis) kilit
    try: os.close(os.open(k, os.O_CREAT | os.O_EXCL)); return k
    except FileExistsError: return None


async def video(arg):
    """--dongu: hepsi bitene kadar tekrar tekrar tarar (ses eksikse sonra yeniden dener). Kilit dosyasiyla birden cok isci ayni anda calisabilir."""
    os.makedirs(CIKTI, exist_ok=True); KB = konu_bilgi(); yeniden = "--yeniden" in arg; dongu = "--dongu" in arg
    async with Adim() as t:
        while True:
            yapilan = eksik = 0
            for konu in dosyalar(arg):
                KB = konu_bilgi() if konu not in KB else KB
                for v, vid in enumerate(oku(konu)["videolar"], 1):
                    ad = "%s-y%d" % (konu, v)
                    if not yeniden and os.path.exists(os.path.join(CIKTI, ad + ".mp4")): continue
                    k = kilit_al(ad)
                    if not k: continue
                    try:
                        r = await video_yap(t, konu, v, vid, KB[konu])
                        if r is None: eksik += 1
                        else: yapilan += 1
                    except Exception as e: print("HATA", konu, v, repr(e)[:400], flush=True)
                    finally:
                        try: os.remove(k)
                        except OSError: pass
            if not dongu or (yapilan == 0 and eksik == 0): break
            yeniden = False
            if yapilan == 0: print("Ses bekleniyor:", eksik, "video", flush=True); await asyncio.sleep(180)
    print("Video isi bitti.", flush=True)


async def kapak(arg):
    os.makedirs(CIKTI, exist_ok=True); KB = konu_bilgi()
    async with kv.Tarayici() as t:
        for konu in dosyalar(arg):
            K = KB[konu]
            for v, vid in enumerate(oku(konu)["videolar"], 1):
                ad = vid["ad"]; parca = ad.split(":", 1)
                P = {"ders": K["ders"], "ust": ust_yazi(K), "kisaUst": ust_yazi(K), "ad": ad, "not": "Adım adım, sorulu anlatım",
                     "simge": vid.get("simge", K.get("simge", "⭐")), "ufak": "", "sahneler": [], "adet": 0}
                await t.boy(1280, 720); await t.js("KUCUK(%s)" % json.dumps(P, ensure_ascii=False))
                await t.js(kv.FONT % json.dumps(json.dumps(P, ensure_ascii=False), ensure_ascii=False))
                await t.cek(os.path.join(CIKTI, "%s-y%d.png" % (konu, v)), png=True)


def liste():
    KB = konu_bilgi(); L = []
    for konu in dosyalar(["hepsi"]):
        K = KB[konu]
        for v, vid in enumerate(oku(konu)["videolar"], 1):
            y = vid["youtube"]; ad = "%s-y%d" % (konu, v)
            if not os.path.exists(os.path.join(CIKTI, ad + ".mp4")): continue
            L.append({"id": ad, "dosya": ad + ".mp4", "kapak": ad + ".png", "liste": ust_yazi(K), "baslik": y["baslik"][:100],
                      "aciklama": y["aciklama"].strip() + SON_YAZI, "etiket": y["etiket"]})
    io.open(os.path.join(CIKTI, "_yukle.json"), "w", encoding="utf8").write(json.dumps(L, ensure_ascii=False, indent=1))
    print(len(L), "video listede")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "ses": ses(a[1:])
    elif a[0] == "video": asyncio.run(video(a[1:]))
    elif a[0] == "kapak": asyncio.run(kapak(a[1:]))
    elif a[0] == "liste": liste()
