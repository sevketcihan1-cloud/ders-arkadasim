# -*- coding: utf-8 -*-
"""eysaneliz.com tanitim videosu: video/yeni-seri/tanitim/site.json -> ses + video + kapak (seri.py araclariyla)."""
import asyncio, io, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import seri, konu_video as kv
seri.METIN = os.path.join(seri.KLAS, "tanitim")
seri.ust_yazi = lambda K: "Ders Arkadaşım"
K = {"sinif": 0, "ders": "matematik", "ad": "eysaneliz.com"}
seri.konu_bilgi = lambda: {"site": K}

async def video():
    vid = seri.oku("site")["videolar"][0]
    async with seri.Adim() as t: await seri.video_yap(t, "site", 1, vid, K)
    async with kv.Tarayici() as t:
        P = {"ders": "matematik", "ust": "Ders Arkadaşım", "kisaUst": "Ders Arkadaşım", "ad": vid["ad"], "not": "3. ve 4. sınıf · ücretsiz",
             "simge": vid["simge"], "ufak": "", "sahneler": [], "adet": 0}
        await t.boy(1280, 720); await t.js("KUCUK(%s)" % json.dumps(P, ensure_ascii=False))
        await t.js(kv.FONT % json.dumps(json.dumps(P, ensure_ascii=False), ensure_ascii=False))
        await t.cek(os.path.join(seri.CIKTI, "site-y1.png"), png=True)

if __name__ == "__main__":
    seri.ses(["site"]); asyncio.run(video())
