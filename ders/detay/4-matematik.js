DETAY_EKLE({
"4mat-01": {
  "derin": [
    "Sayılarımız **onluk** düzenle çalışır. 10 birlik bir araya gelince 1 onluk olur. 10 onluk 1 yüzlük, 10 yüzlük 1 binlik eder. Böyle devam edersin: 10 binlik 1 on binlik, 10 on binlik de 1 yüz binlik olur. Yani her basamak, sağındaki basamağın **10 katı** değerindedir.",
    "Bu yüzden aynı rakam, durduğu yere göre bambaşka bir değer taşır. 7 rakamını düşün. 7 lira ile 7 000 lira aynı şey değildir, değil mi? Rakamın kendi değerine **sayı değeri** deriz ve bu hep 7'dir. Bulunduğu basamağa göre aldığı değere ise **basamak değeri** deriz; bu 7, 70, 700 ya da 70 000 olabilir.",
    "Sıfır, \"burada hiçbir şey yok\" der ama çok önemli bir iş yapar: **yer tutar**. 4 052 sayısındaki sıfırı silersen sayı 452 olur ve binlerce küçülür. Sıfır, öteki rakamların doğru basamakta durmasını sağlar. O yüzden boş basamağı asla atlamayız.",
    "Altı basamaklı bir sayıyı okumak gözünü korkutmasın. Aslında yalnızca **iki tane üç basamaklı sayı** okuyorsun. 207 015 sayısında önce soldaki bölüğü oku: iki yüz yedi. Arkasından \"bin\" de. Sonra sağdaki bölüğü oku: on beş. Hepsi birlikte: iki yüz yedi bin on beş."
  ],
  "ornekler": [
    {"soru": "48 306 sayısını oku ve 3 rakamının basamak değerini bul.", "adimlar": ["Sayıyı bölüklere ayır: binler bölüğünde 48, birler bölüğünde 306 var.", "Önce binler bölüğünü oku ve \"bin\" de: kırk sekiz bin. Sonra birler bölüğünü oku: üç yüz altı.", "3 rakamı sağdan üçüncü basamakta, yani yüzler basamağında duruyor.", "Yüzler basamağındaki 3'ün değeri 3 × 100 = 300'dür."], "sonuc": "Okunuşu: kırk sekiz bin üç yüz altı. 3'ün basamak değeri 300."},
    {"soru": "\"Altı yüz dört bin yirmi dokuz\" sayısını rakamla yaz.", "adimlar": ["\"Bin\" kelimesinden önceki kısım binler bölüğüdür: altı yüz dört, yani 604.", "\"Bin\" kelimesinden sonraki kısım birler bölüğüdür: yirmi dokuz.", "Birler bölüğü üç basamaklı olmalı. Yüzler basamağı boş, oraya 0 yaz: 029.", "İki bölüğü yan yana getir: 604 029. Kontrol: toplam 6 basamak var."], "sonuc": "604 029"},
    {"soru": "250 708 sayısını çözümle.", "adimlar": ["Basamakları soldan sırayla yaz: 2 yüz binlik, 5 on binlik, 0 binlik, 7 yüzlük, 0 onluk, 8 birlik.", "Her birinin basamak değerini bul: 200 000, 50 000, 0, 700, 0, 8.", "Değeri 0 olan basamakları toplamaya yazmana gerek yok.", "Kontrol: 200 000 + 50 000 = 250 000. Üstüne 700 ve 8 ekle: 250 708."], "sonuc": "250 708 = 200 000 + 50 000 + 700 + 8"},
    {"soru": "73 473 sayısındaki iki tane 7 rakamının basamak değerleri arasındaki fark kaçtır?", "adimlar": ["Soldaki 7 on binler basamağında: basamak değeri 70 000.", "Sağdaki 7 onlar basamağında: basamak değeri 70.", "Büyükten küçüğü çıkar: 70 000 − 70 = 69 930.", "Kontrol: 69 930 + 70 = 70 000."], "sonuc": "Fark 69 930'dur."}
  ],
  "hatalar": [
    {"yanlis": "\"Yüz beş bin kırk altı\" sayısını 15 46 ya da 10 546 diye yazmak.", "dogru": "Her bölük **üç basamak** ister. Boş kalan basamağa 0 yazılır: 105 046. Sıfırı atlarsan sayı küçülür."},
    {"yanlis": "352 748 sayısında 5'in basamak değeri sorulunca \"5\" demek.", "dogru": "5, rakamın **sayı değeridir**. Basamak değeri için durduğu yere bakarız: on binler basamağında olduğu için **50 000** eder."},
    {"yanlis": "40 207 sayısını \"dört bin iki yüz yedi\" diye okumak.", "dogru": "Önce bölüklere ayır: 40 ve 207. Binler bölüğünde 40 var, yani **kırk bin** iki yüz yedi. Okumadan önce basamakları saymak işini kolaylaştırır."}
  ]
},
"4mat-02": {
  "derin": [
    "İki sayıyı karşılaştırırken neden **soldan** başlarız? Çünkü en soldaki basamak en değerli basamaktır. Bir tane on binlik, dokuz tane binlikten bile fazladır. Soldaki rakam büyükse, sağdaki rakamlar ne olursa olsun o sayı büyüktür. Rakamlar eşitse bir sağdaki basamağa geçeriz.",
    "Yuvarlama, sayıyı **en yakın komşusuna** göndermektir. 347'yi düşün. Onluk komşuları 340 ile 350'dir. 347, 350'ye 3 adım, 340'a 7 adım uzaktadır. Yakın olan 350'dir. Tam ortadaki sayı (345) iki komşuya da eşit uzaktadır. Herkes aynı sonucu bulsun diye kural koyulmuş: **ortadaki sayı yukarı yuvarlanır**.",
    "Yuvarlarken yalnızca **bir sağdaki basamağa** bakarsın. Onluğa yuvarlıyorsan birlere, yüzlüğe yuvarlıyorsan onlara bakarsın. Daha sağdaki rakamlar kararı değiştirmez. Yuvarladıktan sonra baktığın basamak ve sağındaki bütün basamaklar 0 olur.",
    "Yuvarlamayı günlük hayatta çok kullanırız. Bir maça 18 742 kişi geldiyse \"yaklaşık 18 700 kişi vardı\" deriz. Tam sayı gerekmez, akılda kalan sayı yeter. Alışverişte de fiyatları yuvarlayıp paramızın yetip yetmeyeceğini çabucak anlarız.",
    "Örüntüde kural bazen **artma**, bazen **azalma** olur. Kuralı bulmak için yan yana duran sayıların farkına bak. Ama yalnızca ilk iki sayıyla yetinme. Bulduğun kuralı bütün sayılarda dene. Hepsinde tutuyorsa kural doğrudur."
  ],
  "ornekler": [
    {"soru": "3 849 sayısını en yakın yüzlüğe yuvarla.", "adimlar": ["Yüzlüğe yuvarlarken onlar basamağına bakarız. Onlar basamağında 4 var.", "4, 5'ten küçüktür. Öyleyse aşağı yuvarlarız: yüzler basamağı 8 olarak kalır.", "Onlar ve birler basamağına 0 yaz: 3 800.", "Kontrol: 3 849, 3 800'e 49 adım, 3 900'e 51 adım uzakta. Yakın olan 3 800."], "sonuc": "3 800"},
    {"soru": "7 995 sayısını en yakın onluğa yuvarla.", "adimlar": ["Onluğa yuvarlarken birler basamağına bakarız. Birler basamağında 5 var.", "5 olduğu için yukarı yuvarlarız. Onlar basamağındaki 9, bir artınca 10 olur.", "10 onluk 1 yüzlük eder. Yüzler de 9'du, o da 10 olur ve 1 binlik eder.", "Binler 7'den 8'e çıkar, öteki basamaklar 0 olur: 8 000."], "sonuc": "8 000"},
    {"soru": "56 480, 9 875, 56 408 ve 65 048 sayılarını küçükten büyüğe sırala.", "adimlar": ["Önce basamak sayılarına bak. 9 875 dört basamaklı, ötekiler beş basamaklı. En küçük 9 875.", "Beş basamaklılarda on binlere bak: 5, 5 ve 6. En büyük 65 048.", "56 480 ile 56 408 kaldı. On binler ve binler aynı, yüzler de aynı (4).", "Onlara bak: 8 ve 0. Onlar basamağı 0 olan 56 408 daha küçüktür."], "sonuc": "9 875, 56 408, 56 480, 65 048"},
    {"soru": "920, 845, 770, 695, ... örüntüsünde sıradaki sayı kaçtır?", "adimlar": ["Sayılar küçülüyor, demek ki kural bir azalma.", "Farklara bak: 920 − 845 = 75, 845 − 770 = 75, 770 − 695 = 75.", "Kural her adımda 75 azalmak. Hepsinde tuttu.", "Sıradaki sayı: 695 − 75 = 620."], "sonuc": "620"}
  ],
  "hatalar": [
    {"yanlis": "2 449 sayısını en yakın yüzlüğe yuvarlarken birler basamağındaki 9'a bakıp 2 500 demek.", "dogru": "Yüzlüğe yuvarlarken yalnızca **onlar basamağına** bakılır. Onlar basamağı 4'tür, 5'ten küçüktür. Doğru cevap **2 400**."},
    {"yanlis": "9 875 ile 12 300'ü karşılaştırırken \"9, 1'den büyük\" diyerek 9 875'i büyük sanmak.", "dogru": "Önce **basamak sayısına** bakılır. 12 300 beş basamaklı, 9 875 dört basamaklıdır. Basamağı çok olan büyüktür: 12 300 daha büyük."},
    {"yanlis": "Yuvarladıktan sonra sağdaki rakamları olduğu gibi bırakmak: 347 için 357 yazmak.", "dogru": "Yuvarlanan sayının sağdaki basamakları **0** olur. 347 en yakın onluğa yuvarlanınca **350** olur."}
  ]
},
"4mat-03": {
  "derin": [
    "Alt alta toplamada sayıları neden hizalarız? Çünkü yalnızca **aynı türden** şeyleri toplayabiliriz. Birlikler birliklerle, onluklar onluklarla, yüzlükler yüzlüklerle toplanır. 3 yüzlük ile 5 onluğu toplayıp 8 diyemezsin. Sayıları sağdan hizalarsan her basamak kendi arkadaşının altına gelir.",
    "**Elde** dediğimiz şey bir sihir değil, bir değiş tokuştur. Bir basamakta 10 tane birikince onları toplayıp bir soldaki basamağa 1 tane olarak göndeririz. 13 birlik demek 1 onluk ve 3 birlik demektir. 3'ü birlere yazarız, 1 onluğu da onların yanına ekleriz.",
    "Toplamada sayıların yerini değiştirmek sonucu değiştirmez. Bunu zihinden işlem yaparken kullanabilirsin. Üç sayı toplarken önce birbirini **yuvarlak sayıya tamamlayan** ikiliyi bul. 250 ile 750 birlikte 1 000 eder. Gerisi çok kolaylaşır.",
    "Tahmin, işlemin bekçisidir. İşleme başlamadan önce sayıları yuvarlayıp yaklaşık sonucu bul. Sonra asıl işlemi yap. Sonuç tahminden çok uzaksa bir yerde hata vardır: belki eldeyi unuttun, belki sayıları yanlış hizaladın.",
    "Problemlerde \"hepsi\", \"toplam\", \"birlikte\", \"daha geldi\", \"eklendi\" gibi sözler çoğu zaman toplama yapacağını gösterir. Yine de yalnızca kelimeye bakma. Hikâyeyi gözünün önüne getir: çokluk **artıyor mu**, bir araya mı geliyor? Öyleyse toplama yaparsın."
  ],
  "ornekler": [
    {"soru": "2 786 + 3 459 işlemini yap.", "adimlar": ["Önce tahmin et: 2 800 + 3 500 = 6 300 civarında bir sonuç bekliyoruz.", "Birler: 6 + 9 = 15. 5 yaz, elde 1. Onlar: 8 + 5 + 1 = 14. 4 yaz, elde 1.", "Yüzler: 7 + 4 + 1 = 12. 2 yaz, elde 1. Binler: 2 + 3 + 1 = 6.", "Sonuç 6 245. Tahminimiz 6 300'dü, birbirine yakın."], "sonuc": "2 786 + 3 459 = 6 245"},
    {"soru": "648 + 57 işlemini alt alta yazarak yap.", "adimlar": ["57'yi sağdan hizala: 7, 8'in altına; 5, 4'ün altına gelsin. Yüzler basamağının altı boş kalır.", "Birler: 8 + 7 = 15. 5 yaz, elde 1.", "Onlar: 4 + 5 + 1 = 10. 0 yaz, elde 1.", "Yüzler: 6 + 1 = 7. Sonuç 705."], "sonuc": "648 + 57 = 705"},
    {"soru": "1 250 + 398 + 750 işlemini zihinden yap.", "adimlar": ["Birbirini tamamlayan sayıları ara: 1 250 ile 750 güzel bir ikili.", "1 250 + 750 = 2 000.", "Şimdi 398'i ekle: 2 000 + 398 = 2 398."], "sonuc": "2 398"},
    {"soru": "Okul kütüphanesinde 3 465 kitap vardı. 1 280 yeni kitap alındı, 375 kitap da bağışlandı. Kütüphanede kaç kitap oldu?", "adimlar": ["Kitaplar iki kez artıyor. İki toplama yapacağız.", "Önce alınanları ekle: 3 465 + 1 280 = 4 745.", "Sonra bağışlananları ekle: 4 745 + 375 = 5 120.", "Tahminle kontrol: 3 500 + 1 300 + 400 = 5 200. Sonucumuz buna yakın."], "sonuc": "Kütüphanede 5 120 kitap oldu."}
  ],
  "hatalar": [
    {"yanlis": "Eldeyi yazmayı unutmak: 2 786 + 3 459 işleminde 5 135 bulmak.", "dogru": "Bir basamağın toplamı 10 ya da daha fazlaysa **elde 1** soldaki basamağa eklenir. Eldeyi küçük bir 1 olarak o basamağın üstüne yaz, unutmazsın. Doğru sonuç 6 245."},
    {"yanlis": "648 + 57 işleminde sayıları soldan hizalayıp 1 218 bulmak.", "dogru": "Sayılar **sağdan**, yani birler basamağından hizalanır. 57'nin 7'si birlerin, 5'i onların altına gelir. Doğru sonuç **705**."},
    {"yanlis": "Sonucu hiç kontrol etmeden bırakmak.", "dogru": "Sayıları yuvarlayıp **tahmin** et. Sonuç tahminine yakın değilse işlemi baştan gözden geçir. Bu küçük alışkanlık pek çok hatayı yakalar."}
  ]
},
"4mat-04": {
  "derin": [
    "Çıkarmanın iki ayrı anlamı vardır. Birincisi **ayırmak**: 50 liran vardı, 20'sini harcadın, kaç liran kaldı? İkincisi **karşılaştırmak**: Senin 50, arkadaşının 20 liran var, aradaki fark kaç? İkisinde de aynı işlem yapılır: 50 − 20. Soruda \"kaç fazla\", \"kaç eksik\" görürsen farkı arıyorsun demektir.",
    "**Onluk bozmak**, parayı bozdurmaya benzer. Elindeki 10 liralık kâğıt parayı 10 tane 1 liraya çevirirsen paran azalmaz, yalnızca şekli değişir. Çıkarmada da aynısını yaparız. Birler yetmiyorsa onlardan 1 onluk alıp 10 birlik yaparız. Sayının değeri hep aynı kalır.",
    "Komşu basamak 0 ise oradan alacak bir şey yoktur. O zaman bir soldaki basamağa gideriz. 8 204'te onlar basamağı 0'dır. Önce 1 yüzlüğü bozup 10 onluk yaparız. Sonra o onluklardan birini bozup 10 birlik yaparız. Sırayla, sabırla gideriz.",
    "İçinde çok sıfır olan sayılarda güzel bir yol var. 5 000 yerine 4 999'dan çıkar; çünkü 4 999'da hiç onluk bozmak gerekmez. Sonra sonuca 1 ekle. Eksileni 1 azalttığın için farkı 1 artırıp dengeyi kurarsın.",
    "Toplama ile çıkarma birbirinin **tersidir**. Biri ileri gider, öteki geri gelir. Bu yüzden çıkarmayı toplamayla kontrol ederiz. Bulduğun farkı çıkanla topla. Eksileni buluyorsan işlemin doğrudur."
  ],
  "ornekler": [
    {"soru": "6 032 − 2 578 işlemini yap.", "adimlar": ["Birler: 2'den 8 çıkmaz. Onlardan 1 onluk boz: 12 − 8 = 4. Onlar basamağında 2 kaldı.", "Onlar: 2'den 7 çıkmaz. Yüzler 0, o yüzden binlerden 1 binlik boz: 10 yüzlük olur. Birini onluğa çevir: yüzler 9, onlar 12 oldu. 12 − 7 = 5.", "Yüzler: 9 − 5 = 4. Binler: 5 − 2 = 3.", "Sonuç 3 454. Kontrol: 3 454 + 2 578 = 6 032."], "sonuc": "6 032 − 2 578 = 3 454"},
    {"soru": "5 000 − 1 764 işlemini kolay yoldan yap.", "adimlar": ["5 000 yerine 1 eksiğini düşün: 4 999.", "4 999 − 1 764 işleminde onluk bozmak gerekmez: 3 235.", "Eksileni 1 azaltmıştık, şimdi sonuca 1 ekle: 3 235 + 1 = 3 236.", "Kontrol: 3 236 + 1 764 = 5 000."], "sonuc": "5 000 − 1 764 = 3 236"},
    {"soru": "Zeynep bir günde 2 150 adım, Mert 1 875 adım attı. Zeynep, Mert'ten kaç adım fazla attı?", "adimlar": ["\"Kaç fazla\" diye soruyor. İki sayının farkını arıyoruz: çıkarma yapacağız.", "Büyük sayıdan küçük sayıyı çıkar: 2 150 − 1 875.", "Zihinden say: 1 875'ten 2 000'e 125 var. 2 000'den 2 150'ye 150 var. 125 + 150 = 275.", "Kontrol: 1 875 + 275 = 2 150."], "sonuc": "Zeynep 275 adım fazla attı."},
    {"soru": "Bir sayıdan 1 340 çıkarınca 2 785 kalıyor. Bu sayı kaçtır?", "adimlar": ["Aranan sayı eksilendir. Fark 2 785, çıkan 1 340.", "Eksileni bulmak için fark ile çıkanı toplarız: 2 785 + 1 340.", "2 785 + 1 340 = 4 125.", "Kontrol: 4 125 − 1 340 = 2 785."], "sonuc": "Sayı 4 125'tir."}
  ],
  "hatalar": [
    {"yanlis": "Üstteki rakam küçük olunca sayıları ters çevirip çıkarmak: 523 − 187 işleminde 7 − 3 yapıp 464 bulmak.", "dogru": "Çıkarmada rakamların yeri **değiştirilemez**. 3'ten 7 çıkmıyorsa onluk bozulur: 13 − 7 = 6. Doğru sonuç **336**."},
    {"yanlis": "Onluk bozduktan sonra o basamağı 1 azaltmayı unutmak: 742 − 318 işleminde 434 bulmak.", "dogru": "Bir onluk bozduysan onlar basamağı **1 azalır**. 4 onluk 3 onluk olur: 3 − 1 = 2. Doğru sonuç **424**. Bozduğun rakamın üstünü çizip yenisini yaz."},
    {"yanlis": "\"Kaç fazla\" sözündeki \"fazla\" kelimesini görünce toplama yapmak.", "dogru": "\"Kaç fazla\" ve \"kaç eksik\" soruları iki sayının **farkını** sorar. Fark, çıkarma ile bulunur."}
  ]
},
"4mat-05": {
  "derin": [
    "Bir sayıyı 10 ile çarpınca sağına neden sıfır gelir? Çünkü her rakam **bir basamak sola kayar**. 34'te 3 onluk ve 4 birlik var. 10 ile çarpınca 4 birlik 4 onluk olur, 3 onluk 3 yüzlük olur. Birler basamağı boş kalır, oraya 0 yazarız: 340. 100 ile çarpınca rakamlar iki basamak, 1000 ile çarpınca üç basamak kayar.",
    "İki basamaklı bir sayıyla çarparken o sayıyı **onluk ve birlik** diye ikiye ayırırız. 45 × 23 demek, 45'in 3 katı ile 45'in 20 katını toplamak demektir. Alt alta çarpmada ikinci satırı bir basamak sola kaydırmamızın (ya da birler basamağına 0 yazmamızın) sebebi budur: orada 2 ile değil, **20 ile** çarpıyoruz.",
    "Çarpmayı bir **dikdörtgen** gibi düşünebilirsin. 23 sıra ve her sırada 45 koltuk olan bir salon hayal et. Salonu ikiye böl: 20 sıralık büyük bölüm ve 3 sıralık küçük bölüm. İki bölümün koltuklarını ayrı ayrı bulup toplarsın. Büyük bir işlemi iki kolay işleme çevirmiş olursun.",
    "Çarpanların yerini değiştirmek sonucu değiştirmez. Bu, zihinden işlemde çok işe yarar. Çarpımı 10 ya da 100 eden ikilileri ara: 2 × 5 = 10, 4 × 25 = 100, 20 × 5 = 100. Örneğin 4 × 17 × 25 işleminde önce 4 × 25 = 100 yap, sonra 100 × 17 = 1 700 de.",
    "Sonu sıfırla biten sayılarda sıfırları bir kenara ayır. Önce kalan rakamları çarp, sonra ayırdığın **bütün sıfırları** sonuca ekle. 60 × 700 için 6 × 7 = 42 bulursun. Toplam üç sıfır ayırmıştın, onları ekle: 42 000."
  ],
  "ornekler": [
    {"soru": "36 × 24 işlemini yap.", "adimlar": ["Tahmin: 40 × 20 = 800 civarında bir sonuç bekliyoruz.", "24'ü 20 ve 4 diye ayır. Önce birliklerle çarp: 36 × 4 = 144.", "Sonra onluklarla çarp: 36 × 20 = 720.", "İkisini topla: 144 + 720 = 864. Tahminimize yakın."], "sonuc": "36 × 24 = 864"},
    {"soru": "214 × 32 işlemini yap.", "adimlar": ["32'yi 30 ve 2 diye ayır.", "214 × 2 = 428.", "214 × 30 için önce 214 × 3 = 642 bul, sağına bir sıfır yaz: 6 420.", "Topla: 428 + 6 420 = 6 848. Tahminle kontrol: 200 × 30 = 6 000, yakın."], "sonuc": "214 × 32 = 6 848"},
    {"soru": "60 × 700 işlemini kısa yoldan yap.", "adimlar": ["Sıfırları ayır: 60'ta bir, 700'de iki sıfır var. Toplam üç sıfır.", "Kalan rakamları çarp: 6 × 7 = 42.", "Üç sıfırı sonucun sağına yaz: 42 000."], "sonuc": "60 × 700 = 42 000"},
    {"soru": "Bir kolide 24 şişe su var. 15 kolide kaç şişe su vardır?", "adimlar": ["Koliler eşit, her birinde 24 şişe var. Çarpma yapacağız: 24 × 15.", "15'i 10 ve 5 diye ayır. 24 × 10 = 240.", "24 × 5, 240'ın yarısıdır: 120.", "Topla: 240 + 120 = 360."], "sonuc": "15 kolide 360 şişe su vardır."}
  ],
  "hatalar": [
    {"yanlis": "İkinci satırı kaydırmayı unutmak: 36 × 24 işleminde 144 ile 72'yi toplayıp 216 bulmak.", "dogru": "24'teki 2 aslında **20**'dir. 36 × 20 = 720 eder, 72 değil. İkinci satırın birler basamağına 0 yaz, sonra çarp. Doğru sonuç **864**."},
    {"yanlis": "50 × 40 işleminde 5 × 4 = 20 bulup \"sıfır zaten var\" diyerek 200 yazmak.", "dogru": "20'deki sıfır, 5 × 4 çarpımından gelir. Ayırdığın **iki sıfır** ayrıca eklenir: 20'nin sağına iki sıfır yazınca **2 000** olur."},
    {"yanlis": "Çarparken eldeyi çarpmaya katmak: 36 × 4 işleminde elde 2'yi 3'e ekleyip sonra 4 ile çarpmak.", "dogru": "Önce **çarp**, sonra eldeyi **ekle**: 4 × 3 = 12, 12 + 2 = 14. Sonuç 144'tür."}
  ]
},
"4mat-06": {
  "derin": [
    "Bölmenin iki anlamı vardır. Birincisi **paylaştırmak**: 20 cevizi 4 çocuğa eşit dağıtırsan her birine kaç ceviz düşer? İkincisi **gruplamak**: 20 cevizi 4'er 4'er poşetlersen kaç poşet olur? İkisinde de işlem 20 ÷ 4 = 5'tir. Birinde cevap \"5 ceviz\", ötekinde \"5 poşet\" olur. Cevabın neyi gösterdiğine dikkat et.",
    "Uzun bölmede neden **soldan** başlarız? Çünkü önce büyük parçaları paylaştırmak kolaydır. 756 lirayı 6 kişiye bölerken önce yüzlükleri dağıtırsın. Artan yüzlüğü bozup onluk yaparsın ve onlukları dağıtırsın. Artan onlukları da birliğe çevirirsin. Bölmedeki \"yanına indir\" işi tam olarak budur.",
    "**Kalan** neden hep bölenden küçük olur? Elinde bölen kadar ya da daha fazla kalmışsa bir tur daha dağıtabilirsin demektir. 47 ÷ 6 işleminde kalan 11 olamaz; çünkü 11'in içinden bir tane daha 6 çıkar. Dağıtılabilecek her şey dağıtılınca kalan bölenden küçük olur.",
    "İndirdiğin rakamla oluşan sayı bölenden küçükse bölüme **0** yazarsın. Bu sıfır çok önemlidir, yer tutar. 835 ÷ 4 işleminde onlar basamağında 3 vardır ve 3'ün içinde 4 yoktur. Bölüme 0 yazıp bir sonraki rakamı indirirsin.",
    "Bölme ile çarpma birbirinin tersidir. Bu yüzden bölmeyi çarpmayla kontrol ederiz: bölen ile bölümü çarp, kalanı ekle. Bölüneni buluyorsan işlem doğrudur. Problemlerde kalanı da düşün: bazen artar ve açıkta kalır, bazen de onun için bir kutu daha gerekir."
  ],
  "ornekler": [
    {"soru": "756 ÷ 6 işlemini yap.", "adimlar": ["7'nin içinde 6, 1 kere var. 7 − 6 = 1 kalır. Yanına 5'i indir: 15.", "15'in içinde 6, 2 kere var (12). 15 − 12 = 3 kalır. Yanına 6'yı indir: 36.", "36'nın içinde 6, tam 6 kere var. Kalan 0.", "Kontrol: 126 × 6 = 756."], "sonuc": "756 ÷ 6 = 126"},
    {"soru": "835 ÷ 4 işlemini yap.", "adimlar": ["8'in içinde 4, 2 kere var. Kalan 0. Yanına 3'ü indir: 3.", "3'ün içinde 4 yok. Bölüme 0 yaz. Yanına 5'i indir: 35.", "35'in içinde 4, 8 kere var (32). 35 − 32 = 3 kalır.", "Kontrol: 4 × 208 = 832, 832 + 3 = 835. Kalan 3, bölen 4'ten küçük."], "sonuc": "Bölüm 208, kalan 3."},
    {"soru": "130 yumurta 12'lik kolilere konacak. Bütün yumurtalar için kaç koli gerekir?", "adimlar": ["130 ÷ 12 işlemini yap: 12 × 10 = 120. Bölüm 10.", "130 − 120 = 10 yumurta artar. Kalan 10.", "10 koli tam doldu ama 10 yumurta açıkta kaldı. Onlar için bir koli daha gerekir.", "10 + 1 = 11 koli."], "sonuc": "11 koli gerekir."},
    {"soru": "938 ÷ 14 işlemini yap.", "adimlar": ["9'un içinde 14 yok. İlk iki rakamı birlikte al: 93.", "93'ün içinde 14, 6 kere var (14 × 6 = 84). 93 − 84 = 9 kalır. Yanına 8'i indir: 98.", "98'in içinde 14, tam 7 kere var (14 × 7 = 98). Kalan 0.", "Kontrol: 14 × 67 = 938."], "sonuc": "938 ÷ 14 = 67"}
  ],
  "hatalar": [
    {"yanlis": "Bölümdeki sıfırı atlamak: 835 ÷ 4 işleminde bölümü 28 yazmak.", "dogru": "İndirdiğin sayı bölenden küçükse bölüme **0** yazılır. Doğru bölüm **208**'dir. Kontrol et: 4 × 28 yalnızca 112 eder, 835'e çok uzak."},
    {"yanlis": "Kalanı bölenden büyük bırakmak: 47 ÷ 6 için \"bölüm 6, kalan 11\" demek.", "dogru": "Kalan **her zaman bölenden küçük** olmalı. 11'in içinde bir tane daha 6 var. Doğrusu: bölüm 7, kalan 5."},
    {"yanlis": "Problemde kalanı hiç düşünmeden yalnızca bölümü cevap olarak yazmak.", "dogru": "Soruyu yeniden oku. \"Kaç koli **gerekir**?\" diyorsa artanlar için de bir koli lazım. \"Kaç koli **tam dolar**?\" diyorsa cevap yalnızca bölümdür."}
  ]
},
"4mat-07": {
  "derin": [
    "Kesrin ilk şartı **eş parçalardır**. Bir ekmeği biri büyük biri küçük iki parçaya ayırırsan parçalardan birine \"yarım\" diyemezsin. Parçalar tam birbirine eşit olmalı. Kardeşinle çikolatayı paylaşırken \"eşit olsun\" demen bu yüzden önemlidir.",
    "**Payda**, parçaların adını söyler: bütün kaç eş parçaya bölündü? **Pay** ise o parçalardan kaç tane aldığını söyler. 3/8'de payda 8'dir, yani parçalarımız \"sekizde bir\"lik dilimlerdir. Pay 3'tür, bu dilimlerden 3 tane var demektir.",
    "Bir bütünü ne kadar çok parçaya bölersen parçalar o kadar **küçülür**. Bir pastayı 2 kişi paylaşırsa herkese kocaman bir dilim düşer. Aynı pastayı 8 kişi paylaşırsa dilimler incelir. Bu yüzden 1/2, 1/8'den büyüktür. Paydanın büyük olması kesrin büyük olduğunu göstermez.",
    "Pay paydayı geçerse elinde **bir bütünden fazla** var demektir. 7/4 düşün: dörtte birlik dilimlerden 7 tane. 4 dilim bir bütün pasta eder, geriye 3 dilim kalır. Yani 7/4 ile 1 tam 3/4 aynı miktardır. Bileşik kesir ile tam sayılı kesir, aynı şeyin iki farklı yazılışıdır.",
    "Kesirleri karşılaştırırken bütünlerin **aynı** olması gerekir. Küçük bir simidin yarısı ile büyük bir tepsi böreğin yarısı aynı büyüklükte değildir. İkisi de 1/2'dir ama bütünleri farklıdır. Kesirleri yan yana koyarken hep aynı bütünü düşün."
  ],
  "ornekler": [
    {"soru": "3 tam 2/5 kesrini bileşik kesir olarak yaz.", "adimlar": ["Payda 5, yani her bütün 5 eş parçadan oluşuyor.", "3 bütünde kaç parça var? 3 × 5 = 15 parça.", "Üstüne 2 parça daha var: 15 + 2 = 17 parça.", "Parçalar beşte birlik: 17/5. Kontrol: 17 ÷ 5 = 3, kalan 2."], "sonuc": "3 tam 2/5 = 17/5"},
    {"soru": "14/3 kesrini tam sayılı kesir olarak yaz.", "adimlar": ["Payda 3, yani 3 parça bir bütün eder.", "14 parçada kaç bütün var? 14 ÷ 3 = 4, kalan 2.", "4 bütün oldu, 2 parça arttı. Artan parçalar üçte birlik.", "Kontrol: 4 × 3 + 2 = 14."], "sonuc": "14/3 = 4 tam 2/3"},
    {"soru": "1/6, 1/3, 1/9 ve 1/2 kesirlerini büyükten küçüğe sırala.", "adimlar": ["Hepsinin payı 1, yani hepsi birim kesir.", "Birim kesirlerde bütün ne kadar az parçaya bölünürse parça o kadar büyük olur.", "Paydaları küçükten büyüğe diz: 2, 3, 6, 9.", "Paydası en küçük olan en büyük kesirdir."], "sonuc": "1/2, 1/3, 1/6, 1/9"},
    {"soru": "9/4, 4/9, 6/6 ve 1/7 kesirlerinin çeşitlerini söyle.", "adimlar": ["9/4: Pay paydadan büyük. Bileşik kesir.", "4/9: Pay paydadan küçük. Basit kesir.", "6/6: Pay paydaya eşit, 1 bütün eder. Bileşik kesir.", "1/7: Payı 1. Birim kesirdir; payı paydasından küçük olduğu için aynı zamanda basit kesirdir."], "sonuc": "9/4 ve 6/6 bileşik, 4/9 basit, 1/7 birim kesirdir."}
  ],
  "hatalar": [
    {"yanlis": "\"8, 2'den büyük, öyleyse 1/8 de 1/2'den büyüktür\" demek.", "dogru": "Payda büyüdükçe parçalar **küçülür**. Bir pastanın yarısı, sekizde birinden çok daha büyüktür. Birim kesirlerde paydası küçük olan büyüktür."},
    {"yanlis": "Eş olmayan parçalara kesir adı vermek: üç farklı boyda parçaya ayrılmış bir şeklin bir parçasına 1/3 demek.", "dogru": "Kesir yazabilmek için parçaların **eş** olması gerekir. Parçalar eşit değilse \"üçte bir\" diyemeyiz."},
    {"yanlis": "6/6 kesrini basit kesir sanmak.", "dogru": "Basit kesir 1 bütünden **azdır**. 6/6 tam 1 bütün eder, bu yüzden **bileşik kesirdir**. Pay paydaya eşit ya da ondan büyükse kesir bileşiktir."}
  ]
},
"4mat-08": {
  "derin": [
    "Bir çokluğun kesrini bulurken neden önce **böleriz**? Çünkü payda, çokluğu kaç eş gruba ayıracağını söyler. 30'un 2/5'i için 30'u 5 eş gruba ayırırsın. Her grupta 6 olur; bu 30'un 1/5'idir. Pay ise bu gruplardan kaç tane alacağını söyler: 2 grup, yani 12.",
    "Kısaca: **önce paydaya böl, sonra payla çarp**. Sırayı unutursan şunu düşün: Payda aşağıda durur ve \"kaça böleyim?\" sorusunu cevaplar. Pay yukarıda durur ve \"kaç tane alayım?\" sorusunu cevaplar. Önce parçaları oluşturur, sonra sayarsın.",
    "Paydaları eşit kesirleri toplarken payda neden değişmez? Çünkü payda parçanın **türünü** söyler. 2 elma ile 3 elmayı toplarsan 5 elma olur; \"elma\" kelimesi değişmez. Aynı şekilde 2 tane yedide bir ile 3 tane yedide bir, 5 tane yedide bir eder. Parçaların boyu aynı kalır, yalnızca sayısı artar.",
    "Bir bütünü, işine yarayan paydayla kesir olarak yazabilirsin. Pasta 8 dilimse 1 bütün pasta 8/8'dir. \"Geriye ne kadar kaldı?\" sorularında bu çok işe yarar: bütünü 8/8 diye yazar, yenen kısmı ondan çıkarırsın.",
    "Kesir problemlerinde iki şeye dikkat et. Soru **kesrin kendisini** mi soruyor, yoksa **kalanı** mı? \"Kitabın 3/5'ini okudu, kaç sayfa okudu?\" ile \"kaç sayfası kaldı?\" farklı sorulardır. İkincisinde bulduğun sayıyı bütünden çıkarman gerekir."
  ],
  "ornekler": [
    {"soru": "36'nın 3/4'ü kaçtır?", "adimlar": ["Önce paydaya böl: 36 ÷ 4 = 9. Bu, 36'nın 1/4'üdür.", "Sonra payla çarp: 9 × 3 = 27.", "Kontrol: Geriye kalan 1/4'lük kısım 9'dur. 27 + 9 = 36."], "sonuc": "36'nın 3/4'ü 27'dir."},
    {"soru": "3/10 + 4/10 işlemini yap.", "adimlar": ["Paydalar eşit mi? Evet, ikisi de 10.", "Yalnızca payları topla: 3 + 4 = 7.", "Payda aynen kalır: 10."], "sonuc": "3/10 + 4/10 = 7/10"},
    {"soru": "8 eş dilime ayrılmış bir pastanın 2/8'ini Elif, 3/8'ini Can yedi. Pastanın kaçta kaçı kaldı?", "adimlar": ["Yenen kısmı bul: 2/8 + 3/8 = 5/8.", "Bütün pastayı kesir olarak yaz: 1 = 8/8.", "Bütünden yeneni çıkar: 8/8 − 5/8 = 3/8.", "Kontrol: 2 + 3 + 3 = 8 dilim, pastanın tamamı."], "sonuc": "Pastanın 3/8'i kaldı."},
    {"soru": "Mert 40 sayfalık kitabının 3/5'ini okudu. Okumadığı kaç sayfa kaldı?", "adimlar": ["Önce 1/5'ini bul: 40 ÷ 5 = 8 sayfa.", "Okuduğu kısım 3/5: 8 × 3 = 24 sayfa.", "Soru kalanı soruyor: 40 − 24 = 16 sayfa.", "Kontrol: Kalan kısım 2/5'tir, 8 × 2 = 16."], "sonuc": "16 sayfa kaldı."}
  ],
  "hatalar": [
    {"yanlis": "Toplarken paydaları da toplamak: 2/7 + 3/7 = 5/14.", "dogru": "Payda parçanın türünü gösterir, **değişmez**. Yalnızca paylar toplanır: 2/7 + 3/7 = **5/7**."},
    {"yanlis": "30'un 2/5'ini bulurken 30'u paya bölmek: 30 ÷ 2 = 15, 15 × 5 = 75.", "dogru": "Önce **paydaya** bölünür, sonra **payla** çarpılır: 30 ÷ 5 = 6, 6 × 2 = **12**. Basit bir kesir aldığında sonuç bütünden büyük çıkamaz; 75 çıkıyorsa bir yanlışlık var."},
    {"yanlis": "36'nın 3/4'ünü bulurken yalnızca bölüp 9 demek.", "dogru": "Bölünce bulduğun sayı yalnızca **1/4**'tür. Pay 3 olduğu için 3 ile çarpmalısın: 9 × 3 = **27**."}
  ]
},
"4mat-09": {
  "derin": [
    "Bir şekli tanımak için ona nasıl **durduğuna** değil, **özelliklerine** bakarız. Bir kareyi çevirip köşesi üstüne dikersen hâlâ karedir; çünkü dört kenarı yine eşit ve köşeleri yine diktir. Üçgeni ters çevirsen de üçgen kalır. Şekli döndürmek ya da taşımak onun adını değiştirmez.",
    "Köşelere harf vermek, şekiller hakkında konuşmayı kolaylaştırır. \"Şu soldaki kenar\" demek yerine \"AB kenarı\" deriz ve herkes aynı kenarı anlar. Dörtgenleri adlandırırken köşeleri **sırayla dolaşarak** yazarız. Çevresinde yürür gibi A'dan B'ye, B'den C'ye, C'den D'ye gidersin: ABCD.",
    "Kare ile dikdörtgen akrabadır. İkisinin de 4 kenarı, 4 köşesi vardır ve bütün köşeleri diktir. İkisinde de karşılıklı kenarlar eşittir. Kare bir adım daha ileri gider: **bütün kenarları** eşittir. Bu yüzden kareye \"kenarları eşit olan özel bir dikdörtgen\" diyebiliriz.",
    "Üçgenleri kenarlarına göre adlandırmak için üç kenarı da ölçer ve karşılaştırırsın. Adlar zaten ipucu verir. **Eşkenar**: kenarlar eş. **İkizkenar**: iki kenar ikiz gibi aynı. **Çeşitkenar**: kenarlar çeşit çeşit, hepsi farklı. Çatılarda, trafik levhalarında, askılarda bu üçgenleri görebilirsin."
  ],
  "ornekler": [
    {"soru": "Kenar uzunlukları verilen üçgenlerin çeşitlerini bul: (7 cm, 7 cm, 7 cm), (4 cm, 9 cm, 9 cm), (5 cm, 6 cm, 8 cm).", "adimlar": ["Birinci üçgen: 7, 7, 7. Üç kenar da eşit. Eşkenar üçgen.", "İkinci üçgen: 4, 9, 9. Yalnızca iki kenar eşit. İkizkenar üçgen.", "Üçüncü üçgen: 5, 6, 8. Hiçbiri eşit değil. Çeşitkenar üçgen."], "sonuc": "Sırasıyla eşkenar, ikizkenar ve çeşitkenar üçgen."},
    {"soru": "KLM üçgeninin köşelerini ve kenarlarını yaz.", "adimlar": ["Üçgenin adındaki her harf bir köşedir: K, L ve M.", "Kenarlar, köşeleri ikişer ikişer birleştirir: K ile L, L ile M, K ile M.", "Kenar adlarını yaz: KL, LM ve KM. Kontrol: 3 köşe, 3 kenar."], "sonuc": "Köşeler: K, L, M. Kenarlar: KL, LM, KM."},
    {"soru": "ABCD dikdörtgeninde AB kenarı 9 cm, BC kenarı 4 cm'dir. CD ve AD kenarları kaç santimetredir?", "adimlar": ["Köşeleri sırayla düşün: A, B, C, D. Kenarlar AB, BC, CD ve AD'dir.", "AB'nin karşısındaki kenar CD'dir. Karşılıklı kenarlar eşittir: CD = 9 cm.", "BC'nin karşısındaki kenar AD'dir: AD = 4 cm."], "sonuc": "CD = 9 cm, AD = 4 cm."},
    {"soru": "Elif 24 cm uzunluğundaki teli hiç artırmadan bükerek bir eşkenar üçgen yapıyor. Üçgenin bir kenarı kaç santimetre olur?", "adimlar": ["Eşkenar üçgenin 3 kenarı da birbirine eşittir.", "Tel 3 eşit parçaya bölünmeli: 24 ÷ 3 = 8.", "Kontrol: 8 + 8 + 8 = 24 cm."], "sonuc": "Bir kenar 8 cm olur."}
  ],
  "hatalar": [
    {"yanlis": "Köşesi üstüne duran kareyi \"bu kare değil\" diye düşünmek.", "dogru": "Şeklin **duruşu** adını değiştirmez. Dört kenarı eşit ve köşeleri dikse, nasıl döndürürsen döndür o bir **karedir**."},
    {"yanlis": "Dikdörtgeni adlandırırken köşeleri karışık sırayla yazmak: ACBD.", "dogru": "Köşeler, şeklin çevresinde **sırayla dolaşarak** yazılır: ABCD. Yan yana yazdığın iki harf bir kenarın iki ucu olmalıdır."},
    {"yanlis": "İki kenarı eşit olan üçgene eşkenar üçgen demek.", "dogru": "Eşkenar üçgende **üç kenar da** eşittir. Yalnızca iki kenarı eşit olan üçgen **ikizkenar** üçgendir."}
  ]
},
"4mat-10": {
  "derin": [
    "Simetriyi anlamanın en kolay yolu **katlamaktır**. Bir kâğıdı ikiye katla, kat yerinin yanından bir şekil kes ve kâğıdı aç. İki yanı birbirinin aynısı olan bir şekil çıkar. Kat yeri simetri doğrusudur. Yaprak, kelebek, insan yüzü, pek çok bina... Çevrende simetri çok yaygındır.",
    "Aynada kendine bak. Aynaya yaklaşırsan görüntün de yaklaşır. Uzaklaşırsan o da uzaklaşır. Sen aynaya ne kadar uzaksan görüntün de aynanın arkasında **o kadar uzaktadır**. Simetride de böyledir: Bir nokta doğruya kaç birim uzaksa simetriği de öbür yanda aynı uzaklıktadır.",
    "Ayna bir şeyi daha yapar: **sağı sola çevirir**. Sağ elini kaldırırsın, aynadaki görüntün sana göre sol tarafındaki elini kaldırmış gibi görünür. Simetrik şekil, asıl şeklin kaydırılmış hâli değildir; ters çevrilmiş hâlidir. Doğruya yakın olan kısım, simetriğinde de doğruya yakın kalır.",
    "Bir şekli iki eş parçaya ayıran her çizgi simetri doğrusu **değildir**. Dikdörtgeni köşeden köşeye çizersen iki eş üçgen çıkar. Ama o çizgiden katlayınca üçgenler üst üste gelmez, köşeler dışarı taşar. Simetri doğrusu için iki şart var: parçalar eş olacak **ve** katlayınca tam üst üste gelecek.",
    "Karenin 4 simetri doğrusu vardır: ikisi karşılıklı kenarların ortalarından, ikisi karşılıklı köşelerden geçer. Bazı şekillerin ise hiç simetri doğrusu yoktur. Çeşitkenar bir üçgeni nereden katlarsan katla parçalar üst üste gelmez."
  ],
  "ornekler": [
    {"soru": "Kareli kâğıtta bir nokta, dikey simetri doğrusunun 4 birim solunda duruyor. Simetriği nerededir?", "adimlar": ["Noktadan doğruya kadar olan kareleri say: 4 birim.", "Doğrunun öbür yanına geç ve aynı satırda kal.", "Doğrudan başlayarak sağa doğru 4 birim say ve noktayı koy.", "Kontrol: İki nokta arasında toplam 4 + 4 = 8 birim var ve doğru tam ortada."], "sonuc": "Simetriği, doğrunun 4 birim sağında ve aynı satırdadır."},
    {"soru": "A, H, F ve M büyük harflerinden hangilerinin simetri doğrusu vardır?", "adimlar": ["A: Ortasından dikey katlarsan iki yan üst üste gelir. 1 simetri doğrusu var.", "H: Hem dikey hem yatay katlayınca üst üste gelir. 2 simetri doğrusu var.", "F: Nereden katlarsan katla parçalar üst üste gelmez. Simetri doğrusu yok.", "M: Ortasından dikey katlayınca üst üste gelir. 1 simetri doğrusu var."], "sonuc": "A, H ve M harflerinin simetri doğrusu vardır; F harfinin yoktur."},
    {"soru": "Eşkenar üçgenin 3 simetri doğrusu nerelerden geçer?", "adimlar": ["Üçgeni bir köşesinden tut ve o köşeyi karşıdaki kenarın tam ortasına doğru katla.", "İki yan eşit olduğu için parçalar tam üst üste gelir. Bu bir simetri doğrusudur.", "Aynı şeyi öteki iki köşe için de yapabilirsin; çünkü üç kenar da eşittir.", "Her köşeden bir tane: toplam 3 simetri doğrusu."], "sonuc": "Her simetri doğrusu bir köşeden karşı kenarın ortasına gider."},
    {"soru": "Dikey bir simetri doğrusunun solunda bir üçgen var. Köşeleri doğruya 1, 3 ve 3 birim uzaklıkta. Simetriği olan üçgenin köşeleri doğruya kaç birim uzaktadır?", "adimlar": ["Her köşenin simetriğini ayrı ayrı bul. Uzaklık değişmez, yalnızca taraf değişir.", "1 birim soldaki köşe, 1 birim sağa gelir.", "3 birim soldaki iki köşe, kendi satırlarında 3 birim sağa gelir.", "Yeni köşeleri birleştir. Doğruya yakın olan köşe yine doğruya yakın kaldı."], "sonuc": "Köşeler doğrunun sağında 1, 3 ve 3 birim uzaklıktadır."}
  ],
  "hatalar": [
    {"yanlis": "Şekli hiç çevirmeden doğrunun öbür yanına kaydırıp \"simetriği bu\" demek.", "dogru": "Simetrik şekil **ters çevrilmiş** gibidir. Doğruya yakın olan köşe, öbür yanda da doğruya yakın olmalıdır. Her köşeyi tek tek, uzaklığını sayarak taşı."},
    {"yanlis": "\"Köşeden köşeye çizgi dikdörtgeni iki eş parçaya ayırıyor, öyleyse simetri doğrusudur\" demek.", "dogru": "Eş parçalar yetmez; katlayınca **tam üst üste** gelmeleri gerekir. Dikdörtgende bu olmaz. Dikdörtgenin yalnızca 2 simetri doğrusu vardır."},
    {"yanlis": "Uzaklığı sayarken noktanın bulunduğu çizgiyi de sayıp simetriği bir birim fazla ya da eksik uzağa koymak.", "dogru": "Noktalar arasındaki **aralıkları** (kareleri) say, çizgileri değil. Noktadan doğruya kaç kare varsa öbür yanda da o kadar kare olmalı."}
  ]
},
"4mat-11": {
  "derin": [
    "**Nokta** yalnızca bir yeri gösterir. Eni, boyu, kalınlığı yoktur. Haritada bir şehri gösteren işareti düşün: Şehir kocamandır ama haritada sadece \"burada\" diyen bir noktadır. Noktaları birbirinden ayırmak için onlara büyük harflerle ad veririz.",
    "**Doğru**, iki yöne de hiç bitmeden uzanır. Kâğıda bütün doğruyu çizemeyiz, çünkü kâğıt biter ama doğru bitmez. Bu yüzden çizdiğimiz yalnızca bir **modeldir**. İki ucuna koyduğumuz oklar \"buradan sonra da devam ediyor\" demektir. Sonu olmadığı için bir doğrunun uzunluğu ölçülemez.",
    "**Işın** bir noktadan başlar ve tek yöne doğru sonsuza gider. Güneşten çıkan ışık, fenerden çıkan ışık buna benzer. Başlangıç noktası çok önemlidir. [AB ışını A'dan başlar ve B'ye doğru gider. [BA ışını ise B'den başlar ve A'ya doğru gider. Harfler aynı olsa da bunlar **farklı ışınlardır**.",
    "**Doğru parçası**, bir doğrunun iki nokta arasında kalan parçasıdır. Başı da sonu da bellidir. Bu yüzden üçü içinde uzunluğu ölçülebilen **tek** kavram odur. Cetvelle çizdiğin her çizgi, defterinin kenarı, bir karenin kenarları hep doğru parçasıdır.",
    "**Düzlem**, her yöne sınırsız uzanan dümdüz bir yüzeydir. Masanın üstü ya da tahta bize düzlemi hatırlatır ama onların kenarları vardır. Gerçek düzlemin kenarı yoktur. Masayı her yöne sonsuza kadar uzattığını hayal et; işte o düzlemdir."
  ],
  "ornekler": [
    {"soru": "[CD ışınının başlangıç noktası hangisidir? [DC ışını ile aynı mıdır?", "adimlar": ["Köşeli parantez C'nin yanında. Parantez \"burada başlar\" demektir. Başlangıç noktası C'dir.", "[CD ışını C'den başlar, D yönünde sınırsız uzar.", "[DC ışınında parantez D'nin yanındadır. O ışın D'den başlar, C yönünde uzar.", "Başlangıç noktaları ve yönleri farklı."], "sonuc": "Başlangıç noktası C'dir. [CD ile [DC aynı ışın değildir."},
    {"soru": "Şunlar hangi kavramın modelidir: fenerden çıkan ışık, cetvelin kenarı, iki yöne de göz alabildiğine uzanan düz bir yol?", "adimlar": ["Fener ışığı bir noktadan çıkar ve tek yöne gider: ışın modeli.", "Cetvelin kenarının başı ve sonu bellidir, ölçülebilir: doğru parçası modeli.", "Yol iki yöne de uzayıp gidiyor, ucu görünmüyor: doğru modeli."], "sonuc": "Sırasıyla ışın, doğru parçası ve doğru modelidir."},
    {"soru": "[EF] doğru parçası, EF doğrusu ve [EF ışınından hangisinin uzunluğu cetvelle ölçülebilir?", "adimlar": ["EF doğrusu iki yöne de sınırsız uzar. Sonu yok, ölçülemez.", "[EF ışını E'den başlar ama F yönünde sınırsız uzar. O da ölçülemez.", "[EF] doğru parçasının iki ucu da sınırlıdır: E'de başlar, F'de biter. Ölçülebilir."], "sonuc": "Yalnızca [EF] doğru parçasının uzunluğu ölçülebilir."},
    {"soru": "Bir doğru üzerinde sırayla A, B ve C noktaları işaretlenmiş. Uçları bu noktalar olan kaç farklı doğru parçası vardır?", "adimlar": ["Yan yana duran noktaları birleştir: [AB] ve [BC].", "Bir de en baştaki ile en sondaki noktayı birleştir: [AC].", "Başka ikili kalmadı. Say: [AB], [BC], [AC]."], "sonuc": "3 farklı doğru parçası vardır."}
  ],
  "hatalar": [
    {"yanlis": "Cetvelle çizilen her düz çizgiye \"doğru\" demek.", "dogru": "İki ucu belli olan çizgi **doğru parçasıdır**. Doğru, iki yöne de sınırsız uzar ve uçlarına ok konarak gösterilir."},
    {"yanlis": "[AB ışını ile [BA ışınını aynı sanmak.", "dogru": "Işında **ilk yazılan harf** başlangıç noktasıdır. [AB, A'dan başlar; [BA, B'den başlar. Zıt yönlere giden iki ayrı ışındır."},
    {"yanlis": "Kolları uzun çizilmiş doğruyu, kısa çizilmiş doğrudan \"daha uzun\" sanmak.", "dogru": "Doğruların **uzunluğu yoktur**, hepsi sınırsızdır. Kâğıda ne kadarını çizdiğimiz önemli değildir. Uzunluğu olan yalnızca doğru parçasıdır."}
  ]
},
"4mat-12": {
  "derin": [
    "Açıyı bir **dönme miktarı** olarak düşünebilirsin. Kapalı bir kapıyı azıcık aralarsan küçük bir açı oluşur. Kapıyı duvara dik gelene kadar açarsan dik açı olur. Daha da açarsan geniş açı olur. Açı, iki kolun birbirinden ne kadar **ayrıldığını** söyler.",
    "Açının büyüklüğü kolların uzunluğuna bağlı değildir. Küçük bir makasla büyük bir makası aynı miktarda açarsan açıları eşit olur; oysa büyük makasın kolları çok daha uzundur. Açıyı ölçerken kolların boyuna değil, **aralarındaki açıklığa** bakarız.",
    "Dik açı çok özel bir açıdır. Defterin, kapının, pencerenin, duvarla zeminin birleştiği yerin köşeleri hep dik açıdır. İki dik açıyı yan yana koyarsan kollar dümdüz bir çizgi olur: 90° + 90° = 180°. İşte bu **doğru açıdır**. Dar açı dik açıdan küçük, geniş açı ise dik açı ile doğru açı arasındadır.",
    "Açıölçeri kullanırken üç şeye dikkat et. Açıölçerin **orta noktasını** açının köşesine koy. **Sıfır çizgisini** kollardan birinin üstüne getir. Sonra öteki kolun hangi sayıyı gösterdiğini oku. Açıölçerde iki sıra sayı vardır. Sıfırdan başladığın sıradaki sayıyı okumalısın.",
    "Açıları üç harfle adlandırırız ve **köşenin harfi hep ortada** yazılır. ABC açısı dediğimizde köşe B'dir; kollar B'den A'ya ve B'den C'ye giden ışınlardır. Ölçmeden önce açıya bakıp \"Bu dar mı, geniş mi?\" diye tahmin et. Bu tahmin, açıölçerde yanlış sayıyı okumanı önler."
  ],
  "ornekler": [
    {"soru": "Şu açıları çeşitlerine göre ayır: 35°, 90°, 145°, 180°, 89°.", "adimlar": ["90°'den küçük olanlar dar açıdır: 35° ve 89°.", "Tam 90° olan dik açıdır: 90°.", "90° ile 180° arasında olan geniş açıdır: 145°.", "Tam 180° olan doğru açıdır: 180°."], "sonuc": "35° ve 89° dar, 90° dik, 145° geniş, 180° doğru açıdır."},
    {"soru": "Can bir açıyı ölçüyor. Açının kolu açıölçerde hem 60'ın hem 120'nin yazdığı çizgiye geliyor. Açı, defter köşesinden daha dar görünüyor. Açı kaç derecedir?", "adimlar": ["Açıölçerde iki sıra sayı olduğu için aynı çizgide iki sayı yazar: 60 ve 120.", "Açıya bak: Defter köşesinden, yani dik açıdan daha dar. Öyleyse bu bir dar açı.", "Dar açı 90°'den küçük olmalı. 120 olamaz."], "sonuc": "Açı 60°'dir."},
    {"soru": "Saat tam 1.00, 3.00, 5.00 ve 6.00 iken akrep ile yelkovan arasındaki açının çeşidi nedir?", "adimlar": ["Saat 3.00'te yelkovan 12'de, akrep 3'tedir. Aralarında tam bir köşe oluşur: dik açı.", "Saat 1.00'de kollar birbirine daha yakındır: dar açı.", "Saat 5.00'te kollar dik açıdan daha çok açılmıştır ama düz çizgi olmamıştır: geniş açı.", "Saat 6.00'da akrep ile yelkovan dümdüz bir çizgi oluşturur: doğru açı."], "sonuc": "1.00'de dar, 3.00'te dik, 5.00'te geniş, 6.00'da doğru açı oluşur."},
    {"soru": "KLM açısının köşesi ve kolları hangileridir?", "adimlar": ["Açı adında ortadaki harf köşeyi gösterir. Ortadaki harf L.", "Kollar köşeden başlayan ışınlardır. Biri L'den K'ye doğru gider: [LK.", "Öteki L'den M'ye doğru gider: [LM."], "sonuc": "Köşe L noktasıdır. Kollar [LK ve [LM ışınlarıdır."}
  ],
  "hatalar": [
    {"yanlis": "Kolları uzun çizilmiş açıyı daha büyük sanmak.", "dogru": "Açının büyüklüğü **kolların açıklığına** bağlıdır, uzunluğuna değil. Kolları uzatmak açının ölçüsünü değiştirmez."},
    {"yanlis": "Açıölçerde yanlış sıradaki sayıyı okumak: dar bir açıya 120° demek.", "dogru": "Önce açının **dar mı geniş mi** olduğuna bak. Dar açı 90°'den küçük olmalı. Sıfır çizgisinin üstüne koyduğun koldan başlayan sırayı oku."},
    {"yanlis": "90°'den büyük her açıya geniş açı demek.", "dogru": "Geniş açı 90° ile 180° **arasındadır**. Tam 180° olan açı geniş açı değil, **doğru açıdır**."}
  ]
},
"4mat-13": {
  "derin": [
    "Neden tek bir uzunluk birimi yetmiyor? İki şehir arasını santimetreyle söylemeye çalışırsan okunması zor, kocaman bir sayı çıkar. Bir düğmenin enini kilometreyle söyleyemezsin bile. Ölçtüğün şeye **uygun büyüklükte** birim seçersen sayılar küçük ve anlaşılır olur.",
    "Birimleri gözünün önüne getirebilmek için kendine ölçüler bul. **1 milimetre**, cetveldeki en küçük aralıktır. **1 santimetre** aşağı yukarı bir parmağının eni kadardır. **1 metre**, bir yetişkinin kocaman bir adımına yakındır. **1 kilometre** ise normal yürüyüşle yaklaşık 15 dakikada gidilen yoldur.",
    "Büyük birimi küçük birime çevirirken neden **çarparız**? Çünkü küçük birimden daha çok tane gerekir. 1 metrelik bir ipin üstüne 100 tane santimetre sığar. 3 metrelik ipe 3 × 100 = 300 tane sığar. Birim küçüldükçe sayı büyür. Tersine giderken, yani küçük birimden büyük birime çevirirken **böleriz** ve sayı küçülür.",
    "Çevirirken hangi sayıyı kullanacağını iyi bilmelisin. Santimetre ile milimetre arasında **10**, metre ile santimetre arasında **100**, kilometre ile metre arasında **1000** vardır. Bunlar birbirine karışırsa sonuç yanlış çıkar. Emin olamazsan cetvele bak: 1 cm'nin içinde 10 küçük aralık görürsün.",
    "Uzunlukları toplarken ya da çıkarırken birimler **aynı** olmalıdır. 2 metre ile 50 santimetreyi 2 + 50 diye toplayamazsın. Ya ikisini de santimetreye çevirirsin ya da metreleri kendi arasında, santimetreleri kendi arasında toplarsın. Santimetreler 100'ü geçerse içinden 1 metre çıkarırsın."
  ],
  "ornekler": [
    {"soru": "4 km 250 m kaç metredir?", "adimlar": ["1 km = 1000 m. Büyük birimden küçük birime çeviriyoruz, çarpacağız.", "4 km = 4 × 1000 = 4 000 m.", "Üstüne 250 m ekle: 4 000 + 250 = 4 250 m."], "sonuc": "4 km 250 m = 4 250 m"},
    {"soru": "68 mm kaç santimetre kaç milimetredir?", "adimlar": ["10 mm = 1 cm. 68'in içinde kaç tane 10 var? 68 ÷ 10 = 6, kalan 8.", "6 tane 10 mm, 6 cm eder.", "Kalan 8 mm olduğu gibi yazılır.", "Kontrol: 6 × 10 + 8 = 68 mm."], "sonuc": "68 mm = 6 cm 8 mm"},
    {"soru": "2 m 75 cm ile 1 m 60 cm uzunluğundaki iki kurdele uç uca eklenirse toplam uzunluk ne olur?", "adimlar": ["Metreleri topla: 2 + 1 = 3 m.", "Santimetreleri topla: 75 + 60 = 135 cm.", "135 cm'nin içinde 1 metre var: 135 cm = 1 m 35 cm.", "Hepsini birleştir: 3 m + 1 m 35 cm = 4 m 35 cm."], "sonuc": "Toplam uzunluk 4 m 35 cm olur."},
    {"soru": "Can'ın evi ile okulu arası 850 m'dir. Can her gün okula gidip geliyor. 5 günde toplam kaç kilometre kaç metre yol yürür?", "adimlar": ["Bir günde gidiş ve dönüş var: 850 × 2 = 1 700 m.", "5 günde: 1 700 × 5 = 8 500 m.", "Kilometreye çevir: 8 000 m = 8 km, geriye 500 m kalır.", "Tahminle kontrol: Günde 2 km'ye yakın, 5 günde 10 km'ye yakın. Sonuç mantıklı."], "sonuc": "Can 5 günde 8 km 500 m yürür."}
  ],
  "hatalar": [
    {"yanlis": "Her çevirmede 10 kullanmak: 3 m = 30 cm demek.", "dogru": "Metre ile santimetre arasında **100** vardır: 3 m = 300 cm. Santimetre ile milimetre arasında 10, kilometre ile metre arasında 1000 vardır."},
    {"yanlis": "Sayıları yan yana yapıştırmak: 1 m 5 cm = 15 cm demek.", "dogru": "Önce metreyi çevir: 1 m = 100 cm. Sonra ekle: 100 + 5 = **105 cm**."},
    {"yanlis": "Farklı birimleri doğrudan toplamak: 2 m + 50 cm = 52 demek.", "dogru": "Toplamadan önce birimleri **aynı** yap: 2 m = 200 cm. 200 + 50 = 250 cm, yani 2 m 50 cm."}
  ]
},
"4mat-14": {
  "derin": [
    "Çevre ile alanı ayırmak için bir bahçe düşün. Bahçenin etrafına **çit** çekeceksen çevreyi bilmen gerekir; çünkü çit kenarlar boyunca uzanır. Bahçenin içine **çim** ekeceksen alanı bilmen gerekir; çünkü çim yüzeyi kaplar. Çevre bir uzunluktur, alan ise bir yüzeyin büyüklüğüdür.",
    "Dikdörtgenin çevre kuralı nereden gelir? Dikdörtgenin etrafında dolaşırken bir kısa, bir uzun, yine bir kısa, yine bir uzun kenar yürürsün. Yani bir kısa ile bir uzun kenarı **iki kez** geçersin. Bu yüzden ikisini toplayıp 2 ile çarparız. Karede dört kenar da eşit olduğu için bir kenarı 4 ile çarpmak yeter.",
    "Alanı bulurken neden çarparız? Birim kareler şeklin içinde **sıra sıra** dizilir. Her sırada 4 kare ve 3 sıra varsa kareleri tek tek saymak yerine 3 × 4 dersin. Bir kenar, bir sırada kaç kare olduğunu söyler. Öteki kenar, kaç sıra olduğunu söyler.",
    "Çevresi aynı olan şekillerin alanı farklı olabilir. Çevresi 16 birim olan üç dikdörtgen düşün: Kenarları 7 ve 1 olanın alanı 7 birim kare, kenarları 6 ve 2 olanın alanı 12 birim kare, kenarı 4 olan karenin alanı 16 birim karedir. Aynı çitle, kareye yakın şekil daha geniş bir bahçe verir.",
    "Tersi de doğrudur: Alanı aynı olan şekillerin çevresi farklı olabilir. 12 birim kareyi 3 sıra 4'erli dizersen çevre 14 birim olur. Aynı 12 kareyi tek sıra hâlinde dizersen çevre 26 birim olur. Şekil uzayıp inceldikçe çevresi artar."
  ],
  "ornekler": [
    {"soru": "Bir kenarı 12 m olan kare şeklindeki bahçenin etrafına 3 sıra tel çekilecek. Kaç metre tel gerekir?", "adimlar": ["Tel bahçenin etrafına çekiliyor. Çevreyi bulmalıyız.", "Karenin çevresi: 12 × 4 = 48 m.", "3 sıra tel çekilecek: 48 × 3 = 144 m."], "sonuc": "144 m tel gerekir."},
    {"soru": "Çevresi 30 cm olan bir dikdörtgenin uzun kenarı 9 cm'dir. Kısa kenarı kaç santimetredir?", "adimlar": ["Çevre, bir kısa ile bir uzun kenarın toplamının 2 katıdır.", "Bir kısa ile bir uzun kenarın toplamı: 30 ÷ 2 = 15 cm.", "Uzun kenarı çıkar: 15 − 9 = 6 cm.", "Kontrol: (9 + 6) × 2 = 30 cm."], "sonuc": "Kısa kenar 6 cm'dir."},
    {"soru": "Kenarları 7 birim ve 4 birim olan dikdörtgenin alanını ve çevresini bul.", "adimlar": ["Alan için birim kareleri düşün: her sırada 7 kare, 4 sıra var.", "Alan: 7 × 4 = 28 birim kare.", "Çevre için kenarları topla: 7 + 4 = 11, 11 × 2 = 22 birim.", "Alan ile çevre farklı şeylerdir, sayıları da farklı çıktı."], "sonuc": "Alan 28 birim kare, çevre 22 birimdir."},
    {"soru": "Zeynep 12 birim uzunluğundaki iple, kenarları tam sayı olan dikdörtgenler yapıyor. Hangi dikdörtgenin alanı en büyük olur?", "adimlar": ["Çevre 12 ise bir kısa ile bir uzun kenarın toplamı 12 ÷ 2 = 6 birimdir.", "Toplamı 6 olan kenar çiftleri: 1 ve 5, 2 ve 4, 3 ve 3.", "Alanları bul: 1 × 5 = 5, 2 × 4 = 8, 3 × 3 = 9 birim kare.", "En büyük alan 9 birim kare; bu şeklin kenarları eşit, yani bir kare."], "sonuc": "Kenarı 3 birim olan karenin alanı en büyüktür: 9 birim kare."}
  ],
  "hatalar": [
    {"yanlis": "Dikdörtgenin çevresini bulurken yalnızca iki kenarı toplamak: 8 + 5 = 13 cm demek.", "dogru": "Dikdörtgenin **dört** kenarı vardır. Bir kısa ile bir uzun kenarın toplamı 2 ile çarpılır: 13 × 2 = **26 cm**."},
    {"yanlis": "Alanı bulmak için kenarları toplamak ya da çevreyi bulmak için kenarları çarpmak.", "dogru": "**Çevre** için kenarlar toplanır; çünkü etrafını dolaşırsın. **Alan** için kısa kenar ile uzun kenar çarpılır; çünkü içini karelerle kaplarsın."},
    {"yanlis": "\"Çevresi büyük olan şeklin alanı da büyüktür\" diye düşünmek.", "dogru": "Bu her zaman doğru değildir. Kenarları 7 ve 1 olan dikdörtgenin çevresi 16, alanı 7'dir. Kenarı 3 olan karenin çevresi 12'dir ama alanı **9**'dur, yani daha büyüktür."}
  ]
},
"4mat-15": {
  "derin": [
    "Zaman ölçüleri öteki ölçülerden farklıdır; çünkü **onluk düzenle** çalışmaz. 1 metre 100 santimetredir ama 1 saat 100 dakika değildir, **60 dakikadır**. 1 dakika da 60 saniyedir. Bu yüzden zaman işlemlerinde elde 10'da değil, 60'ta oluşur. Dakikalar 60'ı geçince içinden 1 saat çıkarırız.",
    "Bir gün 24 saattir. Saat öğlen 12'yi geçince saymaya devam ederiz: 13, 14, 15... Böylece sabah ile akşam karışmaz. Öğleden sonra 2, saat 14.00'tür; akşam 8, saat 20.00'dir. Öğleden sonraki saati bulmak için **12 eklersin**. Otobüs, tren ve uçak saatleri hep böyle yazılır.",
    "İki saat arasında ne kadar süre geçtiğini bulmak için **adım adım ilerle**. Önce başlangıç saatini bir sonraki tam saate tamamla. Sonra tam saatleri say. En sonda kalan dakikaları ekle. Bu yol, saatleri alt alta yazıp çıkarmaktan çok daha güvenlidir; çünkü 60'lık düzende hata yapmazsın.",
    "Takvimde de düzen biraz karışıktır. Bir hafta her zaman 7 gündür ama ayların uzunluğu değişir: Bazıları 30, bazıları 31 gün çeker. Şubat ise 28 gündür ve dört yılda bir 29 gün olur. Bir yıl 12 ay ve 365 gündür. Şubatın 29 çektiği yıllarda yıl 366 gün olur."
  ],
  "ornekler": [
    {"soru": "500 saniye kaç dakika kaç saniyedir?", "adimlar": ["1 dakika 60 saniyedir. 500'ün içinde kaç tane 60 var?", "60 × 8 = 480. Demek ki 8 dakika eder.", "500 − 480 = 20 saniye artar.", "Kontrol: 8 × 60 + 20 = 500. Kalan 20, 60'tan küçük."], "sonuc": "500 saniye = 8 dakika 20 saniye"},
    {"soru": "Bir ders 9.40'ta başlayıp 11.15'te bitti. Ders ne kadar sürdü?", "adimlar": ["9.40'tan bir sonraki tam saate git: 10.00'a kadar 20 dakika var.", "10.00'dan 11.00'e kadar tam 1 saat var.", "11.00'den 11.15'e kadar 15 dakika var.", "Hepsini topla: 1 saat ve 20 + 15 = 35 dakika."], "sonuc": "Ders 1 saat 35 dakika sürdü."},
    {"soru": "Elif cumartesi günü 2 saat 45 dakika, pazar günü 1 saat 30 dakika kitap okudu. Toplam ne kadar okudu?", "adimlar": ["Saatleri topla: 2 + 1 = 3 saat.", "Dakikaları topla: 45 + 30 = 75 dakika.", "75 dakika 60'ı geçti. İçinden 1 saat çıkar: 75 − 60 = 15 dakika.", "Saatlere 1 ekle: 3 + 1 = 4 saat."], "sonuc": "Toplam 4 saat 15 dakika okudu."},
    {"soru": "3 hafta 4 gün kaç gündür?", "adimlar": ["1 hafta 7 gündür.", "3 hafta: 3 × 7 = 21 gün.", "Üstüne 4 gün ekle: 21 + 4 = 25 gün."], "sonuc": "3 hafta 4 gün = 25 gün"}
  ],
  "hatalar": [
    {"yanlis": "1 saati 100 dakika gibi düşünmek: \"1 buçuk saat 150 dakikadır\" demek.", "dogru": "1 saat **60 dakikadır**. Yarım saat 30 dakikadır. 1 buçuk saat: 60 + 30 = **90 dakika**."},
    {"yanlis": "Dakikalar 60'ı geçtiği hâlde öyle bırakmak: \"3 saat 75 dakika\" demek.", "dogru": "60 dakika 1 saat eder. 75 dakikanın içinden 1 saat çıkar: **4 saat 15 dakika**."},
    {"yanlis": "Süreyi bulmak için saatleri sıradan sayılar gibi çıkarmak: 11.15 − 9.40 işleminden 1.75 bulup \"1 saat 75 dakika\" demek.", "dogru": "Saatler **60'lık** düzendedir. Tam saate tamamlayarak ilerle: 20 dakika + 1 saat + 15 dakika = **1 saat 35 dakika**."}
  ]
},
"4mat-16": {
  "derin": [
    "Tartma birimlerinin adlarında küçük bir sır saklıdır. **\"Kilo\"** sözü \"bin\" demektir: Kilogram bin gram, kilometre bin metredir. **\"Mili\"** sözü ise \"binde bir\" demektir: Miligram gramın binde biri, milimetre metrenin binde biridir. Bu sırrı bilirsen birimleri aklında tutmak kolaylaşır.",
    "Birimleri hissetmek için elinin altındaki eşyaları düşün. Küçük bir ataş yaklaşık **1 gramdır**. 1 litrelik dolu bir su şişesi yaklaşık **1 kilogramdır**. Küçük bir otomobil yaklaşık **1 ton** gelir. Miligram ise o kadar hafiftir ki elinde hissedemezsin; bu yüzden ilaçlardaki maddeler gibi çok az miktarlar için kullanılır.",
    "Bir şeyi tartmadan önce uygun birimi seç. Kendi ağırlığını gramla söylersen on binlerce gram dersin; kilogram çok daha kullanışlıdır. Bir tutam baharatı kilogramla söylemek ise neredeyse imkânsızdır. Ağır şeyler için büyük birim, hafif şeyler için küçük birim seçeriz.",
    "Tartma birimlerinde her basamak **1000** adımdır. Bu, işini kolaylaştırır; çünkü hep aynı sayıyı kullanırsın. Büyük birimden küçüğe giderken 1000 ile çarparsın. Küçükten büyüğe giderken 1000'e bölersin. Ama dikkat: 1000'in içinde üç basamak vardır. 7 kg 80 g yazarken gram kısmı üç basamak tutar: 7 080 g.",
    "Markette \"yarım kilo\" ve \"çeyrek kilo\" sözlerini çok duyarsın. Yarım kilogram 500 gram, çeyrek kilogram 250 gramdır. İki yarım bir bütün eder: 500 + 500 = 1 000 g. Dört çeyrek de bir bütün eder: 4 × 250 = 1 000 g."
  ],
  "ornekler": [
    {"soru": "5 t 300 kg kaç kilogramdır?", "adimlar": ["1 t = 1000 kg. Büyük birimden küçük birime gidiyoruz, çarpacağız.", "5 t = 5 × 1000 = 5 000 kg.", "Üstüne 300 kg ekle: 5 000 + 300 = 5 300 kg."], "sonuc": "5 t 300 kg = 5 300 kg"},
    {"soru": "4 kg unun 1 kg 350 gramı kullanıldı. Geriye ne kadar un kaldı?", "adimlar": ["İkisini de grama çevir: 4 kg = 4 000 g, 1 kg 350 g = 1 350 g.", "Çıkar: 4 000 − 1 350 = 2 650 g.", "Kilograma çevir: 2 000 g = 2 kg, geriye 650 g kalır.", "Kontrol: 2 650 + 1 350 = 4 000 g."], "sonuc": "Geriye 2 kg 650 g un kaldı."},
    {"soru": "Bir manav 3 kg fındığı 250 gramlık paketlere koyacak. Kaç paket olur?", "adimlar": ["Birimleri aynı yap: 3 kg = 3 000 g.", "4 tane 250 g, 1 kg eder. Yani 1 kilogramdan 4 paket çıkar.", "3 kilogramdan: 3 × 4 = 12 paket.", "Kontrol: 12 × 250 = 3 000 g."], "sonuc": "12 paket olur."},
    {"soru": "7 080 g kaç kilogram kaç gramdır?", "adimlar": ["1000 g = 1 kg. 7 080'in içinde 7 tane 1000 var: 7 kg.", "7 080 − 7 000 = 80 g kalır.", "Kontrol: 7 × 1000 + 80 = 7 080."], "sonuc": "7 080 g = 7 kg 80 g"}
  ],
  "hatalar": [
    {"yanlis": "Sayıları yan yana yazmak: 7 kg 80 g = 780 g demek.", "dogru": "Önce kilogramı çevir: 7 kg = 7 000 g. Sonra ekle: 7 000 + 80 = **7 080 g**. Gram kısmı üç basamak yer tutar."},
    {"yanlis": "Yarım kilogramı 50 gram, çeyrek kilogramı 25 gram sanmak.", "dogru": "1 kg **1000 gramdır**. Yarısı **500 g**, çeyreği **250 g** eder."},
    {"yanlis": "Birimlere bakmadan yalnızca sayıları karşılaştırmak: \"900 g, 2 kg'dan ağırdır\" demek.", "dogru": "Önce birimleri **aynı** yap: 2 kg = 2 000 g. 2 000 g, 900 g'dan ağırdır. Sayıya değil, sayı ile birime birlikte bak."}
  ]
},
"4mat-17": {
  "derin": [
    "Sıvılar girdikleri kabın **şeklini alır**. Aynı suyu uzun, ince bir bardağa dökersen çok görünür; geniş, yayvan bir kaseye dökersen az görünür. Oysa miktar hiç değişmemiştir. Gözümüz bizi yanıltabilir. Bu yüzden sıvıları göz kararı değil, **ölçerek** karşılaştırırız.",
    "Çok miktardaki sıvılar için **litre**, az miktardakiler için **mililitre** kullanırız. Bir damacana su, arabanın deposundaki yakıt litreyle söylenir. Bir kaşık şurup, küçük bir kutu meyve suyu mililitreyle söylenir. \"Mili\" sözü \"binde bir\" demektir: 1 mililitre, litrenin binde biridir.",
    "Mutfakta ölçü kabı kullanırken kabı **düz bir yere** koy ve çizgiye **göz hizasından** bak. Kabı elinde eğik tutarsan ya da yukarıdan bakarsan sıvı olduğundan az ya da çok görünür. Çizgiler arasındaki her aralığın kaç mililitre olduğunu da önce kontrol et.",
    "Litre ile mililitre arasında **1000** vardır. Çevirirken mililitre kısmının üç basamak tuttuğunu unutma. 3 L 50 mL yazarken 3 000 ile 50'yi toplarsın: 3 050 mL. İşlem yapmadan önce bütün miktarları aynı birime çevirmek işini çok kolaylaştırır.",
    "Yarım litre 500 mL, çeyrek litre 250 mL'dir. Bunu bardaklarla düşünebilirsin: 250 mL'lik 4 bardak 1 litre, 2 bardak yarım litre eder. 200 mL'lik bardaklardan ise 1 litre için 5 tane gerekir; çünkü 5 × 200 = 1 000."
  ],
  "ornekler": [
    {"soru": "3 L 50 mL kaç mililitredir?", "adimlar": ["1 L = 1000 mL. 3 L = 3 × 1000 = 3 000 mL.", "Üstüne 50 mL ekle: 3 000 + 50 = 3 050 mL.", "Kontrol: 3 050 mL'de 3 tane 1000 ve 50 var; yani 3 L 50 mL."], "sonuc": "3 L 50 mL = 3 050 mL"},
    {"soru": "2 litre süt, 250 mL'lik bardaklara doldurulacak. Kaç bardak dolar?", "adimlar": ["Birimleri aynı yap: 2 L = 2 000 mL.", "250 mL'lik 4 bardak 1 litre eder.", "2 litre için: 2 × 4 = 8 bardak.", "Kontrol: 8 × 250 = 2 000 mL."], "sonuc": "8 bardak dolar."},
    {"soru": "1 L 500 mL limonata olan sürahiden 200 mL'lik 3 bardak dolduruldu. Sürahide ne kadar limonata kaldı?", "adimlar": ["Sürahideki miktarı mililitreye çevir: 1 L 500 mL = 1 500 mL.", "Bardaklara giden miktar: 3 × 200 = 600 mL.", "Çıkar: 1 500 − 600 = 900 mL.", "Kontrol: 900 + 600 = 1 500 mL."], "sonuc": "Sürahide 900 mL limonata kaldı."},
    {"soru": "Mert bir günde 750 mL, 600 mL ve 900 mL su içti. Toplam kaç litre kaç mililitre su içti?", "adimlar": ["Hepsi mililitre, doğrudan toplayabiliriz: 750 + 600 = 1 350.", "1 350 + 900 = 2 250 mL.", "Litreye çevir: 2 000 mL = 2 L, geriye 250 mL kalır."], "sonuc": "Mert toplam 2 L 250 mL su içti."}
  ],
  "hatalar": [
    {"yanlis": "Sayıları yan yana yazmak: 3 L 50 mL = 350 mL demek.", "dogru": "Önce litreyi çevir: 3 L = 3 000 mL. Sonra ekle: 3 000 + 50 = **3 050 mL**."},
    {"yanlis": "\"Uzun bardakta su daha yüksekte duruyor, öyleyse onda daha çok su var\" demek.", "dogru": "Sıvının yüksekliği kabın **şekline** bağlıdır. İnce kapta sıvı yükselir, geniş kapta yayılır. Miktarı anlamak için ölçü kabıyla ölçmek gerekir."},
    {"yanlis": "Farklı birimleri doğrudan toplamak: 1 L + 200 mL = 201 demek.", "dogru": "Önce **aynı birime** çevir: 1 L = 1 000 mL. 1 000 + 200 = 1 200 mL, yani 1 L 200 mL."}
  ]
},
"4mat-18": {
  "derin": [
    "İyi bir araştırma, iyi bir **soruyla** başlar. Sorun açık olmalı ve herkese **aynı biçimde** sorulmalı. Cevaplar da sayılabilir olmalı. \"Hangi sporu en çok seversin?\" iyi bir sorudur; cevapları gruplayıp sayabilirsin. Seçenekleri önceden belirlersen işin daha da kolaylaşır.",
    "Veri toplarken cevapları aklında tutmaya çalışma; hemen **çetele** tut. Her cevap için bir çizgi çekersin. Beşinci çizgiyi ötekilerin üstüne çapraz atarsın, böylece beşlik bir demet olur. Sonunda demetleri beşer beşer sayar, artan çizgileri eklersin. Hem hızlıdır hem de hata yapmanı zorlaştırır.",
    "Tablo sayıları düzenli gösterir ama **grafik** bir bakışta anlatır. Hangi sütun en uzun, hangisi en kısa, hangileri birbirine yakın? Sayıları tek tek okumadan görürsün. Gazetelerde, haberlerde, hava durumunda grafiklerin bu kadar çok kullanılmasının sebebi budur.",
    "Grafiğin yanındaki sayılara dikkat et. Sayılar her zaman birer birer artmaz. İkişer, beşer ya da onar artabilir. Bir sütunun boyunu okumadan önce \"Her aralık kaçı gösteriyor?\" diye bak. Sütun iki sayının tam ortasında bitiyorsa değeri de o iki sayının ortasıdır.",
    "Doğru bir sütun grafiğinde sütunlar **aynı genişlikte** olur, aralarında eşit boşluk bulunur ve hepsi **sıfırdan** başlar. Grafiğin bir başlığı olur; sütunların altında adlar, yanda sayılar yazar. Bunlar eksikse grafiğe bakan kişi neyin anlatıldığını anlayamaz."
  ],
  "ornekler": [
    {"soru": "Bir çetele tablosunda \"kedi\" satırında 3 tane beşlik demet ve 2 tane tek çizgi var. Kediyi kaç kişi seçmiştir?", "adimlar": ["Her demet 5 çizgidir. 3 demet: 3 × 5 = 15.", "Tek çizgileri ekle: 15 + 2 = 17.", "Kontrol: Beşer beşer say: 5, 10, 15; sonra 16, 17."], "sonuc": "Kediyi 17 kişi seçmiştir."},
    {"soru": "Bir sınıfın okuduğu kitap sayıları şöyle: Pazartesi 15, Salı 20, Çarşamba 10, Perşembe 25. En çok ve en az kitap okunan günler arasındaki fark kaçtır? Dört günde toplam kaç kitap okunmuştur?", "adimlar": ["En çok kitap okunan gün Perşembe: 25. En az okunan gün Çarşamba: 10.", "Fark: 25 − 10 = 15 kitap.", "Toplam: 15 + 20 = 35, 35 + 10 = 45, 45 + 25 = 70 kitap."], "sonuc": "Fark 15 kitaptır. Toplam 70 kitap okunmuştur."},
    {"soru": "Bir sütun grafiğinde yandaki sayılar 0, 2, 4, 6, 8 diye ikişer artıyor. Bir sütun 6 ile 8'in tam ortasında bitiyor. Bu sütun kaçı gösterir?", "adimlar": ["Önce aralığa bak: Sayılar ikişer ikişer artıyor.", "Sütun 6'yı geçmiş ama 8'e ulaşmamış. Tam ortada duruyor.", "6 ile 8'in ortasındaki sayı 7'dir."], "sonuc": "Sütun 7'yi gösterir."},
    {"soru": "30 kişilik bir sınıfta herkes sevdiği bir sporu seçti. Futbolu 12, basketbolu 9, yüzmeyi 4 kişi seçti. Geri kalanlar voleybolu seçti. Voleybol sütunu kaçı göstermelidir?", "adimlar": ["Bilinenleri topla: 12 + 9 = 21, 21 + 4 = 25 kişi.", "Sınıf 30 kişi. Kalanlar: 30 − 25 = 5 kişi.", "Kontrol: 12 + 9 + 4 + 5 = 30."], "sonuc": "Voleybol sütunu 5'i göstermelidir."}
  ],
  "hatalar": [
    {"yanlis": "Yandaki sayılara bakmadan sütunun kaç kare yüksekliğinde olduğunu sayıp onu cevap olarak yazmak.", "dogru": "Her kare her zaman 1'i göstermez. Yandaki sayılar ikişer artıyorsa 4 kare yüksekliğindeki sütun **8**'i gösterir. Önce aralığın kaç olduğuna bak."},
    {"yanlis": "\"Ankete kaç kişi katıldı?\" sorusuna en uzun sütunun sayısını yazmak.", "dogru": "En uzun sütun yalnızca **en çok seçileni** gösterir. Herkes tek bir cevap verdiyse katılan kişi sayısı **bütün sütunların toplamıdır**."},
    {"yanlis": "Çetelede beşinci çizgiyi de yan yana dik çekmek ve sonra sayarken karıştırmak.", "dogru": "Beşinci çizgi öteki dördün üstüne **çapraz** çekilir. Böylece demetler oluşur ve beşer beşer sayarsın: 5, 10, 15..."}
  ]
}
});
