DETAY_EKLE({
"3mat-01": {
  "derin": [
    "Elimizde yalnızca on rakam var: 0, 1, 2, 3, 4, 5, 6, 7, 8 ve 9. Bu on rakamla bütün sayıları yazabilmemizin sırrı **basamaklardır**. Aynı rakam, durduğu yere göre başka bir değer alır. 5 rakamı birler basamağında 5, onlar basamağında 50, yüzler basamağında 500 eder. Yani rakamın değeri, oturduğu koltuğa bağlıdır.",
    "Bunu parayla düşünmek işini kolaylaştırır. 347 lirayı 3 tane 100 liralık, 4 tane 10 liralık ve 7 tane 1 liralıkla ödeyebilirsin. Yüzlükler yüzler basamağını, onluklar onlar basamağını, birlikler birler basamağını gösterir. Çözümleme de tam olarak budur: **347 = 300 + 40 + 7**.",
    "**Sıfır**, boş koltuğu tutan bir bekçi gibidir. 508 sayısında hiç onluk yoktur ama onlar basamağı yine de yerinde durur. Sıfırı yazmazsan 5 rakamı yüzler basamağından onlar basamağına kayar ve sayı 58 olur. Küçücük bir sıfırı unutmak, sayıyı 450 azaltır!",
    "**Basamak değeri** ile **sayı değeri** aynı şey değildir. 472 sayısında 7'nin sayı değeri 7'dir, çünkü rakamın kendisi 7'dir. Basamak değeri ise 70'tir, çünkü onlar basamağında durur. Bir de şunu bil: aynı sayıyı farklı biçimlerde düşünebilirsin. 240 sayısı 2 yüzlük ve 4 onluktur; istersen buna 24 onluk da diyebilirsin."
  ],
  "ornekler": [
    {"soru": "\"Altı yüz dört\" sayısını rakamla yaz.", "adimlar": ["\"Altı yüz\" dedik: yüzler basamağına 6 yazarız.", "Hiç onluk söylenmedi: onlar basamağına 0 yazarız.", "\"Dört\" dedik: birler basamağına 4 yazarız."], "sonuc": "Sayı 604'tür."},
    {"soru": "835 sayısındaki rakamların basamak değerlerini bul ve sayıyı çözümle.", "adimlar": ["8 yüzler basamağında: basamak değeri 800.", "3 onlar basamağında: basamak değeri 30.", "5 birler basamağında: basamak değeri 5.", "Hepsini toplama biçiminde yaz."], "sonuc": "835 = 800 + 30 + 5."},
    {"soru": "4 yüzlük, 12 onluk ve 3 birlikten oluşan sayı kaçtır?", "adimlar": ["4 yüzlük 400 eder.", "12 onluğun 10 tanesi 1 yüzlük yapar; geriye 2 onluk kalır. Yani 12 onluk 120 eder.", "3 birlik 3 eder.", "Topla: 400 + 120 = 520, 520 + 3 = 523."], "sonuc": "Sayı 523'tür."},
    {"soru": "2, 7 ve 5 rakamlarını birer kez kullanarak yazabileceğin en büyük ve en küçük üç basamaklı sayıyı bul.", "adimlar": ["En değerli basamak yüzler basamağıdır. En büyük sayı için oraya en büyük rakamı koy: 7.", "Sonra sırayla 5 ve 2 gelir: 752.", "En küçük sayı için tam tersini yap: yüzler basamağına en küçük rakamı koy: 2.", "Sonra 5 ve 7 gelir: 257."], "sonuc": "En büyük sayı 752, en küçük sayı 257'dir."}
  ],
  "hatalar": [
    {"yanlis": "\"Beş yüz sekiz\" sayısını duyduğu gibi 5008 ya da sıfırsız 58 yazmak.", "dogru": "Üç basamaklı sayıda yalnızca **üç koltuk** vardır: yüzler, onlar, birler. Onluk yoksa o koltuğa 0 yazılır: 508."},
    {"yanlis": "363 sayısındaki iki 3'ün değerini aynı sanmak.", "dogru": "Rakam aynı olsa da basamaklar farklıdır. Soldaki 3'ün basamak değeri **300**, sağdaki 3'ün basamak değeri **3**'tür."},
    {"yanlis": "472 sayısında 7'nin basamak değeri sorulunca 7 demek.", "dogru": "7, rakamın **sayı değeridir**. Basamak değeri için durduğu yere bakarız: onlar basamağında olduğu için **70**'tir."}
  ]
},
"3mat-02": {
  "derin": [
    "Karşılaştırmaya neden hep **yüzler basamağından** başlarız? Çünkü tek bir yüzlük, 9 onluk ile 9 birliğin toplamından bile büyüktür: 100, 99'dan büyüktür. Bu yüzden 301 ile 299'u karşılaştırırken 299'daki dokuzlara aldanma. 3 yüzlük, 2 yüzlükten fazladır; **301 daha büyüktür**.",
    "Basamak sayıları farklıysa işin çok kolaydır. Üç basamaklı her sayı, iki basamaklı her sayıdan büyüktür. Çünkü en küçük üç basamaklı sayı 100, en büyük iki basamaklı sayı 99'dur. Kumbaranda 100 lira varsa, 99 lirası olan arkadaşından daha çok paran var demektir.",
    "Sayı doğrusu bir yol gibidir. Sağa doğru yürüdükçe sayılar büyür, sola doğru yürüdükçe küçülür. İki sayıdan hangisi daha sağdaysa o büyüktür. 468 ile 486'yı bu yolda düşün: 468'den sonra 470 gelir, sonra 480 gelir, 486 daha da ileridedir. 486 daha sağda kaldığı için büyüktür.",
    "Üç ya da daha çok sayıyı sıralarken hepsini birbirine karıştırma. Önce **en küçüğü** bul ve bir kenara yaz. Sonra kalanların en küçüğünü bul, onu da yanına yaz. Böyle devam et. Kitapları sayfa sayısına göre rafa dizerken de aynısını yaparız. Soruda \"küçükten büyüğe\" mi yoksa \"büyükten küçüğe\" mi dendiğine mutlaka bak."
  ],
  "ornekler": [
    {"soru": "574 ile 547 sayılarından hangisi büyüktür?", "adimlar": ["Yüzler basamağına bak: ikisinde de 5 var. Eşit.", "Onlar basamağına geç: birinde 7, diğerinde 4 var.", "7 onluk, 4 onluktan fazladır. Birler basamağına bakmaya gerek kalmadı."], "sonuc": "574, 547'den büyüktür."},
    {"soru": "398 ile 412 sayılarını karşılaştır.", "adimlar": ["Yüzler basamağına bak: 398'de 3, 412'de 4 yüzlük var.", "4 yüzlük, 3 yüzlükten fazladır.", "Yüzlükler farklı olduğu için diğer basamaklara bakmayız. 398'deki 9 ve 8 seni şaşırtmasın."], "sonuc": "412, 398'den büyüktür."},
    {"soru": "325, 352, 235 ve 253 sayılarını küçükten büyüğe sırala.", "adimlar": ["Yüzlüğü 2 olanlar daha küçüktür: 235 ve 253.", "Bu ikisinin onluklarına bak: 3 onluk, 5 onluktan azdır. Önce 235, sonra 253.", "Yüzlüğü 3 olanlar: 325 ve 352. Onluklara bak: 2 onluk, 5 onluktan azdır. Önce 325, sonra 352.", "Hepsini sırayla yaz."], "sonuc": "235, 253, 325, 352."},
    {"soru": "Mert 418, Elif 481, Can 408 sayfalık kitap okudu. En kalın kitabı kim okudu?", "adimlar": ["Üç sayının da yüzler basamağı 4. Eşit.", "Onlar basamağına bak: 418'de 1, 481'de 8, 408'de 0 var.", "En çok onluk 481'dedir."], "sonuc": "En kalın kitabı 481 sayfayla Elif okudu."}
  ],
  "hatalar": [
    {"yanlis": "Rakamları büyük diye 299'u 301'den büyük sanmak.", "dogru": "Önce **yüzler basamağına** bakılır. 301'de 3 yüzlük, 299'da 2 yüzlük vardır. 301 daha büyüktür."},
    {"yanlis": "Büyüktür ve küçüktür işaretlerinin yönünü karıştırmak.", "dogru": "İşaretin **açık ağzı** hep büyük sayıya, **sivri ucu** hep küçük sayıya bakar. İşareti koyduktan sonra bir kez sesli oku."},
    {"yanlis": "\"Küçükten büyüğe sırala\" denince büyükten küçüğe sıralamak.", "dogru": "Soruyu sonuna kadar oku. Küçükten büyüğe sıralamada **en küçük sayı en başa** yazılır. Bitirince ilk ve son sayıya bakarak kontrol et."}
  ]
},
"3mat-03": {
  "derin": [
    "Ritmik sayma, çarpım tablosunun kapısıdır. 6'şar sayarken söylediğin her sayı 6'nın bir katıdır: 6, 12, 18, 24... Dördüncü sırada 24 dedin; bu 4 × 6 = 24 demektir. Ritmik saymayı iyi bilen, çarpım tablosunu da kolay öğrenir. Geriye doğru saymak da aynı ritimle olur: 40, 32, 24, 16, 8.",
    "Örüntü, kuralı olan bir dizidir ve kural **her adımda** aynı kalır. Bu yüzden kuralı bulurken yalnızca ilk iki sayıya bakmak yetmez; diğer adımlarda da aynı farkın olup olmadığını kontrol etmelisin. Sayılar büyüyorsa ekleme, küçülüyorsa çıkarma yapılıyordur. Kaldırım taşları, kazak desenleri ve kilim motifleri de birer örüntüdür.",
    "Bir sayının tek mi çift mi olduğunu anlamak için neden yalnızca **birler basamağına** bakarız? Çünkü onluklar ve yüzlükler zaten ikişerli gruplara tam ayrılır: 10 nesne 5 çift eder. Açıkta kalan olup olmayacağını yalnızca birlikler belirler. 346 sayısında 6 çifttir, öyleyse 346 çifttir. 571 sayısında 1 tektir, öyleyse 571 tektir.",
    "Tek ve çift sayıları toplarken de bir düzen vardır. İki çift sayının toplamı çifttir: 4 + 6 = 10. İki tek sayının toplamı da çifttir, çünkü açıkta kalan iki tekli birbirine eş olur: 3 + 5 = 8. Bir tek ile bir çift sayının toplamı ise tektir: 3 + 4 = 7.",
    "Tahmin, yaklaşık ama işe yarar bir cevaptır. Sayıyı en yakın onluğa yuvarlarken sayı doğrusunu düşün: 68, 60 ile 70 arasındadır ve 70'e daha yakındır. 243 ise 240 ile 250 arasındadır ve 240'a daha yakındır. Tam ortadaki sayılarda, yani birler basamağı 5 olanlarda yukarı yuvarlarız: 45 için 50 deriz."
  ],
  "ornekler": [
    {"soru": "27'den başlayarak 9'ar ileri say. Dört adım sonra hangi sayıya varırsın?", "adimlar": ["1. adım: 27 + 9 = 36.", "2. adım: 36 + 9 = 45.", "3. adım: 45 + 9 = 54.", "4. adım: 54 + 9 = 63."], "sonuc": "Dört adım sonra 63'e varırsın."},
    {"soru": "80, 72, 64, 56, ? örüntüsünde sıradaki sayı kaçtır?", "adimlar": ["Sayılar küçülüyor; demek ki çıkarma var.", "Farklara bak: 80 − 72 = 8, 72 − 64 = 8, 64 − 56 = 8. Kural: 8'er azalıyor.", "Son sayıdan 8 çıkar: 56 − 8 = 48."], "sonuc": "Sıradaki sayı 48'dir."},
    {"soru": "458 sayısı tek midir, çift midir? Ondan sonra gelen ilk tek sayı hangisidir?", "adimlar": ["Birler basamağına bak: 8.", "8 çift bir rakamdır; öyleyse 458 çifttir.", "Tek ve çift sayılar sırayla gelir. Çift sayıdan bir sonraki sayı tektir: 458 + 1 = 459."], "sonuc": "458 çifttir. Sonraki ilk tek sayı 459'dur."},
    {"soru": "137 ve 284 sayılarını en yakın onluğa yuvarla.", "adimlar": ["137, 130 ile 140 arasındadır. Birler basamağı 7; 5'ten büyük olduğu için yukarı yuvarlanır: 140.", "284, 280 ile 290 arasındadır. Birler basamağı 4; 5'ten küçük olduğu için aşağı yuvarlanır: 280."], "sonuc": "137 için 140, 284 için 280 deriz."}
  ],
  "hatalar": [
    {"yanlis": "Azalan örüntüde eklemeye devam etmek: 50, 44, 38, ? için 44 yazmak.", "dogru": "Önce sayılar **artıyor mu, azalıyor mu** ona bak. Burada 6'şar azalıyor: 38 − 6 = **32**."},
    {"yanlis": "Sayının ilk rakamına bakıp karar vermek: 34 sayısına \"3 tek, öyleyse sayı tek\" demek.", "dogru": "Tek ya da çift olduğunu yalnızca **birler basamağı** söyler. 34'ün birler basamağı 4'tür; 34 çifttir."},
    {"yanlis": "45 sayısını en yakın onluğa yuvarlarken 40 demek.", "dogru": "Birler basamağı **5 ve daha büyükse** yukarı yuvarlarız. 45 için **50** deriz."}
  ]
},
"3mat-04": {
  "derin": [
    "Kesirde en önemli söz **eş** sözüdür. Bir pastayı ikiye bölersin ama bir parça kocaman, öteki küçücükse bunlara yarım diyemeyiz. Parçaların eş olması, hepsinin aynı büyüklükte olması demektir. Kardeşinle çikolatayı paylaşırken \"büyük yarım benim olsun\" demek aslında yanlıştır; yarımların büyüğü küçüğü olmaz.",
    "Payda büyüdükçe parça neden küçülür? Aynı ekmeği 2 kişi paylaşırsa herkese büyük bir parça düşer. Aynı ekmeği 8 kişi paylaşırsa parçalar incecik olur. Paydadaki sayıyı, ekmeği paylaşan kişi sayısı gibi düşün. Bu yüzden 1/8, 1/2'den küçüktür; 8 sayısı 2'den büyük olsa bile.",
    "Bir kesrin ne kadar olduğu, **hangi bütünden** alındığına bağlıdır. Büyük bir karpuzun yarısı ile küçük bir elmanın yarısı aynı büyüklükte değildir, ama ikisi de kendi bütününün yarısıdır. Kesirleri karşılaştırırken bütünlerin aynı olmasına dikkat ederiz.",
    "Kesir yalnızca pasta ya da elma için değildir; bir **çokluğun** da kesri olur. 20 bilyenin 1/4'ünü bulmak için bilyeleri 4 eş gruba ayırırsın: 20 ÷ 4 = 5. Demek ki bir çokluğun birim kesrini bulmak, bölme yapmaktır. Paydadaki sayı sana kaça böleceğini söyler.",
    "Birim kesirleri sayarak başka kesirler elde ederiz. Bir pizzayı 4 eş dilime ayırıp 3 dilimini yersen 3 tane 1/4 yemiş olursun; bu 3/4 diye yazılır. Dört dilimin dördünü de alırsan 4/4 olur ve bu **1 bütüne** eşittir. Pay ile payda aynıysa elinde bütünün tamamı vardır."
  ],
  "ornekler": [
    {"soru": "24 cevizin 1/4'ü kaç cevizdir?", "adimlar": ["Payda 4: cevizleri 4 eş gruba ayıracağız.", "24 ÷ 4 = 6. Her grupta 6 ceviz olur.", "Pay 1: bu gruplardan 1 tanesini alırız."], "sonuc": "24 cevizin 1/4'ü 6 cevizdir."},
    {"soru": "Aynı büyüklükteki iki pastadan biri 3, diğeri 6 eş dilime ayrıldı. 1/3 mü büyüktür, 1/6 mı?", "adimlar": ["1/3: pasta 3 eş parçaya ayrılmış, 1 parça alınmış.", "1/6: pasta 6 eş parçaya ayrılmış, 1 parça alınmış.", "Pasta ne kadar çok parçaya ayrılırsa dilim o kadar küçülür. 3 parçalı pastanın dilimi daha büyüktür."], "sonuc": "1/3, 1/6'dan büyüktür."},
    {"soru": "Bir şerit 8 eş parçaya ayrıldı ve 3 parçası boyandı. Boyalı kısım hangi kesirle gösterilir?", "adimlar": ["Bütün kaç eş parçaya ayrıldı? 8. Bu sayı paydadır, çizginin altına yazılır.", "Kaç parça boyandı? 3. Bu sayı paydır, çizginin üstüne yazılır.", "Kesri yaz: 3/8."], "sonuc": "Boyalı kısım 3/8'dir."},
    {"soru": "Can'ın 16 bilyesi var. Bilyelerinin yarısını kardeşine, çeyreğini arkadaşına verdi. Toplam kaç bilye verdi?", "adimlar": ["Yarısı: 16 ÷ 2 = 8 bilye.", "Çeyreği: 16 ÷ 4 = 4 bilye.", "Verdiklerini topla: 8 + 4 = 12."], "sonuc": "Can toplam 12 bilye verdi."}
  ],
  "hatalar": [
    {"yanlis": "Paydası büyük olan kesri büyük sanmak: \"8, 2'den büyük; öyleyse 1/8 de 1/2'den büyük.\"", "dogru": "Payda, bütünün kaç parçaya bölündüğünü söyler. Parça sayısı arttıkça parçalar **küçülür**. 1/2, 1/8'den büyüktür."},
    {"yanlis": "Eş olmayan parçalara kesir adı vermek: rastgele üçe bölünmüş bir şeklin bir parçasına 1/3 demek.", "dogru": "Kesir diyebilmek için parçaların **eş** olması gerekir. Önce parçaların aynı büyüklükte olup olmadığına bak."},
    {"yanlis": "Pay ile paydanın yerini karıştırmak: 4 eş parçadan 1'i için 4/1 yazmak.", "dogru": "Bütünün kaç parçaya ayrıldığı **alta** (payda), kaç parça alındığı **üste** (pay) yazılır: 1/4."}
  ]
},
"3mat-05": {
  "derin": [
    "Saatin iki kolu farklı hızda yürür. Yelkovan bir saatte saatin çevresinde tam bir tur atar. Akrep ise aynı sürede yalnızca bir rakamdan sonrakine ilerler. Bu yüzden saat 4.30'da akrep tam 4'ün üstünde durmaz; 4 ile 5'in **tam ortasındadır**. Akrep iki rakamın arasındaysa saat, geride bıraktığı rakamdır.",
    "Saatin üstünde 12 rakam vardır ve bir saat 60 dakikadır. 60 dakikayı 12 aralığa paylaştırırsan her aralığa 5 dakika düşer. İşte bu yüzden yelkovan 1'deyken 5, 2'deyken 10, 3'teyken 15 dakika deriz. Aslında 5'in çarpım tablosunu kullanırsın: yelkovan 7'deyse 7 × 5 = 35 dakika.",
    "Yarım ve çeyrek sözleri kesirlerden gelir. Saatin yüzünü bir pasta gibi düşün. Yelkovan 12'den 6'ya gelince turun yarısını dolaşmıştır: yarım saat, yani 30 dakika. 12'den 3'e gelince turun dörtte birini dolaşmıştır: çeyrek saat, yani 15 dakika. Yelkovan 9'dayken turun bitmesine bir çeyrek kalmıştır; bu yüzden \"çeyrek var\" deriz.",
    "Zaman hesaplarında dikkat edeceğin şey şudur: dakikalar 100'e kadar değil, **60'a** kadar gider. 9.50'den 20 dakika sonrası 9.70 olmaz! Önce 10 dakika ile saati tamamlarsın: 10.00. Kalan 10 dakikayı eklersin: 10.10. Önce saat başına varıp sonra devam etmek en güvenli yoldur.",
    "Bir gün 24 saattir ama saatin üstünde 12 rakam vardır. Bu yüzden akrep bir günde iki tur atar. Sabah 8'de okula giderken de akşam 8'de yemekten sonra da saat aynı görünür. Karışmasın diye \"sabah 8\", \"akşam 8\" ya da \"öğleden önce\", \"öğleden sonra\" deriz."
  ],
  "ornekler": [
    {"soru": "Akrep 7 ile 8 arasında, yelkovan 4'ün üstünde. Saat kaçtır?", "adimlar": ["Akrep 7'yi geçmiş, 8'e varmamış: saat 7.", "Yelkovan 4'te. Her rakam 5 dakikadır: 4 × 5 = 20 dakika.", "Saati ve dakikayı birlikte yaz."], "sonuc": "Saat 7.20'dir."},
    {"soru": "Maç 3.45'te başladı ve 30 dakika sürdü. Maç saat kaçta bitti?", "adimlar": ["3.45'ten saat başına kaç dakika var? 15 dakika. 3.45'ten 15 dakika sonrası 4.00'tür.", "30 dakikanın 15'ini kullandık. Geriye 30 − 15 = 15 dakika kaldı.", "4.00'e 15 dakika ekle: 4.15."], "sonuc": "Maç 4.15'te bitti."},
    {"soru": "Elif 8.20'de evden çıktı, 8.55'te okula vardı. Yolculuğu kaç dakika sürdü?", "adimlar": ["İki saat de 8 ile başlıyor; yalnızca dakikalar değişmiş.", "Bitiş dakikasından başlangıç dakikasını çıkar: 55 − 20 = 35."], "sonuc": "Yolculuk 35 dakika sürdü."},
    {"soru": "Bir çizgi film 1 saat 25 dakika sürüyor. Bu süre kaç dakikadır?", "adimlar": ["1 saat 60 dakikadır.", "Üstüne 25 dakikayı ekle: 60 + 25 = 85."], "sonuc": "Çizgi film 85 dakika sürer."}
  ],
  "hatalar": [
    {"yanlis": "Akrep ile yelkovanı karıştırmak: saat tam 3 iken \"on ikiyi çeyrek geçiyor\" diye okumak.", "dogru": "**Kısa kol (akrep) saati**, **uzun kol (yelkovan) dakikayı** gösterir. Önce kısa kola bak, saati söyle; sonra uzun kola bak, dakikayı söyle."},
    {"yanlis": "Saat 4.45 iken akrep 5'e yakın durduğu için 5.45 demek.", "dogru": "Akrep henüz 5'e **varmamıştır**. Saat, akrebin geride bıraktığı rakamdır: 4.45, yani beşe çeyrek var."},
    {"yanlis": "9.50'ye 20 dakika ekleyip 9.70 yazmak.", "dogru": "Bir saat **60 dakikadır**. Dakikalar 60'ı bulunca yeni bir saat başlar: 9.50'den 10 dakika sonra 10.00, 10 dakika daha sonra **10.10** olur."}
  ]
},
"3mat-06": {
  "derin": [
    "Eskiden insanlar uzunlukları karışla, adımla, ayakla ölçerdi. Ama herkesin karışı aynı değildir! Senin 10 karışın, bir büyüğünün 7 karışı edebilir. Kumaş alırken ya da ev yaparken bu büyük karışıklık çıkarır. Bu yüzden herkes için aynı olan birimler kullanırız: **santimetre, metre ve kilometre**. 1 metre her yerde aynı uzunluktadır.",
    "Doğru birimi seçmek işini kolaylaştırır. Kalemin boyunu kilometreyle, iki şehrin arasını santimetreyle söylemek çok zor olurdu. Küçük şeyler için küçük birim, büyük mesafeler için büyük birim seçeriz. Parmağının genişliği yaklaşık 1 santimetre, bir kapının genişliği yaklaşık 1 metredir. 1 kilometre ise yaklaşık 15 dakikalık bir yürüyüş kadardır.",
    "Birim küçüldükçe sayı büyür. Aynı ipi metreyle ölçersen 3 dersin, santimetreyle ölçersen 300 dersin. İp uzamadı; yalnızca daha küçük bir birimle saydın. Metreyi santimetreye çevirirken her metre için 100 sayarsın: 4 m, 400 cm eder. Santimetreyi metreye çevirirken içinde kaç tane 100 olduğuna bakarsın.",
    "Cetvelde ölçtüğümüz şey çizgiler değil, çizgilerin **arasındaki boşluklardır**. 0 ile 1 arası birinci santimetredir. Bu yüzden ölçmeye 0'dan başlarız. Cetvelinin ucu kırıksa üzülme: nesnenin ucunu 2'ye koy, bittiği yere bak. 2'den 9'a kadar uzanıyorsa boyu 9 − 2 = 7 cm'dir."
  ],
  "ornekler": [
    {"soru": "3 m 45 cm kaç santimetredir?", "adimlar": ["1 metre 100 santimetredir. 3 metre 300 santimetre eder.", "Üstüne 45 santimetreyi ekle: 300 + 45 = 345."], "sonuc": "3 m 45 cm = 345 cm."},
    {"soru": "480 cm kaç metre kaç santimetredir?", "adimlar": ["480'in içinde kaç tane 100 var? 4 tane: 400 cm, 4 metre eder.", "Geriye kalan: 480 − 400 = 80 cm.", "İkisini birlikte yaz."], "sonuc": "480 cm = 4 m 80 cm."},
    {"soru": "Bir kalemin bir ucu cetvelde 3'te, diğer ucu 11'de duruyor. Kalem kaç santimetredir?", "adimlar": ["Kalem 0'dan başlamıyor; bu yüzden bitiş sayısını doğrudan okuyamayız.", "Bitiş sayısından başlangıç sayısını çıkar: 11 − 3 = 8."], "sonuc": "Kalemin boyu 8 cm'dir."},
    {"soru": "Zeynep'in evi okula 400 metre uzakta. Zeynep okula gidip geri dönüyor. Yürüdüğü yol 1 kilometreden kaç metre eksiktir?", "adimlar": ["Gidiş 400 m, dönüş 400 m: 400 + 400 = 800 m.", "1 kilometre 1000 metredir.", "Farkı bul: 1000 − 800 = 200."], "sonuc": "Zeynep'in yürüdüğü yol 1 kilometreden 200 metre eksiktir."}
  ],
  "hatalar": [
    {"yanlis": "Cetvelle ölçerken nesnenin ucunu 1'e ya da cetvelin kenarına koymak.", "dogru": "Ölçme **0 çizgisinden** başlar. Başka bir sayıdan başladıysan bitiş sayısından başlangıç sayısını çıkar."},
    {"yanlis": "2 m 5 cm'yi 25 cm ya da 250 cm diye yazmak.", "dogru": "2 metre 200 santimetredir. Üstüne 5 santimetre eklenir: 200 + 5 = **205 cm**."},
    {"yanlis": "Yalnızca sayıya bakıp 150 cm'yi 2 m'den uzun sanmak.", "dogru": "Karşılaştırmadan önce **birimleri aynı yap**. 2 m, 200 cm'dir; 200 cm, 150 cm'den uzundur."}
  ]
},
"3mat-07": {
  "derin": [
    "Bir nesnenin ağır mı hafif mi olduğunu elimizle tartarak tahmin edebiliriz ama elimiz bizi yanıltabilir. İki torbayı kaldırıp \"bu daha ağır\" dersin; arkadaşın tam tersini söyleyebilir. Tartı aletleri ise herkes için aynı sonucu verir. Bu yüzden manavda, pazarda, fırında ve doktorda hep **tartarak** ölçülür.",
    "Gram çok küçük bir birimdir: küçük bir ataş yaklaşık 1 gram gelir. Kilogram ise 1000 gramdır; yani bin tane ataş kadar! 1 litrelik dolu bir su şişesi yaklaşık 1 kilogramdır. Bu iki örneği aklında tutarsan tahmin yapmak kolaylaşır: silgi için gram, karpuz için kilogram demek gerektiğini hemen anlarsın.",
    "Kilogramı da kesirlerle parçalarız. 1000 gramı iki eş parçaya ayırırsan her biri 500 gramdır: **yarım kilogram**. Dört eş parçaya ayırırsan her biri 250 gramdır: **çeyrek kilogram**. Bakkaldan \"yarım kilo peynir\" istediğinde 500 gram, \"çeyrek kilo zeytin\" istediğinde 250 gram alırsın.",
    "Eşit kollu terazi bir tahterevalli gibi çalışır: ağır taraf aşağı iner. İki kefe aynı hizadaysa kütleler eşittir. Bir kefeye elmaları, diğerine kütlesini bildiğimiz ağırlıkları koyarız. Terazi dengeye gelince ağırlıkları toplarız. Kefede 500 gramlık ve 200 gramlık iki ağırlık varsa elmalar 700 gramdır."
  ],
  "ornekler": [
    {"soru": "Annen 250 g peynir ve 500 g zeytin aldı. Aldıkları toplam kaç gramdır? 1 kilogramdan kaç gram eksiktir?", "adimlar": ["Topla: 250 + 500 = 750 g.", "1 kilogram 1000 gramdır.", "Farkı bul: 1000 − 750 = 250 g."], "sonuc": "Toplam 750 g'dır; 1 kilogramdan 250 g eksiktir."},
    {"soru": "Bir paket makarna 500 g geliyor. 2 paket makarna kaç kilogramdır?", "adimlar": ["İki paketi topla: 500 + 500 = 1000 g.", "1000 gram 1 kilogram eder."], "sonuc": "2 paket makarna 1 kg'dır."},
    {"soru": "Eşit kollu terazinin bir kefesinde birbirine eş 3 portakal, diğer kefesinde 600 g ağırlık var. Terazi dengede. Bir portakal kaç gramdır?", "adimlar": ["Terazi dengede: 3 portakal toplam 600 g'dır.", "Portakallar eş olduğu için 600'ü 3 eş parçaya ayırırız.", "6 yüzlük 3'e paylaştırılırsa her birine 2 yüzlük düşer: 600 ÷ 3 = 200."], "sonuc": "Bir portakal 200 g'dır."},
    {"soru": "Can tartıya tek başına çıkınca 28 kg, okul çantasıyla çıkınca 32 kg geliyor. Çantası kaç kilogramdır?", "adimlar": ["Çantalı tartım, Can ile çantanın toplamıdır: 32 kg.", "Can'ın kütlesini çıkarırsak çanta kalır: 32 − 28 = 4."], "sonuc": "Çanta 4 kg'dır."}
  ],
  "hatalar": [
    {"yanlis": "Terazide yukarıda duran kefeyi \"yükseldi, öyleyse ağır\" diye düşünmek.", "dogru": "Tahterevalliyi hatırla: **ağır olan aşağı iner**, hafif olan yukarı çıkar."},
    {"yanlis": "Yarım kilogramı 50 gram, çeyrek kilogramı 25 gram sanmak.", "dogru": "1 kilogram **1000 gramdır**. Yarısı 500 gram, çeyreği 250 gramdır."},
    {"yanlis": "Birimi rastgele seçmek: \"Karpuz 4 gram geldi\" ya da \"Silgi 20 kilogram\" demek.", "dogru": "Hafif şeyler **gramla**, ağır şeyler **kilogramla** söylenir. Karpuz 4 kilogram, silgi 20 gram olabilir. Cevabını yazınca \"Bu mümkün mü?\" diye düşün."}
  ]
},
"3mat-08": {
  "derin": [
    "Para olmasaydı alışveriş nasıl olurdu? Çok eskiden insanlar takas yapardı: bir sepet yumurta verip bir testi süt alırlardı. Ama yumurtası olan kişi süt değil de ayakkabı isterse iş zorlaşırdı. Para bu sorunu çözer: herkesin kabul ettiği ortak bir ölçüdür. Her şeyin değerini lira ve kuruşla söyleriz.",
    "Lira ile kuruş arasındaki bağ, metre ile santimetre arasındaki bağa benzer: **1 lira 100 kuruştur**. Bu yüzden 50 kuruş yarım lira, 25 kuruş çeyrek liradır. Kuruşlar 100'ü bulunca 1 lira eder. 75 kuruşun üstüne 50 kuruş koyarsan 125 kuruş olur; bu da 1 lira 25 kuruş demektir.",
    "Aynı tutarı farklı paralarla ödeyebilirsin. 20 lirayı tek bir 20 liralıkla, iki tane 10 liralıkla ya da dört tane 5 liralıkla verebilirsin. Paranın **sayısı** değil **değeri** önemlidir. Avucunda 6 tane 1 liralık olan çocuğun, elinde tek bir 10 liralık olan çocuktan daha az parası vardır.",
    "Para üstünü bulmanın bir yolu çıkarma yapmaktır. Bir başka yolu da **üstüne saymaktır**. 65 liralık kitap için 100 lira verdiysen 65'ten başla: 5 lira eklersen 70 olur, 30 lira daha eklersen 100 olur. Eklediklerin 5 + 30 = 35 liradır; para üstün budur.",
    "Alışverişten önce paranın yetip yetmeyeceğini **tahmin** etmek iyi bir alışkanlıktır. Fiyatları en yakın onluğa yuvarla ve topla. 19 liralık defter ile 28 liralık boya için 20 + 30 = 50 lira dersin. Cebinde 50 lira varsa paran yeter; gerçek tutar 19 + 28 = 47 liradır."
  ],
  "ornekler": [
    {"soru": "4 TL 75 kuruş kaç kuruştur?", "adimlar": ["1 TL 100 kuruştur. 4 TL 400 kuruş eder.", "Üstüne 75 kuruşu ekle: 400 + 75 = 475."], "sonuc": "4 TL 75 kuruş = 475 kuruş."},
    {"soru": "Mert kantinden 18 liralık meyve suyu ve 27 liralık tost aldı. Kasaya 50 lira verdi. Kaç lira para üstü alır?", "adimlar": ["Önce toplam harcamayı bul: 18 + 27 = 45 lira.", "Verdiği paradan harcamayı çıkar: 50 − 45 = 5.", "Kontrol: 45 + 5 = 50. Doğru."], "sonuc": "Mert 5 lira para üstü alır."},
    {"soru": "260 kuruş kaç lira kaç kuruştur?", "adimlar": ["260'ın içinde kaç tane 100 var? 2 tane: 200 kuruş, 2 lira eder.", "Geriye kalan: 260 − 200 = 60 kuruş."], "sonuc": "260 kuruş = 2 TL 60 kuruş."},
    {"soru": "35 lirayı en az sayıda kâğıt parayla nasıl ödersin?", "adimlar": ["En az sayıda para için en büyük paradan başla. 50 liralık fazla gelir; 20 liralık olur. Kalan: 35 − 20 = 15 lira.", "15 liraya sığan en büyük para 10 liralık. Kalan: 15 − 10 = 5 lira.", "5 lira için bir tane 5 liralık yeter."], "sonuc": "Bir 20 liralık, bir 10 liralık ve bir 5 liralık: 3 tane parayla ödersin."}
  ],
  "hatalar": [
    {"yanlis": "Sayısı çok olan parayı daha değerli sanmak: 6 tane 1 liralığı, bir tane 10 liralıktan çok saymak.", "dogru": "Paraların **adedine değil değerine** bakılır. 6 tane 1 liralık 6 lira eder; 10 liralık daha değerlidir."},
    {"yanlis": "3 TL 5 kuruşu 35 kuruş ya da 350 kuruş diye yazmak.", "dogru": "3 TL 300 kuruştur. Üstüne 5 kuruş eklenir: 300 + 5 = **305 kuruş**."},
    {"yanlis": "İki ürün alındığında para üstünü bulurken yalnızca birinin fiyatını çıkarmak.", "dogru": "Önce aldıklarının fiyatlarını **topla**, sonra bu toplamı verdiğin paradan çıkar."}
  ]
},
"3mat-09": {
  "derin": [
    "Eldeli toplamadaki \"elde\" aslında bir **paketlemedir**. Birler basamağında 12 birlik toplandıysa bunların 10 tanesini bir onluk paketi yaparız ve onlar basamağına göndeririz; 2 birlik yerinde kalır. Onluklar 10'u bulursa bu kez 10 onluğu bir yüzlük yaparız. Yumurtaları 10'luk kolilere koymak gibi: koli dolunca rafa çıkar.",
    "Toplamaya neden birler basamağından başlarız? Çünkü elde hep **sola**, bir üst basamağa gider. Yüzlerden başlasaydın, sonradan gelen eldeler yüzünden yazdığın rakamı silip düzeltmen gerekirdi. Birlerden başlayınca her basamağa yalnızca bir kez uğrarsın.",
    "Sayıları alt alta yazarken basamakları hizalamak çok önemlidir, çünkü yalnızca **aynı türden** şeyler toplanır: birlikler birliklerle, onluklar onluklarla. 245 ile 32'yi toplarken 32'yi sağa yaslarsın. 32'deki 3, onlar basamağının altına gelmelidir. Sola yaslarsan 3 onluğu yüzlük sanmış olursun ve sonuç yanlış çıkar.",
    "İşlemden önce tahmin yapmak, büyük hataları yakalamanı sağlar. 398 + 205 için 400 + 200 = 600 dersin. Sonucu 603 bulursan için rahat eder. 503 ya da 1603 gibi bir sayı çıkarsa bir yerde hata olduğunu hemen anlarsın. Tahmin, cevabın kendisi değil, cevabın **bekçisidir**.",
    "Zihinden toplarken sayıları işine geldiği gibi parçalayabilirsin, çünkü toplamada sıra sonucu değiştirmez. 46 + 37 için 46 + 30 = 76, sonra 76 + 7 = 83 dersin. Ya da 37'den 4 alıp 46'yı 50'ye tamamlarsın: 50 + 33 = 83. İki yol da aynı yere çıkar; sana kolay geleni seç."
  ],
  "ornekler": [
    {"soru": "476 + 258 işlemini yap.", "adimlar": ["Birler: 6 + 8 = 14. 4'ü yaz, elde 1 onluk var.", "Onlar: 7 + 5 = 12, eldeyle 13. 3'ü yaz, elde 1 yüzlük var.", "Yüzler: 4 + 2 = 6, eldeyle 7.", "Tahminle kontrol et: 500 + 300 = 800. Sonuç buna yakın olmalı."], "sonuc": "476 + 258 = 734."},
    {"soru": "245 + 32 işlemini alt alta yazarak yap.", "adimlar": ["32'yi sağa yasla: 2 birlerin, 3 onların altına gelsin. Yüzler basamağının altı boş kalır.", "Birler: 5 + 2 = 7.", "Onlar: 4 + 3 = 7.", "Yüzler: 2'nin altında bir şey yok; 2 aynen iner."], "sonuc": "245 + 32 = 277."},
    {"soru": "199 + 146 işlemini zihinden yap.", "adimlar": ["199, 200'e çok yakın. 146'dan 1 alıp 199'a ver.", "Artık işlem 200 + 145 oldu.", "200 + 145 = 345."], "sonuc": "199 + 146 = 345."},
    {"soru": "Okul kütüphanesinde 367 hikâye kitabı ve 285 bilgi kitabı var. Kütüphanede toplam kaç kitap vardır?", "adimlar": ["İkisi bir araya geliyor: toplama yapacağız. 367 + 285.", "Birler: 7 + 5 = 12. 2'yi yaz, elde 1.", "Onlar: 6 + 8 = 14, eldeyle 15. 5'i yaz, elde 1.", "Yüzler: 3 + 2 = 5, eldeyle 6."], "sonuc": "Kütüphanede 652 kitap vardır."}
  ],
  "hatalar": [
    {"yanlis": "Eldeyi unutmak: 358 + 264 işleminde 512 bulmak.", "dogru": "Bir basamağın toplamı 10 ya da daha fazlaysa **elde** bir sonraki basamağa eklenir. Eldeyi o basamağın üstüne küçük yaz ki unutma. Doğru sonuç 622'dir."},
    {"yanlis": "Basamak toplamını olduğu gibi yazmak: 28 + 17 işleminde 8 + 7 = 15'i yazıp sonucu 315 bulmak.", "dogru": "Her basamağa **tek rakam** yazılır. 15'in 5'i yazılır, 1 onluk elde olur: 2 + 1 + 1 = 4. Sonuç 45'tir."},
    {"yanlis": "245 + 32 işleminde 32'yi sola yaslayıp 565 bulmak.", "dogru": "Sayılar **sağdan** hizalanır: birlikler birliklerin altına gelir. Doğru sonuç 277'dir."}
  ]
},
"3mat-10": {
  "derin": [
    "Çıkarma yalnızca \"eksiltmek\" değildir. Üç ayrı durumda çıkarma yaparız. **Ayırma:** 15 cevizin 6'sını yedin, kaç kaldı? **Karşılaştırma:** Senin 15, arkadaşının 6 cevizi var; kaç fazlan var? **Tamamlama:** 6 cevizin var, 15 olması için kaç ceviz daha gerekir? Üçünde de işlem aynıdır: 15 − 6 = 9.",
    "Onluk bozmak, para bozdurmaya benzer. Cebinde 4 tane 10 liralık ve 2 tane 1 liralık var; 5 lira vermen gerek. 1 liralıkların yetmez. Bir 10 liralığı bozdurup on tane 1 liralık yaparsın. Artık 3 onluğun ve 12 birliğin var. Paran azalmadı, yalnızca şekli değişti: 42 hâlâ 42'dir. Şimdi 12 − 5 = 7 yapabilirsin.",
    "Onlar basamağında 0 varsa bozacak onluk yoktur; o zaman bir adım daha sola gidersin. 402 − 157 işleminde önce 1 yüzlüğü bozup 10 onluk yaparsın. Sonra bu onluklardan birini bozup 10 birlik yaparsın. Elinde 3 yüzlük, 9 onluk ve 12 birlik olur. Artık her basamakta rahatça çıkarırsın ve 245 bulursun.",
    "Toplamada sayıların yerini değiştirebilirsin ama çıkarmada **değiştiremezsin**. 8 − 3 ile 3 − 8 aynı şey değildir; 3 cevizin içinden 8 ceviz veremezsin. Bu yüzden alt alta çıkarmada her basamakta hep üstteki rakamdan alttakini çıkarırız. Üstteki küçükse rakamları ters çevirmek yok; komşu basamaktan bozmak var.",
    "Toplama ile çıkarma birbirinin tersidir; birinin yaptığını diğeri geri alır. Bu yüzden çıkarmanın sağlamasını toplamayla yaparız. 742 − 365 = 377 bulduysan 377 ile 365'i topla; 742 çıkarsa işlemin doğrudur. Para üstünü kontrol ederken de böyle yaparsın: para üstü ile fiyatı toplayınca verdiğin para çıkmalıdır."
  ],
  "ornekler": [
    {"soru": "631 − 247 işlemini yap.", "adimlar": ["Birler: 1'den 7 çıkmaz. Onlardan 1 onluk boz: 11 − 7 = 4. Onlar basamağında 2 kaldı.", "Onlar: 2'den 4 çıkmaz. Yüzlerden 1 yüzlük boz: 12 − 4 = 8. Yüzler basamağında 5 kaldı.", "Yüzler: 5 − 2 = 3.", "Sağlama: 384 + 247 = 631. Doğru."], "sonuc": "631 − 247 = 384."},
    {"soru": "500 − 268 işlemini yap.", "adimlar": ["Birlerde ve onlarda 0 var. Önce 1 yüzlüğü boz: 4 yüzlük, 10 onluk oldu.", "Şimdi 1 onluğu boz: 9 onluk, 10 birlik oldu.", "Birler: 10 − 8 = 2. Onlar: 9 − 6 = 3. Yüzler: 4 − 2 = 2.", "Sağlama: 232 + 268 = 500. Doğru."], "sonuc": "500 − 268 = 232."},
    {"soru": "300 − 198 işlemini zihinden yap.", "adimlar": ["198, 200'e çok yakın. Önce 200 çıkar: 300 − 200 = 100.", "2 fazla çıkardın. Bu 2'yi geri ekle: 100 + 2 = 102."], "sonuc": "300 − 198 = 102."},
    {"soru": "Bir çiftlikte 425 tavuk vardı. 178 tavuk satıldı. Çiftlikte kaç tavuk kaldı?", "adimlar": ["\"Kaldı\" diyor: çıkarma yapacağız. 425 − 178.", "Birler: 5'ten 8 çıkmaz. 1 onluk boz: 15 − 8 = 7. Onlarda 1 kaldı.", "Onlar: 1'den 7 çıkmaz. 1 yüzlük boz: 11 − 7 = 4. Yüzlerde 3 kaldı.", "Yüzler: 3 − 1 = 2.", "Sağlama: 247 + 178 = 425. Doğru."], "sonuc": "Çiftlikte 247 tavuk kaldı."}
  ],
  "hatalar": [
    {"yanlis": "Üstteki rakam küçük olunca rakamları ters çevirip büyükten küçüğü çıkarmak: 742 − 365 için 423 bulmak.", "dogru": "Her basamakta **üstteki rakamdan alttaki** çıkarılır. Üstteki küçükse yandaki basamaktan bozulur. Doğru sonuç 377'dir."},
    {"yanlis": "Onluk bozduktan sonra onlar basamağını azaltmayı unutmak: 52 − 27 için 35 bulmak.", "dogru": "Bir onluk bozduysan onlar basamağında **1 eksik** kalır. 5 onluk 4 olur: 4 − 2 = 2. Sonuç 25'tir. Bozduğun rakamın üstünü çizip yenisini yaz."},
    {"yanlis": "500 − 268 işleminde onlar basamağını da 10 sayıp 242 bulmak.", "dogru": "Yüzlükten gelen 10 onluğun **biri birliklere bozulur**; onlar basamağında 9 kalır. 9 − 6 = 3. Doğru sonuç 232'dir."}
  ]
},
"3mat-11": {
  "derin": [
    "Çarpma, **eşit grupları hızlıca saymanın** yoludur. Masada 4 tabak ve her tabakta 6 kurabiye varsa, kurabiyeleri tek tek saymak yerine \"4 tane 6\" deriz ve 4 × 6 yazarız. Gruplar eşit değilse çarpma yapamayız; o zaman toplamamız gerekir.",
    "Çarpmayı **sıra ve sütun** olarak da düşünebilirsin. Bir yumurta kolisinde 3 sıra ve her sırada 10 yumurta varsa koli 3 × 10 = 30 yumurta alır. Koliyi yan çevirirsen 10 sıra ve 3 sütun görürsün ama yumurta sayısı değişmez. İşte bu yüzden **3 × 10 ile 10 × 3 aynıdır**.",
    "Bilmediğin bir çarpmayı, **bildiğin bir çarpmadan** bulabilirsin. 6 × 7'yi unuttuysan 5 × 7 = 35'i düşün; bir tane 7 daha eklersin: 35 + 7 = 42. Aynı şekilde 9 × 6 için 10 × 6 = 60'tan bir tane 6 çıkarırsın: 54.",
    "İki basamaklı bir sayıyı çarparken sayıyı **onluk ve birlik** diye ayırırız. 23 × 4 demek, 20 × 4 ile 3 × 4'ün toplamı demektir: 80 + 12 = 92. Alt alta çarpmada \"elde\" dediğimiz şey, birliklerden çıkan bu fazladan onluklardır."
  ],
  "ornekler": [
    {"soru": "Bir kutuda 8 kalem var. 5 kutuda kaç kalem olur?", "adimlar": ["Gruplar eşit mi? Evet, her kutuda 8 kalem var. Çarpma yapabiliriz.", "Kaç grup var? 5. Her grupta kaç tane var? 8. İşlem: 5 × 8.", "5'ler kolaydır: 8'in 10 katı 80, yarısı 40."], "sonuc": "5 × 8 = 40 kalem."},
    {"soru": "7 × 6 işleminin sonucunu, bildiğin bir işlemden yararlanarak bul.", "adimlar": ["5 × 6 = 30 olduğunu biliyoruz.", "7 tane 6 için iki tane 6 daha gerekir: 2 × 6 = 12.", "İkisini topla: 30 + 12."], "sonuc": "7 × 6 = 42."},
    {"soru": "36 × 4 işlemini yap.", "adimlar": ["Birlikleri çarp: 4 × 6 = 24. 4'ü yaz, elde 2 onluk var.", "Onlukları çarp: 4 × 3 = 12 onluk.", "Eldeyi ekle: 12 + 2 = 14 onluk, yani 140.", "Kontrol et: 30 × 4 = 120 ve 6 × 4 = 24; 120 + 24 = 144."], "sonuc": "36 × 4 = 144."},
    {"soru": "Bir otoparkta 6 sıra var. Her sırada 9 araba duruyor. Otoparkta kaç araba vardır?", "adimlar": ["6 sıra, her sırada 9 araba: 6 × 9.", "9'lar için 10 katından bir tane çıkar: 6 × 10 = 60.", "60 − 6 = 54.", "Kontrol: 5 + 4 = 9, dokuzlar tablosuna uyuyor."], "sonuc": "Otoparkta 54 araba vardır."}
  ],
  "hatalar": [
    {"yanlis": "3 × 4 işlemini 3 + 4 gibi düşünüp 7 bulmak.", "dogru": "3 × 4, **üç tane 4** demektir: 4 + 4 + 4 = 12. Çarpma, aynı sayıyı tekrar tekrar toplamaktır."},
    {"yanlis": "36 × 4 işleminde eldeyi unutup 124 yazmak.", "dogru": "Birliklerden çıkan 2 onluğu, onlukları çarptıktan **sonra** eklemeliyiz: 12 + 2 = 14. Sonuç 144'tür."},
    {"yanlis": "Bir sayıyı 0 ile çarpınca sayının kendisini yazmak: 8 × 0 = 8.", "dogru": "0 ile çarpmak \"hiç grup yok\" demektir, sonuç **0** olur. Sayının kendisi, 1 ile çarpınca çıkar: 8 × 1 = 8."}
  ]
},
"3mat-12": {
  "derin": [
    "Bölmenin iki ayrı anlamı vardır. **Paylaştırma:** 12 kurabiyeyi 3 çocuğa eşit dağıtırsın; her birine kaç tane düştüğünü ararsın. **Gruplama:** 12 kurabiyeyi 3'erli paketlere koyarsın; kaç paket olduğunu ararsın. İkisinde de 12 ÷ 3 = 4 yazarız ama cevabın anlamı farklıdır: birinde 4 kurabiye, diğerinde 4 paket.",
    "Çarpma tekrarlı toplamaysa, bölme de **tekrarlı çıkarmadır**. 20 ÷ 5 için 20'den 5'leri tek tek çıkar: 15, 10, 5, 0. Dört kez çıkardın ve elinde bir şey kalmadı; öyleyse 20 ÷ 5 = 4. Elinde bölenden küçük bir sayı kalır da artık çıkaramazsan, o sayı **kalandır**.",
    "Bölmeyi hızlı yapmanın sırrı çarpım tablosudur. 56 ÷ 8 işleminde kendine şunu sor: \"8 ile hangi sayıyı çarparsam 56 eder?\" Cevap 7'dir, çünkü 8 × 7 = 56. Çarpma ile bölme aynı ailenin üyeleridir: 7, 8 ve 56 sayılarıyla iki çarpma ve iki bölme işlemi yazabilirsin.",
    "Kalan neden hep bölenden küçük olur? 17 bilyeyi 5 kişiye dağıtırken elinde 7 bilye kaldıysa durmazsın; herkese birer tane daha verebilirsin. Dağıtmayı, elindeki bilyeler kişi sayısından az kalınca bırakırsın. Sağlama için bölenle bölümü çarpar, kalanı eklersin: 5 × 3 = 15, 15 + 2 = 17.",
    "Problemlerde kalanın ne anlama geldiğini düşünmek gerekir. 14 çocuk 4 kişilik kayıklara binecek. 14 ÷ 4 işleminde bölüm 3, kalan 2'dir. Ama 2 çocuğu kıyıda bırakamayız; onlar için bir kayık daha gerekir ve cevap 4 kayık olur. Kalan bazen artar, bazen de fazladan bir grup demektir."
  ],
  "ornekler": [
    {"soru": "48 ÷ 6 işlemini yap.", "adimlar": ["Kendine sor: 6 ile hangi sayıyı çarparsam 48 eder?", "Çarpım tablosunu düşün: 6 × 8 = 48.", "Öyleyse 48'in içinde 8 tane 6 vardır."], "sonuc": "48 ÷ 6 = 8."},
    {"soru": "29 ÷ 4 işleminde bölüm ve kalan kaçtır?", "adimlar": ["4'ün katlarından 29'u geçmeyen en büyüğünü bul: 4 × 7 = 28. (4 × 8 = 32 fazla gelir.)", "Bölüm 7'dir.", "Kalanı bul: 29 − 28 = 1. Kalan bölenden küçük mü? Evet, 1 sayısı 4'ten küçük.", "Sağlama: 4 × 7 = 28, 28 + 1 = 29. Doğru."], "sonuc": "Bölüm 7, kalan 1'dir."},
    {"soru": "84 ÷ 4 işlemini yap.", "adimlar": ["84'ü onluk ve birlik diye düşün: 8 onluk ve 4 birlik.", "Onlukları paylaştır: 8 onluk ÷ 4 = 2 onluk.", "Birlikleri paylaştır: 4 birlik ÷ 4 = 1 birlik.", "2 onluk ve 1 birlik 21 eder. Kontrol: 21 × 4 = 84."], "sonuc": "84 ÷ 4 = 21."},
    {"soru": "Zeynep 38 boncuğu 6 arkadaşına eşit olarak dağıtıyor. Her arkadaşına kaç boncuk düşer, kaç boncuk artar?", "adimlar": ["Eşit dağıtma: bölme yapacağız. 38 ÷ 6.", "6 × 6 = 36 olur. 6 × 7 = 42 fazla gelir. Bölüm 6'dır.", "Artanı bul: 38 − 36 = 2."], "sonuc": "Her arkadaşına 6 boncuk düşer, 2 boncuk artar."}
  ],
  "hatalar": [
    {"yanlis": "Kalanı bölenden büyük bırakmak: 17 ÷ 5 için \"bölüm 2, kalan 7\" demek.", "dogru": "Kalan **bölenden küçük** olmalıdır. 7 bilye varken 5 kişiye birer tane daha verilebilir. Doğrusu: bölüm 3, kalan 2."},
    {"yanlis": "Bölünen ile böleni ters yazmak: 12 kurabiye 3 çocuğa paylaştırılırken 3 ÷ 12 yazmak.", "dogru": "Paylaştırılan çokluk **önce** yazılır: 12 ÷ 3. Bölmede sayıların yeri değiştirilemez."},
    {"yanlis": "Kalanlı bölmenin sağlamasında kalanı eklemeyi unutmak.", "dogru": "Sağlama: **bölen × bölüm + kalan = bölünen**. 29 ÷ 4 için 4 × 7 = 28, üstüne kalan 1 eklenir: 29."}
  ]
},
"3mat-13": {
  "derin": [
    "İpucu sözcükler yol gösterir ama bazen şaşırtır. \"Elif'in 12 kalemi var. Bu, Can'ın kalemlerinden 4 fazla. Can'ın kaç kalemi var?\" sorusunda \"fazla\" sözü geçer ama toplama yapılmaz. Fazla olan Elif'tir; Can'ınki daha azdır: 12 − 4 = 8. Bu yüzden sözcük avlamak yerine **hikâyeyi anlamaya** çalış: kim, neyi, ne yaptı?",
    "Problemi anlamanın en iyi yollarından biri **çizmektir**. Güzel resim yapman gerekmez; kutular, çizgiler, yuvarlaklar yeter. 4 rafta 6'şar kitap varsa 4 kutu çiz, içlerine 6 yaz. Resme bakınca eşit grupları görür, çarpma yapacağını anlarsın. Problemi kendi sözlerinle anlatabiliyorsan onu anlamışsın demektir.",
    "Bazı problemler tek işlemle bitmez; aradığın şeye ulaşmak için önce başka bir şeyi bulman gerekir. Böyle problemlerde kendine \"Önce neyi bilmem lazım?\" diye sor. Para üstünü bulmak için önce toplam harcamayı bilmelisin. Her adımın sonucunu, ne olduğuyla birlikte yaz: 42 kalem, 35 lira gibi. Böylece ikinci adımda sayıları karıştırmazsın.",
    "Cevabı bulunca işin bitmez; **mantıklı mı** diye bak. Bir sınıftaki öğrenci sayısını 320 bulduysan ya da para üstü verdiğin paradan fazla çıktıysa bir yerde hata vardır. Soruda isteneni cevapladığından da emin ol: soru \"kaç kalem kaldı\" diyorsa toplam kalem sayısını yazıp bırakma.",
    "Eşittir işaretini bir terazinin ortası gibi düşün: solunda ne kadar varsa sağında da o kadar olmalıdır. 9 + 6 = 10 + 5 doğru bir eşitliktir, çünkü iki taraf da 15 eder. Dikkat edersen 9 bir artıp 10 olmuş, 6 ise bir azalıp 5 olmuştur. Birine eklediğini diğerinden alınca toplam değişmez."
  ],
  "ornekler": [
    {"soru": "Bir sınıfta 14 kız ve 13 erkek öğrenci var. Bugün 5 öğrenci geziye gitti. Sınıfta kaç öğrenci kaldı?", "adimlar": ["Önce neyi bilmem lazım? Sınıfın toplam öğrenci sayısını.", "Topla: 14 + 13 = 27 öğrenci.", "Geziye gidenleri çıkar: 27 − 5 = 22.", "Mantıklı mı? 22 sayısı 27'den küçük; evet."], "sonuc": "Sınıfta 22 öğrenci kaldı."},
    {"soru": "Bir kolide 8 şişe su var. Okula 6 koli su geldi ve 15 şişe dağıtıldı. Geriye kaç şişe su kaldı?", "adimlar": ["Eşit gruplar var: 6 koli, her birinde 8 şişe. Çarp: 6 × 8 = 48 şişe.", "Dağıtılanları çıkar: 48 − 15 = 33.", "Kontrol: 33 + 15 = 48. Doğru."], "sonuc": "Geriye 33 şişe su kaldı."},
    {"soru": "14 − 6 = ■ + 3 eşitliğinde ■ yerine hangi sayı gelmelidir?", "adimlar": ["Önce bilinen tarafı hesapla: 14 − 6 = 8.", "Eşitlik bir dengedir; sağ taraf da 8 olmalı.", "Hangi sayıya 3 eklersek 8 olur? 8 − 3 = 5.", "Kontrol: 5 + 3 = 8. İki taraf eşit."], "sonuc": "■ = 5."},
    {"soru": "Elif'in 50 lirası var. Tanesi 12 lira olan kalemlerden 3 tane aldı. Elif'in kaç lirası kaldı?", "adimlar": ["Önce harcanan parayı bul: 3 × 12 = 36 lira.", "Parasından çıkar: 50 − 36 = 14.", "Kontrol: 36 + 14 = 50. Doğru."], "sonuc": "Elif'in 14 lirası kaldı."}
  ],
  "hatalar": [
    {"yanlis": "Problemde \"fazla\" sözünü görür görmez toplama yapmak.", "dogru": "Sözcüğe değil **hikâyeye** bak. \"Elif'in 12 kalemi Can'ınkinden 4 fazla\" ise Can'ın kalemi daha azdır: 12 − 4 = 8."},
    {"yanlis": "Eşittir işaretinden sonra hep sonucu yazmak: 5 + 7 = ■ + 4 eşitliğinde ■ yerine 12 yazmak.", "dogru": "Eşittir işareti **iki tarafın aynı değerde** olduğunu söyler. Sol taraf 12'dir; sağ tarafın da 12 olması için ■ yerine **8** gelir."},
    {"yanlis": "İki işlemli problemde ilk işlemi yapıp durmak: 6 koli suyu 48 bulup cevap diye yazmak.", "dogru": "Sorunun **son cümlesini** yeniden oku. \"Kaç şişe kaldı?\" diyorsa dağıtılanları da çıkarmalısın."}
  ]
},
"3mat-14": {
  "derin": [
    "Geometrik cisimlerin eni, boyu ve yüksekliği vardır. Bu yüzden yer kaplarlar; elimizde tutabiliriz, bazılarının içine bir şeyler koyabiliriz. Kâğıda çizdiğimiz kare ise yalnızca düz bir şekildir. Bir zarı kâğıdın üstüne koyup çevresini kalemle çizersen kâğıtta bir kare kalır. Yani kare, küpün yalnızca **bir yüzüdür**.",
    "Bir cismin yüzeyleri, onun nasıl davranacağını belirler. Düz yüzleri olan cisimler kaymadan durur ve **üst üste dizilebilir**; koliler, tuğlalar ve kitaplar bu yüzden prizma biçimindedir. Eğri yüzeyi olan cisimler **yuvarlanır**; toplar bu yüzden yuvarlaktır. Silindirde ikisi de vardır: yan yatırırsan yuvarlanır, dik koyarsan üst üste dizilir.",
    "Küp, kare prizma ve dikdörtgen prizmanın sayıları aynıdır: 6 yüz, 8 köşe, 12 ayrıt. Onları ayıran şey yüzlerinin **biçimidir**. Küpün altı yüzü de birbirine eş karelerdir. Kare prizmanın karşılıklı iki yüzü kare, diğer dört yüzü dikdörtgendir. Dikdörtgen prizmanın yüzleri dikdörtgendir ve karşılıklı yüzleri birbirine eştir.",
    "Üçgen prizmanın karşılıklı duran iki yüzü üçgendir; adını da bu yüzlerden alır. Bunların arasında 3 tane dikdörtgen yüz bulunur. Toplam 2 + 3 = 5 yüz eder. Sayarken karıştırmamak için bir düzen tut: önce karşılıklı iki yüzü, sonra aradaki yüzleri say. Köşeleri de önce bir uçta, sonra diğer uçta say: 3 + 3 = 6.",
    "Silindirin 2 düz yüzü vardır ve ikisi de dairedir; aralarında eğri bir yüzey bulunur. Koninin tek düz yüzü vardır, o da dairedir; eğri yüzeyi sivri bir tepede toplanır. Kürenin hiç düz yüzü yoktur. Yan yatırılmış silindir düz bir yol boyunca yuvarlanır. Koni ise tepesinin çevresinde döner durur. Küre her yöne gider."
  ],
  "ornekler": [
    {"soru": "Bir ayakkabı kutusunun kaç yüzü, kaç köşesi ve kaç ayrıtı vardır?", "adimlar": ["Ayakkabı kutusu dikdörtgen prizmaya benzer.", "Yüzler: alt ve üst 2, yanlarda 4. Toplam 2 + 4 = 6 yüz.", "Köşeler: üstte 4, altta 4. Toplam 4 + 4 = 8 köşe.", "Ayrıtlar: üstte 4, altta 4, yanlarda dik duran 4. Toplam 4 + 4 + 4 = 12 ayrıt."], "sonuc": "6 yüzü, 8 köşesi ve 12 ayrıtı vardır."},
    {"soru": "Bir üçgen prizma ile bir küpün yüz sayılarının toplamı kaçtır?", "adimlar": ["Üçgen prizma: 2 üçgen ve 3 dikdörtgen yüz, toplam 5 yüz.", "Küp: 6 kare yüz.", "Topla: 5 + 6 = 11."], "sonuc": "Toplam 11 yüz vardır."},
    {"soru": "İki düz yüzü de daire olan ve yan yatırınca yuvarlanan cisim hangisidir?", "adimlar": ["Düz yüzü daire olan cisimleri düşün: silindir ve koni.", "Koninin yalnızca 1 düz yüzü vardır.", "Silindirin 2 düz yüzü vardır ve eğri yüzeyi sayesinde yuvarlanır."], "sonuc": "Bu cisim silindirdir."},
    {"soru": "Top, zar, külah ve pil hangi geometrik cisimlere benzer?", "adimlar": ["Top: hiç düz yüzü yok, her yöne yuvarlanıyor. Küre.", "Zar: altı yüzü de eş kare. Küp.", "Külah: bir düz yüzü daire, bir sivri tepesi var. Koni.", "Pil: iki düz yüzü daire, arası eğri yüzey. Silindir."], "sonuc": "Top küreye, zar küpe, külah koniye, pil silindire benzer."}
  ],
  "hatalar": [
    {"yanlis": "Cisim ile şekli karıştırmak: topa \"daire\", zara \"kare\" demek.", "dogru": "Daire ve kare kâğıt üstündeki **düz şekillerdir**. Elinde tutabildiğin top bir **küredir**, zar bir **küptür**."},
    {"yanlis": "Kitaptaki küp resminde yalnızca görünen yüzleri sayıp \"3 yüzü var\" demek.", "dogru": "Resimde arkadaki ve alttaki yüzler görünmez. Eline gerçek bir kutu al, **çevirerek** say: 6 yüz bulursun."},
    {"yanlis": "Ayrıt ile köşeyi karıştırmak.", "dogru": "**Ayrıt** bir çizgidir: iki yüzün birleştiği yerdir, parmağını üstünde gezdirebilirsin. **Köşe** bir noktadır: ayrıtların buluştuğu sivri uçtur."}
  ]
},
"3mat-15": {
  "derin": [
    "Bir şeklin adını **kenar sayısı** belirler; büyüklüğü, rengi ya da duruşu belirlemez. Üç kenarı olan her kapalı şekil üçgendir: ister ince uzun, ister basık, ister ters dönmüş olsun. Kitabını çevirince kitap nasıl hâlâ kitapsa, yan yatmış bir kare de hâlâ karedir. Şekli tanımak için kenarlarını ve köşelerini say.",
    "Üçgen, dörtgen, beşgen gibi şekillerin kenarları düz çizgilerdir ve şekil **kapalıdır**; yani kenarlar uç uca eklenip başladığı yere döner. Bir ucu açık kalmış üç çizgi üçgen değildir. Dairenin ise düz kenarı ve köşesi yoktur; tek bir eğri çizgiyle çevrilidir. Bu yüzden daire, kenarlı şekillerden ayrı bir ailedir.",
    "Kare ile dikdörtgenin ortak yanları çoktur: ikisinin de 4 kenarı ve 4 köşesi vardır, köşeleri de defterinin köşesine benzer. Fark kenar uzunluklarındadır. Karenin dört kenarı da eşittir. Dikdörtgende ise karşılıklı kenarlar eşittir. Cetvelle ölçerek karar verebilirsin: dört ölçüm de aynıysa şekil karedir.",
    "Sınıflandırmak, ortak özelliği olanları aynı gruba koymaktır. Şekilleri kenar sayısına göre ayırabilirsin: üç kenarlılar, dört kenarlılar, beş kenarlılar... Çevrene bak: \"Yol ver\" levhası üçgen, \"Dur\" levhası sekizgendir. Bal peteğinin gözleri altıgendir. Gördüğün şekilleri sayıp gruplamak iyi bir alıştırmadır.",
    "Şekiller birleşerek yeni şekiller oluşturur. İki eş kareyi yan yana koyarsan bir dikdörtgen elde edersin. Kare bir kâğıdı köşeden köşeye katlarsan iki eş üçgen görürsün. Dikdörtgen bir kâğıdı ortadan katlarsan iki küçük dikdörtgen oluşur. Bunları kâğıt katlayarak kendin deneyebilirsin."
  ],
  "ornekler": [
    {"soru": "1 beşgen ve 2 dörtgenin toplam kaç kenarı vardır?", "adimlar": ["Beşgenin 5 kenarı vardır.", "Bir dörtgenin 4 kenarı vardır; 2 dörtgen: 4 + 4 = 8 kenar.", "Topla: 5 + 8 = 13."], "sonuc": "Toplam 13 kenar vardır."},
    {"soru": "Düz kenarlı kapalı bir şeklin 6 köşesi var. Bu şeklin kaç kenarı vardır ve adı nedir?", "adimlar": ["Kenarlı şekillerde kenar sayısı ile köşe sayısı eşittir.", "6 köşe varsa 6 kenar vardır.", "Altı kenarlı şeklin adı altıgendir."], "sonuc": "6 kenarı vardır; şekil altıgendir."},
    {"soru": "Köşeleri defter köşesine benzeyen bir dörtgenin kenarları 8 cm, 3 cm, 8 cm ve 3 cm. Bu şekil kare midir, dikdörtgen midir?", "adimlar": ["Dört kenar da eşit mi? Hayır: 8 cm ve 3 cm farklı. Kare olamaz.", "Karşılıklı kenarlar eşit mi? Evet: iki kenar 8 cm, iki kenar 3 cm.", "İki uzun, iki kısa kenarı olan bu şekil dikdörtgendir."], "sonuc": "Şekil dikdörtgendir."},
    {"soru": "3 üçgen ve 2 altıgenin toplam kaç köşesi vardır?", "adimlar": ["Bir üçgenin 3 köşesi var. 3 üçgen: 3 × 3 = 9 köşe.", "Bir altıgenin 6 köşesi var. 2 altıgen: 2 × 6 = 12 köşe.", "Topla: 9 + 12 = 21."], "sonuc": "Toplam 21 köşe vardır."}
  ],
  "hatalar": [
    {"yanlis": "Ters duran üçgeni ya da köşesi üstüne dikilmiş kareyi tanımamak, \"bu başka bir şekil\" demek.", "dogru": "Şekli döndürmek adını değiştirmez. **Kenarlarını say**: 3 kenar varsa üçgendir. 4 kenarı da eşitse ve köşeleri defter köşesine benziyorsa karedir."},
    {"yanlis": "Dört kenarlı her şekle kare demek.", "dogru": "Dört kenarlı şekillerin ortak adı **dörtgendir**. Kare demek için **dört kenarın da eşit** olması gerekir."},
    {"yanlis": "Dairenin kenarı ve köşesi olduğunu düşünmek.", "dogru": "Kenar **düz** bir çizgidir. Dairenin çevresi eğridir; bu yüzden dairenin **kenarı da köşesi de yoktur**."}
  ]
},
"3mat-16": {
  "derin": [
    "Simetri doğrusunu bir **ayna** gibi düşün. Aynaya yaklaştıkça görüntün de yaklaşır, uzaklaştıkça o da uzaklaşır. Simetride de böyledir: bir nokta doğruya 2 kare uzaktaysa, eşi de öbür tarafta 2 kare uzaktadır. Bir şey daha olur: yön ters döner. Doğrunun solunda duran ve sola bakan bir ok, öbür tarafta sağa bakar.",
    "Bir şeklin birden çok simetri doğrusu olabilir. Dikdörtgen bir kâğıdı hem boyuna hem enine ortadan katlayabilirsin; iki katlamada da kenarlar üst üste gelir: 2 simetri doğrusu. Kare kâğıtta bunlara köşeden köşeye iki katlama daha eklenir: 4 simetri doğrusu. Daireyi ise tam ortasından geçen her çizgiden katlayabilirsin.",
    "Dikkat: Bir çizginin şekli iki **eş** parçaya ayırması yetmez; katlayınca parçaların **üst üste** gelmesi gerekir. Dikdörtgen bir kâğıdı köşeden köşeye katlamayı dene. İki eş üçgen oluşur ama köşeler dışarı taşar, üst üste gelmez. Demek ki bu çizgi dikdörtgenin simetri doğrusu değildir. Karar veremediğinde en iyi yol kâğıdı katlayıp bakmaktır.",
    "Simetri çevremizde her yerdedir: kelebek kanatları, yapraklar, insan yüzü, binaların kapı ve pencereleri, halı ve kilim desenleri. Simetrik şeyler göze dengeli ve düzenli görünür. Doğadaki simetri kusursuz değildir; yüzünün iki yanı birbirine çok benzer ama tıpatıp aynı değildir. Matematikte ise simetrik dediğimizde iki yarının tam aynı olmasını bekleriz."
  ],
  "ornekler": [
    {"soru": "Büyük harfle yazılmış M, T, N ve H harflerinden hangileri simetriktir?", "adimlar": ["M: ortasından yukarıdan aşağıya katlarsan iki yarısı üst üste gelir. Simetrik.", "T: ortasından yukarıdan aşağıya katlarsan iki yarısı üst üste gelir. Simetrik.", "N: nereden katlarsan katla iki parça üst üste gelmez. Simetrik değil.", "H: hem yukarıdan aşağıya hem de soldan sağa ortadan katlanabilir. Simetrik."], "sonuc": "M, T ve H simetriktir; N simetrik değildir."},
    {"soru": "Kareli kâğıtta bir nokta, dik duran simetri doğrusunun 3 kare solunda. Bu noktanın simetriği nerededir?", "adimlar": ["Noktanın doğruya uzaklığını say: 3 kare.", "Doğrunun öbür tarafına, yani sağına geç.", "Aynı satırda kalarak doğrudan 3 kare say ve işaretle."], "sonuc": "Simetriği, aynı satırda doğrunun 3 kare sağındadır."},
    {"soru": "Karenin kaç simetri doğrusu vardır?", "adimlar": ["Kare kâğıdı yukarıdan aşağıya ortadan katla: üst üste geldi. 1 doğru.", "Soldan sağa ortadan katla: üst üste geldi. 1 doğru daha.", "Bir köşeden karşı köşeye katla: üst üste geldi. Bunu iki ayrı yönde yapabilirsin: 2 doğru daha.", "Topla: 1 + 1 + 2 = 4."], "sonuc": "Karenin 4 simetri doğrusu vardır."},
    {"soru": "Kareli kâğıtta simetri doğrusunun solunda 5 kare boyanmış. Şekil simetrik olarak tamamlanınca toplam kaç kare boyalı olur?", "adimlar": ["Simetride bir tarafta ne varsa öbür tarafta da aynısı olur.", "Sağ tarafa da 5 kare boyanır.", "Topla: 5 + 5 = 10."], "sonuc": "Toplam 10 kare boyalı olur."}
  ],
  "hatalar": [
    {"yanlis": "Dikdörtgeni köşeden köşeye bölen çizgiyi simetri doğrusu saymak.", "dogru": "O çizgi iki eş üçgen verir ama katlayınca parçalar **üst üste gelmez**. Dikdörtgenin yalnızca 2 simetri doğrusu vardır; ikisi de kenarların ortasından geçer."},
    {"yanlis": "Simetriği çizerken şekli olduğu gibi öbür tarafa kaydırmak.", "dogru": "Simetri kaydırma değil, **ayna görüntüsüdür**. Doğruya yakın olan nokta öbür tarafta da doğruya yakın olur. Her nokta için kareleri tek tek say."},
    {"yanlis": "Simetri doğrusunun hep yukarıdan aşağıya olacağını sanmak.", "dogru": "Simetri doğrusu **yatay ya da çapraz** da olabilir. Dikdörtgenin biri dik, biri yatay iki simetri doğrusu vardır; karede çapraz olanlar da bulunur."}
  ]
},
"3mat-17": {
  "derin": [
    "Her araştırma iyi bir **soruyla** başlar. İyi bir araştırma sorusunun cevabı kişiden kişiye değişir ve sayılabilir. \"Sınıfımızda en çok hangi renk seviliyor?\" iyi bir sorudur. \"Bugün günlerden ne?\" ise araştırma sorusu değildir; herkes aynı cevabı verir, toplanacak veri yoktur. Seçenekleri önceden belirlemek de işini kolaylaştırır: kırmızı, mavi, yeşil, sarı.",
    "Veri toplarken adil olmalısın. Herkese **aynı soruyu** sor, kimseyi iki kez sayma ve kimseyi atlama. Sınıf listesinden sırayla gitmek bunun için iyi bir yoldur. Kendi sevdiğin cevaba fazladan çizgi atmak yok! Sonunda çizgilerin toplamı, soru sorduğun kişi sayısına eşit çıkmalıdır; çıkmıyorsa birini atlamış ya da iki kez saymışsındır.",
    "Çetelede neden beşer beşer demet yaparız? Yan yana 17 çizgiyi tek tek saymak yavaştır, göz de kayar. Beşli demetleri ise 5, 10, 15 diye hızlıca sayar, kalan çizgileri eklersin: 15 + 2 = 17. Sıklık tablosu aynı bilgiyi sayıyla verir. **Sıklık**, bir cevabın kaç kez verildiği demektir.",
    "Sütun grafiği, sayıları **resme** çevirir. Tabloda sayıları tek tek okuyup karşılaştırman gerekir; grafikte ise en uzun ve en kısa sütunu bir bakışta görürsün. Sütunun boyunu okumak için tepesinden yandaki sayılara doğru parmağınla düz bir çizgi çek. Sütunların aynı genişlikte çizilmesi, grafiğin yanıltmaması için önemlidir.",
    "Veriler bize yalnızca sayı vermez, **karar** vermemize de yardım eder. Sınıf pikniğine hangi meyveden daha çok götürüleceğine ya da sınıf kitaplığına hangi tür kitaplardan alınacağına verilere bakarak karar verebiliriz. Ama dikkat: senin sınıfının verisi yalnızca senin sınıfını anlatır. Başka bir sınıfta sonuç farklı çıkabilir."
  ],
  "ornekler": [
    {"soru": "Çetele tablosunda \"kedi\" satırında 2 tane beşli demet ve 3 tek çizgi var. Kediyi kaç kişi seçmiştir?", "adimlar": ["Her demet 5 çizgidir. 2 demet: 5 + 5 = 10.", "Tek çizgileri ekle: 10 + 3 = 13."], "sonuc": "Kediyi 13 kişi seçmiştir."},
    {"soru": "Sıklık tablosuna göre futbolu 9, basketbolu 6, yüzmeyi 8, voleybolu 4 kişi seviyor. Ankete kaç kişi katılmıştır?", "adimlar": ["Herkes bir spor seçtiğine göre bütün sayıları toplarız.", "9 + 6 = 15.", "15 + 8 = 23.", "23 + 4 = 27."], "sonuc": "Ankete 27 kişi katılmıştır."},
    {"soru": "Aynı tabloya göre en çok sevilen spor ile en az sevilen spor arasında kaç kişilik fark vardır?", "adimlar": ["En büyük sayı 9: en çok sevilen spor futbol.", "En küçük sayı 4: en az sevilen spor voleybol.", "Farkı bul: 9 − 4 = 5."], "sonuc": "Aradaki fark 5 kişidir."},
    {"soru": "Aynı tabloya göre yüzme ile voleybolu sevenlerin toplamı, futbolu sevenlerden kaç kişi fazladır?", "adimlar": ["Yüzme ve voleybolu topla: 8 + 4 = 12 kişi.", "Futbolu sevenler 9 kişi.", "Farkı bul: 12 − 9 = 3."], "sonuc": "3 kişi fazladır."}
  ],
  "hatalar": [
    {"yanlis": "Çetelede beş dik çizgi atıp altıncıyı çapraz çekmek ya da bir demeti 6 saymak.", "dogru": "Dört dik çizgi atılır, **beşinci çizgi çaprazdır**. Çapraz çizgi de sayılır; her demet tam **5** eder."},
    {"yanlis": "\"Kaç kişi fazla?\" sorusuna uzun sütunun sayısını yazmak.", "dogru": "\"Kaç fazla\" bir **fark** sorusudur. İki sütunun sayısını okur, büyükten küçüğü çıkarırsın: 8 − 5 = 3 gibi."},
    {"yanlis": "\"Ankete kaç kişi katıldı?\" sorusunda yalnızca en uzun sütunun sayısını yazmak.", "dogru": "Katılan kişi sayısı, **bütün sütunların toplamıdır**. Her sütunun sayısını tek tek okuyup topla."}
  ]
}
});
