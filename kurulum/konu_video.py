# -*- coding: utf-8 -*-
"""Hazir konu seslerinden (ders/ses) YouTube videosu yapar: ses ilerledikce satirlar ekrana gelir.
Ek ses ucreti yoktur. Site yerelde acik olmali (http://localhost:8948).
python -X utf8 kurulum/konu_video.py [--yeniden] [--kapak] 3mat-02 ...   /  hepsi   Cikti: video/konu/<id>.mp4 + .png"""
import asyncio, base64, glob, io, json, os, re, shutil, subprocess, sys, tempfile, time, urllib.request
import websockets, imageio_ffmpeg
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_metin import js_oku, konu_metni
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIKTI = os.path.join(KOK, "video", "konu"); FF = imageio_ffmpeg.get_ffmpeg_exe()
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
PORT = int(os.environ.get("VIDEO_PORT", 9341)); KARE = 25; GECIS = 8; ON = 0.8; SONSN = 5.0
DERS = {"matematik": "Matematik", "turkce": "Türkçe", "fen": "Fen Bilimleri", "hayat": "Hayat Bilgisi", "sosyal": "Sosyal Bilgiler", "insanhaklari": "İnsan Hakları ve Demokrasi", "trafik": "Trafik Güvenliği", "din": "Din Kültürü ve Ahlak Bilgisi"}

FONT = "(async()=>{const m=%s;await Promise.all(['40px \"Noto Color Emoji\"','800 40px \"Baloo 2\"','700 40px Nunito','800 40px Nunito','900 40px Nunito'].map(f=>document.fonts.load(f,m)));await document.fonts.ready;return 1})()"

def konular():
    l = []
    for f in sorted(glob.glob(os.path.join(KOK, "ders", "data", "[34]-*.js"))):
        d = js_oku(f)
        for u in d["uniteler"]:
            for k in u["konular"]: l.append(dict(k, sinif=int(d["sinif"]), ders=d["ders"], unite=u["ad"]))
    return l

def cumleler(m):
    p = re.split(r"(?<=[.!?…])(?<!Hz\.)(?<!Dr\.)(?<!T\.C\.)(?<!\b\d\.)(?<!\d\d\.)(?:(?<=[.!?…])|(?<=[’”'\"*]))\s+(?=[A-ZÇĞİÖŞÜ‘“\"*\d])", m)
    out = []
    for x in p:
        if out and (out[-1].count("**") % 2 or out[-1].count("‘") > len(re.findall(r"’(?![a-zçğıöşü])", out[-1])) and len(out[-1]) < 160): out[-1] += " " + x
        else: out.append(x)
    return out

def okunur(b):
    m = konu_metni({"ad": "x", "anlatim": [b]}).split("\n\n")
    return m[1] if len(m) > 1 else ""

def sahnele(k):
    """sahneler + her konusma parcasinin (agirlik, paragraf basi mi) listesi"""
    sah, par, bekle, res0 = [], [(len(konu_metni({"ad": k["ad"], "anlatim": []})), True)], None, []
    for b in k["anlatim"]:
        t = b["t"]
        if t == "resim":
            r = {"r": b["r"], "alt": b.get("alt", "")}
            if sah and not bekle and not sah[-1]["resim"]: sah[-1]["resim"].append(r)
            else: res0.append(r)
            continue
        if t == "baslik":
            if bekle: sah.append({"tur": "p", "ilk": len(par), "parca": [], "baslik": bekle, "resim": res0}); par.append((len(okunur({"t": "baslik", "m": bekle})), True)); res0 = []
            bekle = b["m"]; continue
        s = {"tur": t, "ilk": len(par), "resim": res0[:1]}; res0 = res0[1:]
        if bekle: s["baslik"] = bekle; par.append((len(okunur({"t": "baslik", "m": bekle})), True)); bekle = None
        if t == "liste": s["parca"] = b["m"]; ag = [len(okunur({"t": "liste", "m": [x]})) for x in b["m"]]
        elif t == "tablo":
            s["parca"] = b["sat"]; s["bas"] = b["bas"]; ag = [len(okunur({"t": "tablo", "bas": b["bas"], "sat": [x]})) for x in b["sat"]]
        else:
            m = b["m"]
            if t == "ipucu": m = re.sub(r"^\**Unutma\**\s*[:!]\**\s*", "", m)
            if t == "p" and m.count(" / ") >= 2: s["siir"] = 1; s["parca"] = [x.strip() for x in re.split(r"\s+//?\s+", m)]; ay = re.findall(r"\s(//?)\s", m); s["kita"] = [i + 1 for i, x in enumerate(ay) if x == "//"]
            else: s["parca"] = cumleler(m)
            ag = [len(okunur({"t": "p", "m": x})) for x in s["parca"]]
            if t == "ornek": ag[0] += 12
            if t == "ipucu": ag[0] += 9
        for i, a in enumerate(ag): par.append((max(a, 3), i == 0))
        sah.append(s)
    if bekle: sah.append({"tur": "p", "ilk": len(par), "parca": [], "baslik": bekle, "resim": res0}); par.append((len(bekle), True)); res0 = []
    if res0 and sah: sah[-1]["resim"] += res0[:1] if not sah[-1]["resim"] else []
    return sah, par

