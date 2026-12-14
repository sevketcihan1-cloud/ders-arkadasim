# -*- coding: utf-8 -*-
"""Hareketli anlatimi YouTube icin MP4'e cevirir (1920x1080, 25 kare/sn, sesli).
Chrome'u pencere acmadan calistirir, kurulum/video.html sayfasini kare kare ceker, sahne seslerini yerine oturtur.
Site yerelde aciliyor olmali (http://localhost:8948). Cikti: video/<konu-id>.mp4 (depoya girmez).
Kullanim: python -X utf8 kurulum/video_uret.py 3mat-01 [baska idler]
"""
import asyncio, base64, json, os, subprocess, sys, tempfile, time, urllib.request
import websockets, imageio_ffmpeg

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIKTI = os.path.join(KOK, "video")
SES = os.path.join(KOK, "ders", "anlatim", "ses")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
KARE = 25
ADRES = "http://localhost:8948/kurulum/video.html?id="
PORT = 9333


async def cek(kid):
    profil = tempfile.mkdtemp(prefix="video-chrome-")
    chrome = subprocess.Popen([CHROME, "--headless=new", "--remote-debugging-port=%d" % PORT, "--user-data-dir=" + profil,
                               "--window-size=1920,1080", "--hide-scrollbars", "--mute-audio", "--no-first-run", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            try:
                hedefler = json.loads(urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=2).read()); break
            except Exception:
                time.sleep(0.5)
        ws_adres = [h for h in hedefler if h["type"] == "page"][0]["webSocketDebuggerUrl"]
        async with websockets.connect(ws_adres, max_size=None) as ws:
            no = [0]; bekleyen = {}

            async def gonder(yontem, **par):
                no[0] += 1; n = no[0]
                await ws.send(json.dumps({"id": n, "method": yontem, "params": par}))
                while True:
                    m = json.loads(await ws.recv())
                    if m.get("id") == n:
                        if "error" in m: raise RuntimeError(m["error"])
                        return m.get("result", {})
                    if "method" in m: bekleyen[m["method"]] = m

            async def olay_bekle(ad):
                if ad in bekleyen: return bekleyen.pop(ad)
                while True:
                    m = json.loads(await ws.recv())
                    if m.get("method") == ad: return m
            await gonder("Page.enable"); await gonder("Emulation.setDeviceMetricsOverride", width=1920, height=1080, deviceScaleFactor=1, mobile=False)
            await gonder("Page.navigate", url=ADRES + kid)
            await olay_bekle("Page.loadEventFired")
            await gonder("Runtime.evaluate", expression="document.fonts.ready.then(()=>1)", awaitPromise=True)
            await asyncio.sleep(1.5)
            await gonder("Runtime.evaluate", expression="BASLA()")
            sessiz = os.path.join(profil, "sessiz.mp4")
            ff = subprocess.Popen([FFMPEG, "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(KARE), "-c:v", "mjpeg", "-i", "-",
                                   "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", sessiz], stdin=subprocess.PIPE)
            olaylar, k = [], 0
            sinir = int(os.environ.get("VIDEO_KARE_SINIR", KARE * 400)); t1 = time.time()
            while k < sinir:
                r = await asyncio.wait_for(gonder("Runtime.evaluate", expression="ILERLE(%s)" % (1000.0 / KARE), returnByValue=True), 30)
                yeni, bitti = json.loads(r["result"]["value"])
                for ad in yeni: olaylar.append((k / KARE, ad))
                g = await asyncio.wait_for(gonder("Page.captureScreenshot", format="jpeg", quality=93), 30)
                ff.stdin.write(base64.b64decode(g["data"])); k += 1
                if k % 50 == 0: print("  %d sn cekildi (%.0f sn surdu)" % (k // KARE, time.time() - t1), flush=True)
                if bitti: break
            ff.stdin.close(); ff.wait()
        return sessiz, olaylar, k / KARE
    finally:
        chrome.terminate()


def birlestir(kid, sessiz, olaylar, sure):
    os.makedirs(CIKTI, exist_ok=True)
    cikti = os.path.join(CIKTI, kid + ".mp4")
    komut = [FFMPEG, "-y", "-loglevel", "error", "-i", sessiz]
    suz = []
    for i, (t, ad) in enumerate(olaylar):
        komut += ["-i", os.path.join(SES, ad + ".mp3")]
        suz.append("[%d:a]adelay=%d:all=1[a%d]" % (i + 1, int(t * 1000), i))
    suz.append("".join("[a%d]" % i for i in range(len(olaylar))) + "amix=inputs=%d:normalize=0,apad[a]" % len(olaylar))
    komut += ["-filter_complex", ";".join(suz), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", "%.2f" % sure, "-movflags", "+faststart", cikti]
    subprocess.check_call(komut)
    return cikti


if __name__ == "__main__":
    for kid in sys.argv[1:]:
        t0 = time.time()
        sessiz, olaylar, sure = asyncio.run(cek(kid))
        c = birlestir(kid, sessiz, olaylar, sure)
        print("%s: %.0f sn video, %d ses, %.1f MB, %d sn surdu -> %s" % (kid, sure, len(olaylar), os.path.getsize(c) / 1e6, time.time() - t0, c), flush=True)
