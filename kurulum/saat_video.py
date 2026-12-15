# -*- coding: utf-8 -*-
"""Yeni seri saat videolari: video/yeni-seri/ses/<ad>-NN.mp3 + <ad>-sahne.json -> video/yeni-seri/<ad>.mp4
Site yerelde acik olmali (http://localhost:8948). python -X utf8 kurulum/saat_video.py saat1 [saat2 ...]"""
import asyncio, base64, io, json, os, re, shutil, subprocess, sys, tempfile, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import konu_video as kv
KOK = kv.KOK; KLAS = os.path.join(KOK, "video", "yeni-seri"); FF = kv.FF; KARE = 25
GIRIS, ARA, BEKLE, SON = 3.0, 0.55, 5.6, 5.0


def sure(f):
    r = subprocess.run([FF, "-hide_banner", "-i", f], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r); return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])


class Saat(kv.Tarayici):
    async def __aenter__(self):
        await super().__aenter__()
        await self.g("Page.navigate", url="http://localhost:8948/kurulum/saat-video.html"); await asyncio.sleep(2.5)
        await self.js("document.fonts.ready.then(()=>Promise.all(['800 40px \"Baloo 2\"','900 40px Nunito','40px \"Noto Color Emoji\"'].map(f=>document.fonts.load(f,'ğşİa🕗🚌')))).then(()=>1)")
        return self


async def yap(t, ad):
    t0 = time.time()
    P = json.load(io.open(os.path.join(KLAS, ad + "-sahne.json"), encoding="utf8"))
    S = json.load(io.open(os.path.join(KLAS, "ses", ad + ".json"), encoding="utf8"))
    mp3 = [os.path.join(KLAS, "ses", "%s-%02d.mp3" % (ad, i)) for i in range(len(S))]
    assert len(P["sahne"]) == len(S), "sahne sayisi %d, ses %d" % (len(P["sahne"]), len(S))
    seg, c = [], GIRIS
    for i, s in enumerate(S):
        d = sure(mp3[i]); seg.append({"bas": round(c, 3), "son": round(c + d, 3), "bekle": s["bekle"]}); c += d + (BEKLE if s["bekle"] else ARA)
    T = {"giris": GIRIS, "seg": seg, "cikis": round(c + 0.4, 3)}; toplam = T["cikis"] + SON
    yazi = json.dumps(P, ensure_ascii=False)
    await t.js("KUR(%s,%s)" % (yazi, json.dumps(T)))
    await t.js(kv.FONT % json.dumps(json.dumps(yazi + "🕗⭐🗣️✅"), ensure_ascii=False))
    d = tempfile.mkdtemp(prefix="saat-kare-")
    try:
        N = int(toplam * KARE)
        for k in range(N):
            await t.js("CIZ(%.3f)" % (k / KARE)); await t.cek(os.path.join(d, "%05d.jpg" % k))
            if k % 500 == 0: print(" ", k, "/", N, flush=True)
        g = []; fl = ""
        for i, f in enumerate(mp3):
            g += ["-i", f]; ms = int(seg[i]["bas"] * 1000); fl += "[%d:a]adelay=%d:all=1[a%d];" % (i + 1, ms, i)
        fl += "".join("[a%d]" % i for i in range(len(mp3))) + "amix=inputs=%d:normalize=0,apad[s]" % len(mp3)
        cikti = os.path.join(KLAS, ad + ".mp4")
        subprocess.check_call([FF, "-y", "-loglevel", "error", "-framerate", str(KARE), "-i", os.path.join(d, "%05d.jpg")] + g +
                              ["-filter_complex", fl, "-map", "0:v", "-map", "[s]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                               "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-t", "%.2f" % toplam, "-movflags", "+faststart", cikti])
    finally: shutil.rmtree(d, ignore_errors=True)
    io.open(os.path.join(KLAS, ad + "-zaman.json"), "w", encoding="utf8").write(json.dumps(T))
    print("%s: %.0f sn video, %.1f MB, %d sn surdu" % (ad, toplam, os.path.getsize(cikti) / 1e6, time.time() - t0), flush=True)


async def ana(adlar):
    async with Saat() as t:
        for a in adlar: await yap(t, a)

if __name__ == "__main__": asyncio.run(ana(sys.argv[1:]))
