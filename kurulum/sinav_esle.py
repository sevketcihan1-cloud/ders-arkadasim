# ÖSYM kitapçıklarındaki "kaçıncı soru hangi konudan" eşlemesini sinavlar.json'a ekler. Soru metni tutulmaz. Çalıştır: python -X utf8 kurulum/sinav_esle.py
import json, os
Y = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/sinav/icerik/sinavlar.json"
# ders kimliği: (ad, kitapçık, ilk soru, {yıl: (PDF sayfası, konular, konu dışı açıklaması)}); "-" konu dışı
E = {
 "ayt-fiz": ("AYT Fizik", "ayt", 1, {
  2026: (39, "newton atis enerji tork potansiyel induksiyon aa cembersel donme bhh dalga atom modern uygulama"),
  2025: (37, "atis ivmeli enerji itme potansiyel manyet aa kepler kepler bhh dalga em atom uygulama"),
  2024: (37, "bagil ivmeli itme basitmak potansiyel manyet aa cembersel kepler bhh dalga atom modern uygulama"),
  2023: (37, "vektor newton ivmeli itme tork manyet potansiyel trafo aa cembersel donme kepler bhh dalga"),
  2022: (38, "vektor newton itme basitmak manyet modern trafo cembersel kepler bhh dalga atom modern uygulama"),
  2021: (37, "elektrik atis enerji tork potansiyel manyet trafo cembersel kepler bhh dalga atom modern uygulama"),
  2020: (36, "bagil newton atis enerji itme newton elektrik induksiyon trafo cembersel itme donme dalga bhh"),
  2019: (37, "bagil atis itme tork potansiyel induksiyon aa cembersel donme bhh em atom modern uygulama"),
  2018: (37, "newton cembersel itme tork elektrik manyet trafo cembersel kepler bhh em atom modern em")}),
 "ayt-kim": ("AYT Kimya", "ayt", 15, {
  2026: (43, "kuantum gaz gaz derisim entalpi hiz asit denge pil hibrit karbon hidrokarbon hidrokarbon"),
  2025: (42, "kuantum gaz derisim entalpi hiz denge kcc pil elektroliz hibrit hibrit hidrokarbon alkol"),
  2024: (41, "kuantum gaz koligatif derisim entalpi hiz denge asit pil elektroliz hibrit hidrokarbon karbonil"),
  2023: (41, "kuantum gaz gaz derisim derisim entalpi hiz denge asit pil pil elektroliz karbon"),
  2022: (42, "kuantum gaz koligatif derisim entalpi hiz denge kcc pil pil karbon karbonil karbonil"),
  2021: (41, "periyot gaz koligatif derisim entalpi asit hiz denge pil elektroliz hibrit alkol hidrokarbon"),
  2020: (40, "kuantum kuantum gaz derisim koligatif entalpi asit hiz denge pil pil pil hidrokarbon"),
  2019: (41, "kuantum gaz gaz koligatif entalpi hiz asit kcc elektroliz elektroliz karbon hidrokarbon hidrokarbon"),
  2018: (42, "periyot - gaz derisim entalpi hiz asit pil pil karbonil karbon karbonil hidrokarbon", "Kimyasal hesaplamalar (TYT konusu)")}),
 "tyt-fen": ("TYT Fen Bilimleri", "tyt", 1, {
  2026: (37, "ozkutle fhareket kaldirma isi estatik fdalga ayna kbilim tatom turler haller mol karisim asitbaz hucre organik hucre bolunme kalitim ekosistem"),
  2025: (36, "kuvvet fhareket kaldirma isi estatik fdalga kirilma kbilim periyodik turler haller mol karisim asitbaz hucre canli sinif bolunme kalitim ekosistem"),
  2024: (37, "ozkutle kuvvet kaldirma isi devre fdalga kirilma kbilim tatom turler haller mol karisim asitbaz hucre organik sinif bolunme kalitim ekosistem"),
  2023: (35, "ozkutle fhareket fenerji isi devre aydinlanma ayna kbilim tatom turler haller mol karisim asitbaz hucre organik sinif bolunme kalitim ekosistem"),
  2022: (38, "ozkutle kuvvet basinc isi estatik fdalga ayna kbilim periyodik turler haller mol karisim asitbaz hucre hucre sinif bolunme kalitim ekosistem"),
  2021: (38, "ozkutle kuvvet basinc isi devre fdalga kirilma kbilim periyodik turler haller mol karisim asitbaz hucre organik sinif bolunme kalitim ekosistem"),
  2020: (36, "fbilim kuvvet kaldirma basinc devre fdalga ayna kbilim periyodik turler haller asitbaz asitbaz karisim hucre organik sinif bolunme kalitim ekosistem"),
  2019: (35, "ozkutle fhareket fenerji isi devre aydinlanma kirilma kbilim tatom turler periyodik asitbaz karisim kgunluk organik hucre sinif bolunme kalitim ekosistem"),
  2018: (34, "fbilim fhareket kaldirma isi estatik aydinlanma kirilma mol periyodik turler haller kgunluk karisim - canli hucre sinif bolunme kalitim ekosistem", "Hidrokarbonlar (bugün AYT konusu)")}),
 "tyt-tur": ("TYT Türkçe", "tyt", 1, {
  2026: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle yapi fiil oge yazim yazim noktalama noktalama anlatim pyapi pyapi pyardim pyardim pyardim pana pana pana pana pana pana pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim sozcuk pana pyardim pyardim pyardim"),
  2025: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle oge fiil yapi yazim yazim noktalama noktalama anlatim pyapi pyapi pyapi pyapi pyardim pyardim pyardim pyapi pyardim pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim sozcuk pyardim pyardim pyardim pyardim"),
  2024: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle oge oge sozcukt yazim yazim noktalama noktalama anlatim pyapi pyapi pana pana pyapi pyardim pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim sozcuk pyardim"),
  2023: (3, "sozcuk sozcuk sozcuk cumle cumle cumle cumle oge fiil sesb yazim yazim noktalama noktalama anlatim pyapi pyapi pyapi pyapi pyardim pyardim pana pyapi pyapi pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim"),
  2022: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle yapi sozcukt oge yazim yazim noktalama noktalama pyapi pyapi pyapi pyapi pyapi pyapi pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pana"),
  2021: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle sesb yapi oge noktalama noktalama yazim yazim pyapi pyapi anlatim pyapi pyapi pana pyardim pyardim pyardim pyardim pyardim pyardim pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim sozcuk pyardim pyardim pyardim pyardim pyardim"),
  2020: (3, "sozcuk sozcuk sozcuk sozcuk cumle cumle cumle oge yapi sozcukt yazim yazim noktalama noktalama anlatim pyapi pyapi pyapi pyapi pyapi pana pyardim pyardim pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyardim sozcuk pyardim pyardim pyardim pyardim pyardim"),
  2019: (3, "sozcuk sozcuk sozcuk cumle cumle cumle sesb yapi yapi fiil oge sozcukt sozcukt fiil yazim yazim noktalama noktalama anlatim pyapi pyapi pyapi pana pyardim pyardim pana pyardim pyardim pyardim pyardim pyardim pyardim pyardim pyapi pyardim pyardim pyardim pyardim sozcuk pyardim"),
  2018: (3, "sozcuk sozcuk sozcuk cumle cumle cumle sesb yapi oge cumle yapi oge fiil sozcuk yazim sozcukt yazim noktalama noktalama anlatim pyapi pyapi pyapi pyardim pyardim pyardim pyardim pana pyardim pana pyardim pyardim pyardim pyapi pyardim pyardim pyardim pyardim pyardim pyardim")}),
 "tyt-sos": ("TYT Sosyal Bilimler", "tyt", 1, {
  2026: (17, "tturk tislam tosmanli tmilli tmilli ciklim cyer cnufus cbolge cafet fgiris fvarlik fahlak fvarlik fvarlik dinanc dbilgi dhz dinanc dyorum fvarlik fdin fbilgi fsiyaset fbilgi"),
  2025: (17, "tturk tislam tdegisim tmilli tmilli ciklim ciklim cnufus cbolge cafet fvarlik fbilgi fahlak fbilimf fbilgi dahlak dahlak dinanc dhz dyorum fgiris fbilgi fahlak fvarlik fahlak"),
  2024: (16, "tturk tislam tdegisim tmilli tinkilap charita ciklim cnufus cbolge cafet fgiris fbilimf fahlak fdin fbilgi dinanc dbilgi dahlak dinanc dhz fgiris fbilgi fvarlik fbilgi fvarlik"),
  2023: (16, "tturk tislam tdegisim tmilli tmilli ciklim cyer cnufus cbolge cafet fgiris fvarlik fahlak fdin fbilgi dhz dinanc dyorum dyorum dahlak fsanat fvarlik fbilgi fahlak fahlak"),
  2022: (17, "tturk tislam tosmanli tmilli tinkilap charita cyer cbolge cekonomi cafet fgiris fbilgi fdin fvarlik fbilgi dinanc dibadet dyorum dinanc dinanc fgiris fdin fbilgi fsiyaset fbilgi"),
  2021: (18, "tturk tislam tosmanli tmilli tmilli charita cyer ciklim cnufus cafet fgiris fsanat fbilgi fsiyaset fahlak dibadet dinanc dyorum dibadet dahlak fbilimf fdin fahlak fvarlik fbilgi"),
  2020: (17, "tturk tislam tdegisim tmilli tmilli ciklim cyer cnufus cbolge cafet fahlak fdin fbilgi fbilgi fahlak dhz dbilgi dahlak dinanc dahlak fgiris fahlak fsiyaset fbilgi fbilimf"),
  2019: (17, "tturk tislam tosmanli tmilli tinkilap charita ciklim cnufus cnufus cafet fgiris fbilgi fahlak fsiyaset fbilimf dinanc dinanc dibadet dahlak dhz fbilgi fvarlik fahlak fsanat fdin"),
  2018: (16, "tturk tislam tosmanli tmilli tinkilap charita cnufus ciklim cyer cafet fgiris fbilgi fvarlik fahlak fbilgi dinanc dibadet dhz dahlak dahlak fgiris fvarlik fsanat fdin fsiyaset")}),
}
def sozel(): # kurulum/sozel_esleme.txt: [(ders, yıl, ilk soru, sayfa, konular)]
    o, d = [], ""
    for s in open(os.path.dirname(os.path.abspath(__file__)) + "/sozel_esleme.txt", encoding="utf8").read().split("\n"):
        if s[:3] in ("ayt", "ydt"): d = s.strip()
        elif s[:2] == "20": b = s.split(); o.append((d, int(b[0]), int(b[1]), int(b[2]), b[3:]))
    return o