def sure_ve_sus(mp3):
    r = subprocess.run([FF, "-hide_banner", "-i", mp3, "-af", "silencedetect=noise=-36dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r); T = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
    a = [float(x) for x in re.findall(r"silence_start: ([-\d.]+)", r)]; b = [float(x) for x in re.findall(r"silence_end: ([-\d.]+)", r)]
    return T, [(x, y) for x, y in zip(a, b) if x > 0.2 and y < T - 0.2]

def hizala(par, T, sus):
    """Parca baslangiclarini sessizliklere oturtur (dinamik programlama)."""
    n = len(par); top = float(sum(a for a, _ in par)); bek = [a / top * T for a, _ in par]
    aday = [(0.0, 9)] + [(y, y - x) for x, y in sus]; M = len(aday)
    if M < n: # yeterli sessizlik yok: orantili
        t, o = 0, []
        for b in bek: o.append(t); t += b
        return o, 99
    INF = 1e18; D = [[INF] * M for _ in range(n)]; G = [[0] * M for _ in range(n)]; D[0][0] = 0
    def odul(i, j): return min(aday[j][1], 1.1) * (9 if par[i][1] else 5)
    def ceza(d, b): return (d - b) ** 2 / (0.25 * b + 0.25)
    for i in range(1, n):
        for j in range(i, M):
            en, g = INF, 0
            for q in range(i - 1, j):
                if D[i-1][q] >= INF: continue
                c = D[i-1][q] + ceza(aday[j][0] - aday[q][0], bek[i-1])
                if c < en: en, g = c, q
            D[i][j] = en - odul(i, j) if en < INF else INF; G[i][j] = g
    j = min(range(M), key=lambda x: D[n-1][x] + ceza(T - aday[x][0], bek[n-1]) if D[n-1][x] < INF else INF)
    yol = [j]
    for i in range(n - 1, 0, -1): j = G[i][j]; yol.append(j)
    t = [aday[x][0] for x in reversed(yol)]
    son = t + [T]; sapma = max(abs((son[i+1] - son[i]) / bek[i] - 1) for i in range(n) if bek[i] > 3)
    return t, round(sapma, 2)

def cizim_js():
    s = io.open(os.path.join(KOK, "ders", "index.html"), encoding="utf8").read()
    a = s.index("/* ---------- resimler"); b = s.index("/* ---------- ekranlar")
    return "\n".join(re.findall(r"^function (?:kac|metin)\(.*$", s, re.M)) + "\n" + s[a:b]

class Tarayici:
    async def __aenter__(self):
        self.p = tempfile.mkdtemp(prefix="konu-chrome-")
        self.c = subprocess.Popen([CHROME, "--headless=new", "--remote-debugging-port=%d" % PORT, "--user-data-dir=" + self.p, "--window-size=1920,1080", "--hide-scrollbars", "--no-first-run", "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(60):
            try: h = json.loads(urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT, timeout=2).read()); break
            except Exception: time.sleep(0.5)
        self.ws = await websockets.connect([x for x in h if x["type"] == "page"][0]["webSocketDebuggerUrl"], max_size=None); self.n = 0
        await self.g("Page.enable"); await self.boy(1920, 1080)
        await self.g("Page.navigate", url="http://localhost:8948/kurulum/konu-video.html"); await asyncio.sleep(2.5)
        await self.js("document.fonts.ready.then(()=>Promise.all(['800 40px \"Baloo 2\"','700 40px Nunito','900 40px Nunito'].map(f=>document.fonts.load(f,'ğşİa')))).then(()=>1)")
        await self.js(cizim_js() + "\n;1"); return self
    async def __aexit__(self, *a):
        await self.ws.close(); self.c.terminate(); self.c.wait(); shutil.rmtree(self.p, ignore_errors=True)
    async def g(self, y, **p):
        self.n += 1; await self.ws.send(json.dumps({"id": self.n, "method": y, "params": p}))
        while True:
            m = json.loads(await asyncio.wait_for(self.ws.recv(), 40))
            if m.get("id") == self.n:
                if "error" in m: raise RuntimeError(m["error"])
                return m.get("result", {})
    async def js(self, k):
        r = await self.g("Runtime.evaluate", expression=k, awaitPromise=True, returnByValue=True)
        if "exceptionDetails" in r: raise RuntimeError(json.dumps(r["exceptionDetails"])[:600])
        return r["result"].get("value")
    async def boy(self, w, h): await self.g("Emulation.setDeviceMetricsOverride", width=w, height=h, deviceScaleFactor=1, mobile=False)
    async def cek(self, yol, png=False, w=1920, h=1080):
        r = await self.g("Page.captureScreenshot", **({"format": "png"} if png else {"format": "jpeg", "quality": 94})); open(yol, "wb").write(base64.b64decode(r["data"]))

# Kapakta cocuga uygun durmayan konu simgeleri (sitedeki simge degismez)
SIMGE_DEGIS = {"3tur-09": "🤝"}

def paket(k):
    sah, par = sahnele(k); ust = "%d. Sınıf %s" % (k["sinif"], DERS[k["ders"]])
    em = [b["r"]["m"] for b in k["anlatim"] if b["t"] == "resim" and b["r"].get("tur") == "emoji"]
    em = [e for x in em for e in x.split() if not re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü0-9=?+×÷−➕➖➗✖❓➡→]", e) and e != k["simge"]]
    uf = []
    for e in em:
        e = re.match(r"(?:[\U0001F1E6-\U0001F1FF]{2}|[^\W_]?[\u2000-\U0001FAFF]\uFE0F?[\U0001F3FB-\U0001F3FF]?(?:\u200d[\u2000-\U0001FAFF]\uFE0F?[\U0001F3FB-\U0001F3FF]?)*)", e)
        e = e[0] if e and e[0] not in "•–—−=…" and e[0] != k["simge"] else ""
        if not e: continue
        if e not in uf: uf.append(e)
    return {"id": k["id"], "ad": k["ad"], "simge": SIMGE_DEGIS.get(k["id"], k["simge"]), "ders": k["ders"], "ust": ust, "kisaUst": ust, "not": "Sesli ve resimli anlatım", "ufak": " ".join(uf[:3]), "sahneler": sah, "adet": len(par)}, par

async def yap(t, k):
    t0 = time.time(); P, par = paket(k); mp3 = os.path.join(KOK, "ders", "ses", k["id"] + ".mp3")
    T, sus = sure_ve_sus(mp3); bas, sapma = hizala(par, T, sus)
    an = [0.0] + [ON + x - 0.12 for x in bas[1:]] + [ON + T + 0.6]; toplam = an[-1] + SONSN
    d = tempfile.mkdtemp(prefix="konu-kare-"); liste = []; enkucuk = 99
    try:
        await t.boy(1920, 1080); await t.js("KUR(%s)" % json.dumps(P, ensure_ascii=False)); await t.js(FONT % json.dumps(json.dumps(P, ensure_ascii=False) + "✏️💡⭐", ensure_ascii=False))
        for n in range(len(par) + 1):
            s = round(an[n] * KARE); e = round((an[n+1] if n < len(par) else toplam) * KARE); g = min(GECIS, e - s)
            for j in range(g):
                f = os.path.join(d, "%03d_%d.jpg" % (n, j)); await t.js("DURUM(%d,%.4f)" % (n, (j + 1) / g)); await t.cek(f)
                liste.append((f, 1 if j < g - 1 else e - s - g + 1))
        enkucuk = await t.js("Math.min.apply(null,K.sahneler.map(function(s){return s.f||99}))")
        with io.open(os.path.join(d, "l.txt"), "w", encoding="utf8") as o:
            for f, a in liste: o.write("file '%s'\nduration %.4f\n" % (f.replace("\\", "/"), a / KARE))
            o.write("file '%s'\n" % liste[-1][0].replace("\\", "/"))
        kalem = os.path.join(KOK, "video", "konu", "_kalem.png"); c = os.path.join(CIKTI, k["id"] + ".mp4"); tmp = c + ".yarim.mp4"; B = an[1]; S = an[-1]
        suz = "[0:v]fps=%d,format=yuv420p[a];[a][1:v]overlay=x='90+1620*min(t/%.2f,1)':y='952-10*abs(sin(t*5))':eval=frame:enable='between(t,%.2f,%.2f)',trim=duration=%.2f[v];[2:a]adelay=%d:all=1,apad[s]" % (KARE, S, B + .3, S, toplam, int(ON * 1000))
        subprocess.check_call([FF, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", os.path.join(d, "l.txt"), "-loop", "1", "-i", kalem, "-i", mp3, "-filter_complex", suz, "-map", "[v]", "-map", "[s]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", str(KARE), "-c:a", "aac", "-b:a", "160k", "-t", "%.2f" % toplam, "-movflags", "+faststart", tmp])
        os.replace(tmp, c)
    finally: shutil.rmtree(d, ignore_errors=True)
    print("%s: %.0f sn video, %d parca, sapma %s, en kucuk yazi %s, %.1f MB, %d sn surdu" % (k["id"], toplam, len(par), sapma, enkucuk, os.path.getsize(c) / 1e6, time.time() - t0), flush=True)
    return {"id": k["id"], "an": [round(x, 2) for x in an], "sapma": sapma, "yazi": enkucuk, "sure": round(toplam, 1)}

async def kapak(t, k):
    P, _ = paket(k); await t.boy(1280, 720); await t.js("KUCUK(%s)" % json.dumps(P, ensure_ascii=False)); await t.js(FONT % json.dumps(json.dumps(P, ensure_ascii=False), ensure_ascii=False)); await t.cek(os.path.join(CIKTI, k["id"] + ".png"), png=True)

async def ana(arg):
    os.makedirs(CIKTI, exist_ok=True); yeniden = "--yeniden" in arg; yk = "--kapak" in arg; ids = [a for a in arg if not a.startswith("--")]
    hareketli = {"3mat-01", "3mat-04", "3mat-05", "3mat-11", "3mat-12", "4mat-08", "4mat-12", "4mat-14", "4mat-15", "4fen-04", "4fen-11", "4fen-18"}
    L = [k for k in konular() if (k["id"] in ids) or ("hepsi" in ids and k["id"] not in hareketli)]
    p = [a for a in arg if a.startswith("--bol=")]
    if p: i, n = map(int, p[0][6:].split("/")); L = L[i::n]
    if not yk:
        async with Tarayici() as t:
            for k in L:
                if not yeniden and os.path.exists(os.path.join(CIKTI, k["id"] + ".mp4")): continue
                try:
                    r = await yap(t, k); io.open(os.path.join(CIKTI, k["id"] + ".json"), "w", encoding="utf8").write(json.dumps(r))
                except Exception as e: print("HATA", k["id"], repr(e)[:500], flush=True)
    else:
        async with Tarayici() as t:
            for k in L: await kapak(t, k)
if __name__ == "__main__": asyncio.run(ana(sys.argv[1:]))
