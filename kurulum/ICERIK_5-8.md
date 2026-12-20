# 5-8. sınıf konu dosyası kuralları

Her konu tek dosya: `icerik/<id>.json` (UTF-8, düz JSON). Yalnız sana verilen konuları yaz, başka dosyaya dokunma.

```json
{
  "id": "5mat-01", "ad": "Çok Basamaklı Sayılar", "simge": "🔢", "ozet": "Tek cümle.",
  "anlatim":  [ bloklar ],
  "yollar":   [ {"tur":"model", ...}, {"tur":"gunluk", ...}, {"tur":"ulke", ...} ],
  "derin":    [ "paragraf", ... ],
  "ornekler": [ {"soru":"", "adimlar":["",""], "sonuc":""} ],
  "hatalar":  [ {"yanlis":"", "dogru":""} ],
  "sorular":  [ 48 soru (8. sınıfta 60) ]
}
```

## Dil
Öğrenciye "sen" diye seslen, sıcak ve açık yaz. 5. sınıf 10-11 yaş: kısa cümle, yeni kavram **kalın** ve ilk geçtiği yerde tanımlı. Bebek dili kullanma. Adlar çeşitli olsun (Elif, Kerem, Nehir, Baran, Azra, Umut...). İçerik gündelik siyasete, markaya, korkutucu ayrıntıya girmez. Kız-erkek, şehir-köy dengeli olsun.

