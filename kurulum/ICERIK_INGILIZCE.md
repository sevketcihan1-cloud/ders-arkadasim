# İngilizce kursu (A1-B2) ünite dosyası kuralları

Kitle: ana dili Türkçe olan herkes (çocuktan yetişkine). Türkçe anlatılır, İngilizce öğretilir. Plan: `ingilizce-kursu/plan.txt`. Her ünite tek dosya: `ingilizce-kursu/icerik/<id>.json` (UTF-8, düz JSON). Örnek: `ingilizce-kursu/icerik/a1-01.json` (önce onu oku, derinliği ve biçimi ona benzesin). Yalnız sana verilen üniteleri yaz.

## Dil ve ton
"Sen" diye seslen; sıcak, kısa, açık. Dil bilgisi adını söyle ama hep "ne işe yarar" ile başla. Çocuk da okur: siyaset, marka, alkol, şiddet, flört, korkutucu ayrıntı yok. Adlar karışık: Elif, Kerem, Azra, Umut, Emma, Daniel, Yuki, Omar, Sofia... Metinler, sorular tamamen özgün; kitaptan, sınavdan, şarkıdan alıntı yok.
İngilizce: doğal, çağdaş, İngiliz yazımı (colour, favourite); Amerikan farkı önemliyse bir cümleyle söyle. Yalnız o üniteye kadar öğretilen dil bilgisini kullan (örneğin A1-05'te geçmiş zaman yok); B1-B2'de serbest. Okuma metninde yeni kelime az olsun.
Yalnız `**kalın**`; HTML yok. Metinde çift tırnak yerine “ ”. Boşluk her yerde `___` (üç alt çizgi). 2020 ve sonrası yeni emoji yok.

## Alanlar
- `id`, `ad` (Türkçe başlık), `en` (İngilizce kısa başlık), `simge` (emoji), `konu` (dil konusu, kısa), `ozet` (tek cümle), `hedef`: 3-4 "…yapabilirsin" cümlesi.
- `anlatim`: 8-12 blok; düz, tam anlatım. En az 1 `tablo`, 2 `ornek`, 1 `ipucu`. B1-B2'de ince farklar da olsun.
- `yollar`: tam 4 farklı anlatım yolu, her biri `{"tur","ad","bloklar":[2-5],"soru":{"s","sec":[3, doğrusu İLK],"a"}}`:
  1. `kopru` Türkçeden köprü: Türkçede bu iş nasıl yapılır (ek, söz dizimi), İngilizcede neresi değişir; kelime kelime karşılaştırma.
  2. `sahne` Önce konuş, kuralı sen bul: kısa konuşma ya da hikâye, sonra ne fark ettiği. 
  3. `formul` Şema: `formul` bloğu ya da karar adımları, işaret kelimeler.
  4. `kalip` Hazır kalıplar ve ritim: her gün işe yarayan 6-8 bütün cümle (tablo: İngilizce, Türkçe, ne zaman), vurgu ya da bağlayarak söyleme notu.
- `hatalar`: 5 tane `{"yanlis","dogru","neden"}`; Türklerin gerçekten yaptığı hatalar. Araştırmalarda en sık çıkanlar: tanımlık (a/the) atlama, edat (thank **to**, wait **-**, arrive **to**, famous **with**, marry **with**), be fiilini unutma, zaman, söz dizimi (fiili sona koyma), sayıdan sonra çoğul, he/she karışması, -s eki. Konuya uyanı seç.
- `kelimeler`: 16 tane `{"en","tr","s":"emoji","c":"İngilizce örnek cümle","ct":"çevirisi"}`. `en` cümlede **aynen** geçmeli; çekimlenmişse `"f":"cümledeki biçim"` ekle. A1-A2'de `"ok"`: Türkçe harflerle yaklaşık okunuş ("teybıl"), vurgulu hece BÜYÜK ("tıÇIR" değil "TİÇır"). Aynı ünitede iki kelimenin Türkçesi aynı olmasın. A1'de en sık kullanılanlar; seviyeye uygun. Başka ünitede olması beklenen temel kelimeyi tekrar etme, alanına sadık kal.
- `cumleler`: 14 tane `{"en","tr","alt":["kabul edilen başka doğru çeviriler"]}`. 3-12 kelime, günlük, konuyu kullanan. Kelime dizme, çeviri, dikte ve konuşma alıştırmaları buradan üretilir. Kısaltmalı/kısaltmasız biçimi program zaten eşit sayar, alt'a yazma. Türkçesi tek bir İngilizceye götürsün; gerekiyorsa tr içinde ipucu ver: "(şu anda)".
- `okuma`: `{"ad","metin":["paragraf",...],"sorular":[6]}`. Uzunluk: A1 70-110, A2 120-170, B1 190-260, B2 280-380 kelime.
- `dinleme`: `{"ad","satir":[["Emma","Hi!"],...],"sorular":[6]}` konuşma ya da anlatı; A1 8-10, A2 10-12, B1 12-14, B2 14-18 satır. Cihazın sesi okur; kısaltma, sembol yerine okunabilir yaz (7.30 → half past seven).
- `yazma`: `{"gorev","kalip":[3-5 İngilizce başlangıç],"ornek":"örnek cevap","kontrol":[4 denetim maddesi]}`
- `konusma`: `{"gorev","sorular":[["İngilizce soru","Türkçesi","örnek cevap"] x5]}`
- `sorular`: tam 40 çoktan seçmeli (4 test × 10). `yazmali`: tam 12 yazmalı.

## Bloklar
`{"t":"p","m"}` `{"t":"baslik","m"}` `{"t":"liste","m":[]}` `{"t":"ornek","m":[["English","Türkçesi"],...]}` `{"t":"ipucu","m"}` `{"t":"tablo","bas":[],"sat":[[]]}` (en çok 4 sütun) `{"t":"formul","m":[["kutu adı","içi"],...]}` (2-6 kutu, yan yana; örn. ["Özne","She"],["yardımcı","is"]) `{"t":"konusma","m":[["Emma","Hi!","Merhaba!"],...]}` `{"t":"kopru","tr":["Ben","öğretmen","-im"],"en":["I","am","a teacher"],"not":""}` `{"t":"zaman","m":[["geçmiş","I worked"],["şimdi","I work"]]}` zaman çizgisi (2-5 nokta, soldan sağa)

## Sorular
`{"s","sec":["DOĞRU","yanlış","yanlış","yanlış"],"a":"neden, 1-2 Türkçe cümle"}`
- **Doğru şık her zaman ilk**; program karıştırır. Şık sırasından söz etme. Okuma/dinleme/yol soruları da böyle (onlarda 4 şık, yollar'da 3).
- 4 test: 1. test tanıma ve temel biçim, 2. test boşluk ve cümle kurma, 3. test anlam ve kullanım (kısa durum, konuşma tamamlama, en uygun karşılık), 4. test karışık ve zor (hata bulma, anlamca en yakın cümle, çeviri, önceki ünitelerle karışık).
- Çeşit kullan: boşluk, hatalı cümleyi bulma, doğru cümleyi bulma, diyalog tamamlama, Türkçesi/İngilizcesi, anlamca yakın, soruya uygun cevap, kelime, edat. Aynı kalıbı isim değiştirip tekrarlama.
- Yalnız BİR şık savunulabilir olmalı. Başka şık da dil bilgisince doğru olabiliyorsa cümleye onu eleyen ipucu koy. “Hepsi/hiçbiri” yok. Doğru şık hep en uzun olmasın. Şıklar birbirinden farklı.
- Soru kökü dili: A1-A2 Türkçe kök + İngilizce cümle; B1 karışık; B2 çoğunlukla İngilizce. `a` hep Türkçe.
`yazmali`: `{"s":"She ___ to school every day. (go)","c":["goes"],"a":"..."}` Tek boşluk, cevap 1-5 kelime; `c` kabul edilen bütün cevaplar. Cevap yalnız o olabilmeli, gerekiyorsa ayraç içinde ipucu. İlk 6'sı boşluk doldurma, son 6'sı cümle dönüştürme ya da hatayı düzeltme olabilir (yine kısa cevap).

## Yazma ve denetim
Dosyayı Write aracıyla yaz, her üniteden sonra denetle, TAMAM çıkana kadar düzelt:
`"C:/Users/sevke/AppData/Local/CapCut/Apps/9.9.0.4252/bun.exe" C:/Users/sevke/Documents/eysaneliz-site-ingilizce/kurulum/ing_denetle.js C:/Users/sevke/Documents/eysaneliz-site-ingilizce/ingilizce-kursu/icerik/a1-02.json`
Sonra sorularını eleştirel gözle bir kez düşün: ikinci doğru şık, yanlış bilgi, seviyeyi aşan dil var mı? Git komutu çalıştırma, başka dosyaya dokunma.