SAD = {("ayt-ede", 1): "AYT Türk Dili ve Edebiyatı", ("ayt-tar", 25): "AYT Tarih-1", ("ayt-tar", 1): "AYT Tarih-2", ("ayt-cog", 35): "AYT Coğrafya-1", ("ayt-cog", 12): "AYT Coğrafya-2", ("ayt-fel", 23): "AYT Felsefe Grubu", ("ayt-fel", 41): "AYT Felsefe Grubu (din dersi almayanlar)", ("ayt-din", 35): "AYT Din Kültürü", ("ydt-ing", 1): "YDT İngilizce"}
if __name__ == "__main__":
    V = json.load(open(Y, encoding="utf8"))
    for y in V["yillar"]:
        for d, (ad, kit, ilk, L) in E.items():
            if y["y"] not in L or not os.path.exists(os.path.dirname(Y) + f"/{d}.json"): continue
            s, k, *dis = L[y["y"]]; k = ["" if a == "-" else a for a in k.split()]; assert len(k) == {"ayt-fiz": 14, "tyt-fen": 20, "tyt-tur": 40, "tyt-sos": 25}.get(d, 13), (d, y["y"], len(k))
            t = {"ad": ad, "kitap": kit, "sayfa": s, "ders": d, "ilk": ilk, "konu": k, **({"dis": dis[0]} if dis else {})}
            y["testler"] = [a for a in y.get("testler") or [] if a["ders"] != d] + [t]
            sira = ["tyt-tur", "tyt-sos", "tyt-mat", "tyt-fen", "ayt-mat", "ayt-fiz", "ayt-kim", "ayt-biy"]; y["testler"].sort(key=lambda a: sira.index(a["ders"]) if a["ders"] in sira else 9)
    for y in V["yillar"]: # Tarih, Coğrafya ve Felsefe Grubu aynı yılda iki ayrı testte yer alır
        L = [x for x in sozel() if x[1] == y["y"] and os.path.exists(os.path.dirname(Y) + f"/{x[0]}.json")]; D = {x[0] for x in L}
        y["testler"] = [a for a in y["testler"] if a["ders"] not in D] + [{"ad": SAD[d, ilk], "kitap": d[:3], "sayfa": s, "ders": d, "ilk": ilk, "konu": k} for d, _, ilk, s, k in L]
    open(Y, "w", encoding="utf8", newline="\n").write('{"yillar":[\n' + ",\n".join(json.dumps(y, ensure_ascii=False, separators=(",", ":")) for y in V["yillar"]) + "\n]}\n")