## Özgünlük
Metin, soru, okuma parçası, şiir tamamen senin. Ders kitabından, MEB sorularından, sitelerden, yazarlardan alıntı ya da uyarlama yok. (Atasözü, deyim, İstiklal Marşı'nın adı, Kur'an'dan kısa meal gibi ortak bilgiler serbest; meal verirken sure adını yaz, kelimesi kelimesine emin değilsen "anlamca" de.)

## Bölümler
- `anlatim`: 8-14 blok, en az 2 resim, en az 1 örnek, 1 ipucu. Konunun düz, tam anlatımı.
- `yollar`: aynı konunun üç başka anlatımı. Her biri gerçekten farklı bir düşünme yolu, anlatımın tekrarı değil. Her biri `{"tur", "ad", "bloklar":[3-6 blok], "soru":{"s","sec":[3 şık, doğrusu İLK],"a"}}`.
  1. `model`: çizimle, şemayla, elle yapılan modelle. En az 1 resim bloğu.
  2. `gunluk`: gerçek bir durum ya da hikâye içinde (pazar, maç, mutfak, yol, oyun).
  3. `ulke`: eşleştirme dosyasındaki satır. Ülke adı ancak kaynağın söylediği kadar anılır:
     - Satırda `[içerik]` yazıyorsa kaynak yalnız konunun o ülkede işlendiğini söyler. "İngiltere'de de bu konu işlenir" diyebilirsin; "İngiltere'de böyle öğretilir" DEME. Yöntemi "şöyle bir yol deneyelim" diye anlat.
     - Yöntemin kaynağı açıksa "Japonya'nın programında bu, şerit çizerek anlatılır" gibi yaz. Sınıf düzeyi satırda nasılsa öyle.
     - "Genel yöntem" yazıyorsa ülke adı yok; `ad` alanı da ülke söylemez. "Singapur çubuk modeli" deme.
- `derin`: 3-5 paragraf, her biri 120-600 harf. "Neden böyle?" sorusunu açar, ileri bağlantı kurar.
- `ornekler`: 3-5 çözümlü örnek, 2-6 adım, kolaydan zora; sonuncusu beceri sorusu düzeyinde.
- `hatalar`: 3-4 gerçek yanılgı ve doğrusu.

## Bloklar
`{"t":"p","m":""}` `{"t":"baslik","m":""}` `{"t":"liste","m":["",""]}` `{"t":"ornek","m":""}` `{"t":"ipucu","m":""}` `{"t":"tablo","bas":["",""],"sat":[["",""]]}` (en çok 4 sütun) `{"t":"resim","r":{...},"alt":"açıklama"}`
Yalnız `**kalın**`; HTML yok. Metinde çift tırnak yerine “ ” ya da ‘ ’ kullan. Soru metninde satır başı için `\n`.

## Resimler (program çizer, başka tür yok)
- `{"tur":"emoji","m":"🍎🍎 ➕ 🍎"}` (2020 ve sonrası yeni emojiler eski bilgisayarda boş kutu çıkar, denetçi kabul etmez)
- `{"tur":"kesir","pay":3,"payda":8,"sekil":"cubuk"}` ya da `"daire"` (payda ≤ 12, pay ≤ payda)
- `{"tur":"dogru","bas":0,"son":1,"adim":0.1,"isaret":[0.4]}` sayı doğrusu, en çok 12 aralık
- `{"tur":"basamak","sayi":48306125}` basamak tablosu (en çok 9 basamak)
- `{"tur":"yuzluk","n":35}` 100 karelik tabloda n kare boyalı
- `{"tur":"cubukmodel","satir":[{"ad":"Elif","parca":[{"m":"24","oran":2,"dolu":true},{"m":"?","oran":1}]}],"toplam":"36"}` çubuk modeli: 1-3 satır, satırda en çok 10 parça, `oran` genişlik, `toplam` isteğe bağlı
- `{"tur":"kareli","en":6,"boy":4,"boyali":10}` birim kareler (en ≤ 12, boy ≤ 10; `boyali` yoksa hepsi boyalı)
- `{"tur":"olculu","ad":"dikdortgen","en":"8 cm","boy":"5 cm"}` ölçüsü yazılı dikdörtgen ya da kare (bilinmeyene "?")
- `{"tur":"sekil","ad":"besgen"}` kare, dikdortgen, ucgen (eşkenar), daire, besgen, altigen, kup, dikdortgenprizma, silindir, koni, kure; `"simetri":true` dikey simetri çizgisi ekler
- `{"tur":"geo","k":[["A",0,0],["B",8,0],["C",10,5],["D",2,5]],"kenar":["8 cm","","",""],"aci":["70°","","",""],"yuk":[3,2,"5 cm"],"kos":true}` ölçekli üçgen, yamuk, paralelkenar, eşkenar dörtgen... `k` köşeler (ad, x, y; y yukarı; tabanı y=0 yap). `kenar[i]` i. köşeden sonrakine giden kenarın yazısı, `aci[i]` iç açı yazısı, `yuk` [köşe no (0'dan), dikme ayağının x'i, yazı] kesikli yükseklik (ayak tabanın dışındaysa uzantı çizilir), `kos` köşegenler ve O. Boş yazı "" olur. Köşe koordinatları yazdığın açı ve uzunluklarla **tutarlı** olmalı.
- `{"tur":"kesen","derece":60,"ust":["60°","","",""],"alt":["?","","",""]}` paralel d ve k doğruları ile kesen (40-140). Açı yazıları sırası: sağ üst, sol üst, sol alt, sağ alt. Sağ üst açı `derece` kadardır.
- `{"tur":"aci","derece":65}` (10-170), `{"tur":"dogrular","durum":"paralel"}` / `"dik"` / `"kesisen"` + `"derece":60` (dar açıyı yazar)
- `{"tur":"cember","goster":"yaricap","m":"5 cm"}` yaricap, cap, kiris, merkez
- `{"tur":"simetri","en":10,"boy":8,"k":[["A",1,2],["B",4,2],["C",3,6]],"k2":[["A'",9,2],["B'",6,2],["C'",7,6]],"eksen":[5,0,5,8]}` kareli kâğıtta şekil, simetri doğrusu (kesikli; isteğe bağlı) ve yansıması (`k2` isteğe bağlı). y yukarı. 1 köşe = nokta, 2 = doğru parçası. Yansımayı hesapla, göz kararı yazma.
- `{"tur":"kupler","kat":[[2,1],[1,0]]}` eş küplerden yapı. İlk sıra ARKA sıra; sayılar soldan sağa üst üste küp sayısı (≤4). ÖN yönü okla gösterilir (öndeki yüz açık renk, sağ yüz koyu). Arkada kalan küp görünmeyebilir, soruda gizli küp bırakma ya da kat sayılarını yaz.
- `{"tur":"izgara","satir":["010","111"]}` görünüm ya da açınım: 0 boş, başka karakter dolu kare; `"yazi":true` karakterleri de yazar (kat sayılı üst görünüm için)
- `{"tur":"kutu","en":5,"boy":3,"yuk":4,"yazi":["5 cm","3 cm","4 cm"],"kup":true}` prizma (boy = derinlik); `kup` birim küpleri çizer (kenarlar ≤ 8). `{"tur":"acinim","en":5,"boy":3,"yuk":4,"yazi":["5 cm","3 cm","4 cm"]}` açınımı
- `{"tur":"dilim","derece":90,"m":"6 cm","yazi":"90°"}` daire dilimi (360 = tam daire)
- `{"tur":"esitsizlik","bas":-3,"son":5,"uc":2,"yon":"sag","dolu":false}` x > 2 gösterimi (`dolu` true: ≥ ya da ≤)
- `{"tur":"terazi","sol":"2x + 3","sag":"11"}` dengede terazi
- `geo` için ek çizgi: `"ek":[[0,0,5,3,"V"]]` [x1,y1,x2,y2,yazı] (kenarortay, açıortay). Eşit parça ve açı olduğunu metinde de yaz.
- `{"tur":"kirilma","gel":50,"kir":35,"ust":"Hava","alt":"Su","yazi":["50°","?"]}` kırılma; açılar normalle ölçülür. Işın üstten alta gider.
- `{"tur":"mercek","ad":"ince"}` / `"kalin"` merceğe gelen paralel ışınlar (`"adsiz":true` Odak yerine ?)
- `{"tur":"atom","p":11,"n":12,"kat":[2,8,1]}` katmanlı atom (`n` isteğe bağlı, `"gizli":true` proton yerine ?)
- `{"tur":"molekul","at":[["O",1,1],["H",0,0],["H",2,0]],"bag":[[0,1],[0,2]]}` tanecik modeli; birden çok molekül de çizilir (x 0-9, y 0-6, y aşağı; atomlar arası en az 1,3 birim). Semboller: H O C N S Cl Fe Cu Na He Ne. `"adsiz":true` sembolleri gizler.
- `{"tur":"periyodik","isaret":["Na"],"gizli":{"O":"?"}}` ilk 18 element; işaretliler sarı, `gizli` sembolün yerine yazı koyar
- `{"tur":"yukler","cisim":[["Balon",2,5],["Yün",5,2]]}` cisimlerin + ve − yükleri (en çok 3 cisim, yük ≤ 6)
- `{"tur":"cizgi","baslik":"Sıcaklık (°C)","veri":[["09.00",8],["12.00",14],["15.00",15]]}` çizgi grafiği (3-8 nokta, zamanla değişim için)
- `{"tur":"grafik","baslik":"","veri":[["Elma",5]]}` sütun grafiği, `{"tur":"pasta",...}` daire grafiği (2-6 dilim, değerleri yazar)
- `{"tur":"kuvvet","cisim":"Kutu","sol":[["4 N",4]],"sag":[["6 N",6],["3 N",3]],"yukari":[["10 N",10]],"asagi":[["10 N",10]]}` cisimden çıkan, boyu büyüklüğüyle orantılı kuvvet okları (yönler isteğe bağlı; yanlarda en çok 3, dikeyde 1 ok). Emoji ok yerine bunu kullan.
- `{"tur":"tutulma","ad":"gunes"}` / `"ay"`; soruda adları gizlemek için `"adsiz":true`
- `{"tur":"yansima","aci":40,"gel":"40°","yan":"?","yuzey":""}` düz aynada yansıma (aci = gelme açısı, 15-75; yazılar isteğe bağlı; `"ad":["1","2","3"]` gelen, yansıyan, normal yazılarının yerine geçer)
- `{"tur":"ayna","ad":"cukur"}` / `"tumsek"` / `"duz"` aynaya gelen paralel ışınlar; `{"tur":"prizma"}` beyaz ışığın renklere ayrılması
- `{"tur":"akis","adim":["",""]}` oklu adımlar (2-6, her biri ≤ 60 harf)
- `{"tur":"sema","adim":[{"s":"uc","m":"Başla"},{"s":"karar","m":"Yağmur var mı?","hayir":"Şapka al"},{"s":"islem","m":"Şemsiye al"}]}` gerçek şekilleriyle akış şeması (1-7 adım, m ≤ 44 harf). s: `uc` elips, `veri` paralelkenar, `islem` dikdörtgen, `karar` baklava. Kararda Evet aşağı, Hayır sağdaki kutuya (`hayir` ≤ 34 harf) gider.
- `{"tur":"zaman","olay":[["MÖ 3200","Yazı bulundu"]]}` zaman çizelgesi (2-6)
- `{"tur":"venn","a":"Kütle","b":"Ağırlık","ayriA":["kg"],"ayriB":["newton"],"ortak":["ölçülür"]}` (her liste ≤ 3, her yazı ≤ 20 harf)
- `{"tur":"devre","pil":1,"ampul":2,"anahtar":true}` sembollerle basit devre (tek hat; `anahtar` true = kapalı, ampuller yanar)
- `{"tur":"ay","evre":"ilkdordun"}` yeniay, hilal-buyuyen, ilkdordun, siskin-buyuyen, dolunay, siskin-kuculen, sondordun, hilal-kuculen (Türkiye'den görünüş: ilk dördünde sağ yarı aydınlık)
- `{"tur":"dinamometre","deger":3,"son":5}` newton; `{"tur":"hucre","ad":"bitki"}` / `"hayvan"` kısımları yazılı hücre; `{"tur":"olasilik","yer":0.5}` imkânsız-kesin çizgisi; `{"tur":"saat","saat":3,"dakika":30}`

Resim soruyla çelişmesin, cevabı da açık etmesin (hücre resmi adları yazar; "bu kısmın adı ne" diye sorma).

## Sorular
`{"s":"", "sec":["DOĞRU","yanlış","yanlış","yanlış"], "a":"1-2 cümle çözüm", "r":{...}, "zor":true, "h":"(48-12)*3"}`
- **Doğru şık her zaman ilk sıraya yazılır**; `d` alanı yok, program karıştırır. Bu yüzden ne soru ne açıklama şıkkın sırasından söz eder.
- 48 soru = 4 test × 12. Her testte sıra: 4 kolay, 4 orta, 4 zor. İlk 8'de `zor` yazma, son 4'te `"zor":true`. Testler giderek biraz zorlaşsın; 4. test konunun tamamını karıştırsın.
- Zor sorular yeni nesil beceri sorusu: kısa bir durum, tablo, grafik, konuşma, deney; 2-3 adım düşünme. Salt uzun metin zorluk değildir.
- 48 soru birbirinden farklı olsun: sayı değiştirip tekrar etme. Çeşit kullan: hata bulma, öncül (I, II, III), eşleştirme, sıralama, eksik bilgi, grafik yorumu, "hangisi söylenemez", tahmin, günlük karar. Olumsuz kökü kalın yaz: **değildir**.
- Şıklar aynı türden ve yakın uzunlukta; yanlışlar gerçek öğrenci hatalarından gelsin. Doğru şık en uzun şık olarak sırıtmasın. "Hepsi", "hiçbiri" yok. Yalnız BİR şık savunulabilir olmalı.
- En az 8 resimli soru.
- Okuma soruları kökünde kendi özgün metnini taşısın (2-6 cümle) ya da `anlatim` içindeki metne açıkça bağlansın.
- `h` (matematik ve hesaplı fen): cevabı sayı olan her soruda yaz. Yalnız sayılar ve `+ - * / ( )`. Denetçi sonucu doğru şıkla karşılaştırır. Soruyu baştan çözerek yaz, cevaptan geriye uydurma.
- Sayı yazımı: `48 306`, ondalık `2,5`, kesir `3/4`, tam sayılı `2 tam 3/4`, yüzde `%35`, çarpma `×`, bölme `÷`, çıkarma `−`.

## Bitince
Her konuyu yazar yazmaz denetle, TAMAM çıkana kadar düzelt:
```
"C:/Users/sevke/AppData/Local/CapCut/Apps/9.9.0.4252/bun.exe" C:/Users/sevke/Documents/eysaneliz-site-5-8/kurulum/konu_denetle.js C:/Users/sevke/Documents/eysaneliz-site-5-8/icerik/5mat-01.json
```
Sonra kendi sorularını bir kez eleştirel oku: iki doğru şık, belirsiz kök, bilgi hatası var mı? Rapor kısa: konu başına tek satır sonuç ve emin olamadığın bilgiler.

### 8. sınıf için eklenen resimler (her sınıfta kullanılabilir)
Denetçi resmi gerçekten çizer; "resim hatalı" derse alanları burayla karşılaştır. Yazılar kısa olmalı, `"?"` yazılabilir. Sıralar 0'dan sayılır.
- `{"tur":"koordinat","x":[-5,5],"y":[-5,5],"nokta":[["A",2,3]],"dogru":[[0,2,1,4,"d"]]}` koordinat düzlemi. Eksen başına en çok 12 adım (`adimx`, `adimy`), eksen adları `adx`, `ady`. `dogru` verilen iki noktadan geçip kenarlara uzar (en çok 3). `kirik`: `[[[0,20],[4,60],[7,60],"K"]]` verilen noktalar arasında kalan çizgi (ısınma, yol-zaman). `sekil` ve `sekil2`: `[["A",1,1],["B",3,1],["C",3,4]]` ilk şekil ve görüntüsü; `eksen`: `[0,-5,0,5]` yansıma doğrusu. `dikuc`: `[0,2,4,6]` iki nokta arasına kesikli yatay ve dikey uzunluk (eğim), yazıları `"dikyazi":["4","?"]`. Bütün noktalar aralığın içinde olmalı.
- `{"tur":"pisagor","a":3,"b":4,"kenar":["3","4","?"],"alan":["9","16","25"],"izgara":true}` dik üçgen ve kenarlarındaki kareler; a dikey, b yatay.
- `{"tur":"cisim","ad":"silindir","r":3,"h":8,"yazi":{"r":"3 cm","h":"8 cm"}}` `ad`: silindir, koni, piramit, prizma (piramit ve prizmada `"n"` 3-6). `yazi` adları: r, h, a (taban ayrıtı), anadogru, yanyukseklik; yazısız göstermek için `"goster":["h"]`.
- `{"tur":"cisimacinim","ad":"silindir","r":2,"h":6,"yazi":{"en":"?","h":"6 cm","r":"2 cm"}}`; koni `"r","l"` (yazı: l, r, yay, aci); prizma `"n","a","h"`; piramit `"n","a","y"` (y yan yüz yüksekliği; yazı: a, y). Oranlar gerçek ölçüden hesaplanır.
- `{"tur":"alanmodeli","ust":["x","3"],"sol":["x","2"],"ic":[["x²","3x"],["2x","6"]],"oran":[3,2],"oransol":[3,2],"gizli":[[1,1]]}` çarpımın alan modeli (en çok 3 × 3). `{"tur":"alanmodeli","kesik":["a","b"]}` köşesinden b karesi kesilmiş a karesi.
- `{"tur":"esitsizlik","bas":-5,"son":7,"aralik":[-3,5],"dolu":[true,false]}` iki uçlu aralık.
- `{"tur":"cokgrafik","bicim":"sutun","baslik":"","grup":["8-A","8-B"],"veri":[["Ocak",12,9],["Şubat",15,11]]}` `bicim`: sutun ya da cizgi; 2-3 grup, 2-8 satır. `pasta` için `"aci":true` dilimlere açıyı yazar, `"gizli":[0]` o dilime ? koyar.
- `{"tur":"punnett","ust":["A","a"],"sol":["A","a"],"gizli":[[1,1]]}` çaprazlama karesi; içini program doldurur. X ve Y ile de olur.
- `{"tur":"dna","sol":"ATGSA","sag":"TA?GT"}` (A, T, G, S; eşleşmeyen kabul edilmez, ? serbest); `{"tur":"dna","nukleotid":true,"baz":"A"}` (`"adsiz":true` 1-2-3 yazar: fosfat, şeker, baz); `{"tur":"dna","sol":"ATGS","sag":"TASG","esleme":true}` eşlenme sonucu iki DNA (eski zincir renkli, yeni kesik çizgili).
- `{"tur":"mevsim"}` yörüngede dört konum; soldan başlayıp dolanma yönünde 21 Haziran, 23 Eylül, 21 Aralık, 21 Mart. `"ad":["K","L","M","N"]` tarihlerin yerine harf koyar (aynı sırayla), `"konum":["21 Haziran"]` yalnız yazılanı adlandırır.
- `{"tur":"isinyuzey","aci":[90,40],"yazi":["K","L"]}` aynı ışın demetinin dik ve eğik gelişte kapladığı alan (açı yüzeyle ölçülür, 25-90).
- `{"tur":"makara","ad":"sabit","yuk":"60 N","kuvvet":"F"}`; `ad`: sabit, hareketli, palanga (`"ip"` yükü taşıyan ip sayısı 2-4).
- `{"tur":"kaldirac","boy":10,"destek":4,"yuk":[0,"Yük"],"kuvvet":[10,"F","asagi"]}` yerler çubukta birimle (boy 4-12); yön asagi ya da yukari; `"adsiz":true` Destek yazısını kaldırır.
- `{"tur":"egikduzlem","yatay":8,"dikey":3,"yazi":["5 m","3 m","F","8 m"]}` (yol, yükseklik, kuvvet, taban); `{"tur":"cikrik","kol":6,"silindir":2,"yazi":["F","Yük"],"olcu":["60 cm","20 cm"]}`.
- `{"tur":"kap","kaplar":[{"bicim":"duz","sivi":6,"ad":"Su","nokta":[["K",2],["L",5]]}]}` 1-3 kap; `bicim`: duz, genisleyen, daralan; sıvı yüksekliği ≤ 10; nokta derinliği yüzeyden; `"delik":[2,5]` yandan fışkırma; `"koyu":true` farklı sıvı. `{"tur":"cendere","kucuk":1,"buyuk":4,"yazi":["F₁","F₂"],"olcu":["10 cm²","40 cm²"]}` iki pistonlu kap.
- `{"tur":"besinagi","dugum":[["Ot",0,1],["Tavşan",1,0],["Tilki",2,0]],"ok":[[0,1,""],[1,2,""]]}` düğüm [ad, sütun 0-3, satır 0-4], ok [nereden, nereye, yazı]. Besin ağında ok besinden yiyene gider. Madde döngüsü de böyle çizilir. Aradaki düğümün üstünden ok geçirme.
- `{"tur":"periyodik","genis":true,"yer":[["K",1,1],["L",17,3]]}` 18 gruplu boş tablo, [harf, grup, periyot]; `"sinif":true` metal, yarı metal, ametal, soy gaz renkleri (`"adsiz":true` açıklamayı gizler).
- `{"tur":"carpanagaci","sayi":60,"gizli":[2]}` (gizli 1'den, yukarıdan aşağı soldan sağa sayılır: 1 sayının kendisi); `{"tur":"ph","isaret":[["Limon",2],["Saf su",7]]}`; `{"tur":"zeminiz","cisim":[["K",4,2,1],["L",2,4,3]]}` [ad, en, boy, iz derinliği]; `{"tur":"ekopiramit","kat":["Ot","Çekirge","Kurbağa"]}` alttan üste; `{"tur":"kureler","kure":[["K",3,3],["L",3,5]],"cubuk":"-","toprak":2}` [ad, artı, eksi], `"degme":true` dokunan küreler, `toprak` topraklanan kürenin sırası (1'den).
- `{"tur":"kumeler","ic":["Doğal sayılar","Tam sayılar","Rasyonel sayılar"],"yan":"İrrasyonel","dis":"Gerçek sayılar"}` iç içe kümeler, içten dışa.
- `{"tur":"harita","taban":"anadolu","yer":[["İstanbul","sehir"],["Samsun","sehir"]],"ok":[[0,1]],"gizli":["Samsun"]}` şematik harita. `taban`: anadolu, marmara, balkan, osmanli, ortadogu, arabistan. Yer türü: sehir, cephe, savas, bolge (yalnız ad). Yerin konumunu program bilir; bilmediği yer için `["Ad","sehir",boylam,enlem]`. Haritada başka yazı için `["Süveyş","cephe","Kanal"]`. `gizli` yere ? koyar, `"harf":true` ise sırayla K, L, M… koyar. Okun üçüncü değeri `"dusman"` ise kırmızı. Sınır çizilmez; metinde de sınır iddiası kurma.
- `{"tur":"oge","parca":[["Dün akşam","zarf tümleci"],["kardeşim","özne"],["uyudu","yüklem"]],"gizli":[0]}` cümlenin ögeleri; etiketsiz parça yalnız ayrılmış gösterilir.
- `{"tur":"belge","cins":"gazete","tarih":"1923","baslik":"","metin":"","kimden":"","not":"Bu ders için yazıldı."}` kaynak kutusu. `cins`: gazete, mektup, kanun, ani, afis, tutanak, soylev. `not` ya "Sadeleştirildi." ya "Bu ders için yazıldı." Metin ≤ 380 harf.
- `{"tur":"nedensonuc","sebep":["",""],"olay":"","sonuc":["",""]}` en çok 4 sebep, 4 sonuç.
