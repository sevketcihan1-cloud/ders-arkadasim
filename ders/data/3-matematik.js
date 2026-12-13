DERS_EKLE({
  sinif: 3,
  ders: "matematik",
  uniteler: [
    {
      ad: "1. Tema: Sayılar ve Nicelikler (1)",
      konular: [
        {
          id: "3mat-01",
          ad: "Üç Basamaklı Sayılar: Okuma, Yazma ve Basamak Değeri",
          simge: "🔢",
          ozet: "1000'e kadar olan sayıları okur, yazar, basamaklarına ayırır ve çözümleriz.",
          anlatim: [
            {t:"p", m:"Merhaba! Artık 100'den büyük sayılarla tanışma zamanı. Okulundaki öğrenci sayısı, bir kitabın sayfa sayısı, marketteki bir oyuncağın fiyatı... Bunların çoğu **üç basamaklı** sayılardır."},
            {t:"baslik", m:"Birlik, onluk, yüzlük"},
            {t:"liste", m:["10 tane birlik **1 onluk** eder.", "10 tane onluk **1 yüzlük** eder.", "10 tane yüzlük **1000** (bin) eder."]},
            {t:"resim", r:{tur:"basamak", sayi:347}, alt:"347 sayısı: 3 yüzlük, 4 onluk, 7 birlik"},
            {t:"p", m:"Üç basamaklı bir sayıda sağdan sola doğru **birler**, **onlar** ve **yüzler** basamağı bulunur. Bir rakamın bulunduğu basamağa göre aldığı değere **basamak değeri** denir."},
            {t:"tablo", bas:["Sayı","Yüzler","Onlar","Birler","Okunuşu"], sat:[["347","3","4","7","üç yüz kırk yedi"],["508","5","0","8","beş yüz sekiz"],["690","6","9","0","altı yüz doksan"]]},
            {t:"ornek", m:"**347** sayısını çözümleyelim. 3 yüzler basamağında: değeri 300. 4 onlar basamağında: değeri 40. 7 birler basamağında: değeri 7. Öyleyse **347 = 300 + 40 + 7**."},
            {t:"resim", r:{tur:"emoji", m:"💯💯 ➕ 🔟🔟🔟 ➕ 1️⃣1️⃣1️⃣1️⃣1️⃣"}, alt:"2 yüzlük, 3 onluk, 5 birlik: 235"},
            {t:"ipucu", m:"Bir basamakta hiç sayı yoksa oraya **0** yazarız. ‘Beş yüz sekiz’ derken onluk söylemedik, bu yüzden 508 yazarız; 58 değil!"}
          ],
          sorular: [
            {s:"“Beş yüz kırk altı” sayısının rakamla yazılışı hangisidir?", sec:["564","546","456","645"], d:1, a:"Beş yüz: 5 yüzlük, kırk: 4 onluk, altı: 6 birlik. Sayı 546'dır."},
            {s:"708 sayısının okunuşu hangisidir?", sec:["Yetmiş sekiz","Yedi yüz seksen","Yedi yüz on sekiz","Yedi yüz sekiz"], d:3, a:"7 yüzlük, 0 onluk, 8 birlik vardır. Onluk olmadığı için ‘yedi yüz sekiz’ diye okunur."},
            {s:"Basamak tablosunda gösterilen sayının onlar basamağındaki rakam kaçtır?", sec:["8","4","2","0"], d:0, r:{tur:"basamak", sayi:482}, a:"482 sayısında yüzler basamağında 4, onlar basamağında 8, birler basamağında 2 vardır."},
            {s:"635 sayısında 6 rakamının basamak değeri kaçtır?", sec:["6","60","600","635"], d:2, a:"6 rakamı yüzler basamağındadır. 6 yüzlük 600 eder."},
            {s:"3 yüzlük, 5 onluk ve 9 birlikten oluşan sayı hangisidir?", sec:["395","539","359","953"], d:2, a:"300 + 50 + 9 = 359."},
            {s:"4 yüzlük ve 7 birlikten oluşan sayı hangisidir?", sec:["407","470","47","740"], d:0, a:"Onluk olmadığı için onlar basamağına 0 yazılır: 400 + 0 + 7 = 407."},
            {s:"258 sayısının çözümlenmiş hâli hangisidir?", sec:["200 + 80 + 5","500 + 20 + 8","200 + 5 + 8","200 + 50 + 8"], d:3, a:"2 yüzlük 200, 5 onluk 50, 8 birlik 8 eder: 200 + 50 + 8."},
            {s:"Basamak tablosunda gösterilen sayı için hangisi doğrudur?", sec:["Onlar basamağında 9 vardır.","Onlar basamağında 0 vardır.","Birler basamağında 9 vardır.","Yüzler basamağında 5 vardır."], d:1, r:{tur:"basamak", sayi:905}, a:"905 sayısında yüzler basamağında 9, onlar basamağında 0, birler basamağında 5 vardır."},
            {s:"Rakamları birbirinden farklı olan en küçük üç basamaklı sayı hangisidir?", sec:["102","100","123","120"], d:0, a:"Yüzler basamağına en küçük 1, onlar basamağına 0, birler basamağına farklı en küçük rakam olan 2 yazılır: 102."},
            {s:"777 sayısında yüzler basamağındaki 7'nin basamak değeri, birler basamağındaki 7'nin basamak değerinden kaç fazladır?", sec:["0","630","693","707"], d:2, zor:true, a:"Yüzler basamağındaki 7'nin değeri 700, birler basamağındakinin değeri 7'dir. 700 − 7 = 693."},
            {s:"Elif kumbarasını açtı. İçinden 2 tane 100 liralık, 14 tane 10 liralık ve 6 tane 1 liralık para çıktı. Elif'in toplam kaç lirası vardır?", sec:["226","346","2146","356"], d:1, zor:true, r:{tur:"emoji", m:"🐷 💵💵 🔟×14 🪙×6"}, a:"2 yüzlük 200, 14 onluk 140, 6 birlik 6 eder. 200 + 140 + 6 = 346 lira."},
            {s:"Bir sayı kendini şöyle tanıtıyor: “Üç basamaklıyım. Yüzler basamağımda 4 var. Onlar basamağımdaki rakam, yüzler basamağımdakinin yarısı. Birler basamağımdaki rakam, diğer iki rakamımın toplamı.” Bu sayı kaçtır?", sec:["462","246","824","426"], d:3, zor:true, a:"Yüzler 4, onlar 4'ün yarısı olan 2, birler 4 + 2 = 6. Sayı 426'dır."}
          ]
        },
        {
          id: "3mat-02",
          ad: "Sayıları Karşılaştırma ve Sıralama",
          simge: "⚖️",
          ozet: "Üç basamaklı sayıları büyük, küçük, eşit diye karşılaştırır ve sıraya dizeriz.",
          anlatim: [
            {t:"p", m:"Hangi kitap daha kalın? Hangi takımın puanı daha çok? Bunları bulmak için sayıları **karşılaştırırız**."},
            {t:"baslik", m:"İşaretlerimiz"},
            {t:"liste", m:["**>** büyüktür: 520 > 250", "**<** küçüktür: 250 < 520", "**=** eşittir: 300 = 300"]},
            {t:"ipucu", m:"İşaretin açık ağzı hep **büyük sayıya** bakar. Aç bir timsah gibi düşün: hep büyük lokmayı ister!"},
            {t:"resim", r:{tur:"emoji", m:"520 🐊 250"}, alt:"Timsahın ağzı büyük sayıya açılır: 520 > 250"},
            {t:"baslik", m:"Nasıl karşılaştırırız?"},
            {t:"liste", m:["Önce **yüzler** basamağına bakarız. Yüzlüğü çok olan büyüktür.", "Yüzlükler aynıysa **onlar** basamağına bakarız.", "Onluklar da aynıysa **birler** basamağına bakarız."]},
            {t:"ornek", m:"**468** ile **486** sayılarını karşılaştıralım. Yüzlükler aynı: 4 ve 4. Onluklara bakalım: 6 onluk, 8 onluktan azdır. Öyleyse **468, 486'dan küçüktür.**"},
            {t:"resim", r:{tur:"dogru", bas:400, son:500, adim:10, isaret:[460,490]}, alt:"Sayı doğrusunda sağdaki sayı her zaman daha büyüktür."},
            {t:"p", m:"Sayıları **küçükten büyüğe** ya da **büyükten küçüğe** sıralayabiliriz. Örneğin 230 < 302 < 320 küçükten büyüğe bir sıralamadır."}
          ],
          sorular: [
            {s:"Aşağıdaki karşılaştırmalardan hangisi doğrudur?", sec:["456 > 465","456 = 465","456 < 465","465 < 456"], d:2, a:"Yüzlükler aynı. 5 onluk, 6 onluktan az olduğu için 456 küçüktür: 456 < 465."},
            {s:"Aşağıdaki sayılardan hangisi en büyüktür?", sec:["912","899","909","890"], d:0, a:"Yüzler basamağı 9 olanlar 912 ve 909'dur. Onluklara bakınca 1 onluk 0 onluktan büyüktür: en büyük 912."},
            {s:"Aşağıdaki sayılardan hangisi en küçüktür?", sec:["570","507","705","499"], d:3, a:"Yüzler basamağı en küçük olan sayı 499'dur (4 yüzlük)."},
            {s:"320, 302 ve 230 sayılarının küçükten büyüğe doğru sıralanışı hangisidir?", sec:["302 < 230 < 320","230 < 302 < 320","320 < 302 < 230","230 < 320 < 302"], d:1, a:"En küçük 230'dur. 302 ile 320'de yüzlükler aynı, 0 onluk 2 onluktan küçüktür: 230 < 302 < 320."},
            {s:"Sayı doğrusunda işaretlenen iki sayıdan büyük olan hangisidir?", sec:["430","470","400","500"], d:1, r:{tur:"dogru", bas:400, son:500, adim:10, isaret:[430,470]}, a:"İşaretli sayılar 430 ve 470'tir. Sayı doğrusunda sağda olan 470 daha büyüktür."},
            {s:"618, 681, 186 ve 816 sayılarının büyükten küçüğe doğru sıralanışı hangisidir?", sec:["816 > 618 > 681 > 186","186 > 618 > 681 > 816","681 > 816 > 618 > 186","816 > 681 > 618 > 186"], d:3, a:"En büyük 816'dır. Sonra 681 ve 618 gelir (8 onluk 1 onluktan büyük). En küçük 186'dır."},
            {s:"599 sayısından hemen sonra gelen sayı hangisidir?", sec:["600","598","590","609"], d:0, a:"599'a 1 eklenince 600 olur."},
            {s:"Bir kütüphanede A rafında 468, B rafında 486 kitap vardır. C rafındaki kitap sayısı 4■8'dir. C rafındaki kitaplar A rafındakinden fazla, B rafındakinden azdır. ■ yerine hangi rakam gelmelidir?", sec:["6","8","7","5"], d:2, zor:true, a:"Sayı 468'den büyük, 486'dan küçük olmalı. 478 bu koşula uyar. ■ = 7."},
            {s:"Aşağıdakilerden hangisi basamak tablosunda gösterilen sayıdan büyüktür?", sec:["744","475","547","754"], d:3, r:{tur:"basamak", sayi:745}, a:"Tablodaki sayı 745'tir. 754'te onluk sayısı daha fazladır, bu yüzden 754 > 745."},
            {s:"Yüzler basamağındaki rakamları aynı olan iki sayıyı karşılaştırırken önce hangi basamağa bakarız?", sec:["Birler basamağına","Onlar basamağına","Yalnızca son rakama","Hiçbir basamağa bakmayız"], d:1, a:"Yüzlükler aynıysa sırada onlar basamağı vardır."},
            {s:"Dört arkadaş okul bahçesinde koştu. Grafik, her birinin koştuğu mesafeyi metre olarak gösteriyor. En uzun ve en kısa mesafeyi koşanlar sırasıyla kimlerdir?", sec:["Ece ve Nil","Ali ve Can","Ece ve Can","Ali ve Nil"], d:0, zor:true, r:{tur:"grafik", baslik:"Koşulan Mesafe (m)", veri:[["Ali",325],["Ece",352],["Can",253],["Nil",235]]}, a:"En büyük sayı 352 (Ece), en küçük sayı 235'tir (Nil)."},
            {s:"Mert'in elinde 4, 7 ve 1 rakam kartları var. Her kartı bir kez kullanarak yazabileceği en büyük ve en küçük üç basamaklı sayılar hangileridir?", sec:["714 ve 147","741 ve 174","741 ve 147","471 ve 417"], d:2, zor:true, a:"En büyük sayı için rakamlar büyükten küçüğe dizilir: 741. En küçük sayı için küçükten büyüğe dizilir: 147."}
          ]
        },
        {
          id: "3mat-03",
          ad: "Ritmik Sayma, Örüntüler, Tek-Çift Sayılar ve Tahmin",
          simge: "🐸",
          ozet: "Atlayarak sayar, örüntülerin kuralını bulur, tek ve çift sayıları tanır, tahmin yaparız.",
          anlatim: [
            {t:"p", m:"Merdivenleri ikişer ikişer çıktın mı hiç? İşte o zaman **ritmik sayma** yapmış olursun. Ritmik saymada hep aynı sayı kadar ileri ya da geri gideriz."},
            {t:"liste", m:["6'şar: 6, 12, 18, 24, 30...", "7'şer: 7, 14, 21, 28, 35...", "8'er: 8, 16, 24, 32, 40...", "9'ar: 9, 18, 27, 36, 45...", "100'er: 100, 200, 300, 400..."]},
            {t:"resim", r:{tur:"dogru", bas:0, son:42, adim:6, isaret:[6,12,18,24]}, alt:"Kurbağa 6'şar atlıyor: 6, 12, 18, 24..."},
            {t:"baslik", m:"Sayı örüntüleri"},
            {t:"p", m:"Belli bir **kurala** göre devam eden sayı ya da şekil dizisine **örüntü** denir. Kuralı bulmak için yan yana iki sayı arasındaki farka bakarız."},
            {t:"ornek", m:"5, 12, 19, 26, ? örüntüsünde 12 − 5 = 7, 19 − 12 = 7. Kural: **7'şer artıyor.** Sıradaki sayı 26 + 7 = **33**."},
            {t:"baslik", m:"Tek ve çift sayılar"},
            {t:"p", m:"Nesneleri ikişerli eşleştirdiğimizde açıkta kalan yoksa sayı **çift**, bir tane açıkta kalıyorsa **tektir**. Birler basamağı 0, 2, 4, 6, 8 olan sayılar çift; 1, 3, 5, 7, 9 olan sayılar tektir."},
            {t:"resim", r:{tur:"emoji", m:"🧦🧦 🧦🧦 🧦🧦 🧦"}, alt:"7 çorap: ikişerli eşleşince biri açıkta kaldı. 7 tek sayıdır."},
            {t:"ipucu", m:"**Tahmin** yaparken sayıyı en yakın onluğa yuvarlarız. Birler basamağı 5 ve daha büyükse yukarı, 5'ten küçükse aşağı yuvarlanır. 68 için 70, 243 için 240 deriz."}
          ],
          sorular: [
            {s:"200, 300, 400, ? Yüzer ritmik saymada soru işareti yerine hangi sayı gelir?", sec:["410","450","600","500"], d:3, a:"Sayılar 100'er artıyor. 400 + 100 = 500."},
            {s:"6, 12, 18, ? Altışar ritmik saymada soru işareti yerine hangi sayı gelir?", sec:["20","24","22","26"], d:1, a:"18 + 6 = 24."},
            {s:"Sayı doğrusunda işaretlenen sayılar kaçar kaçar artmaktadır?", sec:["8'er","4'er","6'şar","10'ar"], d:0, r:{tur:"dogru", bas:0, son:40, adim:8, isaret:[8,16,24]}, a:"İşaretli sayılar 8, 16, 24'tür. Aralarındaki fark hep 8'dir."},
            {s:"Aşağıdaki sayılardan hangisi çift sayıdır?", sec:["37","141","258","409"], d:2, a:"Birler basamağı 8 olan 258 çift sayıdır. Diğerlerinin birler basamağı 7, 1 ve 9'dur; onlar tektir."},
            {s:"Aşağıdaki sayılardan hangisi tek sayıdır?", sec:["563","890","124","76"], d:0, a:"563'ün birler basamağı 3'tür, bu yüzden tek sayıdır."},
            {s:"5, 12, 19, 26, ? Örüntüde soru işareti yerine hangi sayı gelmelidir?", sec:["31","32","33","35"], d:2, a:"Örüntü 7'şer artıyor. 26 + 7 = 33."},
            {s:"90, 81, 72, 63, ? Örüntüde soru işareti yerine hangi sayı gelmelidir?", sec:["55","54","53","45"], d:1, a:"Sayılar 9'ar azalıyor. 63 − 9 = 54."},
            {s:"68 sayısı en yakın onluğa yuvarlanırsa hangi sayı elde edilir?", sec:["60","65","80","70"], d:3, a:"Birler basamağı 8'dir, 5'ten büyük olduğu için yukarı yuvarlanır: 70."},
            {s:"3-A sınıfında 27, 3-B sınıfında 24 öğrenci var. Beden eğitimi dersinde öğrenciler kendi sınıflarında ikişerli eş oluyor. Buna göre hangisi doğrudur?", sec:["İki sınıfta da kimse eşsiz kalmaz.","3-B sınıfında bir öğrenci eşsiz kalır.","3-A sınıfında bir öğrenci eşsiz kalır.","İki sınıfta da birer öğrenci eşsiz kalır."], d:2, zor:true, a:"27 tek sayıdır, ikişerli eşleşince 1 kişi açıkta kalır. 24 çift sayıdır, kimse açıkta kalmaz."},
            {s:"Boncuklar belli bir kurala göre dizilmiştir. Sıradaki boncuk hangi renk olmalıdır?", sec:["Mavi","Kırmızı","Sarı","Yeşil"], d:0, r:{tur:"emoji", m:"🔴🔵🔵🔴🔵🔵🔴🔵❓"}, a:"Kural: bir kırmızı, iki mavi. Son kırmızıdan sonra bir mavi geldi, bir mavi daha gelmelidir."},
            {s:"Zeynep her gün 7 sayfa kitap okuyor. Okuduğu toplam sayfa sayısını her akşam defterine yazıyor: 7, 14, 21... Zeynep 6. günün akşamında defterine hangi sayıyı yazar?", sec:["35","49","48","42"], d:3, zor:true, a:"7'şer sayarız: 7, 14, 21, 28, 35, 42. Altıncı sayı 42'dir."},
            {s:"Bir kavanozda 243 bilye vardır. Dört arkadaş bilyeleri saymadan tahmin ediyor. Ada “yaklaşık 250”, Mert “yaklaşık 240”, Ege “yaklaşık 200”, Su “yaklaşık 300” diyor. Gerçek sayıya en yakın tahmini kim yapmıştır?", sec:["Ada","Mert","Ege","Su"], d:1, zor:true, r:{tur:"emoji", m:"🏺🔵🔵🔵🔵🔵❓"}, a:"243'ün birler basamağı 3'tür, en yakın onluk 240'tır. Mert'in tahmini yalnızca 3 farkla en yakın olandır."}
          ]
        }
      ]
    },
    {
      ad: "2. Tema: Sayılar ve Nicelikler (2)",
      konular: [
        {
          id: "3mat-04",
          ad: "Kesirler: Bütün, Yarım, Çeyrek ve Birim Kesirler",
          simge: "🍕",
          ozet: "Bir bütünü eş parçalara ayırır; yarım, çeyrek ve birim kesirleri tanırız.",
          anlatim: [
            {t:"p", m:"Bir elmayı kardeşinle tam ortadan paylaştığında ikiniz de **yarım** elma yersiniz. Bir bütünü **eş parçalara** ayırdığımızda her parçayı **kesir** ile gösteririz."},
            {t:"resim", r:{tur:"kesir", pay:1, payda:2, sekil:"daire"}, alt:"Bütün 2 eş parçaya ayrıldı. Boyalı kısım yarım: 1/2"},
            {t:"liste", m:["**Bütün:** Hiç bölünmemiş, tam olan.", "**Yarım:** Bütünün 2 eş parçasından biri. 1/2 yazılır.", "**Çeyrek:** Bütünün 4 eş parçasından biri. 1/4 yazılır."]},
            {t:"resim", r:{tur:"kesir", pay:1, payda:4, sekil:"daire"}, alt:"Bütün 4 eş parçaya ayrıldı. Boyalı kısım çeyrek: 1/4"},
            {t:"baslik", m:"Pay ve payda"},
            {t:"p", m:"Kesir çizgisinin **altındaki** sayı **paydadır**: bütünün kaç eş parçaya ayrıldığını söyler. **Üstündeki** sayı **paydır**: kaç parçanın alındığını söyler."},
            {t:"p", m:"Payı 1 olan kesirlere **birim kesir** denir: 1/2, 1/3, 1/4, 1/5, 1/8..."},
            {t:"tablo", bas:["Bilgi","Eşitlik"], sat:[["2 yarım","1 bütün"],["4 çeyrek","1 bütün"],["2 çeyrek","1 yarım"]]},
            {t:"ornek", m:"12 cevizin yarısını bulalım. Yarım demek 2 eş parçaya ayırmak demektir: 12 ÷ 2 = **6 ceviz**. Çeyreğini bulmak için 4 eş parçaya ayırırız: 12 ÷ 4 = **3 ceviz**."},
            {t:"ipucu", m:"Bütün ne kadar **çok** parçaya bölünürse parçalar o kadar **küçülür**. Bu yüzden 1/2, 1/4'ten büyüktür."}
          ],
          sorular: [
            {s:"Şeklin boyalı kısmı aşağıdakilerden hangisidir?", sec:["Yarım","Çeyrek","Bütün","Üçte bir"], d:0, r:{tur:"kesir", pay:1, payda:2, sekil:"daire"}, a:"Şekil 2 eş parçaya ayrılmış ve 1 parçası boyanmıştır. Bu yarımdır."},
            {s:"Bir bütün kaç çeyrek eder?", sec:["2","3","4","8"], d:2, a:"Çeyrek, bütünün 4 eş parçasından biridir. 4 çeyrek 1 bütün eder."},
            {s:"Şeklin boyalı kısmını gösteren kesir hangisidir?", sec:["1/2","1/4","1/3","3/4"], d:1, r:{tur:"kesir", pay:1, payda:4, sekil:"cubuk"}, a:"Şekil 4 eş parçaya ayrılmış, 1 parçası boyanmıştır: 1/4."},
            {s:"1/5 kesrinde payda kaçtır?", sec:["1","6","4","5"], d:3, a:"Kesir çizgisinin altındaki sayı paydadır: 5."},
            {s:"İki yarım elma bir araya gelince ne olur?", sec:["Bir çeyrek elma","Bir yarım elma","İki bütün elma","Bir bütün elma"], d:3, a:"2 yarım 1 bütün eder."},
            {s:"Aşağıdakilerden hangisi birim kesirdir?", sec:["2/3","1/6","3/4","5/8"], d:1, a:"Payı 1 olan kesirler birim kesirdir. 1/6'nın payı 1'dir."},
            {s:"Bir yarım kaç çeyrek eder?", sec:["1","4","2","3"], d:2, a:"Bütün 4 çeyrektir, yarım ise bunun yarısıdır: 2 çeyrek."},
            {s:"Şekildeki bütün kaç eş parçaya ayrılmıştır?", sec:["3","1","2","4"], d:0, r:{tur:"kesir", pay:1, payda:3, sekil:"daire"}, a:"Şekil 3 eş parçaya ayrılmış, 1 parçası boyanmıştır: 1/3."},
            {s:"Aynı büyüklükte iki kek var. Ayşe kendi kekini 2 eş parçaya, Burak kendi kekini 6 eş parçaya böldü. İkisi de kekinden birer parça yedi. Buna göre hangisi doğrudur?", sec:["Burak daha çok kek yedi.","Ayşe daha çok kek yedi.","İkisi eşit miktarda kek yedi.","Burak kekinin yarısını yedi."], d:1, zor:true, a:"Ayşe 1/2, Burak 1/6 yedi. Bütün ne kadar çok parçaya bölünürse parça o kadar küçülür. 1/2 daha büyüktür."},
            {s:"12 cevizin yarısı kaç cevizdir?", sec:["3","4","8","6"], d:3, a:"Yarısını bulmak için 2'ye böleriz: 12 ÷ 2 = 6."},
            {s:"Annesi pizzayı 8 eş dilime böldü. Deniz 1 dilim, kardeşi de 1 dilim yedi. Deniz'in yediği kısım hangi kesirle gösterilir ve geriye kaç dilim kalmıştır?", sec:["1/8, 6 dilim","2/8, 7 dilim","1/6, 6 dilim","1/8, 7 dilim"], d:0, zor:true, a:"Deniz 8 eş dilimden 1'ini yedi: 1/8. Toplam 2 dilim yendi, 8 − 2 = 6 dilim kaldı."},
            {s:"Efe'nin 20 lirası var. Parasının çeyreği ile kalem, yarısı ile defter aldı. Efe'nin kaç lirası kaldı?", sec:["10","15","5","0"], d:2, zor:true, a:"20'nin çeyreği 20 ÷ 4 = 5 lira, yarısı 20 ÷ 2 = 10 lira. Harcanan 15 lira, kalan 20 − 15 = 5 lira."}
          ]
        },
        {
          id: "3mat-05",
          ad: "Zamanı Ölçme: Saat, Dakika, Saniye",
          simge: "⏰",
          ozet: "Saati okur, dakika ve saniyeyi tanır, olayların ne kadar sürdüğünü hesaplarız.",
          anlatim: [
            {t:"p", m:"Okul kaçta başlıyor? Teneffüs kaç dakika? Zamanı ölçmek için **saat** kullanırız. Saatin kısa kolu **akrep** saati, uzun kolu **yelkovan** dakikayı gösterir."},
            {t:"resim", r:{tur:"saat", saat:4, dakika:0}, alt:"Yelkovan 12'de, akrep 4'te: Saat tam 4.00"},
            {t:"tablo", bas:["Zaman","Karşılığı"], sat:[["1 saat","60 dakika"],["Yarım saat","30 dakika"],["Çeyrek saat","15 dakika"],["1 dakika","60 saniye"]]},
            {t:"baslik", m:"Saati okuyalım"},
            {t:"liste", m:["Yelkovan **12**'deyse: tam saat (4.00)", "Yelkovan **3**'teyse: çeyrek geçiyor (4.15)", "Yelkovan **6**'daysa: buçuk (4.30)", "Yelkovan **9**'daysa: çeyrek var (4.45: beşe çeyrek var)"]},
            {t:"resim", r:{tur:"saat", saat:4, dakika:30}, alt:"Yelkovan 6'da: Saat dört buçuk (4.30)"},
            {t:"p", m:"Yelkovan bir rakamdan diğerine geçince **5 dakika** geçmiş olur. Bu yüzden dakikaları beşer beşer sayarız: 5, 10, 15, 20..."},
            {t:"ornek", m:"Ders 9.00'da başladı ve 40 dakika sürdü. Bitiş saatini bulmak için dakikaları ekleriz: 9.00'dan 40 dakika sonrası **9.40**'tır."},
            {t:"ipucu", m:"Saniye çok kısa bir süredir. ‘Bir, iki, üç’ diye sakin sakin sayarsan her sayı yaklaşık 1 saniye sürer."}
          ],
          sorular: [
            {s:"Saat kaçı göstermektedir?", sec:["2.00","3.00","4.00","12.15"], d:1, r:{tur:"saat", saat:3, dakika:0}, a:"Yelkovan 12'de, akrep 3'te. Saat tam 3.00'tür."},
            {s:"1 saat kaç dakikadır?", sec:["60","100","30","24"], d:0, a:"1 saat 60 dakikadır."},
            {s:"1 dakika kaç saniyedir?", sec:["100","30","24","60"], d:3, a:"1 dakika 60 saniyedir."},
            {s:"Saat kaçı göstermektedir?", sec:["7.00","6.30","7.30","8.30"], d:2, r:{tur:"saat", saat:7, dakika:30}, a:"Yelkovan 6'da, akrep 7 ile 8'in arasında. Saat yedi buçuktur: 7.30."},
            {s:"Yarım saat kaç dakikadır?", sec:["15","20","30","45"], d:2, a:"1 saat 60 dakikadır, yarısı 30 dakikadır."},
            {s:"Çeyrek saat kaç dakikadır?", sec:["30","45","10","15"], d:3, a:"60 dakikanın çeyreği 60 ÷ 4 = 15 dakikadır."},
            {s:"Saatin gösterdiği zaman hangisidir?", sec:["Dokuzu çeyrek geçiyor","Dokuza çeyrek var","Üçü çeyrek geçiyor","Dokuz buçuk"], d:0, r:{tur:"saat", saat:9, dakika:15}, a:"Yelkovan 3'te, akrep 9'u biraz geçmiş. Saat dokuzu çeyrek geçiyor: 9.15."},
            {s:"Ders saat 9.00'da başladı ve 40 dakika sürdü. Ders saat kaçta bitti?", sec:["9.30","9.40","10.40","9.04"], d:1, a:"9.00'a 40 dakika eklenince 9.40 olur."},
            {s:"2 saat kaç dakikadır?", sec:["60","200","90","120"], d:3, a:"1 saat 60 dakika. 60 + 60 = 120 dakika."},
            {s:"Bir tiyatro oyunu 14.30'da başlayıp 16.00'da bitiyor. Oyunun ortasında 10 dakika ara veriliyor. Oyuncular sahnede toplam kaç dakika kalmıştır?", sec:["80 dakika","90 dakika","100 dakika","70 dakika"], d:0, zor:true, a:"14.30'dan 16.00'ya 1 saat 30 dakika, yani 90 dakika geçer. 10 dakika ara çıkarılır: 90 − 10 = 80 dakika."},
            {s:"Ela'nın bineceği otobüs duraktan 8.45'te kalkıyor. Ela'nın evinden durağa yürümesi 15 dakika sürüyor. Ela otobüsü kaçırmamak için evden en geç saat kaçta çıkmalıdır?", sec:["8.15","9.00","8.30","8.45"], d:2, zor:true, a:"8.45'ten 15 dakika geri gideriz: 8.30."},
            {s:"Yüzme kursu 10.15'te başlıyor ve 45 dakika sürüyor. Kaan kurstan sonra duş alıp giyinmek için 20 dakika harcıyor. Kaan spor salonundan saat kaçta çıkar?", sec:["11.00","11.20","11.05","12.20"], d:1, zor:true, a:"10.15'e 45 dakika eklenince 11.00 olur. 20 dakika daha eklenince 11.20 olur."}
          ]
        },
        {
          id: "3mat-06",
          ad: "Uzunluk Ölçme: Santimetre, Metre, Kilometre",
          simge: "📏",
          ozet: "Uzunlukları santimetre, metre ve kilometre ile ölçer, birimleri birbirine çeviririz.",
          anlatim: [
            {t:"p", m:"Boyun kaç santim? Okul evine ne kadar uzak? Uzunlukları ölçmek için **cetvel, metre, şerit metre** gibi araçlar kullanırız."},
            {t:"liste", m:["**Santimetre (cm):** Kısa uzunluklar. Kalem, silgi, parmak.", "**Metre (m):** Daha uzun şeyler. Sınıfın boyu, kapının yüksekliği.", "**Kilometre (km):** Çok uzun mesafeler. İki şehir arası yol."]},
            {t:"resim", r:{tur:"emoji", m:"✏️ cm   🚪 m   🛣️ km"}, alt:"Kalem santimetreyle, kapı metreyle, yol kilometreyle ölçülür."},
            {t:"tablo", bas:["Birim","Karşılığı"], sat:[["1 metre","100 santimetre"],["Yarım metre","50 santimetre"],["1 kilometre","1000 metre"],["Yarım kilometre","500 metre"]]},
            {t:"ornek", m:"**250 cm** kaç metre kaç santimetredir? 100 cm 1 metredir. 250 = 100 + 100 + 50. Yani **2 m 50 cm**."},
            {t:"resim", r:{tur:"dogru", bas:0, son:10, adim:1, isaret:[0,6]}, alt:"Cetvelde 0'dan başlayıp 6'da biten bir kalem 6 cm'dir."},
            {t:"ipucu", m:"Cetvelle ölçerken nesnenin ucunu **0** çizgisine getir. 0'dan başlamadıysan bitiş sayısından başlangıç sayısını çıkar."},
            {t:"p", m:"Ölçmeden önce **tahmin** etmek çok eğlencelidir. Bir karışın yaklaşık 15 cm, büyük bir adımın yaklaşık 1 metre olduğunu aklında tut."}
          ],
          sorular: [
            {s:"1 metre kaç santimetredir?", sec:["10","1000","100","60"], d:2, a:"1 metre 100 santimetredir."},
            {s:"1 kilometre kaç metredir?", sec:["10","100","60","1000"], d:3, a:"1 kilometre 1000 metredir."},
            {s:"Bir kalemin boyunu ölçmek için hangi birim en uygundur?", sec:["Kilometre","Santimetre","Kilogram","Litre"], d:1, a:"Kalem kısa bir nesnedir, santimetre ile ölçülür."},
            {s:"Ankara ile İzmir arasındaki yolun uzunluğunu söylemek için hangi birim en uygundur?", sec:["Kilometre","Santimetre","Gram","Dakika"], d:0, a:"Şehirler arası uzun mesafeler kilometre ile ölçülür."},
            {s:"3 metre kaç santimetredir?", sec:["300","30","3000","103"], d:0, a:"1 metre 100 cm'dir. 3 metre 100 + 100 + 100 = 300 cm eder."},
            {s:"250 santimetre aşağıdakilerden hangisine eşittir?", sec:["25 m","2 m 50 cm","2 m 5 cm","250 m"], d:1, a:"200 cm 2 metredir, geriye 50 cm kalır: 2 m 50 cm."},
            {s:"Bir kurdele cetvelin üzerine konmuştur. Kurdelenin bir ucu 2'de, diğer ucu 9'dadır. Kurdelenin boyu kaç santimetredir?", sec:["9","11","2","7"], d:3, r:{tur:"dogru", bas:0, son:10, adim:1, isaret:[2,9]}, a:"0'dan başlamadığı için bitişten başlangıcı çıkarırız: 9 − 2 = 7 cm."},
            {s:"1 m 20 cm kaç santimetredir?", sec:["12","102","120","1020"], d:2, a:"1 m 100 cm'dir. 100 + 20 = 120 cm."},
            {s:"Bir terzi 5 metrelik kumaştan her biri 120 cm olan 3 perde kesiyor. Geriye kaç santimetre kumaş kalır?", sec:["120 cm","140 cm","240 cm","380 cm"], d:1, zor:true, a:"5 m = 500 cm. Üç perde 120 + 120 + 120 = 360 cm eder. 500 − 360 = 140 cm kalır."},
            {s:"Ada'nın evi ile okulu arası 400 metredir. Ada sabah okula gidip öğleden sonra eve dönüyor. Ada bir günde toplam kaç metre yol yürür?", sec:["400 m","600 m","800 m","1 km"], d:2, r:{tur:"emoji", m:"🏠 ↔️ 🏫"}, a:"Gidiş 400 m, dönüş 400 m. 400 + 400 = 800 m."},
            {s:"Üç arkadaş boylarını ölçtü. Ali 1 m 32 cm, Buse 128 cm, Cem 1 m 35 cm. En uzun olan ile en kısa olan arasındaki boy farkı kaç santimetredir?", sec:["7 cm","3 cm","4 cm","10 cm"], d:0, zor:true, r:{tur:"emoji", m:"🧒📏 👧📏 👦📏"}, a:"Ali 132 cm, Buse 128 cm, Cem 135 cm. En uzun Cem, en kısa Buse. 135 − 128 = 7 cm."},
            {s:"Bir parkur 1 kilometre uzunluğundadır. Selin parkurun 350 metresini yürüdü, 250 metresini koştu. Selin'in bitiş çizgisine kaç metresi kaldı?", sec:["600","500","350","400"], d:3, zor:true, a:"1 km = 1000 m. Selin 350 + 250 = 600 m gitti. 1000 − 600 = 400 m kaldı."}
          ]
        },
        {
          id: "3mat-07",
          ad: "Kütle Ölçme: Gram ve Kilogram",
          simge: "🍉",
          ozet: "Nesnelerin kütlesini gram ve kilogram ile ölçer, tartma problemleri çözeriz.",
          anlatim: [
            {t:"p", m:"Manavdan elma alırken ‘2 kilo elma’ deriz. Bir nesnenin ne kadar ağır olduğunu **terazi** ya da **baskül** ile tartarız. Kütle ölçme birimlerimiz **gram (g)** ve **kilogram (kg)**'dır."},
            {t:"resim", r:{tur:"emoji", m:"🍎🍎🍎 ⚖️ 🧱"}, alt:"Eşit kollu terazi: iki kefe aynı hizadaysa kütleler eşittir."},
            {t:"liste", m:["**Gram:** Hafif şeyler. Bir silgi, bir kaşık şeker, bir dilim peynir.", "**Kilogram:** Ağır şeyler. Karpuz, un çuvalı, okul çantası, insan."]},
            {t:"tablo", bas:["Birim","Karşılığı"], sat:[["1 kilogram","1000 gram"],["Yarım kilogram","500 gram"],["Çeyrek kilogram","250 gram"]]},
            {t:"ornek", m:"Annen 250 g un ve 250 g şeker tarttı. Toplam: 250 + 250 = **500 g**. Bu da **yarım kilogram** eder."},
            {t:"resim", r:{tur:"emoji", m:"🪶 1 kg  =  🔩 1 kg"}, alt:"1 kg pamuk ile 1 kg demirin kütlesi aynıdır. Yalnızca kapladıkları yer farklıdır."},
            {t:"ipucu", m:"Büyük görünen her şey ağır değildir! Kocaman bir balon, küçücük bir taştan hafiftir. Kütleyi gözle değil, tartarak öğreniriz."},
            {t:"p", m:"Terazide ağır olan kefe **aşağı** iner, hafif olan **yukarı** çıkar. Kefeler aynı hizada duruyorsa terazi **dengededir**."}
          ],
          sorular: [
            {s:"1 kilogram kaç gramdır?", sec:["10","100","500","1000"], d:3, a:"1 kilogram 1000 gramdır."},
            {s:"Yarım kilogram kaç gramdır?", sec:["50","250","500","750"], d:2, a:"1000 gramın yarısı 500 gramdır."},
            {s:"Bir karpuzun kütlesini söylemek için hangi birim en uygundur?", sec:["Kilogram","Gram","Metre","Litre"], d:0, a:"Karpuz ağır bir meyvedir, kilogramla tartılır."},
            {s:"Aşağıdakilerden hangisinin kütlesi gramla ölçülür?", sec:["Bir çuval un","Bir silgi","Bir bisiklet","Bir masa"], d:1, a:"Silgi çok hafiftir, kütlesi gramla ölçülür."},
            {s:"Çeyrek kilogram kaç gramdır?", sec:["25","250","400","500"], d:1, a:"1000 gramın çeyreği 1000 ÷ 4 = 250 gramdır."},
            {s:"Eşit kollu terazinin bir kefesinde 1 kilogram elma var. Terazinin dengeye gelmesi için diğer kefeye 500 gramlık ağırlıklardan kaç tane konmalıdır?", sec:["2","1","4","5"], d:0, r:{tur:"emoji", m:"🍎🍎🍎🍎 ⚖️ ❓"}, a:"1 kg 1000 gramdır. 500 + 500 = 1000. İki tane 500 gramlık ağırlık gerekir."},
            {s:"2 kilogram kaç gramdır?", sec:["20","200","2000","2002"], d:2, a:"1 kg 1000 g'dır. 1000 + 1000 = 2000 g."},
            {s:"1 kilogram pamuk ile 1 kilogram demir için hangisi doğrudur?", sec:["Demir daha ağırdır.","Pamuk daha ağırdır.","Pamuk demirin yarısı kadardır.","Kütleleri eşittir."], d:3, a:"İkisi de 1 kilogramdır, kütleleri eşittir. Pamuk yalnızca daha çok yer kaplar."},
            {s:"Bir karpuz 6 kilogram, bir kavun 2 kilogramdır. Karpuz kavundan kaç kilogram ağırdır?", sec:["4","8","3","12"], d:0, r:{tur:"emoji", m:"🍉 ⚖️ 🍈"}, a:"6 − 2 = 4 kilogram."},
            {s:"Eşit kollu terazinin sol kefesinde birbirinin aynısı 3 kutu, sağ kefesinde 1 kg 500 g ağırlık var ve terazi dengede. Bir kutunun kütlesi kaç gramdır?", sec:["300 g","500 g","750 g","1500 g"], d:1, zor:true, a:"1 kg 500 g = 1500 g. Üç kutu 1500 g ediyorsa bir kutu 500 gramdır, çünkü 500 + 500 + 500 = 1500."},
            {s:"Nine kek yapmak için 250 g un, 200 g şeker ve 150 g tereyağını aynı kaba koydu. Kaptaki malzemelerin toplam kütlesi 1 kilogramdan kaç gram eksiktir?", sec:["600","500","300","400"], d:3, zor:true, r:{tur:"emoji", m:"🥣 🌾 🍬 🧈 ➡️ 🎂"}, a:"250 + 200 + 150 = 600 g. 1 kg = 1000 g. 1000 − 600 = 400 g eksiktir."},
            {s:"Bir asansör en fazla 300 kilogram yük taşıyabiliyor. Asansörde kütleleri 75 kg, 68 kg ve 82 kg olan üç kişi var. Asansöre en fazla kaç kilogram daha yük binebilir?", sec:["85","65","75","225"], d:2, zor:true, a:"75 + 68 + 82 = 225 kg. 300 − 225 = 75 kg daha binebilir."}
          ]
        },
        {
          id: "3mat-08",
          ad: "Paralarımız",
          simge: "💰",
          ozet: "Türk lirası ve kuruşu tanır, alışveriş ve para üstü hesapları yaparız.",
          anlatim: [
            {t:"p", m:"Kantinden simit alırken, kumbarana para atarken hep **paralarımızı** kullanırsın. Para birimimiz **Türk lirası (TL)**'dır. Liranın küçüğü **kuruştur (kr)**."},
            {t:"liste", m:["**Madenî paralar:** 5 kuruş, 10 kuruş, 25 kuruş, 50 kuruş, 1 TL ve 5 TL.", "**Kâğıt paralar (banknotlar):** 5 TL, 10 TL, 20 TL, 50 TL, 100 TL ve 200 TL."]},
            {t:"resim", r:{tur:"emoji", m:"🪙🪙🪙  💵💵"}, alt:"Madenî paralar ve kâğıt paralar"},
            {t:"tablo", bas:["Paralar","Değeri"], sat:[["100 kuruş","1 TL"],["2 tane 50 kuruş","1 TL"],["4 tane 25 kuruş","1 TL"],["10 tane 10 kuruş","1 TL"]]},
            {t:"baslik", m:"Para üstü"},
            {t:"ornek", m:"65 liralık bir kitap aldın ve kasaya 100 lira verdin. Para üstünü bulmak için çıkarma yaparız: 100 − 65 = **35 TL** geri alırsın."},
            {t:"resim", r:{tur:"emoji", m:"💵 100 TL ➡️ 📘 65 TL ➕ 🪙 35 TL"}, alt:"100 TL verdik, 65 TL'lik kitap aldık, 35 TL para üstü aldık."},
            {t:"ipucu", m:"İhtiyaç ile isteği ayırmak akıllıca harcamanın sırrıdır. Paranın bir kısmını kumbarada **biriktirmek**, ileride almak istediklerin için çok işine yarar."},
            {t:"p", m:"3 TL 50 kuruşu yalnızca kuruş olarak söylemek istersek: 3 TL 300 kuruştur, 300 + 50 = **350 kuruş** eder."}
          ],
          sorular: [
            {s:"1 Türk lirası kaç kuruştur?", sec:["100","10","50","1000"], d:0, a:"1 TL 100 kuruştur."},
            {s:"Aşağıdakilerden hangisi madenî paradır?", sec:["10 TL","50 kuruş","20 TL","200 TL"], d:1, a:"50 kuruş madenî paradır. 10, 20 ve 200 TL kâğıt paradır."},
            {s:"2 tane 50 kuruş kaç lira eder?", sec:["50 kuruş","2 TL","1 TL","25 kuruş"], d:2, a:"50 + 50 = 100 kuruş, yani 1 TL eder."},
            {s:"4 tane 25 kuruş aşağıdakilerden hangisine eşittir?", sec:["25 kuruş","50 kuruş","4 TL","1 TL"], d:3, a:"25 + 25 + 25 + 25 = 100 kuruş = 1 TL."},
            {s:"Kaan'ın cüzdanında bir tane 50 TL, bir tane 20 TL ve bir tane 10 TL var. Kaan'ın toplam kaç lirası vardır?", sec:["70","80","90","100"], d:1, r:{tur:"emoji", m:"💵 50 ➕ 💵 20 ➕ 💵 10"}, a:"50 + 20 + 10 = 80 TL."},
            {s:"Derin 65 liralık bir kitap aldı ve kasaya 100 lira verdi. Kaç lira para üstü almalıdır?", sec:["35","45","25","165"], d:0, a:"100 − 65 = 35 TL."},
            {s:"3 TL 50 kuruş kaç kuruştur?", sec:["35","305","3050","350"], d:3, a:"3 TL 300 kuruştur. 300 + 50 = 350 kuruş."},
            {s:"200 TL kaç tane 50 TL eder?", sec:["2","3","4","5"], d:2, a:"50 + 50 + 50 + 50 = 200. Dört tane 50 TL eder."},
            {s:"Bir kumbarada 3 tane 1 TL ve 2 tane 50 kuruş var. Kumbarada toplam ne kadar para vardır?", sec:["3 TL 50 kuruş","5 TL","4 TL","4 TL 50 kuruş"], d:2, r:{tur:"emoji", m:"🐷 🪙🪙🪙 ➕ 🪙🪙"}, a:"3 tane 1 TL 3 TL eder. 2 tane 50 kuruş 1 TL eder. 3 + 1 = 4 TL."},
            {s:"Kırtasiyede defter 45 TL, kalem 15 TL, silgi 10 TL'dir. Can 1 defter, 2 kalem ve 1 silgi aldı. Kasaya 100 TL verdiğine göre kaç lira para üstü alır?", sec:["25","20","5","15"], d:3, zor:true, a:"Defter 45, iki kalem 15 + 15 = 30, silgi 10. Toplam 45 + 30 + 10 = 85 TL. 100 − 85 = 15 TL."},
            {s:"Duru'nun cüzdanında yalnızca 20 TL'lik ve 5 TL'lik kâğıt paralar var. Duru 55 TL'yi tam olarak ve en az sayıda kâğıt para kullanarak ödemek istiyor. Kaç tane kâğıt para verir?", sec:["4","5","6","11"], d:1, zor:true, r:{tur:"emoji", m:"👛 💵 20 TL   💵 5 TL"}, a:"En az sayıda para için önce büyük olan kullanılır: 20 + 20 = 40. Kalan 15 TL için 5 + 5 + 5. Toplam 2 + 3 = 5 kâğıt para."},
            {s:"Mina 150 TL'lik bir oyuncak almak istiyor. Her hafta harçlığından 25 TL biriktiriyor. Mina oyuncağı kaç hafta sonra alabilir?", sec:["6","5","7","8"], d:0, zor:true, a:"25'er sayarız: 25, 50, 75, 100, 125, 150. Altıncı haftada 150 TL olur."}
          ]
        }
      ]
    },
    {
      ad: "3. Tema: İşlemlerden Cebirsel Düşünmeye",
      konular: [
        {
          id: "3mat-09",
          ad: "Toplama İşlemi",
          simge: "➕",
          ozet: "Üç basamaklı sayılarla eldeli toplama yapar, sonucu tahmin eder ve zihinden toplarız.",
          anlatim: [
            {t:"p", m:"Toplama, **bir araya getirmek** demektir. Toplanan sayılara **toplanan**, sonuca **toplam** denir. Artık üç basamaklı sayıları da toplayabilirsin!"},
            {t:"baslik", m:"Eldeli toplama"},
            {t:"p", m:"Sayıları alt alta yazarken birlikler birliklerin, onluklar onlukların, yüzlükler yüzlüklerin altına gelir. Toplamaya hep **birler basamağından** başlarız. Bir basamaktaki toplam 10 ya da daha fazlaysa **elde** bir üst basamağa eklenir."},
            {t:"ornek", m:"**358 + 264** işlemini yapalım. Birler: 8 + 4 = 12. 2 yazarız, elde 1 onluk. Onlar: 5 + 6 + 1 = 12. 2 yazarız, elde 1 yüzlük. Yüzler: 3 + 2 + 1 = 6. Sonuç: **622**."},
            {t:"resim", r:{tur:"basamak", sayi:622}, alt:"358 + 264 = 622"},
            {t:"baslik", m:"Tahmin ve zihinden toplama"},
            {t:"liste", m:["**Tahmin:** Sayıları en yakın yüzlüğe yuvarla. 198 + 303 için 200 + 300 = 500 deriz.", "**Zihinden:** Önce yüzlükleri, sonra onlukları topla. 300 + 450 için 300 + 400 = 700, 700 + 50 = 750.", "**Onluğa tamamla:** 98 + 45 için 98'i 100 yap, 45'ten 2 al: 100 + 43 = 143."]},
            {t:"resim", r:{tur:"dogru", bas:300, son:800, adim:50, isaret:[300,750]}, alt:"300'den 450 ileri gidince 750'ye varırız."},
            {t:"ipucu", m:"Toplananların **yeri değişse de toplam değişmez**: 125 + 300 ile 300 + 125 aynı sonucu verir. Büyük sayıdan başlamak işini kolaylaştırır."}
          ],
          sorular: [
            {s:"245 + 132 işleminin sonucu kaçtır?", sec:["367","377","387","477"], d:1, a:"Birler: 5 + 2 = 7. Onlar: 4 + 3 = 7. Yüzler: 2 + 1 = 3. Sonuç 377."},
            {s:"358 + 264 işleminin sonucu kaçtır?", sec:["512","612","622","522"], d:2, a:"8 + 4 = 12 (2 yaz, elde 1). 5 + 6 + 1 = 12 (2 yaz, elde 1). 3 + 2 + 1 = 6. Sonuç 622."},
            {s:"407 + 95 işleminin sonucu kaçtır?", sec:["492","497","512","502"], d:3, a:"7 + 5 = 12 (2 yaz, elde 1). 0 + 9 + 1 = 10 (0 yaz, elde 1). 4 + 1 = 5. Sonuç 502."},
            {s:"300 + 450 işleminin zihinden sonucu kaçtır?", sec:["750","705","650","850"], d:0, a:"300 + 400 = 700, 700 + 50 = 750."},
            {s:"198 + 303 işleminin sonucunu, sayıları en yakın yüzlüğe yuvarlayarak tahmin edersek kaç buluruz?", sec:["400","600","300","500"], d:3, a:"198 yaklaşık 200, 303 yaklaşık 300'dür. 200 + 300 = 500."},
            {s:"Sayı doğrusunda 60'tan 90'a ulaşmak için 60'a kaç eklenmelidir?", sec:["30","20","40","150"], d:0, r:{tur:"dogru", bas:50, son:100, adim:10, isaret:[60,90]}, a:"60'tan 90'a onar onar 3 adım vardır: 70, 80, 90. 60 + 30 = 90."},
            {s:"Bir toplama işleminde toplananların yeri değiştirilirse toplam nasıl olur?", sec:["Artar","Değişmez","Azalır","Sıfır olur"], d:1, a:"Toplananların yeri değişse de toplam değişmez. Örneğin 2 + 5 = 5 + 2."},
            {s:"Toplamları 500 olan iki sayıdan biri 268'dir. Bu sayının 15 fazlası ile diğer sayının toplamı kaçtır?", sec:["232","500","515","485"], d:2, zor:true, a:"Toplananlardan biri 15 artarsa toplam da 15 artar: 500 + 15 = 515. (Diğer sayı 232'dir, 283 + 232 = 515.)"},
            {s:"Basamak tablosunda gösterilen sayıya 250 eklenirse hangi sayı elde edilir?", sec:["718","618","708","728"], d:0, r:{tur:"basamak", sayi:468}, a:"468 + 250: 8 + 0 = 8. 6 + 5 = 11 (1 yaz, elde 1). 4 + 2 + 1 = 7. Sonuç 718."},
            {s:"340 + ■ = 600 işleminde ■ yerine hangi sayı gelmelidir?", sec:["240","360","940","260"], d:3, a:"340'a 60 eklenince 400, 200 daha eklenince 600 olur. 60 + 200 = 260."},
            {s:"Okul kütüphanesinin 1. rafında 186, 2. rafında 247 kitap vardır. 3. raftaki kitap sayısı 2. raftakinden 35 fazladır. Üç rafta toplam kaç kitap vardır?", sec:["468","705","715","725"], d:2, zor:true, r:{tur:"emoji", m:"📚 186   📚 247   📚 ❓"}, a:"3. raf: 247 + 35 = 282. Toplam: 186 + 247 = 433, 433 + 282 = 715."},
            {s:"Bir sinemada sabah seansına 148, öğle seansına 236 kişi geldi. Akşam seansına gelenlerin sayısı, sabah ve öğle seanslarına gelenlerin toplamı kadardır. O gün sinemaya toplam kaç kişi gelmiştir?", sec:["384","768","758","620"], d:1, zor:true, a:"Sabah ve öğle: 148 + 236 = 384. Akşam da 384 kişi. 384 + 384 = 768."}
          ]
        },
        {
          id: "3mat-10",
          ad: "Çıkarma İşlemi",
          simge: "➖",
          ozet: "Üç basamaklı sayılarla onluk bozarak çıkarma yapar, sonucu tahmin eder ve zihinden çıkarırız.",
          anlatim: [
            {t:"p", m:"Çıkarma, bir çokluktan **ayırmak, eksiltmek** demektir. Büyük sayıya **eksilen**, çıkardığımız sayıya **çıkan**, sonuca **fark** denir."},
            {t:"resim", r:{tur:"emoji", m:"🎈🎈🎈🎈🎈🎈 ➖ 🎈🎈 = 🎈🎈🎈🎈"}, alt:"6 balondan 2'si uçtu, 4 balon kaldı: 6 − 2 = 4"},
            {t:"baslik", m:"Onluk bozarak çıkarma"},
            {t:"p", m:"Çıkarmaya da **birler basamağından** başlarız. Üstteki rakam alttakinden küçükse yandaki basamaktan **1 onluk** (ya da 1 yüzlük) bozarız."},
            {t:"ornek", m:"**742 − 365** işlemini yapalım. Birler: 2'den 5 çıkmaz. Onlardan 1 onluk bozarız: 12 − 5 = 7. Onlar: 3 onluk kaldı, 3'ten 6 çıkmaz. Yüzlerden 1 yüzlük bozarız: 13 − 6 = 7. Yüzler: 6 − 3 = 3. Sonuç: **377**."},
            {t:"resim", r:{tur:"dogru", bas:0, son:100, adim:10, isaret:[70,100]}, alt:"100'den 30 geri gidince 70'e varırız: 100 − 30 = 70"},
            {t:"liste", m:["**Tahmin:** 592 − 204 için 600 − 200 = 400 deriz.", "**Zihinden:** 800 − 350 için önce 300 çıkar: 500. Sonra 50 çıkar: 450.", "**Sağlama:** Fark ile çıkanı topla. Eksileni buluyorsan işlemin doğrudur."]},
            {t:"ipucu", m:"Eksilen, çıkan ve fark birbirine bağlıdır: **Eksilen − Çıkan = Fark** ve **Fark + Çıkan = Eksilen**. Biri eksikse diğer ikisinden bulursun."}
          ],
          sorular: [
            {s:"586 − 243 işleminin sonucu kaçtır?", sec:["333","353","343","243"], d:2, a:"Birler: 6 − 3 = 3. Onlar: 8 − 4 = 4. Yüzler: 5 − 2 = 3. Sonuç 343."},
            {s:"500 − 178 işleminin sonucu kaçtır?", sec:["332","322","422","378"], d:1, a:"Sağlama yapalım: 322 + 178 = 500. Sonuç 322'dir."},
            {s:"742 − 365 işleminin sonucu kaçtır?", sec:["377","387","423","477"], d:0, a:"12 − 5 = 7, 13 − 6 = 7, 6 − 3 = 3. Sonuç 377."},
            {s:"800 − 350 işleminin zihinden sonucu kaçtır?", sec:["550","400","350","450"], d:3, a:"800 − 300 = 500, 500 − 50 = 450."},
            {s:"592 − 204 işleminin sonucunu, sayıları en yakın yüzlüğe yuvarlayarak tahmin edersek kaç buluruz?", sec:["400","300","500","800"], d:0, a:"592 yaklaşık 600, 204 yaklaşık 200'dür. 600 − 200 = 400."},
            {s:"Bir çıkarma işleminde eksilen 630, fark 210'dur. Çıkan sayı kaçtır?", sec:["840","410","430","420"], d:3, a:"Çıkan = Eksilen − Fark. 630 − 210 = 420."},
            {s:"Sayı doğrusunda 100'den başlayıp 40'a varmak için onar onar kaç adım geri gidilir?", sec:["4","5","6","14"], d:2, r:{tur:"dogru", bas:0, son:100, adim:10, isaret:[40,100]}, a:"100 − 40 = 60. Onar onar 6 adım geri gidilir: 90, 80, 70, 60, 50, 40."},
            {s:"Bir fırında sabah 450 ekmek pişirildi. Öğleye kadar 268 ekmek satıldı. Sonra 100 ekmek daha pişirildi. Fırında şimdi kaç ekmek vardır?", sec:["182","282","82","382"], d:1, zor:true, a:"450 − 268 = 182 ekmek kaldı. 100 ekmek daha pişince 182 + 100 = 282 olur."},
            {s:"Basamak tablosunda gösterilen sayıdan 2 yüzlük ve 3 onluk çıkarılırsa hangi sayı elde edilir?", sec:["434","421","624","424"], d:3, r:{tur:"basamak", sayi:654}, a:"2 yüzlük ve 3 onluk 230 eder. 654 − 230 = 424."},
            {s:"Çıkarma işleminin doğruluğunu nasıl kontrol ederiz?", sec:["Fark ile çıkanı toplarız, eksileni bulmalıyız.","Eksilen ile çıkanı toplarız, farkı bulmalıyız.","Fark ile eksileni toplarız, çıkanı bulmalıyız.","Çıkanı ikiyle çarparız, eksileni bulmalıyız."], d:0, a:"Fark + Çıkan = Eksilen olmalıdır. Örneğin 9 − 4 = 5 ise 5 + 4 = 9."},
            {s:"İpek'in kitabı 320 sayfadır. İpek pazartesi 85, salı 97 sayfa okudu. Kitabı bitirmesi için kaç sayfa daha okuması gerekir?", sec:["148","138","223","182"], d:1, zor:true, r:{tur:"emoji", m:"📖 320 sayfa"}, a:"Okunan: 85 + 97 = 182 sayfa. Kalan: 320 − 182 = 138 sayfa."},
            {s:"Grafik üç okuldaki öğrenci sayılarını gösteriyor. A okulu ile B okulu arasındaki öğrenci farkı, B okulu ile C okulu arasındaki farktan kaç azdır?", sec:["55","85","30","140"], d:2, zor:true, r:{tur:"grafik", baslik:"Okullardaki Öğrenci Sayısı", veri:[["A",420],["B",365],["C",280]]}, a:"A − B: 420 − 365 = 55. B − C: 365 − 280 = 85. 85 − 55 = 30."}
          ]
        },
        {
          id: "3mat-11",
          ad: "Çarpma İşlemi ve Çarpım Tablosu",
          simge: "✖️",
          ozet: "Çarpmanın tekrarlı toplama olduğunu kavrar, çarpım tablosunu öğrenir ve çarpma yaparız.",
          anlatim: [
            {t:"p", m:"3 tabakta 4'er elma var. Kaç elma eder? 4 + 4 + 4 = 12. Aynı sayıyı tekrar tekrar toplamak yerine **çarpma** yaparız: **3 × 4 = 12**."},
            {t:"resim", r:{tur:"emoji", m:"🍎🍎🍎🍎   🍎🍎🍎🍎   🍎🍎🍎🍎"}, alt:"3 tane 4'lü grup: 3 × 4 = 12"},
            {t:"p", m:"Çarpılan sayılara **çarpan**, sonuca **çarpım** denir."},
            {t:"tablo", bas:["×","6","7","8","9"], sat:[["6","36","42","48","54"],["7","42","49","56","63"],["8","48","56","64","72"],["9","54","63","72","81"]]},
            {t:"liste", m:["Bir sayıyı **1** ile çarparsak sonuç sayının kendisidir: 8 × 1 = 8.", "Bir sayıyı **0** ile çarparsak sonuç 0'dır: 8 × 0 = 0.", "Bir sayıyı **10** ile çarparken sağına bir sıfır koyarız: 36 × 10 = 360.", "Çarpanların yeri değişse de çarpım değişmez: 6 × 7 = 7 × 6."]},
            {t:"ornek", m:"**48 × 3** işlemini yapalım. Birler: 3 × 8 = 24. 4 yazarız, elde 2. Onlar: 3 × 4 = 12, eldeyi ekleriz: 12 + 2 = 14. Sonuç: **144**."},
            {t:"resim", r:{tur:"dogru", bas:0, son:40, adim:8, isaret:[8,16,24,32,40]}, alt:"8'er ritmik sayma, 8'in çarpım tablosudur: 8, 16, 24, 32, 40"},
            {t:"ipucu", m:"9'un çarpım tablosunda sonuçların rakamları toplamı hep 9 eder: 18 (1 + 8), 27 (2 + 7), 36 (3 + 6)... Kontrol etmek için harika bir yol!"}
          ],
          sorular: [
            {s:"6 × 7 işleminin sonucu kaçtır?", sec:["42","36","48","49"], d:0, a:"6 × 7 = 42."},
            {s:"8 × 9 işleminin sonucu kaçtır?", sec:["63","81","64","72"], d:3, a:"8 × 9 = 72."},
            {s:"Resimdeki elmaların sayısını bulmak için hangi çarpma işlemi yapılır?", sec:["3 + 4","3 × 4","4 × 4","3 × 3"], d:1, r:{tur:"emoji", m:"🍎🍎🍎🍎   🍎🍎🍎🍎   🍎🍎🍎🍎"}, a:"3 grup var ve her grupta 4 elma var: 3 × 4 = 12."},
            {s:"5 + 5 + 5 + 5 toplama işlemi hangi çarpma işlemiyle gösterilir?", sec:["5 × 5","4 + 5","4 × 5","5 × 3"], d:2, a:"4 tane 5 toplanmıştır: 4 × 5 = 20."},
            {s:"7 × 0 işleminin sonucu kaçtır?", sec:["7","0","1","70"], d:1, a:"Bir sayının 0 ile çarpımı her zaman 0'dır."},
            {s:"34 × 2 işleminin sonucu kaçtır?", sec:["36","64","68","78"], d:2, a:"2 × 4 = 8, 2 × 3 = 6. Sonuç 68."},
            {s:"25 × 4 işleminin sonucu kaçtır?", sec:["100","29","80","125"], d:0, a:"4 × 5 = 20 (0 yaz, elde 2). 4 × 2 = 8, 8 + 2 = 10. Sonuç 100."},
            {s:"10 × 36 işleminin sonucu kaçtır?", sec:["36","306","3600","360"], d:3, a:"Bir sayıyı 10 ile çarparken sağına bir sıfır konur: 360."},
            {s:"Bir kurbağa sayı doğrusunda 0'dan başlayıp 9'ar 9'ar atlıyor. 4 atlayışta hangi sayıya ulaşır?", sec:["27","45","36","13"], d:2, r:{tur:"dogru", bas:0, son:45, adim:9, isaret:[0]}, a:"4 × 9 = 36. Kurbağa 9, 18, 27, 36 sayılarına basar."},
            {s:"Bir sayının 4 katının 5 fazlası 33'tür. Bu sayı kaçtır?", sec:["6","7","8","9"], d:1, zor:true, a:"Önce 5 fazlayı geri alırız: 33 − 5 = 28. Hangi sayının 4 katı 28'dir? 4 × 7 = 28. Sayı 7'dir."},
            {s:"Bir sınıfta 6 sıra, her sırada 4 öğrenci oturuyor. Öğretmen her öğrenciye 3 kalem dağıtıyor. Öğretmen toplam kaç kalem dağıtmıştır?", sec:["24","13","62","72"], d:3, zor:true, a:"Öğrenci sayısı: 6 × 4 = 24. Kalem sayısı: 24 × 3 = 72."},
            {s:"Bir kolide 12 şişe su vardır. Market 8 koli su aldı ve ilk gün 20 şişe sattı. Markette kaç şişe su kaldı?", sec:["76","96","86","116"], d:0, zor:true, r:{tur:"emoji", m:"📦📦📦📦📦📦📦📦 ➡️ 💧×12"}, a:"8 × 12 = 96 şişe. 96 − 20 = 76 şişe kaldı."}
          ]
        },
        {
          id: "3mat-12",
          ad: "Bölme İşlemi",
          simge: "➗",
          ozet: "Bölmenin eşit paylaştırma ve gruplama olduğunu kavrar, kalanlı ve kalansız bölme yaparız.",
          anlatim: [
            {t:"p", m:"12 kurabiyeyi 3 arkadaş **eşit** paylaşacak. Herkese kaç kurabiye düşer? İşte bu bir **bölme** işlemidir: **12 ÷ 3 = 4**."},
            {t:"resim", r:{tur:"emoji", m:"🍪🍪🍪🍪   🍪🍪🍪🍪   🍪🍪🍪🍪"}, alt:"12 kurabiye 3 eş gruba ayrıldı, her grupta 4 kurabiye var."},
            {t:"tablo", bas:["Terim","Anlamı","12 ÷ 3 = 4 işleminde"], sat:[["Bölünen","Paylaştırılan sayı","12"],["Bölen","Kaç gruba ayrıldığı","3"],["Bölüm","Her gruba düşen","4"],["Kalan","Artan","0"]]},
            {t:"p", m:"Bölme, çarpmanın **tersidir**. 6 × 7 = 42 olduğunu biliyorsan 42 ÷ 7 = 6 ve 42 ÷ 6 = 7 olduğunu da bilirsin."},
            {t:"baslik", m:"Kalanlı bölme"},
            {t:"ornek", m:"17 bilyeyi 5 arkadaşa eşit dağıtalım. 5 × 3 = 15. Herkese **3** bilye düşer. 17 − 15 = **2** bilye artar. Yani 17 ÷ 5 işleminde bölüm 3, kalan 2'dir."},
            {t:"resim", r:{tur:"emoji", m:"🔵🔵🔵 🔵🔵🔵 🔵🔵🔵 🔵🔵🔵 🔵🔵🔵 ➕ 🔵🔵"}, alt:"17 bilye: 5 tane 3'lü grup ve artan 2 bilye"},
            {t:"ipucu", m:"**Kalan her zaman bölenden küçük olur.** Kalan bölenden büyük çıkıyorsa bir kez daha paylaştırabilirsin demektir."},
            {t:"p", m:"Bir sayıyı **1**'e bölersek sonuç sayının kendisidir: 9 ÷ 1 = 9. Sıfırdan farklı bir sayıyı **kendisine** bölersek sonuç 1'dir: 9 ÷ 9 = 1."}
          ],
          sorular: [
            {s:"24 ÷ 6 işleminin sonucu kaçtır?", sec:["3","6","18","4"], d:3, a:"6 × 4 = 24 olduğu için 24 ÷ 6 = 4."},
            {s:"45 ÷ 5 işleminin sonucu kaçtır?", sec:["9","8","40","7"], d:0, a:"5 × 9 = 45 olduğu için 45 ÷ 5 = 9."},
            {s:"Resimdeki kurabiyeler 3 çocuğa eşit paylaştırılırsa her çocuğa kaç kurabiye düşer?", sec:["3","9","4","6"], d:2, r:{tur:"emoji", m:"🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪"}, a:"12 kurabiye var. 12 ÷ 3 = 4."},
            {s:"56 ÷ 7 işleminin sonucu kaçtır?", sec:["7","8","9","6"], d:1, a:"7 × 8 = 56 olduğu için 56 ÷ 7 = 8."},
            {s:"20 ÷ 4 = 5 işleminde bölen hangi sayıdır?", sec:["20","5","4","0"], d:2, a:"Bölünen 20, bölen 4, bölüm 5'tir."},
            {s:"17 ÷ 5 işleminde kalan kaçtır?", sec:["3","2","1","5"], d:1, a:"5 × 3 = 15. 17 − 15 = 2. Bölüm 3, kalan 2'dir."},
            {s:"84 ÷ 4 işleminin sonucu kaçtır?", sec:["12","24","20","21"], d:3, a:"8 onluk 4'e bölünür: 2 onluk. 4 birlik 4'e bölünür: 1 birlik. Sonuç 21. Sağlama: 21 × 4 = 84."},
            {s:"60 ÷ 10 işleminin sonucu kaçtır?", sec:["6","10","50","600"], d:0, a:"10 × 6 = 60 olduğu için 60 ÷ 10 = 6."},
            {s:"Resimdeki yumurtalar 6'şarlı kolilere konacaktır. Kaç koli gerekir?", sec:["2","3","6","12"], d:1, r:{tur:"emoji", m:"🥚🥚🥚🥚🥚🥚🥚🥚🥚 🥚🥚🥚🥚🥚🥚🥚🥚🥚"}, a:"18 yumurta var. 18 ÷ 6 = 3 koli."},
            {s:"Bir bahçıvan 50 fidanı, her sırada 6 fidan olacak şekilde dikiyor. Kaç sıra tam dolar ve kaç fidan artar?", sec:["8 sıra, 4 fidan artar","9 sıra, 2 fidan artar","8 sıra, 2 fidan artar","6 sıra, 8 fidan artar"], d:2, zor:true, a:"6 × 8 = 48. 50 − 48 = 2. 8 sıra tam dolar, 2 fidan artar."},
            {s:"30 öğrenci geziye gidecek. Her minibüs en fazla 8 öğrenci alıyor. Bütün öğrencilerin gidebilmesi için en az kaç minibüs gerekir?", sec:["4","3","5","6"], d:0, zor:true, r:{tur:"emoji", m:"🚐 8 kişi   🧒×30"}, a:"3 minibüs 3 × 8 = 24 öğrenci alır, 6 öğrenci açıkta kalır. Onlar için 1 minibüs daha gerekir: 4 minibüs."},
            {s:"96 ceviz 4 torbaya eşit olarak paylaştırıldı. Sonra her torbadaki cevizlerin yarısı yendi. Bir torbada kaç ceviz kaldı?", sec:["24","48","6","12"], d:3, zor:true, a:"96 ÷ 4 = 24 ceviz her torbada. Yarısı yenince 24 ÷ 2 = 12 ceviz kalır."}
          ]
        },
        {
          id: "3mat-13",
          ad: "Dört İşlem Problemleri ve Eşitlik",
          simge: "🧩",
          ozet: "Problemleri adım adım çözer, eşittir işaretinin denge anlamına geldiğini kavrarız.",
          anlatim: [
            {t:"p", m:"Problem çözmek dedektiflik gibidir! İpuçlarını toplar, plan yapar ve sonuca ulaşırsın."},
            {t:"baslik", m:"Problem çözme adımları"},
            {t:"liste", m:["**1. Anla:** Problemi dikkatle oku. Ne verilmiş, ne isteniyor?", "**2. Planla:** Hangi işlemi ya da işlemleri yapacaksın?", "**3. Uygula:** İşlemleri dikkatle yap.", "**4. Kontrol et:** Sonuç mantıklı mı? Sağlamasını yap."]},
            {t:"tablo", bas:["İpucu sözcükler","İşlem"], sat:[["toplam, hepsi, birlikte, fazlası","Toplama"],["kaldı, eksik, fark, azaldı","Çıkarma"],["katı, her birinde, tanesi","Çarpma"],["paylaştır, eşit dağıt, grupla","Bölme"]]},
            {t:"ornek", m:"Bir kutuda 6 kalem var. Elif 7 kutu aldı, 2 kalemi kırıldı. Kaç sağlam kalemi var? Önce çarparız: 7 × 6 = 42. Sonra çıkarırız: 42 − 2 = **40 kalem**."},
            {t:"baslik", m:"Eşitlik bir dengedir"},
            {t:"p", m:"**=** işareti ‘sonuç şudur’ demek değildir. İki tarafın **aynı değerde** olduğunu söyler. Tıpkı dengede duran bir terazi gibi!"},
            {t:"resim", r:{tur:"emoji", m:"5 ➕ 7  ⚖️  8 ➕ 4"}, alt:"5 + 7 = 12 ve 8 + 4 = 12. İki taraf eşit, terazi dengede."},
            {t:"ornek", m:"**5 + 7 = ■ + 4** eşitliğinde ■ kaçtır? Sol taraf 12 eder. Sağ taraf da 12 olmalı. Hangi sayıya 4 eklersek 12 olur? **8**."},
            {t:"resim", r:{tur:"emoji", m:"🔍 📖 ➡️ ✏️ ➡️ ✅"}, alt:"Anla, planla, uygula, kontrol et!"}
          ],
          sorular: [
            {s:"5 + 7 = ■ + 4 eşitliğinde ■ yerine hangi sayı gelmelidir?", sec:["12","8","16","3"], d:1, a:"Sol taraf 5 + 7 = 12. Sağ taraf da 12 olmalı: 8 + 4 = 12."},
            {s:"Terazinin sol kefesinde 6 + 6, sağ kefesinde 3 × ■ yazıyor. Terazi dengede olduğuna göre ■ kaçtır?", sec:["2","3","12","4"], d:3, r:{tur:"emoji", m:"6 ➕ 6  ⚖️  3 ✖️ ❓"}, a:"Sol taraf 12'dir. 3 × 4 = 12 olduğu için ■ = 4."},
            {s:"20 − 8 = 6 × ■ eşitliğinde ■ yerine hangi sayı gelmelidir?", sec:["2","12","3","6"], d:0, a:"20 − 8 = 12. 6 × 2 = 12. ■ = 2."},
            {s:"Aşağıdaki eşitliklerden hangisi doğrudur?", sec:["4 × 5 = 25","30 ÷ 5 = 5","9 + 6 = 3 × 5","18 − 9 = 8"], d:2, a:"9 + 6 = 15 ve 3 × 5 = 15. İki taraf eşittir."},
            {s:"Ali'nin 35 bilyesi vardı. 12 tanesini arkadaşına verdi, sonra 8 bilye kazandı. Ali'nin kaç bilyesi oldu?", sec:["31","23","55","39"], d:0, a:"35 − 12 = 23. 23 + 8 = 31."},
            {s:"Bir kutuda 6 kalem var. Elif 7 kutu kalem aldı, 2 kalemi kırıldı. Elif'in kaç sağlam kalemi vardır?", sec:["44","42","40","15"], d:2, a:"7 × 6 = 42 kalem. 42 − 2 = 40 sağlam kalem."},
            {s:"48 öğrenci 6 eşit gruba ayrılıyor. Her grupta kaç öğrenci olur?", sec:["6","7","42","8"], d:3, a:"48 ÷ 6 = 8."},
            {s:"Bir problemi çözerken ilk yapılması gereken hangisidir?", sec:["Hemen işlem yapmak","Problemi okuyup anlamak","Sonucu kontrol etmek","Cevabı yazmak"], d:1, a:"Önce problemi anlarız: Ne verilmiş, ne isteniyor? Sonra plan yapıp işleme geçeriz."},
            {s:"Grafik bir simitçinin üç günde sattığı simit sayısını gösteriyor. Simitçi üç günde toplam kaç simit satmıştır?", sec:["120","125","130","95"], d:2, r:{tur:"grafik", baslik:"Satılan Simit", veri:[["Pazartesi",40],["Salı",55],["Çarşamba",35]]}, a:"40 + 55 = 95. 95 + 35 = 130."},
            {s:"Müzede yetişkin bileti 60 TL, çocuk bileti 35 TL'dir. Anne, baba ve üç çocuktan oluşan bir aile müzeye giriyor. Aile biletlere toplam kaç lira öder?", sec:["225","190","215","235"], d:0, zor:true, r:{tur:"emoji", m:"🎟️ 👨👩 60 TL   🎟️ 🧒 35 TL"}, a:"Yetişkinler: 2 × 60 = 120 TL. Çocuklar: 3 × 35 = 105 TL. Toplam: 120 + 105 = 225 TL."},
            {s:"Bir manavın 240 kilogram elması vardı. Sabah 85 kg, öğleden sonra 67 kg elma sattı. Kalan elmaları 8 kilogramlık kasalara eşit olarak koydu. Kaç kasa kullandı?", sec:["10","11","12","19"], d:1, zor:true, a:"Satılan: 85 + 67 = 152 kg. Kalan: 240 − 152 = 88 kg. 88 ÷ 8 = 11 kasa."},
            {s:"■ + ■ + ▲ = 20 eşitliğinde ▲ = 6 ise ■ kaçtır? (Aynı şekiller aynı sayıyı gösterir.)", sec:["14","6","8","7"], d:3, zor:true, a:"20 − 6 = 14. İki ■ toplamı 14'tür. 7 + 7 = 14 olduğu için ■ = 7."}
          ]
        }
      ]
    },
    {
      ad: "4. Tema: Nesnelerin Geometrisi (1)",
      konular: [
        {
          id: "3mat-14",
          ad: "Geometrik Cisimler",
          simge: "🧊",
          ozet: "Küp, prizma, silindir, koni ve küreyi tanır; yüz, köşe ve ayrıtlarını sayarız.",
          anlatim: [
            {t:"p", m:"Etrafına bir bak: zar, kibrit kutusu, konserve kutusu, top, külah... Hepsi birer **geometrik cisme** benziyor. Cisimler yer kaplar; elimize alıp tutabiliriz."},
            {t:"resim", r:{tur:"sekil", ad:"kup"}, alt:"Küp: zar, küp şeker ve zekâ küpü küpe benzer."},
            {t:"baslik", m:"Yüz, köşe, ayrıt"},
            {t:"liste", m:["**Yüz:** Cismin düz yüzeylerinden her biri.", "**Ayrıt:** İki yüzün birleştiği çizgi.", "**Köşe:** Ayrıtların birleştiği nokta."]},
            {t:"tablo", bas:["Cisim","Yüz","Köşe","Ayrıt","Benzeyen eşya"], sat:[["Küp","6","8","12","Zar"],["Kare prizma","6","8","12","Süt kutusu"],["Dikdörtgen prizma","6","8","12","Kibrit kutusu"],["Üçgen prizma","5","6","9","Çadır"]]},
            {t:"resim", r:{tur:"sekil", ad:"silindir"}, alt:"Silindir: konserve kutusu, pil ve bardak silindire benzer."},
            {t:"p", m:"**Silindir**, **koni** ve **kürenin** eğri yüzeyleri vardır, bu yüzden yuvarlanabilirler. Küre her yöne yuvarlanır; hiç köşesi ve düz yüzü yoktur. Koninin bir düz yüzü ve sivri bir tepesi vardır."},
            {t:"resim", r:{tur:"emoji", m:"🎲 📦 🥫 🍦 ⚽"}, alt:"Küp, prizma, silindir, koni ve küreye benzeyen eşyalar"},
            {t:"ipucu", m:"Küpün **bütün yüzleri kare** şeklindedir ve hepsi birbirine eştir. Dikdörtgen prizmanın yüzleri ise dikdörtgendir."}
          ],
          sorular: [
            {s:"Resimdeki geometrik cismin adı nedir?", sec:["Silindir","Küre","Küp","Koni"], d:2, r:{tur:"sekil", ad:"kup"}, a:"Bütün yüzleri kare olan bu cisim küptür."},
            {s:"Bir küpün kaç yüzü vardır?", sec:["6","4","8","12"], d:0, a:"Küpün 6 yüzü vardır. Zarın 6 yüzünü düşün: 1'den 6'ya kadar noktalar."},
            {s:"Bir küpün kaç köşesi vardır?", sec:["6","8","12","4"], d:1, a:"Küpün üstte 4, altta 4 olmak üzere 8 köşesi vardır."},
            {s:"Aşağıdaki eşyalardan hangisi resimdeki cisme benzer?", sec:["Futbol topu","Zar","Dondurma külahı","Konserve kutusu"], d:3, r:{tur:"sekil", ad:"silindir"}, a:"Resimdeki cisim silindirdir. Konserve kutusu silindire benzer."},
            {s:"Futbol topu hangi geometrik cisme benzer?", sec:["Küp","Küre","Koni","Silindir"], d:1, a:"Top her yöne yuvarlanır, küreye benzer."},
            {s:"Aşağıdaki cisimlerden hangisinin köşesi yoktur?", sec:["Küp","Dikdörtgen prizma","Üçgen prizma","Küre"], d:3, a:"Kürenin köşesi, ayrıtı ve düz yüzü yoktur."},
            {s:"Bir küpün kaç ayrıtı vardır?", sec:["12","8","6","10"], d:0, a:"Küpün üstte 4, altta 4 ve yanlarda 4 olmak üzere 12 ayrıtı vardır."},
            {s:"Aşağıdaki eşyalardan hangisi resimdeki cisme benzer?", sec:["Kibrit kutusu","Portakal","Parti şapkası","Pil"], d:2, r:{tur:"sekil", ad:"koni"}, a:"Resimdeki cisim konidir. Sivri tepeli parti şapkası koniye benzer."},
            {s:"Kibrit kutusuna benzeyen dikdörtgen prizmanın yüzleri hangi şekildedir?", sec:["Dikdörtgen","Üçgen","Daire","Beşgen"], d:0, a:"Dikdörtgen prizmanın yüzleri dikdörtgen şeklindedir."},
            {s:"Mert eğik bir tahtanın üstünden küp, küre, silindir ve dikdörtgen prizma bırakıyor. Hangi iki cisim yuvarlanarak aşağı iner?", sec:["Küp ve küre","Küre ve silindir","Küp ve dikdörtgen prizma","Silindir ve küp"], d:1, zor:true, a:"Eğri yüzeyi olan cisimler yuvarlanır: küre ve silindir. Küp ve prizmanın bütün yüzleri düzdür, onlar kayar."},
            {s:"Bir cisim kendini şöyle tanıtıyor: “6 yüzüm, 8 köşem var. Bütün yüzlerim düz ama hepsi kare değil.” Bu cisim hangisidir?", sec:["Küp","Silindir","Dikdörtgen prizma","Koni"], d:2, zor:true, a:"6 yüzü ve 8 köşesi olanlar küp ve dikdörtgen prizmadır. Küpün bütün yüzleri karedir; öyleyse bu cisim dikdörtgen prizmadır."},
            {s:"Ece 3 küp ve 2 dikdörtgen prizma şeklindeki blokla bir kule yaptı. Ece'nin kullandığı blokların köşe sayıları toplamı kaçtır?", sec:["30","48","20","40"], d:3, zor:true, a:"Küpün de dikdörtgen prizmanın da 8 köşesi vardır. Toplam 5 blok: 5 × 8 = 40 köşe."}
          ]
        },
        {
          id: "3mat-15",
          ad: "Geometrik Şekiller ve Sınıflandırma",
          simge: "🔷",
          ozet: "Üçgen, dörtgen, beşgen, altıgen ve daireyi tanır; şekilleri kenar sayısına göre sınıflandırırız.",
          anlatim: [
            {t:"p", m:"Geometrik cisimlerin yüzlerini kâğıda çizersek **geometrik şekiller** elde ederiz. Şekiller düzdür; kâğıdın üstünde durur."},
            {t:"liste", m:["**Kenar:** Şekli çevreleyen düz çizgilerden her biri.", "**Köşe:** İki kenarın birleştiği nokta."]},
            {t:"tablo", bas:["Şekil","Kenar sayısı","Köşe sayısı"], sat:[["Üçgen","3","3"],["Dörtgen (kare, dikdörtgen)","4","4"],["Beşgen","5","5"],["Altıgen","6","6"],["Sekizgen","8","8"],["Daire","0","0"]]},
            {t:"resim", r:{tur:"sekil", ad:"altigen"}, alt:"Altıgen: 6 kenar, 6 köşe. Bal peteği altıgenlerden oluşur."},
            {t:"ipucu", m:"Kenarı olan şekillerde **kenar sayısı ile köşe sayısı hep eşittir.** Şeklin adı da kenar sayısından gelir: üç-gen, beş-gen, altı-gen."},
            {t:"baslik", m:"Kare ve dikdörtgen"},
            {t:"p", m:"İkisi de dörtgendir. **Karenin dört kenarı da eşit** uzunluktadır. **Dikdörtgenin karşılıklı kenarları** eşit uzunluktadır: iki uzun, iki kısa kenarı vardır."},
            {t:"resim", r:{tur:"sekil", ad:"dikdortgen"}, alt:"Dikdörtgen: karşılıklı kenarları eşit. Kapı, defter, tahta dikdörtgene benzer."},
            {t:"ornek", m:"2 üçgen ve 1 karenin toplam kaç kenarı vardır? Üçgen 3 kenarlı: 3 + 3 = 6. Kare 4 kenarlı: 6 + 4 = **10 kenar**."}
          ],
          sorular: [
            {s:"Resimdeki şeklin kaç kenarı vardır?", sec:["4","5","6","3"], d:3, r:{tur:"sekil", ad:"ucgen"}, a:"Şekil üçgendir. Üçgenin 3 kenarı ve 3 köşesi vardır."},
            {s:"Karenin kaç kenarı vardır?", sec:["3","4","5","6"], d:1, a:"Kare bir dörtgendir, 4 kenarı vardır."},
            {s:"Resimdeki şeklin adı nedir?", sec:["Üçgen","Altıgen","Beşgen","Dörtgen"], d:2, r:{tur:"sekil", ad:"besgen"}, a:"Şeklin 5 kenarı vardır, bu yüzden adı beşgendir."},
            {s:"Altıgenin kaç köşesi vardır?", sec:["6","5","8","4"], d:0, a:"Altıgenin 6 kenarı ve 6 köşesi vardır."},
            {s:"Aşağıdaki şekillerden hangisinin köşesi ve kenarı yoktur?", sec:["Kare","Üçgen","Daire","Dikdörtgen"], d:2, a:"Daire yuvarlaktır; köşesi ve kenarı yoktur."},
            {s:"Karenin kenar uzunlukları için hangisi doğrudur?", sec:["Dört kenarı da eşittir.","Hepsi birbirinden farklıdır.","Yalnızca iki kenarı eşittir.","Yalnızca üç kenarı eşittir."], d:0, a:"Karenin dört kenarı da aynı uzunluktadır."},
            {s:"Resimdeki şeklin kenarları için hangisi doğrudur?", sec:["Bütün kenarları farklı uzunluktadır.","Karşılıklı kenarları eşit uzunluktadır.","Hiç kenarı yoktur.","Üç kenarı vardır."], d:1, r:{tur:"sekil", ad:"dikdortgen"}, a:"Şekil dikdörtgendir. Dikdörtgenin karşılıklı kenarları eşittir."},
            {s:"Trafikteki “DUR” levhasının 8 kenarı vardır. Bu levha hangi şekle benzer?", sec:["Beşgen","Altıgen","Dörtgen","Sekizgen"], d:3, a:"8 kenarı olan şekle sekizgen denir."},
            {s:"Bir kare yapmak için 4, bir üçgen yapmak için 3 kibrit çöpü gerekir. Ali'nin 20 kibrit çöpü var. Ali 2 kare yaptıktan sonra kalan çöplerle en çok kaç üçgen yapabilir?", sec:["3","4","5","6"], d:1, zor:true, a:"2 kare için 4 + 4 = 8 çöp kullanılır. 20 − 8 = 12 çöp kalır. 12 ÷ 3 = 4 üçgen."},
            {s:"Aşağıdaki şekillerden hangisi bir dörtgendir?", sec:["Dikdörtgen","Üçgen","Daire","Beşgen"], d:0, a:"4 kenarı olan şekillere dörtgen denir. Dikdörtgenin 4 kenarı vardır."},
            {s:"Defne resim defterine 3 üçgen, 2 beşgen ve 1 altıgen çizdi. Defne'nin çizdiği şekillerin toplam kaç köşesi vardır?", sec:["23","24","26","25"], d:3, zor:true, r:{tur:"emoji", m:"🔺🔺🔺  ⬟⬟  ⬢"}, a:"Üçgenler: 3 × 3 = 9. Beşgenler: 2 × 5 = 10. Altıgen: 6. Toplam: 9 + 10 + 6 = 25 köşe."},
            {s:"Bir şekil kendini şöyle tanıtıyor: “Kenar sayım, bir karenin kenar sayısından 2 fazladır.” Bu şekil hangisidir?", sec:["Beşgen","Üçgen","Altıgen","Sekizgen"], d:2, zor:true, a:"Karenin 4 kenarı vardır. 4 + 2 = 6 kenarlı şekil altıgendir."}
          ]
        }
      ]
    },
    {
      ad: "5. Tema: Nesnelerin Geometrisi (2)",
      konular: [
        {
          id: "3mat-16",
          ad: "Simetri",
          simge: "🦋",
          ozet: "Simetrik şekilleri tanır, simetri doğrusunu bulur ve şekilleri simetrik olarak tamamlarız.",
          anlatim: [
            {t:"p", m:"Bir kelebeğin kanatlarına baktın mı? Sağ kanat ile sol kanat birbirinin aynısıdır. Bir şekil ortadan katlandığında iki parçası **tam üst üste** geliyorsa o şekil **simetriktir**."},
            {t:"resim", r:{tur:"emoji", m:"🦋  🍁  ❤️  ⭐"}, alt:"Doğada ve çevremizde pek çok simetrik şekil vardır."},
            {t:"p", m:"Şekli birbirinin aynısı olan **iki eş parçaya** ayıran çizgiye **simetri doğrusu** denir. Simetri doğrusu bir ayna gibidir: bir tarafta ne varsa diğer tarafta da aynısı vardır."},
            {t:"resim", r:{tur:"sekil", ad:"kare", simetri:true}, alt:"Kesikli çizgi karenin simetri doğrularından biridir."},
            {t:"tablo", bas:["Şekil","Simetri doğrusu sayısı"], sat:[["Dikdörtgen","2"],["Kare","4"],["Daire","Sayılamayacak kadar çok"]]},
            {t:"baslik", m:"Simetrik mi, değil mi?"},
            {t:"liste", m:["Kâğıda çiz ve kes.", "Ortadan katla.", "İki parça tam üst üste geldiyse simetriktir. Katlama izi de simetri doğrusudur."]},
            {t:"ornek", m:"**A** harfini ortasından yukarıdan aşağıya katlarsak iki yarısı üst üste gelir: A simetriktir. **F** harfini nasıl katlarsak katlayalım parçalar üst üste gelmez: F simetrik değildir."},
            {t:"ipucu", m:"Kareli kâğıtta bir şeklin simetriğini çizerken her noktanın simetri doğrusuna **uzaklığını say**. Diğer tarafta da aynı uzaklığa işaretle."}
          ],
          sorular: [
            {s:"Karenin üzerindeki kesikli çizgi şekli iki eş parçaya ayırıyor. Bu çizgiye ne ad verilir?", sec:["Simetri doğrusu","Kenar","Köşe","Sayı doğrusu"], d:0, r:{tur:"sekil", ad:"kare", simetri:true}, a:"Şekli birbirinin aynısı iki parçaya ayıran çizgiye simetri doğrusu denir."},
            {s:"Simetri doğrusu bir şekli nasıl ayırır?", sec:["Üç farklı parçaya","Biri büyük biri küçük iki parçaya","Birbirinin aynısı iki eş parçaya","Dört farklı parçaya"], d:2, a:"Simetri doğrusu şekli, katlandığında üst üste gelen iki eş parçaya ayırır."},
            {s:"Aşağıdaki büyük harflerden hangisi simetriktir?", sec:["F","G","R","A"], d:3, a:"A harfi ortasından yukarıdan aşağıya katlanırsa iki yarısı üst üste gelir."},
            {s:"Kelebeğin resmi ortadan katlandığında kanatları tam üst üste geliyor. Bu duruma ne denir?", sec:["Örüntü","Simetri","Kesir","Çetele"], d:1, r:{tur:"emoji", m:"🦋"}, a:"Katlandığında iki parçanın üst üste gelmesine simetri denir."},
            {s:"Karenin kaç tane simetri doğrusu vardır?", sec:["1","2","3","4"], d:3, a:"Kare; yukarıdan aşağıya, soldan sağa ve iki köşegeni boyunca katlanabilir. 4 simetri doğrusu vardır."},
            {s:"Dikdörtgenin kaç tane simetri doğrusu vardır?", sec:["1","2","4","6"], d:1, a:"Dikdörtgen yukarıdan aşağıya ve soldan sağa ortadan katlanabilir. Köşeden köşeye katlanınca parçalar üst üste gelmez. 2 simetri doğrusu vardır."},
            {s:"Resimdeki şekil kesikli çizgi boyunca katlanırsa ne olur?", sec:["Parçalar üst üste gelmez.","Şekil büyür.","İki parça tam üst üste gelir.","Şekil daireye dönüşür."], d:2, r:{tur:"sekil", ad:"ucgen", simetri:true}, a:"Kesikli çizgi simetri doğrusudur. Bu çizgi boyunca katlanınca iki parça tam üst üste gelir."},
            {s:"Aşağıdaki rakamlardan hangisi simetriktir?", sec:["8","7","2","5"], d:0, a:"8 rakamı ortasından katlandığında iki yarısı üst üste gelir."},
            {s:"Aşağıdaki sözcüklerden hangisinin bütün harfleri, yukarıdan aşağıya çizilen bir simetri doğrusuna sahiptir?", sec:["KAYA","MASA","ATOM","TUZ"], d:2, zor:true, a:"A, T, O ve M harflerinin hepsi ortadan yukarıdan aşağıya katlanınca üst üste gelir. K, S ve Z harfleri ise bu şekilde simetrik değildir."},
            {s:"Dairenin kaç tane simetri doğrusu vardır?", sec:["Hiç yoktur","1","4","Sayılamayacak kadar çoktur"], d:3, a:"Daire ortasından geçen her çizgi boyunca katlanabilir. Bu yüzden sayılamayacak kadar çok simetri doğrusu vardır."},
            {s:"Selin bir kâğıdı ikiye katladı. Katlama yerine dayanacak şekilde yarım kalp çizip makasla kesti. Kâğıdı açtığında ne görür?", sec:["Yarım bir kalp","Tam bir kalp","İki ayrı kalp","Bir daire"], d:1, zor:true, r:{tur:"emoji", m:"📄 ✂️ ➡️ ❓"}, a:"Katlama izi simetri doğrusu olur. Yarım kalbin simetriği diğer tarafta oluşur ve tam bir kalp ortaya çıkar."},
            {s:"Kareli kâğıtta simetri doğrusunun sol tarafında 5 kare boyanmıştır. Şekil simetri doğrusuna göre tamamlandığında toplam kaç kare boyalı olur?", sec:["10","5","15","20"], d:0, zor:true, a:"Simetride sağ tarafta da soldaki kadar, yani 5 kare boyanır. 5 + 5 = 10 kare."}
          ]
        }
      ]
    },
    {
      ad: "6. Tema: Veriye Dayalı Araştırma",
      konular: [
        {
          id: "3mat-17",
          ad: "Veri Toplama, Çetele, Sıklık Tablosu ve Sütun Grafiği",
          simge: "📊",
          ozet: "Araştırma sorusu sorar, veri toplar, çetele ve sıklık tablosu yapar, sütun grafiği okuruz.",
          anlatim: [
            {t:"p", m:"Sınıfında en çok hangi meyve seviliyor? Bunu bilmek için tahmin yürütmek yetmez; arkadaşlarına sorman gerekir. Topladığın bu bilgilere **veri** denir."},
            {t:"baslik", m:"Araştırma adımları"},
            {t:"liste", m:["**Soru sor:** ‘Sınıfımızda en sevilen meyve hangisi?’", "**Veri topla:** Herkese sor, cevapları işaretle.", "**Düzenle:** Çetele ve sıklık tablosu yap.", "**Göster:** Sütun grafiği çiz.", "**Yorumla:** En çok, en az, fark, toplam..."]},
            {t:"p", m:"**Çetele tablosunda** her cevap için bir çizgi atarız. Dört dik çizgiden sonra beşinci çizgiyi çapraz atarız; böylece **beşer beşer** kolayca sayarız. **Sıklık tablosunda** ise çizgilerin yerine sayıları yazarız."},
            {t:"tablo", bas:["Meyve","Çetele","Sıklık"], sat:[["Elma","5'li demet + 3 çizgi","8"],["Muz","5'li demet","5"],["Çilek","5'li demet + 5'li demet","10"],["Portakal","3 çizgi","3"]]},
            {t:"resim", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",5],["Çilek",10],["Portakal",3]]}, alt:"Aynı veriler sütun grafiğinde: en uzun sütun en çok sevilen meyveyi gösterir."},
            {t:"ornek", m:"Grafiğe göre en çok sevilen meyve **çilektir** (10 kişi). En az sevilen **portakaldır** (3 kişi). Elmayı sevenler muzu sevenlerden 8 − 5 = **3 kişi fazladır.** Ankete 8 + 5 + 10 + 3 = **26 kişi** katılmıştır."},
            {t:"resim", r:{tur:"emoji", m:"❓ ➡️ 📝 ➡️ 📋 ➡️ 📊"}, alt:"Soru sor, veri topla, tablo yap, grafik çiz!"},
            {t:"ipucu", m:"Grafiği okurken önce **başlığa**, sonra sütunların **adlarına** ve **sayılara** bak. Sütun ne kadar uzunsa sayı o kadar büyüktür."}
          ],
          sorular: [
            {s:"Grafiğe göre en çok sevilen meyve hangisidir?", sec:["Elma","Çilek","Muz","Portakal"], d:1, r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",5],["Çilek",10],["Portakal",3]]}, a:"En uzun sütun çileğe aittir: 10 kişi."},
            {s:"Grafiğe göre en az sevilen meyve hangisidir?", sec:["Portakal","Muz","Elma","Çilek"], d:0, r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",5],["Çilek",10],["Portakal",3]]}, a:"En kısa sütun portakala aittir: 3 kişi."},
            {s:"Grafiğe göre elmayı sevenler, muzu sevenlerden kaç kişi fazladır?", sec:["2","13","3","5"], d:2, r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",5],["Çilek",10],["Portakal",3]]}, a:"Elma 8, muz 5 kişi. 8 − 5 = 3."},
            {s:"Çetele tablosunda dört dik çizgi ve üzerlerine atılmış bir çapraz çizgi kaçı gösterir?", sec:["4","6","10","5"], d:3, a:"Dört dik çizgi 4, çapraz çizgi beşincidir. Bu demet 5'i gösterir."},
            {s:"Aşağıdakilerden hangisi veri toplayarak cevaplanabilecek bir araştırma sorusudur?", sec:["Sınıfımızda en çok sevilen renk hangisidir?","2 + 2 kaç eder?","Türkiye'nin başkenti neresidir?","Bir haftada kaç gün vardır?"], d:0, a:"Sınıftaki herkese sorup cevapları toplamamız gerekir. Diğer soruların tek ve bilinen bir cevabı vardır."},
            {s:"Sıklık tablosu bize neyi gösterir?", sec:["Şekillerin kenar sayısını","Saatin kaç olduğunu","Sayıların okunuşunu","Her seçeneğin kaç kez tekrarlandığını"], d:3, a:"Sıklık, bir cevabın kaç kez verildiğini gösteren sayıdır."},
            {s:"Grafik üç arkadaşın bir ayda okuduğu kitap sayısını gösteriyor. Üçü toplam kaç kitap okumuştur?", sec:["16","17","18","13"], d:1, r:{tur:"grafik", baslik:"Okunan Kitap Sayısı", veri:[["Ali",4],["Ece",7],["Can",6]]}, a:"4 + 7 + 6 = 17 kitap."},
            {s:"Bir çetele tablosunda “kedi” satırında iki tane 5'li demet ve 3 tek çizgi vardır. Kediyi seçenlerin sayısı kaçtır?", sec:["8","10","13","23"], d:2, a:"İki demet 5 + 5 = 10 eder. 3 çizgi daha eklenir: 10 + 3 = 13."},
            {s:"Sütun grafiğinde bir sütunun yüksekliği neyi gösterir?", sec:["O seçeneğin rengini","O seçeneğin adını","Grafiğin başlığını","O seçeneğin sayısını"], d:3, a:"Sütun ne kadar yüksekse o seçeneğin sayısı (sıklığı) o kadar büyüktür."},
            {s:"Bir grafikte her kutu 2 öğrenciyi gösteriyor. Pembe sütunda 4 kutu, mavi sütunda 6 kutu var. Maviyi seçen öğrenciler, pembeyi seçenlerden kaç kişi fazladır?", sec:["2","10","4","20"], d:2, zor:true, a:"Pembe: 4 × 2 = 8 öğrenci. Mavi: 6 × 2 = 12 öğrenci. 12 − 8 = 4 öğrenci fazladır."},
            {s:"Grafik bir kitapçının dört günde sattığı kitap sayısını gösteriyor. İlk iki günde satılan kitapların toplamı ile son iki günde satılanların toplamı için hangisi doğrudur?", sec:["İkisi eşittir.","İlk iki gün 5 fazladır.","İlk iki gün 5 azdır.","İlk iki gün 10 fazladır."], d:0, zor:true, r:{tur:"grafik", baslik:"Satılan Kitap Sayısı", veri:[["Pazartesi",15],["Salı",20],["Çarşamba",10],["Perşembe",25]]}, a:"İlk iki gün: 15 + 20 = 35. Son iki gün: 10 + 25 = 35. İkisi eşittir."},
            {s:"30 kişilik bir sınıfta herkes en sevdiği sporu seçti. Futbolu 11, basketbolu 8, voleybolu 6 kişi seçti. Geri kalan herkes yüzmeyi seçti. Buna göre hangisi doğrudur?", sec:["En çok seçilen spor yüzmedir.","Yüzmeyi 5 kişi seçmiştir.","Yüzmeyi 6 kişi seçmiştir.","Yüzmeyi seçenler voleybolu seçenlerden fazladır."], d:1, zor:true, a:"11 + 8 + 6 = 25 kişi. 30 − 25 = 5 kişi yüzmeyi seçmiştir."}
          ]
        }
      ]
    }
  ]
});
