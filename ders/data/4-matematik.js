DERS_EKLE({
  sinif: 4,
  ders: "matematik",
  uniteler: [
    {
      ad: "Sayılar ve İşlemler",
      konular: [
        {
          id: "4mat-01",
          ad: "Doğal Sayılar",
          simge: "🔢",
          ozet: "4, 5 ve 6 basamaklı sayıları okur, yazar, basamak değerlerini bulur ve çözümleriz.",
          anlatim: [
            {t:"p", m:"Merhaba! Bir stadyumdaki seyirci sayısını ya da bir şehrin nüfusunu söylemek için büyük sayılara ihtiyaç duyarız. Bu konuda **4, 5 ve 6 basamaklı** doğal sayıları tanıyacağız."},
            {t:"baslik", m:"Basamaklar ve bölükler"},
            {t:"p", m:"Sayıları sağdan başlayarak üçer üçer gruplarız. Bu gruplara **bölük** denir. Sağdaki ilk grup **birler bölüğü**, ondan sonraki grup **binler bölüğü**dür."},
            {t:"resim", r:{tur:"basamak", sayi:352748}, alt:"352 748 sayısının basamak tablosu"},
            {t:"tablo", bas:["Bölük","Basamaklar"], sat:[["Binler bölüğü","Yüz binler, on binler, binler"],["Birler bölüğü","Yüzler, onlar, birler"]]},
            {t:"ornek", m:"352 748 sayısını okuyalım: Önce binler bölüğünü okuruz ve ‘bin’ deriz, sonra birler bölüğünü okuruz. **Üç yüz elli iki bin yedi yüz kırk sekiz.**"},
            {t:"baslik", m:"Basamak değeri ve çözümleme"},
            {t:"p", m:"Bir rakamın bulunduğu basamağa göre aldığı değere **basamak değeri** denir. 352 748 sayısında 5 rakamı on binler basamağındadır, basamak değeri **50 000**’dir."},
            {t:"ornek", m:"Çözümleme: 352 748 = 300 000 + 50 000 + 2 000 + 700 + 40 + 8"},
            {t:"resim", r:{tur:"emoji", m:"🏟️ 👥👥👥 42 500"}, alt:"Bir stadyumdaki seyirci sayısı beş basamaklı bir sayıdır."},
            {t:"ipucu", m:"Sayıları yazarken bölüklerin arasında küçük bir boşluk bırak: 45 280. Boş kalan basamağa mutlaka **0** yaz. Yüz beş bin kırk altı: 105 046."}
          ],
          sorular: [
            {s:"‘Yüz yirmi dört bin altı yüz beş’ sayısı rakamla nasıl yazılır?", sec:["124 650","124 605","120 465","124 065"], d:1, a:"Binler bölüğü 124, birler bölüğü 605’tir: 124 605."},
            {s:"47 382 sayısında 7 rakamının basamak değeri kaçtır?", sec:["7","700","7 000","70 000"], d:2, a:"7 rakamı binler basamağındadır. Basamak değeri 7 000’dir.", r:{tur:"basamak", sayi:47382}},
            {s:"Altı basamaklı en küçük doğal sayı hangisidir?", sec:["100 000","111 111","99 999","100 001"], d:0, a:"Altı basamaklı sayılar 100 000 ile başlar. 99 999 beş basamaklıdır."},
            {s:"305 046 sayısının okunuşu hangisidir?", sec:["Üç yüz elli bin kırk altı","Otuz beş bin kırk altı","Üç yüz beş bin dört yüz altı","Üç yüz beş bin kırk altı"], d:3, a:"Binler bölüğü 305, birler bölüğü 046’dır: üç yüz beş bin kırk altı."},
            {s:"58 219 sayısının çözümlenmiş hâli hangisidir?", sec:["50 000 + 8 000 + 200 + 10 + 9","5 000 + 800 + 200 + 10 + 9","50 000 + 8 000 + 20 + 10 + 9","50 000 + 800 + 200 + 19"], d:0, a:"Her rakamı basamak değeriyle yazarız: 50 000 + 8 000 + 200 + 10 + 9."},
            {s:"263 541 sayısının binler bölüğünde hangi sayı yazar?", sec:["541","26","263","635"], d:2, a:"Sağdan üç basamak birler bölüğüdür (541). Geriye kalan 263 binler bölüğüdür."},
            {s:"700 000 + 4 000 + 90 + 2 şeklinde çözümlenen sayı hangisidir?", sec:["74 092","704 092","704 902","740 092"], d:1, a:"On binler ve yüzler basamağı boş olduğu için oralara 0 yazılır: 704 092."},
            {s:"Basamak tablosunda verilen sayının on binler basamağındaki rakam kaçtır?", sec:["8","6","1","3"], d:3, a:"836 154 sayısında sağdan beşinci basamak on binler basamağıdır ve orada 3 vardır.", r:{tur:"basamak", sayi:836154}},
            {s:"452 716 sayısında 5’in basamak değeri ile 7’nin basamak değeri arasındaki fark kaçtır?", sec:["4 300","50 700","49 300","43 000"], d:2, a:"5’in basamak değeri 50 000, 7’nin basamak değeri 700’dür. 50 000 − 700 = 49 300."},
            {s:"Rakamları birbirinden farklı beş basamaklı en büyük doğal sayı hangisidir?", sec:["98 765","99 999","98 756","97 865"], d:0, a:"En büyük rakamları büyükten küçüğe sıralarız: 9, 8, 7, 6, 5 → 98 765."},
            {s:"Bir kumbara makinesi paraları sayıyor: 4 tane yüz binlik, 3 tane binlik, 12 tane onluk ve 5 tane birlik. Makinenin ekranında hangi sayı yazar?", sec:["403 017","403 125","431 250","400 437"], d:1, a:"400 000 + 3 000 + 120 + 5 = 403 125. 12 onluk 120 eder!", zor:true, r:{tur:"emoji", m:"🧮 4 yüz binlik • 3 binlik • 12 onluk • 5 birlik"}},
            {s:"Deniz 3, 0, 7, 5, 1, 8 rakamlarının her birini bir kez kullanarak altı basamaklı en küçük sayıyı yazmak istiyor. Deniz hangi sayıyı yazmalıdır?", sec:["013 578","130 578","105 378","103 578"], d:3, a:"Sayı 0 ile başlayamaz. En başa en küçük sıfırdan farklı rakam (1), sonra 0, sonra diğerleri küçükten büyüğe yazılır: 103 578.", zor:true},
            {s:"Elif aklından altı basamaklı bir sayı tuttu ve şu ipuçlarını verdi: ‘Birler bölüğüm 406. Binler bölüğüm, birler bölüğümden 200 fazla.’ Elif’in tuttuğu sayı kaçtır?", sec:["406 606","206 406","606 406","606 206"], d:2, a:"Binler bölüğü 406 + 200 = 606’dır. Sayı: 606 406.", zor:true}
          ]
        },
        {
          id: "4mat-02",
          ad: "Yuvarlama, Karşılaştırma ve Sayı Örüntüleri",
          simge: "⚖️",
          ozet: "Sayıları karşılaştırır, sıralar, en yakın onluğa ve yüzlüğe yuvarlar, örüntülerin kuralını buluruz.",
          anlatim: [
            {t:"p", m:"İki şehirden hangisi daha kalabalık? Hangi araba daha pahalı? Bunları bilmek için sayıları **karşılaştırırız**."},
            {t:"baslik", m:"Karşılaştırma ve sıralama"},
            {t:"liste", m:["Basamak sayısı fazla olan sayı daha büyüktür.","Basamak sayıları eşitse **en soldaki** basamaktan başlayıp rakamları sırayla karşılaştırırız.","Küçüktür için <, büyüktür için > işaretini kullanırız. İşaretin açık ağzı hep büyük sayıya bakar."]},
            {t:"ornek", m:"45 678 ile 45 768’i karşılaştıralım. On binler aynı (4), binler aynı (5). Yüzlere bakarız: 6 < 7. Öyleyse **45 678 < 45 768**."},
            {t:"baslik", m:"Yuvarlama"},
            {t:"p", m:"Bazen sayının tam değerine değil, yaklaşık değerine ihtiyaç duyarız. **En yakın onluğa** yuvarlarken birler basamağına, **en yakın yüzlüğe** yuvarlarken onlar basamağına bakarız. Bu rakam 5 ya da 5’ten büyükse yukarı, 5’ten küçükse aşağı yuvarlarız."},
            {t:"resim", r:{tur:"dogru", bas:340, son:350, adim:1, isaret:[347]}, alt:"347 sayısı 350’ye daha yakındır. En yakın onluğa yuvarlanınca 350 olur."},
            {t:"ornek", m:"2 468 sayısını en yakın yüzlüğe yuvarlayalım. Onlar basamağı 6’dır, 5’ten büyük. Yukarı yuvarlarız: **2 500**."},
            {t:"baslik", m:"Sayı örüntüleri"},
            {t:"p", m:"Belli bir kurala göre ilerleyen sayı dizilerine **örüntü** denir. Kuralı bulmak için yan yana iki sayının farkına bakarız."},
            {t:"resim", r:{tur:"emoji", m:"150 ➡️ 300 ➡️ 450 ➡️ 600 ➡️ ❓"}, alt:"Her adımda 150 artan bir örüntü. Sıradaki sayı 750’dir."}
          ],
          sorular: [
            {s:"Hangi karşılaştırma doğrudur?", sec:["45 678 < 45 768","45 678 > 45 768","45 678 = 45 768","45 768 < 45 678"], d:0, a:"Yüzler basamağında 6 < 7 olduğu için 45 678 daha küçüktür."},
            {s:"Sayı doğrusunda işaretlenen 347 sayısı en yakın onluğa yuvarlanırsa kaç olur?", sec:["340","350","300","400"], d:1, a:"Birler basamağı 7’dir, 5’ten büyük olduğu için yukarı yuvarlanır: 350.", r:{tur:"dogru", bas:340, son:350, adim:1, isaret:[347]}},
            {s:"2 468 sayısı en yakın yüzlüğe yuvarlanırsa kaç olur?", sec:["2 400","2 470","2 500","3 000"], d:2, a:"Onlar basamağı 6 olduğu için yukarı yuvarlanır: 2 500."},
            {s:"150, 300, 450, 600, ? örüntüsünde soru işareti yerine hangi sayı gelmelidir?", sec:["650","700","800","750"], d:3, a:"Sayılar 150’şer artıyor. 600 + 150 = 750.", r:{tur:"emoji", m:"150 ➡️ 300 ➡️ 450 ➡️ 600 ➡️ ❓"}},
            {s:"Aşağıdaki sayılardan hangisi en büyüktür?", sec:["98 999","100 001","99 909","100 000"], d:1, a:"Altı basamaklılar beş basamaklılardan büyüktür. 100 001, 100 000’den 1 fazladır."},
            {s:"30 405, 34 005 ve 30 540 sayılarının küçükten büyüğe sıralanışı hangisidir?", sec:["30 405 < 30 540 < 34 005","30 540 < 30 405 < 34 005","34 005 < 30 540 < 30 405","30 405 < 34 005 < 30 540"], d:0, a:"Binler basamağı 0 olanlar daha küçüktür. Onların yüzlerine bakılır: 405 < 540. En büyük 34 005’tir."},
            {s:"6 850 sayısı en yakın yüzlüğe yuvarlanırsa kaç olur?", sec:["6 800","6 000","7 000","6 900"], d:3, a:"Onlar basamağı 5’tir. 5 olduğunda yukarı yuvarlarız: 6 900."},
            {s:"9 000, 8 250, 7 500, 6 750, ? örüntüsünde sıradaki sayı kaçtır?", sec:["6 250","5 750","6 000","6 500"], d:2, a:"Sayılar 750’şer azalıyor. 6 750 − 750 = 6 000."},
            {s:"Hangi sayı en yakın onluğa yuvarlandığında 480 olur?", sec:["476","474","485","486"], d:0, a:"476 → 480 olur. 474 → 470, 485 → 490, 486 → 490 olur."},
            {s:"Sayı doğrusunda işaretlenen sayı en yakın yüzlüğe yuvarlanırsa kaç olur?", sec:["500","600","560","570"], d:1, a:"İşaretli sayı 560’tır. Onlar basamağı 6 olduğu için yukarı yuvarlanır: 600.", r:{tur:"dogru", bas:500, son:600, adim:10, isaret:[560]}},
            {s:"Dört ilçenin nüfusları şöyledir: Akçay 48 356, Bağlar 48 536, Çınar 45 863, Derebağ 48 365. İlçeler en kalabalıktan en az kalabalığa doğru nasıl sıralanır?", sec:["Bağlar, Akçay, Derebağ, Çınar","Derebağ, Bağlar, Akçay, Çınar","Çınar, Akçay, Derebağ, Bağlar","Bağlar, Derebağ, Akçay, Çınar"], d:3, a:"48 536 > 48 365 > 48 356 > 45 863. Yani Bağlar, Derebağ, Akçay, Çınar.", zor:true},
            {s:"Mete kumbarasına ilk hafta 25 TL attı. Sonraki her hafta, bir önceki haftadan 15 TL fazla para atıyor. Mete 6. hafta kumbarasına kaç TL atar?", sec:["90 TL","115 TL","100 TL","85 TL"], d:2, a:"Örüntü: 25, 40, 55, 70, 85, 100. Altıncı hafta 100 TL atar.", zor:true},
            {s:"Bir maçı izleyen seyirci sayısı en yakın yüzlüğe yuvarlandığında 3 400 oluyor. Maçı izleyen seyirci sayısı en çok kaç olabilir?", sec:["3 449","3 499","3 450","3 399"], d:0, a:"3 350’den 3 449’a kadar olan sayılar 3 400’e yuvarlanır. 3 450 ise 3 500 olur. En çok 3 449.", zor:true, r:{tur:"emoji", m:"⚽ 🏟️ ≈ 3 400 seyirci"}}
          ]
        },
        {
          id: "4mat-03",
          ad: "Toplama İşlemi",
          simge: "➕",
          ozet: "En çok dört basamaklı sayılarla toplama yapar, sonucu tahmin eder ve problem çözeriz.",
          anlatim: [
            {t:"p", m:"Toplama, çoklukları bir araya getirmektir. Toplanan sayılara **toplanan**, sonuca **toplam** denir."},
            {t:"resim", r:{tur:"emoji", m:"📚 4 268 ➕ 📚 3 175 = ❓"}, alt:"Kütüphanedeki kitapları bulmak için toplama yaparız."},
            {t:"baslik", m:"Alt alta toplama"},
            {t:"liste", m:["Sayıları basamakları alt alta gelecek şekilde yaz.","Birler basamağından başla.","Toplam 10 ya da daha fazlaysa **eldeyi** bir soldaki basamağa ekle."]},
            {t:"ornek", m:"4 875 + 1 368 işlemi: Birler 5 + 8 = 13, 3 yaz elde 1. Onlar 7 + 6 + 1 = 14, 4 yaz elde 1. Yüzler 8 + 3 + 1 = 12, 2 yaz elde 1. Binler 4 + 1 + 1 = 6. Sonuç **6 243**."},
            {t:"baslik", m:"Tahmin ve zihinden toplama"},
            {t:"p", m:"Sonucu tahmin etmek için sayıları yuvarlarız. 398 + 503 işleminde 398 yaklaşık 400, 503 yaklaşık 500’dür. Tahminimiz **900** olur."},
            {t:"ornek", m:"Zihinden: 2 999 + 1 465. 2 999 yerine 3 000 düşün: 3 000 + 1 465 = 4 465. 1 fazla ekledik, geri al: **4 464**."},
            {t:"resim", r:{tur:"emoji", m:"1 250 ➕ 3 400 🟰 3 400 ➕ 1 250"}, alt:"Toplananların yeri değişse de toplam değişmez."},
            {t:"ipucu", m:"İşlemi bitirince tahminle karşılaştır. Sonucun tahminine yakınsa büyük ihtimalle doğrudur!"}
          ],
          sorular: [
            {s:"3 456 + 2 321 işleminin sonucu kaçtır?", sec:["5 777","5 677","5 787","6 777"], d:0, a:"Basamakları toplarız: 6+1=7, 5+2=7, 4+3=7, 3+2=5. Sonuç 5 777."},
            {s:"4 875 + 1 368 işleminin sonucu kaçtır?", sec:["5 243","6 133","6 243","6 233"], d:2, a:"Eldeleri unutmadan toplarız: 4 875 + 1 368 = 6 243."},
            {s:"2 500 + 1 500 işleminin sonucunu zihinden bul.", sec:["3 000","4 000","3 500","4 500"], d:1, a:"2 000 + 1 000 = 3 000, 500 + 500 = 1 000. Toplam 4 000."},
            {s:"398 + 503 işleminin sonucu sayılar en yakın yüzlüğe yuvarlanarak tahmin edilirse kaç bulunur?", sec:["800","1 000","850","900"], d:3, a:"398 → 400, 503 → 500. 400 + 500 = 900."},
            {s:"12 345 + 6 789 işleminin sonucu kaçtır?", sec:["18 134","19 134","19 034","19 124"], d:1, a:"12 345 + 6 789 = 19 134."},
            {s:"? + 2 750 = 6 000 işleminde verilmeyen toplanan kaçtır?", sec:["3 350","4 250","3 250","8 750"], d:2, a:"Verilmeyen toplananı bulmak için çıkarırız: 6 000 − 2 750 = 3 250."},
            {s:"1 250 + 3 400 = 3 400 + ? eşitliğinde soru işareti yerine hangi sayı gelmelidir?", sec:["1 250","3 400","4 650","2 150"], d:0, a:"Toplananların yeri değişince toplam değişmez. Soru işareti 1 250’dir.", r:{tur:"emoji", m:"1 250 ➕ 3 400 🟰 3 400 ➕ ❓"}},
            {s:"Bir kütüphanede 4 268 hikâye kitabı ve 3 175 bilim kitabı vardır. Kütüphanede toplam kaç kitap vardır?", sec:["7 343","7 433","1 093","7 443"], d:3, a:"4 268 + 3 175 = 7 443 kitap.", r:{tur:"emoji", m:"📚 4 268 ➕ 📚 3 175"}},
            {s:"2 999 + 1 465 işleminin sonucu kaçtır?", sec:["4 465","4 454","4 464","3 464"], d:2, a:"3 000 + 1 465 = 4 465. 1 fazla eklediğimiz için 1 çıkarırız: 4 464."},
            {s:"Grafik, bir okulun kütüphanesine üç günde bağışlanan kitap sayılarını gösteriyor. Üç günde toplam kaç kitap bağışlanmıştır?", sec:["3 400","3 500","2 550","3 600"], d:1, a:"1 200 + 950 + 1 350 = 3 500 kitap.", r:{tur:"grafik", baslik:"Bağışlanan Kitaplar", veri:[["Pazartesi",1200],["Salı",950],["Çarşamba",1350]]}},
            {s:"Bir okulun öğrencileri ormana fidan dikiyor. Birinci gün 1 250 fidan, ikinci gün birinci günden 375 fazla fidan dikiyorlar. Üçüncü gün ise ilk iki günde dikilen fidanların toplamı kadar fidan dikiyorlar. Üç günde toplam kaç fidan dikilmiştir?", sec:["5 750","4 500","2 875","5 375"], d:0, a:"2. gün: 1 250 + 375 = 1 625. İlk iki gün: 2 875. 3. gün de 2 875. Toplam: 2 875 + 2 875 = 5 750.", zor:true},
            {s:"Bir tiyatro oyununu cumartesi günü 2 346 kişi izledi. Pazar günü izleyenlerin sayısı cumartesiden 578 fazlaydı. İki günde oyunu toplam kaç kişi izlemiştir?", sec:["2 924","5 170","4 692","5 270"], d:3, a:"Pazar: 2 346 + 578 = 2 924. Toplam: 2 346 + 2 924 = 5 270.", zor:true},
            {s:"Aynı şekiller aynı sayıyı gösteriyor. 🔺 + 🔺 = 5 000 ve 🔺 + 🔵 = 6 400 olduğuna göre 🔵 kaçtır?", sec:["2 500","1 400","3 900","3 500"], d:2, a:"İki üçgen 5 000 ise bir üçgen 2 500’dür. 2 500 + 🔵 = 6 400 olduğundan 🔵 = 3 900.", zor:true, r:{tur:"emoji", m:"🔺 ➕ 🔺 = 5 000   🔺 ➕ 🔵 = 6 400"}}
          ]
        },
        {
          id: "4mat-04",
          ad: "Çıkarma İşlemi",
          simge: "➖",
          ozet: "En çok dört basamaklı sayılarla çıkarma yapar, sonucu tahmin eder ve problem çözeriz.",
          anlatim: [
            {t:"p", m:"Çıkarma, bir çokluktan bir kısmını ayırmak ya da iki çokluğun **farkını** bulmaktır."},
            {t:"tablo", bas:["Terim","Anlamı","Örnek: 9 000 − 3 250 = 5 750"], sat:[["Eksilen","Kendisinden çıkarılan sayı","9 000"],["Çıkan","Çıkarılan sayı","3 250"],["Fark","Sonuç","5 750"]]},
            {t:"baslik", m:"Onluk bozarak çıkarma"},
            {t:"ornek", m:"8 204 − 4 567 işlemi: Birler 4’ten 7 çıkmaz. Onlar basamağı 0 olduğu için yüzlerden bir yüzlük bozarız. Adım adım yapınca sonuç **3 637** olur. Kontrol: 3 637 + 4 567 = 8 204."},
            {t:"resim", r:{tur:"emoji", m:"🚌 1 250 km ➖ 785 km = ❓"}, alt:"Kalan yolu bulmak için çıkarma yaparız."},
            {t:"baslik", m:"Tahmin ve zihinden çıkarma"},
            {t:"p", m:"812 − 297 işlemini tahmin edelim: 812 yaklaşık 800, 297 yaklaşık 300. Tahmin: 800 − 300 = **500**."},
            {t:"resim", r:{tur:"dogru", bas:4000, son:6500, adim:500, isaret:[4000,6500]}, alt:"6 500 − 2 500 = 4 000. Sayı doğrusunda geriye doğru 2 500 sayarız."},
            {t:"ipucu", m:"Çıkarmanın sağlaması toplamadır: **Fark + Çıkan = Eksilen**. Verilmeyen eksileni bulmak için de fark ile çıkanı toplarız."}
          ],
          sorular: [
            {s:"7 856 − 3 421 işleminin sonucu kaçtır?", sec:["4 425","4 435","4 535","3 435"], d:1, a:"6−1=5, 5−2=3, 8−4=4, 7−3=4. Sonuç 4 435."},
            {s:"5 000 − 2 348 işleminin sonucu kaçtır?", sec:["3 652","2 752","3 348","2 652"], d:3, a:"5 000 − 2 348 = 2 652. Kontrol: 2 652 + 2 348 = 5 000."},
            {s:"8 204 − 4 567 işleminin sonucu kaçtır?", sec:["3 637","4 363","3 747","3 647"], d:0, a:"8 204 − 4 567 = 3 637. Kontrol: 3 637 + 4 567 = 8 204."},
            {s:"6 500 − 2 500 işleminin sonucunu zihinden bul.", sec:["3 000","4 500","4 000","9 000"], d:2, a:"6 000 − 2 000 = 4 000, 500 − 500 = 0. Sonuç 4 000.", r:{tur:"dogru", bas:4000, son:6500, adim:500, isaret:[4000,6500]}},
            {s:"9 000 − 3 250 = 5 750 işleminde ‘çıkan’ hangi sayıdır?", sec:["9 000","3 250","5 750","12 250"], d:1, a:"Eksilenden çıkarılan sayıya çıkan denir. Çıkan 3 250’dir."},
            {s:"? − 1 275 = 3 450 işleminde verilmeyen eksilen kaçtır?", sec:["2 175","4 625","2 275","4 725"], d:3, a:"Eksilen = fark + çıkan. 3 450 + 1 275 = 4 725."},
            {s:"812 − 297 işleminin sonucu sayılar en yakın yüzlüğe yuvarlanarak tahmin edilirse kaç bulunur?", sec:["500","600","400","1 100"], d:0, a:"812 → 800, 297 → 300. 800 − 300 = 500."},
            {s:"10 000 − 1 işleminin sonucu kaçtır?", sec:["9 000","9 990","9 999","9 909"], d:2, a:"10 000’den bir önceki sayı 9 999’dur."},
            {s:"Bir otobüs 1 250 km’lik yolun 785 km’sini gitti. Otobüsün gideceği kaç km yolu kalmıştır?", sec:["565 km","475 km","535 km","465 km"], d:3, a:"1 250 − 785 = 465 km.", r:{tur:"emoji", m:"🚌 1 250 km ➖ 785 km"}},
            {s:"Grafik bir okul gazetesinin iki aydaki satış sayılarını gösteriyor. Ocak ayında Şubat ayından kaç gazete fazla satılmıştır?", sec:["550","650","450","4 250"], d:0, a:"2 400 − 1 850 = 550 gazete.", r:{tur:"grafik", baslik:"Gazete Satışı", veri:[["Ocak",2400],["Şubat",1850]]}},
            {s:"Aklımdan bir sayı tuttum. Bu sayıdan 2 480 çıkarınca 1 520 kaldı. Aklımdaki sayı kaçtır?", sec:["960","4 000","3 900","4 100"], d:1, a:"1 520 + 2 480 = 4 000."},
            {s:"Mert’in ailesi tatil için 8 500 TL biriktirdi. Bu paranın 3 250 TL’sini otele, 1 875 TL’sini yol masrafına harcadılar. Ailenin geriye kaç TL’si kalmıştır?", sec:["5 250 TL","5 125 TL","3 375 TL","3 475 TL"], d:2, a:"Harcanan: 3 250 + 1 875 = 5 125 TL. Kalan: 8 500 − 5 125 = 3 375 TL.", zor:true},
            {s:"Bir depoda 6 000 şişe su vardı. Sabah 2 350 şişe marketlere gönderildi. Öğleden sonra depoya 1 200 şişe geldi. Akşam 1 875 şişe daha gönderildi. Gün sonunda depoda kaç şişe su vardır?", sec:["2 975","1 775","3 650","575"], d:0, a:"6 000 − 2 350 = 3 650. 3 650 + 1 200 = 4 850. 4 850 − 1 875 = 2 975 şişe.", zor:true, r:{tur:"emoji", m:"📦 6 000 ➖ 2 350 ➕ 1 200 ➖ 1 875"}},
            {s:"İki sayının toplamı 9 000’dir. Sayılardan biri diğerinden 1 000 fazladır. Büyük sayı kaçtır?", sec:["4 000","4 500","5 500","5 000"], d:3, a:"9 000 − 1 000 = 8 000, yarısı 4 000 küçük sayıdır. Büyük sayı 4 000 + 1 000 = 5 000. Kontrol: 5 000 + 4 000 = 9 000.", zor:true}
          ]
        },
        {
          id: "4mat-05",
          ad: "Çarpma İşlemi",
          simge: "✖️",
          ozet: "Çok basamaklı sayılarla çarpma yapar, 10, 100 ve 1000 ile kısa yoldan çarparız.",
          anlatim: [
            {t:"p", m:"Çarpma, aynı sayıyı tekrar tekrar toplamanın kısa yoludur. Çarpılan sayılara **çarpan**, sonuca **çarpım** denir."},
            {t:"resim", r:{tur:"emoji", m:"🥚🥚🥚🥚🥚 ✖️ 3 = 15"}, alt:"5’erli 3 grup yumurta: 5 × 3 = 15"},
            {t:"baslik", m:"10, 100 ve 1000 ile kısa yoldan çarpma"},
            {t:"tablo", bas:["İşlem","Kural","Örnek"], sat:[["× 10","Sayının sağına 1 sıfır yaz","34 × 10 = 340"],["× 100","Sayının sağına 2 sıfır yaz","56 × 100 = 5 600"],["× 1000","Sayının sağına 3 sıfır yaz","7 × 1000 = 7 000"]]},
            {t:"baslik", m:"İki basamaklı sayıyla çarpma"},
            {t:"ornek", m:"45 × 23 işlemi: Önce 45 × 3 = 135. Sonra 45 × 20 = 900. İkisini topla: 135 + 900 = **1 035**."},
            {t:"ornek", m:"Sonu sıfırla biten sayılar: 30 × 40 için önce 3 × 4 = 12 bul, sonra iki sıfırı sağa yaz: **1 200**."},
            {t:"resim", r:{tur:"emoji", m:"5 ✖️ 8 ✖️ 2 ➡️ (5 ✖️ 2) ✖️ 8 = 80"}, alt:"Çarpanların yeri değişse de çarpım değişmez. Kolay olanı önce çarp!"},
            {t:"ipucu", m:"Tahmin için çarpanları yuvarla: 49 × 21 yaklaşık 50 × 20 = 1 000 eder."}
          ],
          sorular: [
            {s:"34 × 10 işleminin sonucu kaçtır?", sec:["340","3 400","44","304"], d:0, a:"10 ile çarparken sayının sağına bir sıfır yazılır: 340."},
            {s:"56 × 100 işleminin sonucu kaçtır?", sec:["560","156","5 600","56 000"], d:2, a:"100 ile çarparken sayının sağına iki sıfır yazılır: 5 600."},
            {s:"7 × 1000 işleminin sonucu kaçtır?", sec:["700","7 000","70 000","1 007"], d:1, a:"1000 ile çarparken sayının sağına üç sıfır yazılır: 7 000."},
            {s:"23 × 4 işleminin sonucu kaçtır?", sec:["82","27","812","92"], d:3, a:"20 × 4 = 80, 3 × 4 = 12. 80 + 12 = 92."},
            {s:"125 × 6 işleminin sonucu kaçtır?", sec:["650","750","725","7 230"], d:1, a:"100 × 6 = 600, 25 × 6 = 150. 600 + 150 = 750."},
            {s:"45 × 23 işleminin sonucu kaçtır?", sec:["225","935","1 035","1 135"], d:2, a:"45 × 3 = 135, 45 × 20 = 900. 135 + 900 = 1 035."},
            {s:"30 × 40 işleminin sonucu kaçtır?", sec:["1 200","120","70","12 000"], d:0, a:"3 × 4 = 12, sağına iki sıfır yazılır: 1 200."},
            {s:"5 × 8 × 2 işleminin sonucu kaçtır?", sec:["15","42","26","80"], d:3, a:"Önce 5 × 2 = 10, sonra 10 × 8 = 80.", r:{tur:"emoji", m:"5 ✖️ 8 ✖️ 2 = ❓"}},
            {s:"214 × 32 işleminin sonucu kaçtır?", sec:["1 070","6 420","6 848","6 748"], d:2, a:"214 × 2 = 428, 214 × 30 = 6 420. 428 + 6 420 = 6 848."},
            {s:"49 × 21 işleminin sonucu, çarpanlar en yakın onluğa yuvarlanarak tahmin edilirse kaç bulunur?", sec:["800","1 000","1 500","900"], d:1, a:"49 → 50, 21 → 20. 50 × 20 = 1 000."},
            {s:"Bir kolide 30 yumurta vardır. 25 kolide kaç yumurta vardır?", sec:["750","55","650","7 500"], d:0, a:"25 × 30 = 750 yumurta.", r:{tur:"emoji", m:"🥚 30’luk koli ✖️ 25"}},
            {s:"Bir okul geziye 4 otobüsle gidiyor. Her otobüste 45 öğrenci var. Müze giriş bileti öğrenci başına 35 TL’dir. Tüm öğrenciler için kaç TL bilet parası ödenir?", sec:["1 575 TL","180 TL","6 200 TL","6 300 TL"], d:3, a:"Öğrenci sayısı: 4 × 45 = 180. Bilet parası: 180 × 35 = 6 300 TL.", zor:true, r:{tur:"emoji", m:"🚌🚌🚌🚌 ➡️ 🏛️ 🎟️ 35 TL"}},
            {s:"24 × 15 = 360 olduğunu bilen Ada, 240 × 1 500 işleminin sonucunu hesap yapmadan buluyor. Ada’nın bulduğu sonuç kaçtır?", sec:["36 000","360 000","3 600","3 600 000"], d:1, a:"Birinci çarpan 10 katına, ikinci çarpan 100 katına çıktı. Çarpım 1000 katına çıkar: 360 × 1000 = 360 000.", zor:true},
            {s:"Bir kırtasiyede kalem 12 TL, defter 28 TL, silgi 7 TL’dir. Sınıf öğretmeni 15 kalem, 10 defter ve 20 silgi alıyor. Öğretmen toplam kaç TL öder?", sec:["47 TL","500 TL","600 TL","620 TL"], d:2, a:"Kalem: 15 × 12 = 180. Defter: 10 × 28 = 280. Silgi: 20 × 7 = 140. Toplam: 180 + 280 + 140 = 600 TL.", zor:true, r:{tur:"emoji", m:"✏️ 12 TL   📓 28 TL   🧽 7 TL"}}
          ]
        },
        {
          id: "4mat-06",
          ad: "Bölme İşlemi",
          simge: "➗",
          ozet: "Bölme işlemi yapar, kalanı yorumlar, 10, 100 ve 1000’e kısa yoldan böleriz.",
          anlatim: [
            {t:"p", m:"Bölme, bir çokluğu **eşit gruplara** ayırmaktır. 12 kurabiyeyi 3 arkadaşa eşit paylaştırırsak her birine 4 kurabiye düşer."},
            {t:"resim", r:{tur:"emoji", m:"🍪🍪🍪🍪 | 🍪🍪🍪🍪 | 🍪🍪🍪🍪"}, alt:"12 ÷ 3 = 4"},
            {t:"tablo", bas:["Terim","Örnek: 47 ÷ 6"], sat:[["Bölünen","47"],["Bölen","6"],["Bölüm","7"],["Kalan","5"]]},
            {t:"ipucu", m:"**Kalan her zaman bölenden küçüktür.** Sağlama: Bölen × Bölüm + Kalan = Bölünen. 6 × 7 + 5 = 47."},
            {t:"baslik", m:"10, 100 ve 1000’e kısa yoldan bölme"},
            {t:"liste", m:["10’a bölerken sayının sonundan **1 sıfır** silinir: 450 ÷ 10 = 45","100’e bölerken **2 sıfır** silinir: 7 000 ÷ 100 = 70","1000’e bölerken **3 sıfır** silinir: 36 000 ÷ 1000 = 36"]},
            {t:"ornek", m:"864 ÷ 12 işlemi: 86’nın içinde 12 kaç kere var? 7 kere (84). 86 − 84 = 2. Yanına 4’ü indir: 24. 24’ün içinde 12, 2 kere var. Bölüm **72**, kalan 0."},
            {t:"resim", r:{tur:"emoji", m:"🚌 45 kişilik ➡️ 250 öğrenci ❓"}, alt:"Bazı problemlerde kalan için de bir otobüs daha gerekir!"},
            {t:"p", m:"Problemlerde kalanın ne anlama geldiğini düşün. Bazen kalan açıkta kalır, bazen de kalan için bir kutu ya da bir araç daha gerekir."}
          ],
          sorular: [
            {s:"84 ÷ 4 işleminin sonucu kaçtır?", sec:["12","21","24","20"], d:1, a:"80 ÷ 4 = 20, 4 ÷ 4 = 1. Toplam 21."},
            {s:"450 ÷ 10 işleminin sonucu kaçtır?", sec:["45","4 500","5","440"], d:0, a:"10’a bölerken sondaki bir sıfır silinir: 45."},
            {s:"7 000 ÷ 100 işleminin sonucu kaçtır?", sec:["7","700","6 900","70"], d:3, a:"100’e bölerken sondaki iki sıfır silinir: 70."},
            {s:"96 ÷ 8 işleminin sonucu kaçtır?", sec:["11","13","12","14"], d:2, a:"8 × 12 = 96 olduğundan sonuç 12’dir."},
            {s:"125 ÷ 5 işleminin sonucu kaçtır?", sec:["25","20","35","120"], d:0, a:"5 × 25 = 125 olduğundan sonuç 25’tir."},
            {s:"47 ÷ 6 işleminde bölüm ve kalan kaçtır?", sec:["Bölüm 8, kalan 1","Bölüm 7, kalan 5","Bölüm 6, kalan 11","Bölüm 7, kalan 4"], d:1, a:"6 × 7 = 42, 47 − 42 = 5. Bölüm 7, kalan 5."},
            {s:"864 ÷ 12 işleminin sonucu kaçtır?", sec:["62","82","7","72"], d:3, a:"12 × 72 = 864 olduğundan bölüm 72’dir."},
            {s:"36 000 ÷ 1000 işleminin sonucu kaçtır?", sec:["360","3 600","36","35 000"], d:2, a:"1000’e bölerken sondaki üç sıfır silinir: 36."},
            {s:"Bir bölme işleminde bölen 8, bölüm 15, kalan 3’tür. Bölünen sayı kaçtır?", sec:["120","123","26","117"], d:1, a:"Bölünen = bölen × bölüm + kalan = 8 × 15 + 3 = 123."},
            {s:"Bir sayı 7’ye bölündüğünde kalan en çok kaç olabilir?", sec:["7","8","1","6"], d:3, a:"Kalan bölenden küçük olmalıdır. 7’den küçük en büyük sayı 6’dır."},
            {s:"Bir pastane 156 kurabiyeyi 12’şerli kutulara koyuyor. Kaç kutu dolar?", sec:["13","12","14","144"], d:0, a:"156 ÷ 12 = 13 kutu.", r:{tur:"emoji", m:"🍪 156 ➡️ 📦 12’şerli"}},
            {s:"912 ÷ 24 işleminin sonucu kaçtır?", sec:["48","36","38","28"], d:2, a:"24 × 38 = 912 olduğundan bölüm 38’dir."},
            {s:"250 öğrenci geziye gidecek. Her otobüs 45 öğrenci alıyor. Bütün öğrencilerin gidebilmesi için en az kaç otobüs gerekir?", sec:["5","6","7","4"], d:1, a:"250 ÷ 45 = 5, kalan 25. Kalan 25 öğrenci için bir otobüs daha gerekir: 6 otobüs.", zor:true, r:{tur:"emoji", m:"👧👦 250 öğrenci ➡️ 🚌 45 kişilik"}},
            {s:"Bir çiftçi 936 yumurtayı 30’luk kolilere yerleştiriyor. Kaç koli tam dolar ve kaç yumurta açıkta kalır?", sec:["30 koli, 36 yumurta","32 koli, 6 yumurta","31 koli, 16 yumurta","31 koli, 6 yumurta"], d:3, a:"30 × 31 = 930. 936 − 930 = 6. 31 koli dolar, 6 yumurta açıkta kalır.", zor:true},
            {s:"Ali her gün eşit sayıda sayfa okuyarak 300 sayfalık bir kitabı 12 günde bitirdi. Ali aynı hızla okursa 8 günde kaç sayfa okur?", sec:["200","25","240","96"], d:0, a:"Günde okunan: 300 ÷ 12 = 25 sayfa. 8 günde: 25 × 8 = 200 sayfa.", zor:true, r:{tur:"emoji", m:"📖 300 sayfa ➡️ 12 gün"}}
          ]
        },
        {
          id: "4mat-07",
          ad: "Kesirler",
          simge: "🍕",
          ozet: "Basit, bileşik, tam sayılı ve birim kesirleri tanır, kesirleri karşılaştırırız.",
          anlatim: [
            {t:"p", m:"Bir pizzayı 8 eş dilime ayırıp 3 dilimini yersen pizzanın **3/8**’ini yemiş olursun. Bir bütünün eş parçalarını gösteren sayılara **kesir** denir."},
            {t:"resim", r:{tur:"kesir", pay:3, payda:8, sekil:"daire"}, alt:"8 eş parçadan 3’ü boyalı: 3/8. Alttaki sayı payda, üstteki sayı paydır."},
            {t:"baslik", m:"Kesir çeşitleri"},
            {t:"tablo", bas:["Çeşit","Özelliği","Örnek"], sat:[["Birim kesir","Payı 1’dir","1/2, 1/5, 1/8"],["Basit kesir","Payı paydasından küçüktür (1 bütünden az)","2/5, 4/9"],["Bileşik kesir","Payı paydasına eşit ya da paydasından büyüktür","5/5, 7/4"],["Tam sayılı kesir","Bir tam sayı ve bir basit kesirden oluşur","2 tam 1/4"]]},
            {t:"ornek", m:"Kekler 4 eş dilime ayrılmış olsun. 2 bütün kek ve 3 dilim, **2 tam 3/4** demektir. Dilimleri sayarsak 4 + 4 + 3 = 11 dilim eder. Yani 2 tam 3/4 = 11/4."},
            {t:"baslik", m:"Kesirleri karşılaştırma"},
            {t:"liste", m:["**Paydaları eşit** kesirlerde payı büyük olan büyüktür: 3/7 < 5/7","**Birim kesirlerde** paydası küçük olan büyüktür: 1/2 > 1/8. Çünkü bütün ne kadar az parçaya bölünürse parçalar o kadar büyük olur."]},
            {t:"resim", r:{tur:"kesir", pay:1, payda:2, sekil:"cubuk"}, alt:"1/2: Bütün 2 eş parçaya ayrılmış. Parçalar büyük!"},
            {t:"resim", r:{tur:"kesir", pay:1, payda:8, sekil:"cubuk"}, alt:"1/8: Aynı bütün 8 eş parçaya ayrılmış. Parçalar küçük."},
            {t:"ipucu", m:"Pay ve payda eşitse kesir 1 bütüne eşittir: 9/9 = 1."}
          ],
          sorular: [
            {s:"Şeklin boyalı kısmını gösteren kesir hangisidir?", sec:["8/3","5/8","3/8","3/5"], d:2, a:"Şekil 8 eş parçaya ayrılmış ve 3 parçası boyalı: 3/8.", r:{tur:"kesir", pay:3, payda:8, sekil:"daire"}},
            {s:"Aşağıdakilerden hangisi birim kesirdir?", sec:["1/7","3/7","7/7","7/1"], d:0, a:"Payı 1 olan kesirlere birim kesir denir: 1/7."},
            {s:"Aşağıdakilerden hangisi basit kesirdir?", sec:["9/4","4/9","5/5","2 tam 1/3"], d:1, a:"Basit kesirde pay paydadan küçüktür: 4/9."},
            {s:"Aşağıdakilerden hangisi bileşik kesirdir?", sec:["2/5","1/5","4/9","7/5"], d:3, a:"Bileşik kesirde pay paydaya eşit ya da paydadan büyüktür: 7/5."},
            {s:"‘2 tam 1/4’ kesri nasıl okunur?", sec:["İki tam bir bölü dört","İki bölü dört","Bir tam iki bölü dört","Dört tam bir bölü iki"], d:0, a:"Önce tam kısım, sonra kesir okunur: iki tam bir bölü dört."},
            {s:"1/3, 1/5, 1/8 ve 1/2 kesirlerinden hangisi en büyüktür?", sec:["1/8","1/5","1/3","1/2"], d:3, a:"Birim kesirlerde paydası en küçük olan en büyüktür: 1/2."},
            {s:"Hangi karşılaştırma doğrudur?", sec:["3/7 > 5/7","3/7 < 5/7","3/7 = 5/7","5/7 < 3/7"], d:1, a:"Paydalar eşitken payı büyük olan kesir büyüktür: 3/7 < 5/7."},
            {s:"Şeklin boyalı OLMAYAN kısmını gösteren kesir hangisidir?", sec:["5/6","6/5","1/6","1/5"], d:2, a:"6 parçanın 5’i boyalı, 1’i boyasız. Boyasız kısım 1/6’dır.", r:{tur:"kesir", pay:5, payda:6, sekil:"cubuk"}},
            {s:"1/4, 1/10 ve 1/6 kesirlerinin küçükten büyüğe sıralanışı hangisidir?", sec:["1/10 < 1/6 < 1/4","1/4 < 1/6 < 1/10","1/6 < 1/10 < 1/4","1/10 < 1/4 < 1/6"], d:0, a:"Birim kesirlerde paydası büyük olan küçüktür: 1/10 < 1/6 < 1/4."},
            {s:"Şekildeki gibi 9/9 kesri kaç bütüne eşittir?", sec:["9 bütün","Yarım","1 bütün","0"], d:2, a:"Pay ve payda eşit olduğunda bütünün tamamı alınmıştır: 9/9 = 1 bütün.", r:{tur:"kesir", pay:9, payda:9, sekil:"cubuk"}},
            {s:"Bir sayı doğrusunda 0 ile 1 arası 4 eş parçaya ayrılmıştır. 0’dan başlayarak sayılan 3. çizgi hangi kesri gösterir?", sec:["1/3","3/1","4/3","3/4"], d:3, a:"Bütün 4 eş parçaya ayrılmış, 3 parça ilerlenmiştir: 3/4."},
            {s:"Ece ve Can aynı büyüklükte birer pizza aldı. İkisi de pizzasını 8 eş dilime ayırdı. Ece pizzasının 3/8’ini, Can 5/8’ini yedi. Buna göre hangisi doğrudur?", sec:["Ece daha çok pizza yemiştir.","Ece’nin pizzasından daha çok dilim kalmıştır.","İkisi de eşit miktarda pizza yemiştir.","Can’ın pizzasından 5 dilim kalmıştır."], d:1, a:"Ece’nin 8 − 3 = 5 dilimi, Can’ın 8 − 5 = 3 dilimi kaldı. Ece’nin pizzasından daha çok kalmıştır.", zor:true, r:{tur:"kesir", pay:3, payda:8, sekil:"daire"}},
            {s:"Ali, Banu ve Cem’in aynı uzunlukta birer ipi var. Ali ipinin 1/2’sini, Banu 1/4’ünü, Cem 1/8’ini kesip attı. Kimin elinde en uzun ip kalmıştır?", sec:["Cem’in","Ali’nin","Banu’nun","Üçünün ipi eşittir"], d:0, a:"1/8 en küçük kesirdir. En az kesen Cem olduğu için en uzun ip onda kalır.", zor:true},
            {s:"Bir pastanede kekler 4 eş dilime ayrılıyor. Tezgâhta 2 bütün kek ve 3 dilim kek var. Tezgâhta toplam kaç dilim kek vardır ve bu hangi kesirle gösterilir?", sec:["9 dilim, 9/4","11 dilim, 4/11","11 dilim, 11/4","5 dilim, 5/4"], d:2, a:"Her bütün kek 4 dilimdir: 4 + 4 + 3 = 11 dilim. 2 tam 3/4 = 11/4.", zor:true}
          ]
        },
        {
          id: "4mat-08",
          ad: "Kesirlerle İşlemler",
          simge: "🧮",
          ozet: "Bir çokluğun kesrini bulur, paydaları eşit kesirlerle toplama ve çıkarma yaparız.",
          anlatim: [
            {t:"baslik", m:"Bir çokluğun kesrini bulma"},
            {t:"p", m:"24 şekerin 1/4’ünü bulmak için şekerleri 4 eş gruba ayırırız. Yani **paydaya böleriz**: 24 ÷ 4 = 6."},
            {t:"resim", r:{tur:"emoji", m:"🍬🍬🍬 | 🍬🍬🍬 | 🍬🍬🍬 | 🍬🍬🍬"}, alt:"12 şekerin 1/4’ü 3 şekerdir. 3/4’ü ise 9 şekerdir."},
            {t:"ornek", m:"30’un 2/5’i kaçtır? Önce paydaya böl: 30 ÷ 5 = 6 (bu 1/5’idir). Sonra payla çarp: 6 × 2 = **12**."},
            {t:"baslik", m:"Paydaları eşit kesirlerle toplama ve çıkarma"},
            {t:"p", m:"Paydalar eşitse yalnızca **paylar** toplanır ya da çıkarılır. Payda aynen kalır."},
            {t:"resim", r:{tur:"kesir", pay:5, payda:7, sekil:"cubuk"}, alt:"2/7 + 3/7 = 5/7. Yedide iki ile yedide üç, yedide beş eder."},
            {t:"ornek", m:"7/9 − 4/9 = 3/9. Paylar çıkarılır (7 − 4 = 3), payda 9 olarak kalır."},
            {t:"ipucu", m:"Paydaları **asla** toplama! 2/7 + 3/7 = 5/14 değildir, 5/7’dir. Bir bütünü kesir olarak yazabilirsin: 1 = 10/10."}
          ],
          sorular: [
            {s:"2/7 + 3/7 işleminin sonucu kaçtır?", sec:["5/14","5/7","6/7","1/7"], d:1, a:"Paylar toplanır, payda aynı kalır: 5/7.", r:{tur:"kesir", pay:5, payda:7, sekil:"cubuk"}},
            {s:"7/9 − 4/9 işleminin sonucu kaçtır?", sec:["3/9","11/9","3/0","4/9"], d:0, a:"Paylar çıkarılır: 7 − 4 = 3. Sonuç 3/9."},
            {s:"24’ün 1/4’ü kaçtır?", sec:["4","8","20","6"], d:3, a:"24 ÷ 4 = 6."},
            {s:"3/8 + 4/8 işleminin sonucu kaçtır?", sec:["7/16","1/8","7/8","12/8"], d:2, a:"3 + 4 = 7. Payda aynı kalır: 7/8."},
            {s:"30’un 2/5’i kaçtır?", sec:["6","12","15","10"], d:1, a:"30 ÷ 5 = 6, 6 × 2 = 12."},
            {s:"Bir bütünden 3/10’u çıkarılırsa geriye kaç kalır?", sec:["7/10","3/10","13/10","1/10"], d:0, a:"1 bütün = 10/10. 10/10 − 3/10 = 7/10."},
            {s:"Şekilde 2/6’lık kısım boyalıdır. Şeklin 3/6’sı daha boyanırsa boyalı kısım hangi kesirle gösterilir?", sec:["5/12","1/6","5/6","6/6"], d:2, a:"2/6 + 3/6 = 5/6.", r:{tur:"kesir", pay:2, payda:6, sekil:"cubuk"}},
            {s:"48’in 3/8’i kaçtır?", sec:["6","16","24","18"], d:3, a:"48 ÷ 8 = 6, 6 × 3 = 18."},
            {s:"5/12 + 4/12 − 2/12 işleminin sonucu kaçtır?", sec:["7/12","11/12","9/12","7/36"], d:0, a:"5 + 4 = 9, 9 − 2 = 7. Sonuç 7/12."},
            {s:"Zehra 36 şekerinin 1/6’sını kardeşine verdi. Zehra’nın kaç şekeri kaldı?", sec:["6","30","32","24"], d:1, a:"36 ÷ 6 = 6 şeker verdi. 36 − 6 = 30 şekeri kaldı.", r:{tur:"emoji", m:"🍬 36 şeker ➡️ 1/6’sı kardeşe"}},
            {s:"4/11 + ? = 9/11 işleminde soru işareti yerine hangi kesir gelmelidir?", sec:["13/11","5/22","5/11","4/11"], d:2, a:"9/11 − 4/11 = 5/11."},
            {s:"Kerem 240 sayfalık bir kitabın pazartesi günü 1/4’ünü, salı günü 1/3’ünü okudu. Kerem’in okuyacağı kaç sayfa kalmıştır?", sec:["140","80","60","100"], d:3, a:"Pazartesi: 240 ÷ 4 = 60. Salı: 240 ÷ 3 = 80. Okunan: 140. Kalan: 240 − 140 = 100 sayfa.", zor:true},
            {s:"Dolu bir bidondaki suyun sabah 2/9’u, öğleyin 4/9’u kullanıldı. Bidonda suyun kaçta kaçı kalmıştır?", sec:["3/9","6/9","2/9","6/18"], d:0, a:"Kullanılan: 2/9 + 4/9 = 6/9. Bütün 9/9’dur. Kalan: 9/9 − 6/9 = 3/9.", zor:true, r:{tur:"kesir", pay:6, payda:9, sekil:"cubuk"}},
            {s:"30 kişilik bir sınıftaki öğrencilerin 3/5’i kızdır. Kız öğrencilerin 1/2’si gözlüklüdür. Sınıfta gözlüklü kaç kız öğrenci vardır?", sec:["18","9","6","12"], d:1, a:"Kızlar: 30 ÷ 5 = 6, 6 × 3 = 18. Gözlüklü kızlar: 18 ÷ 2 = 9.", zor:true}
          ]
        }
      ]
    },
    {
      ad: "Geometri",
      konular: [
        {
          id: "4mat-09",
          ad: "Üçgen, Kare ve Dikdörtgen",
          simge: "🔺",
          ozet: "Üçgen, kare ve dikdörtgenin kenar ve köşelerini adlandırır, üçgenleri kenarlarına göre sınıflandırırız.",
          anlatim: [
            {t:"p", m:"Çevrene bak: Trafik levhaları, pencereler, defterin... Hepsi geometrik şekillere benzer. Şekillerin düz çizgilerine **kenar**, kenarların birleştiği noktalara **köşe** denir."},
            {t:"resim", r:{tur:"sekil", ad:"ucgen"}, alt:"Üçgenin 3 kenarı ve 3 köşesi vardır."},
            {t:"baslik", m:"Şekilleri adlandırma"},
            {t:"p", m:"Köşelere büyük harflerle isim veririz. Köşeleri A, B ve C olan üçgene **ABC üçgeni** deriz. Kenarları AB, BC ve AC’dir. Kenar adları iki köşenin harfiyle yazılır."},
            {t:"baslik", m:"Kare ve dikdörtgen"},
            {t:"tablo", bas:["Şekil","Kenar","Köşe","Kenar özelliği"], sat:[["Kare","4","4","Dört kenarı da birbirine eşittir"],["Dikdörtgen","4","4","Karşılıklı kenarları birbirine eşittir"],["Üçgen","3","3","Kenarlarına göre çeşitleri vardır"]]},
            {t:"resim", r:{tur:"sekil", ad:"dikdortgen"}, alt:"Dikdörtgende karşılıklı kenarlar eşit uzunluktadır. Köşeleri dik açılıdır."},
            {t:"baslik", m:"Kenarlarına göre üçgenler"},
            {t:"liste", m:["**Eşkenar üçgen:** Üç kenarı da eşittir. (6 cm, 6 cm, 6 cm)","**İkizkenar üçgen:** Yalnızca iki kenarı eşittir. (5 cm, 5 cm, 8 cm)","**Çeşitkenar üçgen:** Bütün kenarları farklıdır. (4 cm, 6 cm, 7 cm)"]},
            {t:"ipucu", m:"Karenin de karşılıklı kenarları eşittir ve köşeleri diktir. Karenin farkı, **dört kenarının da** eşit olmasıdır."}
          ],
          sorular: [
            {s:"Şekildeki üçgenin kaç kenarı vardır?", sec:["3","4","2","6"], d:0, a:"Üçgenin 3 kenarı ve 3 köşesi vardır.", r:{tur:"sekil", ad:"ucgen"}},
            {s:"Karenin kaç köşesi vardır?", sec:["2","3","4","5"], d:2, a:"Karenin 4 kenarı ve 4 köşesi vardır.", r:{tur:"sekil", ad:"kare"}},
            {s:"Üç kenarının uzunluğu birbirine eşit olan üçgene ne ad verilir?", sec:["İkizkenar üçgen","Eşkenar üçgen","Çeşitkenar üçgen","Dik üçgen"], d:1, a:"Bütün kenarları eşit olan üçgen eşkenar üçgendir."},
            {s:"Kenar uzunlukları 5 cm, 5 cm ve 8 cm olan üçgen, kenarlarına göre hangi çeşittir?", sec:["Eşkenar üçgen","Çeşitkenar üçgen","Kare üçgen","İkizkenar üçgen"], d:3, a:"Yalnızca iki kenarı eşit olduğu için ikizkenar üçgendir."},
            {s:"Kenar uzunlukları 4 cm, 6 cm ve 7 cm olan üçgen, kenarlarına göre hangi çeşittir?", sec:["Çeşitkenar üçgen","İkizkenar üçgen","Eşkenar üçgen","Eş üçgen"], d:0, a:"Bütün kenarları farklı uzunlukta olduğu için çeşitkenar üçgendir."},
            {s:"ABC üçgeninin kenarları hangileridir?", sec:["A, B, C","AB, BA, CC","AB, BC, AC","ABC, BCA, CAB"], d:2, a:"Kenarlar iki köşenin harfleriyle adlandırılır: AB, BC ve AC."},
            {s:"Şekildeki dikdörtgenin hangi kenarları birbirine eşittir?", sec:["Yalnızca komşu kenarları","Karşılıklı kenarları","Hiçbir kenarı eşit değildir","Yalnızca kısa kenarı ile uzun kenarı"], d:1, a:"Dikdörtgenin karşılıklı kenarları eşit uzunluktadır.", r:{tur:"sekil", ad:"dikdortgen"}},
            {s:"Aşağıdakilerden hangisi kare ve dikdörtgenin ORTAK özelliğidir?", sec:["Dört kenarının eşit olması","Üç köşesinin olması","Kenarlarının hepsinin farklı olması","Dört köşesinin ve dört kenarının olması"], d:3, a:"İkisinin de 4 köşesi ve 4 kenarı vardır. Dört kenarın eşit olması yalnızca karenin özelliğidir."},
            {s:"KLMN karesinde KL kenarı 6 cm’dir. MN kenarı kaç cm’dir?", sec:["3 cm","6 cm","12 cm","24 cm"], d:1, a:"Karenin bütün kenarları eşittir. MN de 6 cm’dir."},
            {s:"ABCD dikdörtgeninde AB kenarı 9 cm, BC kenarı 4 cm’dir. AB’nin karşısındaki CD kenarı kaç cm’dir?", sec:["4 cm","13 cm","9 cm","5 cm"], d:2, a:"Dikdörtgende karşılıklı kenarlar eşittir. CD = AB = 9 cm."},
            {s:"Hangi kenar uzunlukları bir eşkenar üçgene aittir?", sec:["7 cm, 7 cm, 7 cm","7 cm, 7 cm, 5 cm","3 cm, 4 cm, 5 cm","6 cm, 8 cm, 6 cm"], d:0, a:"Eşkenar üçgenin üç kenarı da eşittir: 7 cm, 7 cm, 7 cm."},
            {s:"Selin 24 cm uzunluğundaki telin tamamını kullanarak bir eşkenar üçgen yapıyor. Üçgenin bir kenarı kaç cm olur?", sec:["6 cm","12 cm","21 cm","8 cm"], d:3, a:"Eşkenar üçgenin 3 eşit kenarı vardır: 24 ÷ 3 = 8 cm.", zor:true},
            {s:"Emre’nin 6 cm uzunluğunda 3 çubuğu ve 4 cm uzunluğunda 2 çubuğu var. Emre her seferinde 3 çubuğu uç uca ekleyerek üçgenler yapıyor. Emre bu çubuklarla hangi üçgeni YAPAMAZ?", sec:["Eşkenar üçgen","Çeşitkenar üçgen","İkizkenar üçgen (6, 6, 4)","İkizkenar üçgen (4, 4, 6)"], d:1, a:"Çeşitkenar üçgen için üç farklı uzunluk gerekir. Emre’de yalnızca iki farklı uzunlukta çubuk var.", zor:true},
            {s:"Eş kenarları 10’ar cm, üçüncü kenarı 7 cm olan ikizkenar üçgen şeklinde bir tel var. Bu tel açılıp tamamı kullanılarak bir eşkenar üçgen yapılıyor. Yeni üçgenin bir kenarı kaç cm olur?", sec:["27 cm","8 cm","9 cm","17 cm"], d:2, a:"Telin uzunluğu: 10 + 10 + 7 = 27 cm. Eşkenar üçgenin kenarı: 27 ÷ 3 = 9 cm.", zor:true}
          ]
        },
        {
          id: "4mat-10",
          ad: "Simetri",
          simge: "🦋",
          ozet: "Ayna simetrisini tanır, şekillerin simetri doğrularını bulur ve simetriğini düşünürüz.",
          anlatim: [
            {t:"p", m:"Bir kelebeğin kanatlarına bak. Sağ kanat ile sol kanat birbirinin aynısıdır, sanki aralarında bir ayna var! Buna **ayna simetrisi** denir."},
            {t:"resim", r:{tur:"emoji", m:"🦋"}, alt:"Kelebeği gövdesinin ortasından ikiye katlarsak kanatlar tam üst üste gelir."},
            {t:"p", m:"Bir şekli iki **eş parçaya** ayıran ve katlandığında parçaların tam üst üste gelmesini sağlayan çizgiye **simetri doğrusu** denir."},
            {t:"resim", r:{tur:"sekil", ad:"kare", simetri:true}, alt:"Simetri doğrusu kareyi iki eş parçaya ayırır."},
            {t:"baslik", m:"Şekillerin simetri doğrusu sayıları"},
            {t:"tablo", bas:["Şekil","Simetri doğrusu sayısı"], sat:[["Kare","4"],["Dikdörtgen","2"],["Eşkenar üçgen","3"],["Daire","Sayılamayacak kadar çok"]]},
            {t:"ornek", m:"Dikdörtgeni köşeden köşeye katlarsan parçalar üst üste **gelmez**. Bu yüzden dikdörtgenin yalnızca 2 simetri doğrusu vardır: biri yatay, biri dikey."},
            {t:"baslik", m:"Simetriğini bulma"},
            {t:"p", m:"Bir noktanın simetriği, simetri doğrusunun öbür tarafında ve doğruya **aynı uzaklıkta** olur. Doğrunun 3 birim solundaki noktanın simetriği, doğrunun 3 birim sağındadır."},
            {t:"ipucu", m:"Emin olamazsan şekli kâğıda çiz ve katla. Parçalar tam üst üste geliyorsa kat yeri simetri doğrusudur."}
          ],
          sorular: [
            {s:"Simetri doğrusu bir şekli nasıl ayırır?", sec:["Üç eş parçaya","İki eş parçaya","Biri büyük biri küçük iki parçaya","Dört farklı parçaya"], d:1, a:"Simetri doğrusu şekli tam üst üste gelen iki eş parçaya ayırır."},
            {s:"Karenin kaç simetri doğrusu vardır?", sec:["1","2","3","4"], d:3, a:"Karenin 2’si kenarların ortasından, 2’si köşelerden geçen toplam 4 simetri doğrusu vardır.", r:{tur:"sekil", ad:"kare"}},
            {s:"Dikdörtgenin kaç simetri doğrusu vardır?", sec:["2","4","1","0"], d:0, a:"Dikdörtgenin biri yatay, biri dikey 2 simetri doğrusu vardır. Köşeden köşeye katlanınca üst üste gelmez.", r:{tur:"sekil", ad:"dikdortgen"}},
            {s:"Aşağıdaki büyük harflerden hangisinin simetri doğrusu vardır?", sec:["F","G","A","R"], d:2, a:"A harfi ortasından dikey olarak katlanınca iki yarısı üst üste gelir."},
            {s:"Kelebeğin simetri doğrusu nereden geçer?", sec:["Yalnızca sağ kanadının ucundan","Gövdesinin ortasından","Antenlerinin birinden","Kelebeğin simetri doğrusu yoktur"], d:1, a:"Gövdenin ortasından geçen doğru, kelebeği iki eş parçaya ayırır.", r:{tur:"emoji", m:"🦋"}},
            {s:"Eşkenar üçgenin kaç simetri doğrusu vardır?", sec:["1","2","3","6"], d:2, a:"Eşkenar üçgenin her köşesinden karşı kenarın ortasına giden 3 simetri doğrusu vardır."},
            {s:"Aşağıdaki büyük harflerden hangisinin simetri doğrusu YOKTUR?", sec:["F","A","O","M"], d:0, a:"F harfi hiçbir yerden katlandığında iki yarısı üst üste gelmez."},
            {s:"Dairenin kaç simetri doğrusu vardır?", sec:["1","2","4","Sayılamayacak kadar çok"], d:3, a:"Dairenin merkezinden geçen her doğru bir simetri doğrusudur. Bu yüzden sayılamayacak kadar çoktur."},
            {s:"Simetrik bir şeklin simetri doğrusunun bir yanında 6 kare boyalıdır. Şeklin tamamında kaç kare boyalıdır?", sec:["6","12","3","18"], d:1, a:"Diğer yanda da 6 kare boyalı olmalıdır: 6 + 6 = 12."},
            {s:"Büyük H harfinin kaç simetri doğrusu vardır?", sec:["2","1","4","0"], d:0, a:"H harfinin biri yatay, biri dikey 2 simetri doğrusu vardır."},
            {s:"Aynanın karşısında sağ elini kaldıran bir çocuğun aynadaki görüntüsü nasıl görünür?", sec:["İki elini kaldırmış gibi","Hiçbir elini kaldırmamış gibi","Sol elini kaldırmış gibi","Başı aşağıda gibi"], d:2, a:"Ayna simetrisinde sağ ile sol yer değiştirmiş gibi görünür."},
            {s:"Kareli kâğıtta bir A noktası, simetri doğrusunun 3 birim solundadır. A noktasının simetriği olan B noktası işaretleniyor. A ile B arasındaki uzaklık kaç birimdir?", sec:["3 birim","0 birim","9 birim","6 birim"], d:3, a:"B noktası doğrunun 3 birim sağındadır. Aradaki uzaklık 3 + 3 = 6 birimdir.", zor:true},
            {s:"Zeynep bir kâğıdı ortadan ikiye katladı. Katlı kenardan başlayarak yarım kalp şekli kesti. Kâğıt katlıyken kalbin içine delgeçle 2 delik deldi. Zeynep kalbi açtığında ne görür?", sec:["1 tam kalp ve 4 delik","2 ayrı kalp ve 2 delik","1 yarım kalp ve 2 delik","1 tam kalp ve 2 delik"], d:0, a:"Katlı kenar simetri doğrusu olur. Yarım kalp tam kalbe, 2 delik de simetrikleriyle birlikte 4 deliğe dönüşür.", zor:true},
            {s:"Bir kare, bir dikdörtgen ve bir eşkenar üçgenin simetri doğrusu sayılarının toplamı kaçtır?", sec:["7","8","9","10"], d:2, a:"Kare 4, dikdörtgen 2, eşkenar üçgen 3: 4 + 2 + 3 = 9.", zor:true, r:{tur:"sekil", ad:"ucgen", simetri:true}}
          ]
        },
        {
          id: "4mat-11",
          ad: "Geometride Temel Kavramlar",
          simge: "📏",
          ozet: "Nokta, doğru, ışın, doğru parçası ve düzlemi tanır, günlük hayattan örnekler veririz.",
          anlatim: [
            {t:"p", m:"Geometrinin yapı taşları çok basittir: nokta, doğru, ışın, doğru parçası ve düzlem. Hepsini çevrende görebilirsin!"},
            {t:"tablo", bas:["Kavram","Özelliği","Gösterimi"], sat:[["Nokta","Kalemin kâğıda bıraktığı iz gibidir. Büyük harfle adlandırılır.","A"],["Doğru","İki yönde de sınırsız uzar. Başı ve sonu yoktur.","AB doğrusu"],["Işın","Bir başlangıç noktası vardır, öbür yönde sınırsız uzar.","[AB"],["Doğru parçası","İki ucu da sınırlıdır. Uzunluğu ölçülebilir.","[AB]"]]},
            {t:"resim", r:{tur:"emoji", m:"🔦 ➡️➡️➡️"}, alt:"El fenerinin ışığı bir noktadan çıkar ve ileriye doğru gider: ışın modeli."},
            {t:"resim", r:{tur:"emoji", m:"📌➖➖➖📌"}, alt:"İki raptiye arasına gerilen ip: doğru parçası modeli."},
            {t:"baslik", m:"Düzlem"},
            {t:"p", m:"Her yöne sınırsız uzanan düz yüzeye **düzlem** denir. Masanın üstü, sınıfın tahtası, durgun bir gölün yüzeyi düzlem modelidir. Kare, üçgen gibi şekiller düzlemde yer alır."},
            {t:"ornek", m:"[KL ışınında köşeli parantez K’nin yanındadır. Demek ki başlangıç noktası **K**’dir ve ışın L yönünde sınırsız uzar."},
            {t:"ipucu", m:"Köşeli parantez ‘burada biter’ demektir. İki yanda parantez varsa doğru parçası, tek yanda varsa ışın, hiç yoksa doğrudur."}
          ],
          sorular: [
            {s:"İki ucu da sınırlı olan ve uzunluğu ölçülebilen kavram hangisidir?", sec:["Doğru parçası","Doğru","Işın","Düzlem"], d:0, a:"Doğru parçasının iki ucu da bellidir, uzunluğu cetvelle ölçülebilir."},
            {s:"Bir başlangıç noktası olan ve öbür yönde sınırsız uzayan kavram hangisidir?", sec:["Doğru","Nokta","Işın","Doğru parçası"], d:2, a:"Işının bir başlangıç noktası vardır, diğer yönde sonsuza kadar uzar."},
            {s:"İki yönde de sınırsız uzayan, başı ve sonu olmayan kavram hangisidir?", sec:["Işın","Doğru","Doğru parçası","Nokta"], d:1, a:"Doğru iki yönde de sınırsız uzar."},
            {s:"El fenerinden çıkan ışık hangi geometrik kavrama örnektir?", sec:["Düzlem","Doğru parçası","Nokta","Işın"], d:3, a:"Işık fenerden (başlangıç noktası) çıkar ve ileriye doğru gider. Bu bir ışın modelidir.", r:{tur:"emoji", m:"🔦 ➡️➡️➡️"}},
            {s:"Masanın üst yüzeyi hangi geometrik kavramın modelidir?", sec:["Düzlem","Işın","Doğru","Nokta"], d:0, a:"Düz yüzeyler düzlem modelidir."},
            {s:"Aşağıdakilerden hangisi doğru parçası modelidir?", sec:["Güneşten gelen ışık","Gökyüzü","İki çivi arasına gerilmiş ip","Bir kum tanesi"], d:2, a:"Gergin ipin iki ucu da bellidir. Bu bir doğru parçası modelidir."},
            {s:"A ve B noktaları arasındaki doğru parçası nasıl gösterilir?", sec:["[AB","[AB]","AB]","(A)"], d:1, a:"İki ucu sınırlı olduğu için iki yanda köşeli parantez bulunur: [AB]."},
            {s:"[KL ışınının başlangıç noktası hangisidir?", sec:["L","K ve L","Başlangıç noktası yoktur","K"], d:3, a:"Köşeli parantez K’nin yanındadır. Başlangıç noktası K’dir."},
            {s:"Bir doğrunun kaç uç noktası vardır?", sec:["1","0","2","4"], d:1, a:"Doğru iki yönde de sınırsız uzar, uç noktası yoktur."},
            {s:"Aşağıdakilerden hangisinin uzunluğu cetvelle ölçülebilir?", sec:["Doğru","Işın","Doğru parçası","Düzlem"], d:2, a:"Yalnızca doğru parçasının başı ve sonu bellidir, bu yüzden ölçülebilir."},
            {s:"Düzlem ile ilgili hangisi doğrudur?", sec:["Her yöne sınırsız uzanan düz bir yüzeydir.","Yalnızca bir noktadan oluşur.","İki ucu sınırlı bir çizgidir.","Top gibi yuvarlak bir yüzeydir."], d:0, a:"Düzlem, her yöne sınırsız uzanan düz yüzeydir."},
            {s:"Deniz kenarında gökyüzü ile denizin birleştiği çizgi (ufuk çizgisi) hangi doğru modeline benzer?", sec:["Dikey doğru","Eğik doğru","Kesişen doğrular","Yatay doğru"], d:3, a:"Ufuk çizgisi yere paralel, soldan sağa uzanır. Yatay doğru modelidir.", r:{tur:"emoji", m:"🌅"}},
            {s:"Bir doğrunun üzerinde sırasıyla A, B ve C noktaları işaretleniyor. Uç noktaları bu noktalar olan kaç farklı doğru parçası vardır?", sec:["1","2","3","6"], d:2, a:"[AB], [BC] ve [AC] olmak üzere 3 doğru parçası vardır.", zor:true},
            {s:"Öğretmen lazer işaretçiyi tahtadaki bir noktaya tutuyor. Işık, işaretçiden çıkıp tahtadaki noktada bitiyor. Sonra öğretmen işaretçiyi açık pencereden gökyüzüne tutuyor. Bu iki durum sırasıyla hangi kavramların modelidir?", sec:["Doğru parçası, ışın","Işın, doğru","Doğru, doğru parçası","Işın, doğru parçası"], d:0, a:"İlk durumda ışığın başı da sonu da bellidir: doğru parçası. İkincide ışık bir noktadan çıkıp sınırsız gider: ışın.", zor:true},
            {s:"Bir karenin kenarları birer doğru parçasıdır. Kerem karenin karşılıklı köşelerini de birleştirerek iki çizgi daha çiziyor. Uç noktaları karenin köşeleri olan toplam kaç doğru parçası oluşur?", sec:["4","6","8","5"], d:1, a:"4 kenar ve karşılıklı köşeleri birleştiren 2 çizgi: 4 + 2 = 6 doğru parçası.", zor:true, r:{tur:"sekil", ad:"kare"}}
          ]
        },
        {
          id: "4mat-12",
          ad: "Açılar",
          simge: "📐",
          ozet: "Açıyı tanır, dar, dik, geniş ve doğru açıları ayırt eder, açıölçerle ölçeriz.",
          anlatim: [
            {t:"p", m:"Başlangıç noktaları aynı olan iki ışın bir **açı** oluşturur. Işınların birleştiği noktaya açının **köşesi**, ışınlara açının **kolları** denir. Makasın ağzını açtıkça açı büyür!"},
            {t:"p", m:"Açılar **açıölçer (iletki)** ile ölçülür. Birimi **derecedir** ve ° işaretiyle gösterilir."},
            {t:"resim", r:{tur:"aci", derece:90}, alt:"Dik açı: tam 90°. Defterinin köşesi dik açıdır."},
            {t:"tablo", bas:["Açı çeşidi","Ölçüsü","Örnek"], sat:[["Dar açı","90°’den küçük","Saat 1’de akrep ile yelkovan"],["Dik açı","Tam 90°","Kitabın köşesi, saat 3.00"],["Geniş açı","90° ile 180° arasında","Açık bir yelpaze"],["Doğru açı","Tam 180°","Saat 6.00, düz bir çizgi"]]},
            {t:"resim", r:{tur:"aci", derece:40}, alt:"Dar açı: 90°’den küçük."},
            {t:"resim", r:{tur:"aci", derece:130}, alt:"Geniş açı: 90°’den büyük, 180°’den küçük."},
            {t:"ornek", m:"Bir açının çeşidini bulmak için kâğıdın köşesini açının köşesine yerleştir. Açı kâğıdın köşesinden **dar** kalıyorsa dar açı, **tam uyuyorsa** dik açı, **taşıyorsa** geniş açıdır."},
            {t:"ipucu", m:"Açının büyüklüğü kollarının uzunluğuna bağlı değildir. Kolları ne kadar uzatırsan uzat, açının ölçüsü değişmez."}
          ],
          sorular: [
            {s:"Şekildeki açının çeşidi hangisidir?", sec:["Dar açı","Dik açı","Geniş açı","Doğru açı"], d:1, a:"Açı tam 90° olduğu için dik açıdır.", r:{tur:"aci", derece:90}},
            {s:"Şekildeki açının çeşidi hangisidir?", sec:["Dar açı","Dik açı","Geniş açı","Doğru açı"], d:0, a:"Açı 90°’den küçük olduğu için dar açıdır.", r:{tur:"aci", derece:40}},
            {s:"Şekildeki açının çeşidi hangisidir?", sec:["Dar açı","Dik açı","Geniş açı","Doğru açı"], d:2, a:"Açı 90°’den büyük, 180°’den küçük olduğu için geniş açıdır.", r:{tur:"aci", derece:130}},
            {s:"Dik açının ölçüsü kaç derecedir?", sec:["45°","180°","60°","90°"], d:3, a:"Dik açı tam 90°’dir."},
            {s:"Ölçüsü 75° olan açı hangi çeşittir?", sec:["Dar açı","Dik açı","Geniş açı","Doğru açı"], d:0, a:"75°, 90°’den küçük olduğu için dar açıdır."},
            {s:"Aşağıdaki ölçülerden hangisi bir geniş açıya aittir?", sec:["45°","90°","120°","89°"], d:2, a:"Geniş açı 90° ile 180° arasındadır: 120°."},
            {s:"Doğru açının ölçüsü kaç derecedir?", sec:["90°","180°","360°","100°"], d:1, a:"Doğru açı düz bir çizgi gibidir ve 180°’dir."},
            {s:"Saat tam 3.00’ü gösterirken akrep ile yelkovan arasındaki açı hangi çeşittir?", sec:["Dar açı","Geniş açı","Doğru açı","Dik açı"], d:3, a:"Saat 3.00’te akrep 3’ü, yelkovan 12’yi gösterir. Aralarındaki açı 90°’dir.", r:{tur:"saat", saat:3, dakika:0}},
            {s:"Açıları ölçmek için hangi araç kullanılır?", sec:["Açıölçer (iletki)","Terazi","Termometre","Kronometre"], d:0, a:"Açılar açıölçerle (iletkiyle) ölçülür."},
            {s:"Aşağıdaki ifadelerden hangisi her zaman doğrudur?", sec:["Geniş açı dik açıdan küçüktür.","Dar açı 90°’den büyüktür.","Dar açı dik açıdan küçüktür.","Dik açı 180°’dir."], d:2, a:"Dar açı 90°’den küçüktür, dik açı ise tam 90°’dir."},
            {s:"Karenin her köşesindeki açı dik açıdır. Karenin dört köşesindeki açıların ölçüleri toplamı kaç derecedir?", sec:["180°","360°","90°","400°"], d:1, a:"4 × 90° = 360°.", r:{tur:"sekil", ad:"kare"}},
            {s:"Saat tam 1.00’i gösterirken akrep ile yelkovan arasındaki açı hangi çeşittir?", sec:["Dik açı","Geniş açı","Doğru açı","Dar açı"], d:3, a:"Saat 1.00’de akrep ile yelkovan birbirine çok yakındır. Aradaki açı 90°’den küçüktür.", r:{tur:"saat", saat:1, dakika:0}},
            {s:"180°’lik bir doğru açı, bir ışınla iki açıya ayrılıyor. Açılardan biri 65° ise diğer açı kaç derecedir ve hangi çeşittir?", sec:["115°, geniş açı","25°, dar açı","115°, dar açı","125°, geniş açı"], d:0, a:"180° − 65° = 115°. 115°, 90°’den büyük olduğu için geniş açıdır.", zor:true},
            {s:"Bir dik açı, iki ışınla üç eş açıya ayrılıyor. Bu küçük açılardan her biri kaç derecedir?", sec:["45°","60°","30°","27°"], d:2, a:"90° ÷ 3 = 30°.", zor:true},
            {s:"Bir kapı önce 35° açıldı. Sonra 70° daha açıldı. Kapının son durumda oluşturduğu açı kaç derecedir ve hangi çeşittir?", sec:["95°, geniş açı","105°, geniş açı","105°, dar açı","35°, dar açı"], d:1, a:"35° + 70° = 105°. 90°’den büyük olduğu için geniş açıdır.", zor:true, r:{tur:"aci", derece:105}}
          ]
        }
      ]
    },
    {
      ad: "Ölçme",
      konular: [
        {
          id: "4mat-13",
          ad: "Uzunluk Ölçme",
          simge: "📏",
          ozet: "Milimetre, santimetre, metre ve kilometreyi tanır, birbirine dönüştürür ve problem çözeriz.",
          anlatim: [
            {t:"p", m:"Bir karıncanın boyunu da iki şehir arasındaki yolu da ölçebiliriz. Ama ikisi için aynı birimi kullanmak pek kolay olmaz. Bu yüzden farklı uzunluk ölçü birimlerimiz var."},
            {t:"tablo", bas:["Birim","Kısaltması","Ne ölçeriz?"], sat:[["Milimetre","mm","Kalem ucunun kalınlığı, karıncanın boyu"],["Santimetre","cm","Kalemin boyu, defterin eni"],["Metre","m","Sınıfın boyu, bir ağacın yüksekliği"],["Kilometre","km","Şehirler arası uzaklık"]]},
            {t:"resim", r:{tur:"emoji", m:"🐜 mm   ✏️ cm   🌳 m   🛣️ km"}, alt:"Küçük uzunlukları küçük birimle, büyük uzunlukları büyük birimle ölçeriz."},
            {t:"baslik", m:"Birimler arası ilişkiler"},
            {t:"liste", m:["1 cm = 10 mm","1 m = 100 cm","1 km = 1000 m"]},
            {t:"ornek", m:"3 m 45 cm kaç cm’dir? 3 m = 300 cm. 300 + 45 = **345 cm**."},
            {t:"ornek", m:"2 500 m kaç km kaç m’dir? 2 000 m = 2 km. Geriye 500 m kalır: **2 km 500 m**."},
            {t:"resim", r:{tur:"dogru", bas:0, son:10, adim:1, isaret:[7]}, alt:"Cetvelde 7 cm. Her santimetrenin içinde 10 milimetre vardır: 7 cm = 70 mm."},
            {t:"ipucu", m:"Büyük birimi küçük birime çevirirken **çarparız**, küçük birimi büyük birime çevirirken **böleriz**."}
          ],
          sorular: [
            {s:"1 metre kaç santimetredir?", sec:["10 cm","100 cm","1000 cm","60 cm"], d:1, a:"1 m = 100 cm."},
            {s:"1 kilometre kaç metredir?", sec:["10 m","100 m","500 m","1000 m"], d:3, a:"1 km = 1000 m."},
            {s:"5 cm kaç milimetredir?", sec:["50 mm","500 mm","5 mm","15 mm"], d:0, a:"1 cm = 10 mm olduğundan 5 cm = 50 mm."},
            {s:"İki şehir arasındaki uzaklığı ölçmek için en uygun birim hangisidir?", sec:["Milimetre","Santimetre","Kilometre","Metre"], d:2, a:"Çok uzun mesafeler kilometre ile ölçülür.", r:{tur:"emoji", m:"🏙️ 🛣️🛣️🛣️ 🏙️"}},
            {s:"3 m 45 cm kaç santimetredir?", sec:["48 cm","345 cm","3 045 cm","75 cm"], d:1, a:"3 m = 300 cm. 300 + 45 = 345 cm."},
            {s:"4 km 250 m kaç metredir?", sec:["4 250 m","425 m","6 500 m","40 250 m"], d:0, a:"4 km = 4 000 m. 4 000 + 250 = 4 250 m."},
            {s:"Cetvelde işaretlenen uzunluk 7 cm’dir. Bu uzunluk kaç milimetredir?", sec:["7 mm","700 mm","17 mm","70 mm"], d:3, a:"7 × 10 = 70 mm.", r:{tur:"dogru", bas:0, son:10, adim:1, isaret:[7]}},
            {s:"2 500 m kaç km kaç m’dir?", sec:["25 km","2 km 50 m","2 km 500 m","20 km 500 m"], d:2, a:"2 000 m = 2 km, geriye 500 m kalır: 2 km 500 m."},
            {s:"Bir kurşun kalemin ucunun kalınlığını ölçmek için en uygun birim hangisidir?", sec:["Milimetre","Metre","Kilometre","Litre"], d:0, a:"Çok küçük uzunluklar milimetre ile ölçülür."},
            {s:"Bir koşu pistinin bir turu 400 m’dir. 5 tur koşan bir sporcu kaç kilometre koşmuş olur?", sec:["20 km","2 km","200 km","4 km"], d:1, a:"5 × 400 = 2 000 m = 2 km.", r:{tur:"emoji", m:"🏃 400 m ✖️ 5 tur"}},
            {s:"6 m uzunluğundaki bir kurdele 75 cm’lik eş parçalara ayrılıyor. Kaç parça elde edilir?", sec:["6","7","9","8"], d:3, a:"6 m = 600 cm. 600 ÷ 75 = 8 parça."},
            {s:"1 kilometrenin yarısı kaç metredir?", sec:["50 m","250 m","500 m","5 000 m"], d:2, a:"1 km = 1000 m. Yarısı 500 m’dir."},
            {s:"Defne’nin evi ile okulu arası 850 m’dir. Defne haftada 5 gün okula yürüyerek gidip geliyor. Defne bir haftada okul yolunda kaç km kaç m yürür?", sec:["8 km 500 m","4 km 250 m","85 km","1 km 700 m"], d:0, a:"Gidiş-dönüş: 850 × 2 = 1 700 m. 5 günde: 1 700 × 5 = 8 500 m = 8 km 500 m.", zor:true},
            {s:"Grafik dört arkadaşın boylarını santimetre olarak gösteriyor. En uzun çocuk ile en kısa çocuğun boyları arasındaki fark kaç santimetredir?", sec:["7 cm","28 cm","31 cm","3 cm"], d:2, a:"En uzun Su: 135 cm. En kısa Can: 104 cm. 135 − 104 = 31 cm.", zor:true, r:{tur:"grafik", baslik:"Boy Uzunlukları (cm)", veri:[["Ali",132],["Ece",128],["Can",104],["Su",135]]}},
            {s:"Bir marangoz 2 m uzunluğundaki tahtadan her biri 45 cm olan 3 raf kesiyor. Artan tahta parçası kaç milimetredir?", sec:["65 mm","650 mm","155 mm","1 550 mm"], d:1, a:"2 m = 200 cm. Raflar: 3 × 45 = 135 cm. Artan: 200 − 135 = 65 cm = 650 mm.", zor:true}
          ]
        },
        {
          id: "4mat-14",
          ad: "Çevre ve Alan",
          simge: "🟩",
          ozet: "Kare ve dikdörtgenin çevresini hesaplar, alanı birim karelerle ölçeriz.",
          anlatim: [
            {t:"baslik", m:"Çevre"},
            {t:"p", m:"Bir şeklin etrafını bir kez dolaştığında yürüdüğün yol o şeklin **çevresidir**. Çevreyi bulmak için bütün kenar uzunluklarını toplarız."},
            {t:"resim", r:{tur:"sekil", ad:"dikdortgen"}, alt:"Dikdörtgenin çevresi = kısa kenar + uzun kenar + kısa kenar + uzun kenar"},
            {t:"liste", m:["**Karenin çevresi** = bir kenar × 4","**Dikdörtgenin çevresi** = (kısa kenar + uzun kenar) × 2"]},
            {t:"ornek", m:"Kenarları 8 cm ve 5 cm olan dikdörtgenin çevresi: 8 + 5 = 13, 13 × 2 = **26 cm**."},
            {t:"baslik", m:"Alan"},
            {t:"p", m:"Bir şeklin kapladığı yüzeyin büyüklüğüne **alan** denir. Alanı, şeklin içine sığan **birim kareleri** sayarak ölçeriz."},
            {t:"resim", r:{tur:"emoji", m:"🟩🟩🟩🟩\n🟩🟩🟩🟩\n🟩🟩🟩🟩"}, alt:"Her sırada 4 birim kare, 3 sıra var: 4 × 3 = 12 birim kare."},
            {t:"ornek", m:"Kareleri tek tek saymak yerine çarpabiliriz. Dikdörtgenin alanı = kısa kenar × uzun kenar. Kenarı 5 birim olan karenin alanı 5 × 5 = **25 birim kare**."},
            {t:"ipucu", m:"Çevre bir **uzunluktur** (çit, şerit, çerçeve). Alan bir **yüzeydir** (halı, boya, karo). Çevreleri aynı olan şekillerin alanları farklı olabilir!"}
          ],
          sorular: [
            {s:"Bir kenarı 6 cm olan karenin çevresi kaç cm’dir?", sec:["12 cm","36 cm","24 cm","18 cm"], d:2, a:"Karenin çevresi: 6 × 4 = 24 cm.", r:{tur:"sekil", ad:"kare"}},
            {s:"Kenar uzunlukları 8 cm ve 5 cm olan dikdörtgenin çevresi kaç cm’dir?", sec:["26 cm","13 cm","40 cm","21 cm"], d:0, a:"(8 + 5) × 2 = 26 cm.", r:{tur:"sekil", ad:"dikdortgen"}},
            {s:"Bir şeklin çevresi nasıl bulunur?", sec:["En uzun kenarı ölçülerek","Bütün kenar uzunlukları toplanarak","Köşeleri sayılarak","İçindeki kareler sayılarak"], d:1, a:"Çevre, bütün kenar uzunluklarının toplamıdır."},
            {s:"Çevresi 36 cm olan karenin bir kenarı kaç cm’dir?", sec:["6 cm","12 cm","18 cm","9 cm"], d:3, a:"36 ÷ 4 = 9 cm."},
            {s:"Şekildeki dikdörtgen birim karelerden oluşuyor. Dikdörtgenin alanı kaç birim karedir?", sec:["7","12","14","16"], d:1, a:"Her sırada 4 kare ve 3 sıra var: 4 × 3 = 12 birim kare.", r:{tur:"emoji", m:"🟩🟩🟩🟩\n🟩🟩🟩🟩\n🟩🟩🟩🟩"}},
            {s:"Bir kenarı 5 birim olan karenin alanı kaç birim karedir?", sec:["25","20","10","15"], d:0, a:"5 × 5 = 25 birim kare."},
            {s:"Kenar uzunlukları 6 cm, 8 cm ve 11 cm olan üçgenin çevresi kaç cm’dir?", sec:["14 cm","19 cm","25 cm","48 cm"], d:2, a:"6 + 8 + 11 = 25 cm."},
            {s:"Çevresi 30 cm olan bir dikdörtgenin uzun kenarı 10 cm’dir. Kısa kenarı kaç cm’dir?", sec:["20 cm","10 cm","3 cm","5 cm"], d:3, a:"İki uzun kenar: 20 cm. Kalan 30 − 20 = 10 cm iki kısa kenardır. 10 ÷ 2 = 5 cm."},
            {s:"Aşağıdaki işlerden hangisinde ALAN hesaplanır?", sec:["Odanın zeminine halı döşemek","Bahçenin etrafına çit çekmek","Resme çerçeve takmak","Masa örtüsünün kenarına dantel dikmek"], d:0, a:"Halı bir yüzeyi kaplar, bu yüzden alan hesaplanır. Diğerlerinde çevre hesaplanır."},
            {s:"Kısa kenarı 6 birim, uzun kenarı 7 birim olan dikdörtgenin alanı kaç birim karedir?", sec:["13","26","42","36"], d:2, a:"6 × 7 = 42 birim kare."},
            {s:"Kenarları 40 cm ve 30 cm olan dikdörtgen şeklindeki bir resmin çevresine şerit yapıştırılacak. Kaç cm şerit gerekir?", sec:["70 cm","140 cm","1 200 cm","110 cm"], d:1, a:"(40 + 30) × 2 = 140 cm.", r:{tur:"emoji", m:"🖼️ 40 cm × 30 cm"}},
            {s:"Aşağıdaki dikdörtgenlerin hepsinin çevresi 16 birimdir. Hangisinin alanı en büyüktür?", sec:["Kenarları 4 ve 4 birim olan","Kenarları 5 ve 3 birim olan","Kenarları 6 ve 2 birim olan","Kenarları 7 ve 1 birim olan"], d:0, a:"Alanlar: 4 × 4 = 16, 5 × 3 = 15, 6 × 2 = 12, 7 × 1 = 7. En büyük alan karenindir.", zor:true},
            {s:"Kenarları 25 m ve 15 m olan dikdörtgen şeklindeki bir bahçenin etrafı 3 sıra telle çevrilecek. Kaç metre tel gerekir?", sec:["80 m","120 m","375 m","240 m"], d:3, a:"Çevre: (25 + 15) × 2 = 80 m. 3 sıra: 80 × 3 = 240 m.", zor:true},
            {s:"Çevresi 32 cm olan kare şeklindeki bir tel açılıyor. Aynı telin tamamıyla uzun kenarı 10 cm olan bir dikdörtgen yapılıyor. Dikdörtgenin kısa kenarı kaç cm olur?", sec:["8 cm","6 cm","12 cm","22 cm"], d:1, a:"Tel 32 cm’dir. İki uzun kenar 20 cm eder. Kalan 12 cm iki kısa kenardır: 12 ÷ 2 = 6 cm.", zor:true},
            {s:"Kenarları 6 birim ve 4 birim olan dikdörtgen şeklindeki bir zemin, 1 birim karelik karolarla kaplanacak. Bir karo 150 TL olduğuna göre karolar için kaç TL ödenir?", sec:["3 000 TL","1 500 TL","3 600 TL","2 400 TL"], d:2, a:"Alan: 6 × 4 = 24 birim kare, yani 24 karo. 24 × 150 = 3 600 TL.", zor:true}
          ]
        },
        {
          id: "4mat-15",
          ad: "Zaman Ölçme",
          simge: "⏰",
          ozet: "Saat, dakika, saniye, gün, hafta, ay ve yıl arasındaki ilişkileri kullanarak problem çözeriz.",
          anlatim: [
            {t:"p", m:"Zamanı ölçmek için saat ve takvim kullanırız. Kısa süreleri saniye ve dakikayla, uzun süreleri gün, hafta, ay ve yılla ölçeriz."},
            {t:"tablo", bas:["Zaman ölçüsü","Eşiti"], sat:[["1 dakika","60 saniye"],["1 saat","60 dakika"],["1 gün","24 saat"],["1 hafta","7 gün"],["1 yıl","12 ay = 365 gün (yaklaşık 52 hafta)"]]},
            {t:"resim", r:{tur:"saat", saat:4, dakika:30}, alt:"Saat 4.30 (dört buçuk). Yelkovan 6’nın üzerinde."},
            {t:"baslik", m:"Dönüştürme"},
            {t:"ornek", m:"150 dakika kaç saat kaç dakikadır? 60 + 60 = 120 dakika 2 saat eder. 150 − 120 = 30. Cevap: **2 saat 30 dakika**."},
            {t:"ornek", m:"2 dakika 15 saniye kaç saniyedir? 2 × 60 = 120. 120 + 15 = **135 saniye**."},
            {t:"baslik", m:"Süre hesaplama"},
            {t:"p", m:"Film 14.20’de başladı ve 1 saat 50 dakika sürdü. Önce saati ekle: 15.20. Sonra dakikayı ekle: 15.20’ye 40 dakika eklersen 16.00 olur, kalan 10 dakikayı da eklersen **16.10**."},
            {t:"resim", r:{tur:"saat", saat:9, dakika:45}, alt:"Saat 9.45 (ona çeyrek var). 15 dakika sonra saat 10.00 olur."},
            {t:"ipucu", m:"Dakikalar 60’ı geçince 1 saat eder. 45 dakika + 30 dakika = 75 dakika = 1 saat 15 dakika."}
          ],
          sorular: [
            {s:"1 saat kaç dakikadır?", sec:["60","100","24","30"], d:0, a:"1 saat = 60 dakika."},
            {s:"1 dakika kaç saniyedir?", sec:["10","100","60","30"], d:2, a:"1 dakika = 60 saniye."},
            {s:"Saat kaçı gösteriyor?", sec:["6.20","4.30","5.30","6.04"], d:1, a:"Akrep 4 ile 5 arasında, yelkovan 6’nın üzerinde: saat 4.30.", r:{tur:"saat", saat:4, dakika:30}},
            {s:"3 saat kaç dakikadır?", sec:["63","300","120","180"], d:3, a:"3 × 60 = 180 dakika."},
            {s:"150 dakika kaç saat kaç dakikadır?", sec:["1 saat 50 dakika","2 saat 30 dakika","2 saat 50 dakika","3 saat"], d:1, a:"120 dakika 2 saattir. Kalan 30 dakika: 2 saat 30 dakika."},
            {s:"1 yıl kaç aydır?", sec:["12","10","52","24"], d:0, a:"1 yıl 12 aydır."},
            {s:"2 dakika 15 saniye kaç saniyedir?", sec:["215","75","135","120"], d:2, a:"2 × 60 = 120. 120 + 15 = 135 saniye."},
            {s:"Saat şekildeki gibidir. Kaç dakika sonra saat tam 10.00 olur?", sec:["45","30","10","15"], d:3, a:"Saat 9.45’tir. 10.00 olmasına 15 dakika vardır.", r:{tur:"saat", saat:9, dakika:45}},
            {s:"14.20’de başlayan bir film 1 saat 50 dakika sürdü. Film saat kaçta bitmiştir?", sec:["16.10","15.70","16.00","15.50"], d:0, a:"14.20 + 1 saat = 15.20. 15.20 + 50 dakika = 16.10."},
            {s:"3 hafta kaç gündür?", sec:["15","30","21","24"], d:2, a:"3 × 7 = 21 gün."},
            {s:"08.45’te başlayıp 12.15’te biten bir yolculuk ne kadar sürmüştür?", sec:["4 saat 30 dakika","3 saat 30 dakika","3 saat","4 saat"], d:1, a:"08.45’ten 11.45’e 3 saat, 11.45’ten 12.15’e 30 dakika: 3 saat 30 dakika."},
            {s:"2 yıl kaç aydır?", sec:["14","20","104","24"], d:3, a:"2 × 12 = 24 ay."},
            {s:"Bir otobüs 09.15’te yola çıktı. Yolculuk 2 saat 50 dakika sürdü. Ayrıca yolda 20 dakika mola verildi. Otobüs saat kaçta varmıştır?", sec:["12.05","11.85","12.25","12.45"], d:2, a:"Toplam süre: 2 saat 50 dakika + 20 dakika = 3 saat 10 dakika. 09.15 + 3 saat 10 dakika = 12.25.", zor:true},
            {s:"İpek her gün 25 dakika kitap okuyor. İpek bir haftada toplam ne kadar kitap okur?", sec:["2 saat 55 dakika","1 saat 75 dakika","3 saat 15 dakika","2 saat 25 dakika"], d:0, a:"7 × 25 = 175 dakika. 120 dakika 2 saattir, kalan 55 dakika: 2 saat 55 dakika.", zor:true},
            {s:"Bir okulda ilk ders şekildeki saatte başlıyor. Her ders 40 dakika, her teneffüs 10 dakikadır. 3. ders saat kaçta biter?", sec:["11.00","11.20","11.30","10.50"], d:1, a:"1. ders 09.00–09.40, 2. ders 09.50–10.30, 3. ders 10.40–11.20. 3. ders 11.20’de biter.", zor:true, r:{tur:"saat", saat:9, dakika:0}}
          ]
        },
        {
          id: "4mat-16",
          ad: "Tartma",
          simge: "⚖️",
          ozet: "Ton, kilogram, gram ve miligramı tanır, birbirine dönüştürür ve problem çözeriz.",
          anlatim: [
            {t:"p", m:"Bir nesnenin ne kadar ağır olduğunu **tartarak** buluruz. Marketteki terazi, eczanedeki hassas terazi, kamyonların tartıldığı kantar... Hepsi tartma aracıdır."},
            {t:"tablo", bas:["Birim","Kısaltması","Ne tartarız?"], sat:[["Miligram","mg","İlaçların içindeki maddeler"],["Gram","g","Baharat, bir dilim peynir"],["Kilogram","kg","Meyve, sebze, insan"],["Ton","t","Kamyon yükü, fil, balina"]]},
            {t:"resim", r:{tur:"emoji", m:"💊 mg   🧀 g   🍉 kg   🐘 t"}, alt:"Hafif nesneler küçük birimle, ağır nesneler büyük birimle tartılır."},
            {t:"baslik", m:"Birimler arası ilişkiler"},
            {t:"liste", m:["1 g = 1000 mg","1 kg = 1000 g","1 t = 1000 kg","Yarım kg = 500 g, çeyrek kg = 250 g"]},
            {t:"ornek", m:"3 kg 250 g kaç gramdır? 3 kg = 3 000 g. 3 000 + 250 = **3 250 g**."},
            {t:"ornek", m:"2 500 g kaç kg kaç g’dır? 2 000 g = 2 kg. Geriye 500 g kalır: **2 kg 500 g**."},
            {t:"resim", r:{tur:"emoji", m:"⚖️ 🍎🍎🍎🍎 = 1 kg"}, alt:"Her biri 250 g olan 4 elma 1 kilogram eder."},
            {t:"ipucu", m:"Tartma birimlerinde her adım **1000**’dir. Büyükten küçüğe giderken 1000 ile çarp, küçükten büyüğe giderken 1000’e böl."}
          ],
          sorular: [
            {s:"1 kilogram kaç gramdır?", sec:["10 g","100 g","500 g","1000 g"], d:3, a:"1 kg = 1000 g."},
            {s:"1 ton kaç kilogramdır?", sec:["100 kg","1000 kg","10 kg","10 000 kg"], d:1, a:"1 t = 1000 kg."},
            {s:"1 gram kaç miligramdır?", sec:["1000 mg","100 mg","10 mg","60 mg"], d:0, a:"1 g = 1000 mg."},
            {s:"Bir filin kütlesini söylemek için en uygun birim hangisidir?", sec:["Gram","Miligram","Ton","Litre"], d:2, a:"Çok ağır varlıklar ton ile ifade edilir.", r:{tur:"emoji", m:"🐘"}},
            {s:"3 kg 250 g kaç gramdır?", sec:["325 g","3 250 g","3 025 g","550 g"], d:1, a:"3 kg = 3 000 g. 3 000 + 250 = 3 250 g."},
            {s:"5 000 kg kaç tondur?", sec:["5 t","50 t","500 t","5 000 t"], d:0, a:"1000 kg 1 tondur. 5 000 ÷ 1000 = 5 t."},
            {s:"2 500 g kaç kg kaç g’dır?", sec:["25 kg","2 kg 50 g","20 kg 500 g","2 kg 500 g"], d:3, a:"2 000 g = 2 kg, geriye 500 g kalır."},
            {s:"Bir ilaç tabletinin içindeki madde miktarı hangi birimle ifade edilir?", sec:["Ton","Kilogram","Miligram","Metre"], d:2, a:"Çok küçük kütleler miligram ile ölçülür.", r:{tur:"emoji", m:"💊"}},
            {s:"Yarım kilogram kaç gramdır?", sec:["500 g","250 g","50 g","750 g"], d:0, a:"1 kg = 1000 g. Yarısı 500 g’dır."},
            {s:"4 g kaç miligramdır?", sec:["400 mg","4 000 mg","40 mg","1 004 mg"], d:1, a:"4 × 1000 = 4 000 mg."},
            {s:"250 g’lık kaç paket çay 1 kg eder?", sec:["2","3","5","4"], d:3, a:"4 × 250 = 1000 g = 1 kg."},
            {s:"2 t 300 kg kaç kilogramdır?", sec:["230 kg","2 030 kg","2 300 kg","5 000 kg"], d:2, a:"2 t = 2 000 kg. 2 000 + 300 = 2 300 kg."},
            {s:"Bir kamyon en çok 3 ton yük taşıyabiliyor. Kamyona her biri 40 kg olan 60 çuval un yüklendi. Kamyona aynı çuvallardan en çok kaç tane daha yüklenebilir?", sec:["10","15","20","600"], d:1, a:"Yüklenen: 60 × 40 = 2 400 kg. Kalan: 3 000 − 2 400 = 600 kg. 600 ÷ 40 = 15 çuval.", zor:true},
            {s:"Ayşe Teyze her biri 750 g reçel alan 6 kavanozu tam dolduruyor. Ayşe Teyze toplam kaç kg kaç g reçel yapmıştır?", sec:["4 kg 500 g","4 kg 200 g","45 kg","5 kg 400 g"], d:0, a:"6 × 750 = 4 500 g = 4 kg 500 g.", zor:true, r:{tur:"emoji", m:"🍓 🫙🫙🫙🫙🫙🫙"}},
            {s:"Eşit kollu terazinin bir kefesinde 1 karpuz var. Diğer kefesine 2 kavun ve 500 g’lık bir ağırlık konunca terazi dengeye geliyor. Bir kavun 1 kg 750 g olduğuna göre karpuz kaç kilogramdır?", sec:["2 kg 250 g","3 kg 500 g","3 kg","4 kg"], d:3, a:"2 kavun: 1 750 + 1 750 = 3 500 g. 3 500 + 500 = 4 000 g = 4 kg.", zor:true, r:{tur:"emoji", m:"🍉 ⚖️ 🍈🍈 ➕ 500 g"}}
          ]
        },
        {
          id: "4mat-17",
          ad: "Sıvı Ölçme",
          simge: "🥛",
          ozet: "Litre ve mililitreyi tanır, birbirine dönüştürür ve sıvılarla ilgili problem çözeriz.",
          anlatim: [
            {t:"p", m:"Su, süt, meyve suyu, benzin... Sıvıların miktarını **litre** ve **mililitre** ile ölçeriz."},
            {t:"resim", r:{tur:"emoji", m:"🥄 5 mL   🥛 200 mL   🧴 1 L   🪣 10 L"}, alt:"Az miktardaki sıvılar mililitre, çok miktardaki sıvılar litre ile ölçülür."},
            {t:"baslik", m:"Litre ve mililitre"},
            {t:"liste", m:["1 litre (L) = 1000 mililitre (mL)","Yarım litre = 500 mL","Çeyrek litre = 250 mL"]},
            {t:"ornek", m:"2 L 400 mL kaç mL’dir? 2 L = 2 000 mL. 2 000 + 400 = **2 400 mL**."},
            {t:"ornek", m:"4 500 mL kaç L kaç mL’dir? 4 000 mL = 4 L. Geriye 500 mL kalır: **4 L 500 mL**."},
            {t:"resim", r:{tur:"emoji", m:"🥛🥛🥛🥛 = 1 L"}, alt:"250 mL’lik 4 bardak süt 1 litre eder."},
            {t:"p", m:"Toplama ve çıkarma yaparken önce bütün miktarları **aynı birime** çevir. 1 L 200 mL + 800 mL = 1 200 mL + 800 mL = 2 000 mL = 2 L."},
            {t:"ipucu", m:"Şişelerin, kutuların üzerinde kaç mL ya da kaç L sıvı aldığı yazar. Bir dahaki sefere süt kutusuna bak!"}
          ],
          sorular: [
            {s:"1 litre kaç mililitredir?", sec:["10 mL","100 mL","1000 mL","500 mL"], d:2, a:"1 L = 1000 mL."},
            {s:"Yarım litre kaç mililitredir?", sec:["500 mL","250 mL","50 mL","750 mL"], d:0, a:"1000 mL’nin yarısı 500 mL’dir."},
            {s:"3 L kaç mililitredir?", sec:["300 mL","3 000 mL","30 mL","1 003 mL"], d:1, a:"3 × 1000 = 3 000 mL."},
            {s:"2 L 400 mL kaç mililitredir?", sec:["240 mL","2 004 mL","600 mL","2 400 mL"], d:3, a:"2 L = 2 000 mL. 2 000 + 400 = 2 400 mL."},
            {s:"4 500 mL kaç L kaç mL’dir?", sec:["4 L 500 mL","45 L","4 L 50 mL","40 L 500 mL"], d:0, a:"4 000 mL = 4 L, geriye 500 mL kalır."},
            {s:"Bir kaşık şurubun miktarını ölçmek için en uygun birim hangisidir?", sec:["Litre","Mililitre","Kilogram","Metre"], d:1, a:"Az miktardaki sıvılar mililitre ile ölçülür.", r:{tur:"emoji", m:"🥄"}},
            {s:"1 litre süt, 250 mL’lik kaç bardağı doldurur?", sec:["2","3","4","5"], d:2, a:"1000 ÷ 250 = 4 bardak.", r:{tur:"emoji", m:"🧴 1 L ➡️ 🥛 250 mL"}},
            {s:"Çeyrek litre kaç mililitredir?", sec:["100 mL","400 mL","500 mL","250 mL"], d:3, a:"1000 ÷ 4 = 250 mL."},
            {s:"1 L 200 mL + 800 mL işleminin sonucu kaçtır?", sec:["1 L 800 mL","2 L","9 L 200 mL","2 L 200 mL"], d:1, a:"1 200 mL + 800 mL = 2 000 mL = 2 L."},
            {s:"Aşağıdaki kaplardan hangisi 1 litreden fazla sıvı alır?", sec:["Kova","Çay bardağı","Çorba kaşığı","Damlalık"], d:0, a:"Kova yaklaşık 10 litre sıvı alır. Diğerleri 1 litreden çok azdır."},
            {s:"5 L − 1 L 750 mL işleminin sonucu kaçtır?", sec:["4 L 250 mL","3 L 750 mL","3 L 250 mL","4 L 750 mL"], d:2, a:"5 000 mL − 1 750 mL = 3 250 mL = 3 L 250 mL."},
            {s:"Ozan her gün 200 mL süt içiyor. Ozan 5 günde kaç litre süt içer?", sec:["10 L","5 L","2 L","1 L"], d:3, a:"5 × 200 = 1000 mL = 1 L.", r:{tur:"emoji", m:"🥛 200 mL ✖️ 5 gün"}},
            {s:"Bir ailenin 19 litrelik dolu bir damacanası var. Aile günde 200 mL’lik 9 bardak su içiyor. 5 gün sonra damacanada kaç litre su kalır?", sec:["9 L","10 L","17 L 200 mL","1 L"], d:1, a:"Günde: 9 × 200 = 1 800 mL. 5 günde: 1 800 × 5 = 9 000 mL = 9 L. Kalan: 19 − 9 = 10 L.", zor:true},
            {s:"Elif limonata yapmak için 1 L 500 mL suya 350 mL limon suyu ve 150 mL şurup karıştırdı. Elif bu limonatayla 250 mL’lik kaç bardağı tam doldurabilir?", sec:["8","6","7","10"], d:0, a:"1 500 + 350 + 150 = 2 000 mL. 2 000 ÷ 250 = 8 bardak.", zor:true, r:{tur:"emoji", m:"🍋 ➕ 💧 ➕ 🍯 ➡️ 🥤"}},
            {s:"Bozuk bir musluk dakikada 40 mL su damlatıyor. Bu musluktan 1 saatte kaç L kaç mL su boşa akar?", sec:["2 L 40 mL","4 L","2 L 400 mL","24 L"], d:2, a:"1 saat = 60 dakika. 60 × 40 = 2 400 mL = 2 L 400 mL.", zor:true}
          ]
        }
      ]
    },
    {
      ad: "Veri İşleme",
      konular: [
        {
          id: "4mat-18",
          ad: "Veri Toplama ve Sütun Grafiği",
          simge: "📊",
          ozet: "Araştırma sorusu sorar, veri toplar, tablo ve sütun grafiği oluşturur, grafikleri yorumlarız.",
          anlatim: [
            {t:"p", m:"Sınıfınızda en çok hangi meyve seviliyor? Tahmin etmek yerine araştırabiliriz! Bunun için önce bir **araştırma sorusu** sorar, sonra **veri** toplarız."},
            {t:"baslik", m:"Veri toplama adımları"},
            {t:"liste", m:["**Soru sor:** “Sınıfımızdaki öğrenciler en çok hangi meyveyi seviyor?”","**Veri topla:** Anket yap, gözlem yap ya da arkadaşlarınla görüş.","**Düzenle:** Cevapları çetele ve sıklık tablosuna yaz.","**Göster:** Sütun grafiği çiz.","**Yorumla:** Grafiğe bakarak sonuç çıkar."]},
            {t:"tablo", bas:["Meyve","Çetele","Sıklık"], sat:[["Elma","卌 lll","8"],["Muz","卌 卌 ll","12"],["Çilek","卌 卌","10"],["Portakal","卌 l","6"]]},
            {t:"p", m:"Çetele tablosunda her cevap için bir çizgi çekilir. Her beşinci çizgi öncekilerin üzerine çapraz çekilir, böylece **beşer beşer** saymak kolaylaşır."},
            {t:"resim", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}, alt:"Sütun grafiğinde sütun ne kadar uzunsa o veri o kadar çoktur."},
            {t:"ornek", m:"Grafiğe göre en çok sevilen meyve **muz** (12 kişi), en az sevilen **portakal** (6 kişi). Ankete katılan kişi sayısı: 8 + 12 + 10 + 6 = **36**."},
            {t:"resim", r:{tur:"emoji", m:"❓ ➡️ 📝 ➡️ 📋 ➡️ 📊 ➡️ 💡"}, alt:"Soru sor, veri topla, düzenle, grafikle göster, yorumla."},
            {t:"ipucu", m:"Grafiği okurken önce **başlığa**, sonra sütunların altındaki **adlara** ve yandaki **sayılara** bak."}
          ],
          sorular: [
            {s:"Grafiğe göre en çok sevilen meyve hangisidir?", sec:["Elma","Muz","Çilek","Portakal"], d:1, a:"En uzun sütun muzundur: 12 kişi.", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}},
            {s:"Grafiğe göre en az sevilen meyve hangisidir?", sec:["Elma","Muz","Çilek","Portakal"], d:3, a:"En kısa sütun portakalındır: 6 kişi.", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}},
            {s:"Grafiğe göre ankete toplam kaç kişi katılmıştır?", sec:["36","30","26","40"], d:0, a:"8 + 12 + 10 + 6 = 36 kişi.", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}},
            {s:"Grafiğe göre muzu sevenler, portakalı sevenlerden kaç kişi fazladır?", sec:["2","4","6","18"], d:2, a:"12 − 6 = 6 kişi.", r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}},
            {s:"Bir çetele tablosunda 2 tane beşli demet ve 3 tane tek çizgi vardır. Bu çetele hangi sayıyı gösterir?", sec:["5","13","23","10"], d:1, a:"2 × 5 = 10, 10 + 3 = 13."},
            {s:"Aşağıdakilerden hangisi veri toplayarak cevaplanabilecek bir araştırma sorusudur?", sec:["Sınıfımızdaki öğrenciler en çok hangi sporu seviyor?","5 ile 7’nin toplamı kaçtır?","Bir haftada kaç gün vardır?","Karenin kaç kenarı vardır?"], d:0, a:"Bu sorunun cevabı kişiden kişiye değişir, bulmak için sınıftan veri toplamak gerekir."},
            {s:"Sütun grafiğinde bir sütunun yüksekliği neyi gösterir?", sec:["Grafiğin başlığını","Grafiği çizen kişiyi","Sütunun rengini","O veriden kaç tane olduğunu"], d:3, a:"Sütunun yüksekliği o verinin sayısını (sıklığını) gösterir."},
            {s:"Grafik Zeynep’in dört ayda okuduğu kitap sayılarını gösteriyor. Zeynep hangi iki ayda toplam 12 kitap okumuştur?", sec:["Eylül ve Ekim","Eylül ve Aralık","Ekim ve Kasım","Kasım ve Aralık"], d:2, a:"Ekim 7, Kasım 5: 7 + 5 = 12 kitap.", r:{tur:"grafik", baslik:"Okunan Kitap Sayısı", veri:[["Eylül",4],["Ekim",7],["Kasım",5],["Aralık",9]]}},
            {s:"Grafiğe göre Zeynep Aralık ayında Eylül ayından kaç kitap fazla okumuştur?", sec:["5","4","13","2"], d:0, a:"9 − 4 = 5 kitap.", r:{tur:"grafik", baslik:"Okunan Kitap Sayısı", veri:[["Eylül",4],["Ekim",7],["Kasım",5],["Aralık",9]]}},
            {s:"Aşağıdakilerden hangisi bir veri toplama yolu DEĞİLDİR?", sec:["Anket yapmak","Gözlem yapmak","Görüşme yapmak","Sonuçları kafadan uydurmak"], d:3, a:"Veri gerçek bilgilere dayanmalıdır. Anket, gözlem ve görüşme veri toplama yollarıdır."},
            {s:"Grafik bir ayda görülen hava durumlarını gösteriyor. Bu ayda güneşli OLMAYAN kaç gün vardır?", sec:["12","18","30","15"], d:1, a:"Yağmurlu 8, bulutlu 7, karlı 3: 8 + 7 + 3 = 18 gün.", r:{tur:"grafik", baslik:"Bir Ayın Hava Durumu (gün)", veri:[["Güneşli",12],["Yağmurlu",8],["Bulutlu",7],["Karlı",3]]}},
            {s:"Bir sıklık tablosunda şu veriler var: Kedi 6, Köpek 9, Kuş 4, Balık 5. Bu tablonun sütun grafiği çizilirse en uzun sütun hangisine ait olur?", sec:["Kedi","Kuş","Köpek","Balık"], d:2, a:"En büyük sayı 9’dur, en uzun sütun köpeğe ait olur."},
            {s:"Grafik bir okul kantininde beş günde satılan tost sayılarını gösteriyor. Bir tost 20 TL olduğuna göre kantin bu beş günde tost satışından kaç TL kazanmıştır?", sec:["4 800 TL","240 TL","4 000 TL","5 200 TL"], d:0, a:"40 + 55 + 35 + 60 + 50 = 240 tost. 240 × 20 = 4 800 TL.", zor:true, r:{tur:"grafik", baslik:"Satılan Tost Sayısı", veri:[["Pzt",40],["Salı",55],["Çarş",35],["Perş",60],["Cuma",50]]}},
            {s:"Sevilen meyveler grafiğine göre aşağıdaki yorumlardan hangisi doğrudur?", sec:["Çileği sevenler muzu sevenlerden fazladır.","Elmayı sevenler portakalı sevenlerin 2 katıdır.","Ankete 40 kişi katılmıştır.","Elma ve portakalı sevenlerin toplamı, muzu sevenlerden 2 fazladır."], d:3, a:"Elma + portakal: 8 + 6 = 14. Muz: 12. 14 − 12 = 2 fazladır. Diğer yorumlar grafiğe uymaz.", zor:true, r:{tur:"grafik", baslik:"Sevilen Meyveler", veri:[["Elma",8],["Muz",12],["Çilek",10],["Portakal",6]]}},
            {s:"Bir okulda 70 öğrenci dört kulüpten birine katılıyor. Grafikte üç kulübün öğrenci sayısı görülüyor, Spor kulübünün sütunu ise henüz çizilmemiş. Spor kulübünde kaç öğrenci vardır?", sec:["18","22","24","48"], d:1, a:"14 + 18 + 16 = 48. 70 − 48 = 22 öğrenci Spor kulübündedir.", zor:true, r:{tur:"grafik", baslik:"Kulüplere Katılan Öğrenciler", veri:[["Satranç",14],["Resim",18],["Müzik",16]]}}
          ]
        }
      ]
    }
  ]
});
