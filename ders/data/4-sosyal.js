DERS_EKLE({
  sinif: 4,
  ders: "sosyal",
  uniteler: [
    {
      ad: "Birey ve Toplum",
      konular: [
        {
          id: "4sos-01",
          ad: "Kimlik Belgemiz",
          simge: "🪪",
          ozet: "Kimlik kartımızda hangi bilgilerin yazdığını ve resmî belgelerin ne işe yaradığını öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Sınıfta adın okununca ‘Buradayım!’ dersin. Peki bir hastanede, havaalanında ya da bankada kim olduğunu nasıl kanıtlarsın? İşte bunun için **kimlik belgemiz** vardır. Kimlik belgesi, kim olduğumuzu gösteren resmî bir belgedir."},
            {t:"resim", r:{tur:"emoji", m:"🧒 🪪 👧"}, alt:"Her vatandaşın kendine ait bir T.C. kimlik kartı vardır."},
            {t:"baslik", m:"Kimlik kartımızda neler yazar?"},
            {t:"liste", m:["**T.C. kimlik numarası:** 11 hanelidir ve herkesin numarası farklıdır.", "**Ad ve soyad**", "**Doğum tarihi** ve **doğum yeri**", "**Anne adı** ve **baba adı**", "**Cinsiyet**", "**Kartın seri numarası** ve **son geçerlilik tarihi**", "**Nüfusa kayıtlı olduğumuz il ve ilçe**"]},
            {t:"p", m:"Kimlik kartımızı **nüfus müdürlüğü** verir. Kartımız kaybolursa ya da süresi dolarsa ailemizle birlikte nüfus müdürlüğüne gider, yenisini çıkarırız."},
            {t:"baslik", m:"Başka hangi belgelerimiz var?"},
            {t:"tablo", bas:["Belge","Ne işe yarar?"], sat:[["T.C. kimlik kartı","Kim olduğumuzu her yerde kanıtlar."],["Öğrenci kimlik kartı","Hangi okulun öğrencisi olduğumuzu gösterir."],["Pasaport","Başka ülkelere giderken kullanılır."],["Kütüphane kartı","Kütüphaneden kitap ödünç almamızı sağlar."],["Sürücü belgesi (ehliyet)","Yetişkinlerin araç kullanabildiğini gösterir."]]},
            {t:"resim", r:{tur:"emoji", m:"🏢 ➡️ 🪪"}, alt:"Kimlik kartı nüfus müdürlüğünden alınır."},
            {t:"ornek", m:"Ece’nin kimliğinde doğum tarihi **14.06.2017** yazıyor. Bu bilgi sayesinde Ece’nin 2026 yılının haziran ayında 9 yaşını doldurduğunu anlarız. Kimlikteki bilgiler bizi tanıtır."},
            {t:"ipucu", m:"T.C. kimlik numaran sana özeldir. Tanımadığın kişilerle ve güvenmediğin internet siteleriyle **asla paylaşma**. Emin olamadığında büyüklerine danış."}
          ],
          sorular: [
            {s:"Kim olduğumuzu kanıtlayan ve üzerinde T.C. kimlik numaramızın yazdığı resmî belge hangisidir?", sec:["Karne","T.C. kimlik kartı","Davetiye","Ders programı"], d:1, a:"Kim olduğumuzu gösteren resmî belge T.C. kimlik kartıdır."},
            {s:"T.C. kimlik numarası kaç hanelidir?", sec:["9","10","12","11"], d:3, a:"T.C. kimlik numarası 11 haneli bir sayıdır."},
            {s:"Resme göre kimlik kartımızı hangi kurumdan alırız?", sec:["Nüfus müdürlüğü","Postane","Hastane","İtfaiye"], d:0, a:"Kimlik kartlarını nüfus müdürlükleri verir.", r:{tur:"emoji", m:"🏢 ➡️ 🪪"}},
            {s:"Aşağıdakilerden hangisi kimlik kartımızda yer almaz?", sec:["Doğum tarihi","Anne adı","En sevdiğimiz renk","Soyadı"], d:2, a:"Kimlikte resmî bilgiler bulunur; sevdiğimiz renk gibi kişisel zevkler yazmaz."},
            {s:"Başka bir ülkeye giderken yanımıza almamız gereken belge hangisidir?", sec:["Öğrenci kimlik kartı","Kütüphane kartı","Pasaport","Karne"], d:2, a:"Yurt dışına çıkarken pasaport kullanılır."},
            {s:"Aşağıdaki bilgilerden hangisi iki farklı kişide aynı olamaz?", sec:["T.C. kimlik numarası","Ad","Doğum yeri","Baba adı"], d:0, a:"Adlar ve doğum yerleri aynı olabilir ama T.C. kimlik numarası herkeste farklıdır."},
            {s:"Ali kimlik kartını kaybettiğini fark etti. Ali ne yapmalıdır?", sec:["Kimseye söylememeli","Arkadaşının kimliğini kullanmalı","Kâğıda kendi kimliğini çizmeli","Ailesiyle nüfus müdürlüğüne başvurup yenisini çıkarmalı"], d:3, a:"Kaybolan kimlik için aileyle birlikte nüfus müdürlüğüne başvurulur.", r:{tur:"emoji", m:"🪪 ❓ 😟"}},
            {s:"Öğrenci kimlik kartında bulunup T.C. kimlik kartında bulunmayan bilgi hangisidir?", sec:["Ad","Okul adı ve okul numarası","Soyad","Doğum tarihi"], d:1, a:"Okul adı ve okul numarası yalnızca öğrenci kimlik kartında yazar."},
            {s:"Bora internette yeni bir oyun sitesine üye olmak istiyor. Site, Bora’dan T.C. kimlik numarasını yazmasını istiyor. Bora’nın en doğru davranışı hangisidir?", sec:["Numarayı yazmadan önce büyüklerine danışmalı, güvenmediği siteyle paylaşmamalı","Numarayı hemen yazıp oyuna başlamalı","Arkadaşının kimlik numarasını yazmalı","Numarayı sitenin yorum bölümüne yazmalı"], d:0, a:"Kimlik numarası kişiseldir; güvenilmeyen sitelerle paylaşılmaz, büyüklere danışılır.", zor:true},
            {s:"Üç arkadaşın kimlik bilgileri şöyle: Elif – doğum tarihi 12.03.2016, doğum yeri İzmir. Can – doğum tarihi 05.11.2016, doğum yeri Ankara. Derin – doğum tarihi 12.03.2017, doğum yeri İzmir. Buna göre hangisi doğrudur?", sec:["Elif ile Derin aynı yıl doğmuştur.","Yaşı en büyük olan Can’dır.","Üçü de aynı şehirde doğmuştur.","Elif ile Derin’in doğum yeri aynıdır."], d:3, a:"Elif ve Derin İzmir’de doğmuştur. Elif 2016, Derin 2017 doğumludur; en büyük olan Elif’tir.", zor:true},
            {s:"Selin yaz tatilinde önce mahalle kütüphanesinden kitap ödünç alacak, sonra ailesiyle Almanya’daki halasını ziyarete gidecek. Selin’in sırasıyla hangi belgelere ihtiyacı vardır?", sec:["Pasaport – Kütüphane kartı","Kütüphane kartı – Pasaport","Karne – Pasaport","Kütüphane kartı – Karne"], d:1, a:"Kitap ödünç almak için kütüphane kartı, yurt dışına çıkmak için pasaport gerekir.", zor:true, r:{tur:"emoji", m:"📚 ➡️ ✈️"}},
            {s:"Kimlik kartının üzerindeki son geçerlilik tarihi dolduğunda ne yapılır?", sec:["Kart kullanılmaya devam edilir","Tarih kalemle düzeltilir","Kart yenilenir","Kart başkasına verilir"], d:2, a:"Süresi dolan kimlik kartı nüfus müdürlüğünde yenilenir."}
          ]
        },
        {
          id: "4sos-02",
          ad: "Kronoloji: Yaşamımdaki Olaylar",
          simge: "⏳",
          ozet: "Yaşamımızdaki olayları oluş sırasına göre dizmeyi ve zaman şeridi kullanmayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Doğdun, yürümeyi öğrendin, okula başladın, okuma yazma öğrendin... Bunların hepsi belli bir sırayla oldu. Olayları **oluş sırasına göre** dizmeye **kronoloji** denir."},
            {t:"resim", r:{tur:"emoji", m:"👶 ➡️ 🚶 ➡️ 🎒 ➡️ 📖"}, alt:"Önce doğarız, sonra yürürüz, sonra okula başlar ve okumayı öğreniriz."},
            {t:"baslik", m:"Zaman şeridi nedir?"},
            {t:"p", m:"**Zaman şeridi**, olayları tarih sırasına göre bir çizgi üzerinde gösteren şemadır. Soldan sağa doğru gidildikçe zaman ilerler. En eski olay başta, en yeni olay sonda yer alır."},
            {t:"ornek", m:"Deniz’in yaşam öyküsü: **2017**’de doğdu. **2018**’de ilk adımını attı. **2020**’de kardeşi doğdu. **2023**’te ilkokula başladı. **2026**’da 4. sınıfa geçti. Deniz okula başladığında 2023 − 2017 = **6** yaşındaydı."},
            {t:"resim", r:{tur:"dogru", bas:2017, son:2026, adim:1, isaret:[2017,2020,2023,2026]}, alt:"Deniz’in zaman şeridi: doğum, kardeşinin doğumu, okula başlama ve 4. sınıf."},
            {t:"baslik", m:"Sıralama sözcükleri"},
            {t:"liste", m:["**Önce**, **ilk olarak**: Başta olan olayı anlatır.", "**Sonra**, **daha sonra**, **ardından**: Arkadan gelen olayları anlatır.", "**En sonunda**, **son olarak**: En son olan olayı anlatır."]},
            {t:"ipucu", m:"Kaç yıl geçtiğini bulmak için büyük yıldan küçük yılı çıkar. Örnek: 2026 − 2020 = 6 yıl."}
          ],
          sorular: [
            {s:"Olayları oluş sırasına göre dizmeye ne denir?", sec:["Kroki","Bütçe","Kronoloji","Pusula"], d:2, a:"Olayların oluş sırasına göre dizilmesine kronoloji denir."},
            {s:"Aşağıdaki olaylardan hangisi yaşamımızda en önce gerçekleşir?", sec:["Doğmak","Yürümeyi öğrenmek","Okula başlamak","Okuma yazma öğrenmek"], d:0, a:"Yaşamımızdaki ilk olay doğmamızdır."},
            {s:"Zaman şeridinde Ece’nin doğduğu yıl ile ilkokula başladığı yıl işaretlenmiştir. Ece okula başladığında kaç yaşındaydı?", sec:["4","5","7","6"], d:3, a:"İşaretli yıllar 2017 ve 2023’tür. 2023 − 2017 = 6.", r:{tur:"dogru", bas:2017, son:2026, adim:1, isaret:[2017,2023]}},
            {s:"Zaman şeridi ne işe yarar?", sec:["Yönümüzü bulmaya","Olayları tarih sırasıyla göstermeye","Sıcaklığı ölçmeye","Para biriktirmeye"], d:1, a:"Zaman şeridi olayları tarih sırasına göre gösterir."},
            {s:"‘Önce, sonra, daha sonra, en sonunda’ sözcükleri neyi belirtir?", sec:["Olayların geçtiği yeri","Olayların oluş sırasını","Olaylardaki kişi sayısını","Olayların yönünü"], d:1, a:"Bu sözcükler olayların hangi sırayla olduğunu anlatır."},
            {s:"Resimdeki sıraya göre en son gerçekleşen olay hangisidir?", sec:["Bebek olmak","Yürümeye başlamak","Okula başlamak","Bisiklet sürmeyi öğrenmek"], d:3, a:"Sıranın en sonunda bisiklet vardır; en son olay bisiklet sürmeyi öğrenmektir.", r:{tur:"emoji", m:"👶 ➡️ 🚶 ➡️ 🎒 ➡️ 🚲"}},
            {s:"Mert 2017 yılında doğmuştur. Mert 2026 yılındaki doğum gününde kaç yaşını doldurur?", sec:["9","8","10","7"], d:0, a:"2026 − 2017 = 9."},
            {s:"Aşağıdakilerden hangisi kronolojik sıralamaya örnektir?", sec:["Oyuncakları renklerine göre ayırmak","Kitapları boylarına göre dizmek","Fotoğrafları çekildikleri tarihe göre dizmek","Kalemleri kalınlığına göre dizmek"], d:2, a:"Tarihe göre dizmek, zamana göre yani kronolojik sıralamadır."},
            {s:"Zeynep anlatıyor: ‘Yüzmeyi ilkokul 2. sınıfta öğrendim. İlk dişim anaokuluna giderken düştü. Kardeşim ise ben anaokuluna başlamadan bir yıl önce doğdu.’ Bu olayların kronolojik sırası hangisidir?", sec:["Yüzmeyi öğrenmesi – Dişinin düşmesi – Kardeşinin doğması","Dişinin düşmesi – Kardeşinin doğması – Yüzmeyi öğrenmesi","Kardeşinin doğması – Yüzmeyi öğrenmesi – Dişinin düşmesi","Kardeşinin doğması – Dişinin düşmesi – Yüzmeyi öğrenmesi"], d:3, a:"Kardeşi anaokulundan önce doğdu, dişi anaokulunda düştü, yüzmeyi 2. sınıfta öğrendi.", zor:true},
            {s:"Aras’ın not defterinde şunlar yazıyor: 2019 – Bisiklet sürmeyi öğrendim. 2017 – Doğdum. 2023 – İlkokula başladım. 2021 – Kardeşim doğdu. Aras’ın ilkokula başlamasından hemen önceki olay hangisidir?", sec:["Kardeşinin doğması","Bisiklet sürmeyi öğrenmesi","Kendi doğumu","4. sınıfa geçmesi"], d:0, a:"Sıra: 2017, 2019, 2021, 2023. 2023’ten hemen önceki olay 2021’de kardeşinin doğmasıdır.", zor:true},
            {s:"Zaman şeridinde iki olay işaretlenmiştir. İlki Defne’nin ailesiyle İzmir’e taşındığı, ikincisi İzmir’den Ankara’ya taşındığı yıldır. Defne İzmir’de kaç yıl yaşamıştır?", sec:["2","3","4","6"], d:2, a:"İşaretli yıllar 2020 ve 2024’tür. 2024 − 2020 = 4 yıl.", zor:true, r:{tur:"dogru", bas:2018, son:2026, adim:1, isaret:[2020,2024]}},
            {s:"Bir günde yediğimiz öğünlerin doğru sırası hangisidir?", sec:["Akşam yemeği – Kahvaltı – Öğle yemeği","Kahvaltı – Öğle yemeği – Akşam yemeği","Öğle yemeği – Kahvaltı – Akşam yemeği","Kahvaltı – Akşam yemeği – Öğle yemeği"], d:1, a:"Sabah kahvaltı, öğlen öğle yemeği, akşam da akşam yemeği yenir."}
          ]
        },
        {
          id: "4sos-03",
          ad: "İlgi, İstek ve Yeteneklerimiz",
          simge: "🌟",
          ozet: "Kendimizi tanıyor, herkesin farklı olduğunu ve bu farklılıklara saygı duymayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Sınıfına bir bak: Biri çok güzel resim yapar, biri çok hızlı koşar, bir başkası bilmeceleri hemen çözer. Hepimiz birbirimizden farklıyız ve bu çok güzel bir şey!"},
            {t:"resim", r:{tur:"emoji", m:"🎨 ⚽ 🎻 ♟️ 📚"}, alt:"Herkesin sevdiği ve iyi yaptığı şeyler farklıdır."},
            {t:"baslik", m:"Üç önemli sözcük"},
            {t:"tablo", bas:["Sözcük","Anlamı","Örnek"], sat:[["İlgi","Bir şeye merak duymak, onunla uğraşmayı sevmek","Uzay belgesellerini merakla izlemek"],["Yetenek","Bir işi kolayca ve başarıyla yapabilme gücü","Duyduğu şarkıyı hemen doğru söyleyebilmek"],["İstek","Yapmayı ya da olmayı arzu ettiğimiz şey","Büyüyünce pilot olmayı istemek"]]},
            {t:"p", m:"Yetenek tek başına yetmez. Yeteneğimizi geliştirmek için **düzenli çalışmamız** gerekir. İlgi duyduğumuz alanlarda çalışmak ise bize hem mutluluk hem başarı getirir."},
            {t:"baslik", m:"Bireysel farklılıklara saygı"},
            {t:"liste", m:["İnsanların boyu, saç rengi, sesi gibi **fiziksel özellikleri** farklıdır.", "İnsanların sevdiği oyunlar, yemekler, dersler yani **zevkleri** farklıdır.", "Bazı arkadaşlarımız gözlük, işitme cihazı ya da tekerlekli sandalye kullanabilir.", "Farklılıklarla **alay etmek yanlıştır**; saygı göstermek hepimizin görevidir."]},
            {t:"resim", r:{tur:"emoji", m:"🧒 🤝 👧 🤝 🧑‍🦽"}, alt:"Farklılıklarımızla birlikte güzeliz."},
            {t:"ipucu", m:"Kendine şunu sor: ‘Neyi yaparken zamanın nasıl geçtiğini anlamıyorum?’ Cevabın, ilgi alanın hakkında sana ipucu verir."}
          ],
          sorular: [
            {s:"Bir işi kolayca ve başarıyla yapabilme gücüne ne denir?", sec:["İlgi","Yetenek","İhtiyaç","Görev"], d:1, a:"Bir işi kolay ve başarılı yapabilme gücü yetenektir."},
            {s:"Aşağıdakilerden hangisi bir ‘ilgi’ örneğidir?", sec:["Boyunun uzun olması","Gözlerinin kahverengi olması","Dokuz yaşında olması","Uzay belgesellerini merakla izlemesi"], d:3, a:"Bir konuya merak duymak ilgidir. Diğerleri fiziksel özellik ya da yaştır."},
            {s:"Ada resim yapmayı çok seviyor ve çok güzel çiziyor. Ada için en uygun okul kulübü hangisidir?", sec:["Resim kulübü","Satranç kulübü","Futbol kulübü","Koro"], d:0, a:"Ada’nın ilgisi ve yeteneği resim alanındadır.", r:{tur:"emoji", m:"👧 🎨 🖌️"}},
            {s:"Aşağıdakilerden hangisi bireysel farklılıklara saygılı bir davranıştır?", sec:["Yavaş koşan arkadaşına gülmek","Kendisi gibi düşünmeyenle konuşmamak","Arkadaşının farklı zevklerini doğal karşılamak","Gözlük takan arkadaşına lakap takmak"], d:2, a:"Herkesin zevki farklı olabilir; bunu doğal karşılamak saygıdır."},
            {s:"İnsanların ilgi ve yetenekleri için hangisi söylenebilir?", sec:["Herkeste aynıdır.","Yalnızca yetişkinlerde bulunur.","Kişiden kişiye değişebilir.","Hiç geliştirilemez."], d:2, a:"İlgi ve yetenekler kişiden kişiye değişir."},
            {s:"Keman çalmaya yeteneği olan Duru, bu yeteneğini geliştirmek için ne yapmalıdır?", sec:["Düzenli çalışmalı ve pratik yapmalı","Kemanı dolaba kaldırmalı","Yalnızca canı isteyince yılda bir kez çalmalı","Yeteneğinin kendiliğinden gelişmesini beklemeli"], d:0, a:"Yetenek düzenli çalışmayla gelişir."},
            {s:"Dört arkadaştan biri keman çalmayı, biri futbolu, biri satrancı, biri kitap okumayı seviyor. Bu durum neyi gösterir?", sec:["Bu arkadaşların anlaşamadığını","Yalnızca birinin haklı olduğunu","Hepsinin aynı işi yapması gerektiğini","İnsanların ilgi alanlarının farklı olabileceğini"], d:3, a:"Herkesin ilgi alanı farklı olabilir; bu doğaldır.", r:{tur:"emoji", m:"🎻 ⚽ ♟️ 📚"}},
            {s:"Efe, bazı çocukların gözlük takan bir arkadaşlarıyla alay ettiğini gördü. Efe ne yapmalıdır?", sec:["O da alay edenlere katılmalı","Bunun yanlış olduğunu söylemeli ve arkadaşına destek olmalı","Görmezden gelip oyununa devam etmeli","Arkadaşına gözlüğünü çıkarmasını söylemeli"], d:1, a:"Alay etmek yanlıştır; Efe arkadaşına destek olmalıdır."},
            {s:"‘Kerem sayılarla uğraşmayı çok seviyor. Zor problemleri arkadaşlarından daha hızlı çözüyor. Büyüyünce mühendis olmayı hayal ediyor.’ Bu üç cümle sırasıyla neyi anlatır?", sec:["İlgi – Yetenek – İstek","Yetenek – İstek – İlgi","İstek – İlgi – Yetenek","İlgi – İstek – Yetenek"], d:0, a:"Sevmek ilgidir, hızlı çözmek yetenektir, mühendis olmayı hayal etmek istektir.", zor:true},
            {s:"Öğrencilerin özellikleri şöyle: Asya şarkı söylemeyi sever, ritim tutmada çok iyidir. Bora koşmayı sever, top sürmede çok iyidir. Nil hikâye okumayı sever, yazı yazmada çok iyidir. Okul gazetesine yazar olarak seçilmesi en uygun öğrenci hangisidir?", sec:["Asya","Bora","Asya ile Bora","Nil"], d:3, a:"Gazete yazarlığı yazı yazmayı gerektirir; bu alanda ilgisi ve yeteneği olan Nil’dir.", zor:true},
            {s:"Grafik 4-A sınıfındaki öğrencilerin seçtiği kulüpleri gösteriyor. Grafiğe göre hangi yorum yapılabilir?", sec:["Sınıftaki herkes sporu seçmiştir.","Sınıftaki öğrencilerin ilgi alanları birbirinden farklıdır.","En çok seçilen kulüp müziktir.","Satranç kulübünü seçen öğrenci yoktur."], d:1, a:"Öğrenciler dört farklı kulübe dağılmıştır; ilgi alanları farklıdır. En çok seçilen spor kulübüdür.", zor:true, r:{tur:"grafik", baslik:"4-A Kulüp Seçimleri", veri:[["Spor",9],["Müzik",6],["Resim",8],["Satranç",5]]}},
            {s:"Sınıfa tekerlekli sandalye kullanan yeni bir arkadaş geldi. Sınıfın en doğru davranışı hangisidir?", sec:["Onu oyunlara hiç çağırmamak","Sürekli ona acıdıklarını söylemek","Oyunları onun da katılabileceği şekilde planlamak","Onunla yalnızca öğretmen varken konuşmak"], d:2, a:"Herkesin katılabileceği oyunlar planlamak, farklılıklara saygının göstergesidir."}
          ]
        }
      ]
    },
    {
      ad: "Kültür ve Miras",
      konular: [
        {
          id: "4sos-04",
          ad: "Aile Tarihim ve Sözlü Tarih",
          simge: "👵",
          ozet: "Aile büyüklerimizle konuşarak ve eski eşyaları inceleyerek ailemizin geçmişini araştırıyoruz.",
          anlatim: [
            {t:"p", m:"Deden çocukken hangi oyunları oynardı? Büyükannen okula nasıl giderdi? Bu soruların cevabı kitaplarda yazmaz. Cevapları öğrenmenin en güzel yolu, onlara sormaktır!"},
            {t:"baslik", m:"Sözlü tarih nedir?"},
            {t:"p", m:"Geçmişteki olayları, o günleri yaşamış kişilerle **konuşarak** öğrenmeye **sözlü tarih** denir. Aile büyüklerimiz, ailemizin tarihini anlatan canlı kaynaklardır."},
            {t:"resim", r:{tur:"emoji", m:"👵 💬 🧒 📝"}, alt:"Büyüklerimizi dinlerken not almak, anlatılanları unutmamamızı sağlar."},
            {t:"baslik", m:"Sözlü tarih görüşmesi nasıl yapılır?"},
            {t:"liste", m:["**1.** Konuyu ve görüşeceğin kişiyi belirle.", "**2.** Soracağın soruları önceden hazırla.", "**3.** Görüşme için uygun bir zaman iste.", "**4.** Sözünü kesmeden dinle, not al; izin verirse sesini kaydet.", "**5.** Teşekkür et, notlarını düzenle ve paylaş."]},
            {t:"baslik", m:"Aile tarihimizin diğer kaynakları"},
            {t:"tablo", bas:["Kaynak","Bize ne anlatır?"], sat:[["Eski fotoğraflar","O günlerin giysilerini, evlerini, sokaklarını"],["Mektuplar, günlükler","Büyüklerimizin duygu ve düşüncelerini"],["Eski eşyalar (cezve, radyo, madalya)","O dönemde neler kullanıldığını"],["Soy ağacı","Aile bireylerini ve akrabalık bağlarını"]]},
            {t:"resim", r:{tur:"emoji", m:"👴👵 ➡️ 👨👩 ➡️ 🧒👧"}, alt:"Soy ağacı: Büyükanne ve büyükbabadan torunlara uzanan aile şeması."},
            {t:"ipucu", m:"Evdeki eski bir fotoğrafı al ve büyüklerine sor: ‘Bu fotoğraf nerede, ne zaman çekildi? Kimler var?’ İşte ilk sözlü tarih çalışman!"}
          ],
          sorular: [
            {s:"Geçmişteki olayları, o günleri yaşamış kişilerle görüşerek öğrenme yöntemine ne denir?", sec:["Kroki","Bütçe","Sözlü tarih","Hava tahmini"], d:2, a:"Yaşayan kişilerle konuşarak geçmişi öğrenmeye sözlü tarih denir."},
            {s:"Aile tarihimizi araştırırken öncelikle kimlerden bilgi alırız?", sec:["Aile büyüklerimizden","Mahalleye yeni taşınan komşudan","Kırtasiyeciden","Yeni tanıştığımız bir arkadaştan"], d:0, a:"Ailemizin geçmişini en iyi aile büyüklerimiz bilir."},
            {s:"Resimdeki gibi aile bireylerini ve aralarındaki akrabalık bağını gösteren şemaya ne denir?", sec:["Kroki","Zaman çizelgesi","Harita","Soy ağacı"], d:3, a:"Aile bireylerini kuşak kuşak gösteren şema soy ağacıdır.", r:{tur:"emoji", m:"👴👵 ➡️ 👨👩 ➡️ 🧒👧"}},
            {s:"Aşağıdakilerden hangisi aile tarihimiz hakkında bilgi veren bir kaynak olamaz?", sec:["Eski aile fotoğrafları","Yeni alınmış boş bir defter","Dedemizin anlattığı anılar","Büyükannemizden kalan mektuplar"], d:1, a:"Boş bir defter geçmişe ait bilgi taşımaz."},
            {s:"Sözlü tarih görüşmesine gitmeden önce ne yapmalıyız?", sec:["Hiç hazırlık yapmadan gitmeliyiz","Soracağımız soruları hazırlamalıyız","Görüşeceğimiz kişiye haber vermemeliyiz","Cevapları kendimiz yazmalıyız"], d:1, a:"Görüşmenin verimli olması için sorular önceden hazırlanır."},
            {s:"Eski bir aile fotoğrafına bakarak aşağıdakilerden hangisi hakkında fikir edinebiliriz?", sec:["Gelecek yılın hava durumu","Fotoğraftakilerin en sevdiği yemek","Bugünkü ekmek fiyatı","O dönemin giyim tarzı"], d:3, a:"Fotoğrafta o günlerde giyilen kıyafetler görülür.", r:{tur:"emoji", m:"📷 🖼️ 👒"}},
            {s:"Görüşme sırasında hangisini yapmak doğrudur?", sec:["Konuşanı sözünü kesmeden dinlemek ve not almak","Sürekli telefonla oynamak","Anlatılanlara gülmek","Cevabı beklemeden yeni soru sormak"], d:0, a:"Saygıyla dinlemek ve not almak doğru davranıştır."},
            {s:"Annemizin ya da babamızın babasına ne denir?", sec:["Amca","Dayı","Dede","Kuzen"], d:2, a:"Anne ya da babamızın babası dedemizdir."},
            {s:"Elif’in babaannesi şöyle anlattı: ‘Ben çocukken köyümüzde elektrik yoktu. Akşamları gaz lambası yakardık. Suyu da çeşmeden testilerle taşırdık.’ Elif bu anlatılanlardan hangi sonuca ulaşır?", sec:["Babaannesi köyü hiç sevmemiştir.","Eskiden su ve aydınlatma hiç kullanılmazdı.","Günümüzde köylerde kimse yaşamamaktadır.","Geçmişte günlük yaşam bugünkünden farklıydı."], d:3, a:"Anlatılanlar, aydınlanma ve su ihtiyacının eskiden farklı yollarla karşılandığını gösterir.", zor:true},
            {s:"Sözlü tarih çalışması yapan Onur’un işleri karışık yazılmıştır: (1) Notları düzenleyip sınıfta sunmak. (2) Soracağı soruları hazırlamak. (3) Konuyu ve görüşeceği kişiyi belirlemek. (4) Görüşmeyi yapıp not almak. Doğru sıra hangisidir?", sec:["3 – 2 – 4 – 1","2 – 4 – 3 – 1","1 – 2 – 3 – 4","4 – 3 – 2 – 1"], d:0, a:"Önce konu ve kişi belirlenir, sonra sorular hazırlanır, görüşme yapılır, en son sunulur.", zor:true},
            {s:"Mert, evdeki eski sandıkta dedesine ait bir madalya, sararmış mektuplar ve bakır bir cezve buldu. Bu nesnelerin ortak özelliği nedir?", sec:["Hepsinin çok pahalı olması","Hepsinin oyuncak olması","Ailenin geçmişi hakkında bilgi vermeleri","Hepsinin yeni üretilmiş olması"], d:2, a:"Eski eşyalar ailenin geçmişine ışık tutan kaynaklardır.", zor:true, r:{tur:"emoji", m:"🎖️ ✉️ ☕"}},
            {s:"Aile tarihimizi öğrenmek bize ne kazandırır?", sec:["Daha hızlı koşmamızı sağlar.","Geçmişimizi tanırız, ailemizle bağımız güçlenir.","Hava durumunu tahmin etmemizi sağlar.","Yönümüzü bulmamızı sağlar."], d:1, a:"Aile tarihini öğrenmek geçmişimizi tanımamızı ve aile bağlarımızın güçlenmesini sağlar."}
          ]
        },
        {
          id: "4sos-05",
          ad: "Millî Kültürümüz ve Geleneksel Çocuk Oyunları",
          simge: "🪁",
          ozet: "Bizi biz yapan kültür ögelerini ve kuşaktan kuşağa aktarılan çocuk oyunlarını tanıyoruz.",
          anlatim: [
            {t:"p", m:"Bayram sabahı büyüklerin elini öpmek, misafire çay ikram etmek, düğünde halay çekmek... Bunlar bize atalarımızdan kalan güzelliklerdir. Bir milletin dili, gelenekleri, sanatı ve yaşayış biçiminin tümüne **kültür** denir."},
            {t:"baslik", m:"Millî kültürümüzün ögeleri"},
            {t:"liste", m:["**Dilimiz:** Türkçe", "**Bayrağımız** ve **İstiklal Marşımız**", "**Millî bayramlarımız:** 23 Nisan, 19 Mayıs, 30 Ağustos, 29 Ekim", "**Dinî bayramlarımız:** Ramazan Bayramı, Kurban Bayramı", "**Halk oyunlarımız**, türkülerimiz, masallarımız", "**El sanatlarımız:** halı, kilim, çini, ebru, bakırcılık", "**Yemeklerimiz** ve **misafirperverliğimiz**", "**Karagöz ile Hacivat**, Nasreddin Hoca fıkraları"]},
            {t:"resim", r:{tur:"emoji", m:"🇹🇷 🥁 💃 🫖 🧶"}, alt:"Bayrağımız, müziğimiz, oyunlarımız, ikramlarımız ve el sanatlarımız kültürümüzün parçalarıdır."},
            {t:"tablo", bas:["Halk oyunu","Özdeşleştiği yöre"], sat:[["Zeybek","Ege Bölgesi"],["Horon","Karadeniz Bölgesi"],["Halay","Doğu, Güneydoğu ve İç Anadolu"],["Bar","Erzurum ve çevresi"],["Kaşık oyunu","Konya ve Akdeniz çevresi"]]},
            {t:"baslik", m:"Geleneksel çocuk oyunları"},
            {t:"p", m:"Deden de, annen de, sen de aynı oyunu oynamış olabilirsiniz! **Körebe, saklambaç, seksek, beştaş, birdirbir, mendil kapmaca, yakan top, ip atlama, topaç çevirme** kuşaktan kuşağa aktarılan oyunlarımızdır."},
            {t:"resim", r:{tur:"emoji", m:"🙈 🏃 🤾 🪁"}, alt:"Körebe, kovalamaca, yakan top ve uçurtma: Sokakların neşesi!"},
            {t:"ornek", m:"**Beştaş nasıl oynanır?** Beş küçük taş yere atılır. Bir taş havaya fırlatılır; o havadayken yerdeki taşlardan biri alınır ve düşen taş yakalanır. Sıra ile iki, üç, dört taş toplanır. Taşı düşüren sırasını arkadaşına verir."},
            {t:"ipucu", m:"Geleneksel oyunlar için pahalı oyuncak gerekmez: Bir tebeşir, birkaç taş, bir mendil ve arkadaşların yeter!"}
          ],
          sorular: [
            {s:"Aşağıdakilerden hangisi millî kültürümüzün bir ögesidir?", sec:["Akıllı telefon","Halk oyunlarımız","Bilgisayar oyunları","Tablet"], d:1, a:"Halk oyunları, atalarımızdan kalan kültür ögelerimizdendir."},
            {s:"Aşağıdakilerden hangisi geleneksel çocuk oyunu değildir?", sec:["Körebe","Seksek","Beştaş","Tablette araba yarışı"], d:3, a:"Tablet oyunları yenidir; körebe, seksek ve beştaş geleneksel oyunlardır."},
            {s:"Gözleri bağlı ebenin, sesleri dinleyerek arkadaşlarını yakalamaya çalıştığı oyun hangisidir?", sec:["Körebe","Seksek","İp atlama","Beştaş"], d:0, a:"Ebenin gözlerinin bağlandığı oyun körebedir.", r:{tur:"emoji", m:"🙈 🏃 🏃"}},
            {s:"Horon, hangi bölgemizle özdeşleşmiş bir halk oyunudur?", sec:["Ege Bölgesi","Akdeniz Bölgesi","Karadeniz Bölgesi","Güneydoğu Anadolu Bölgesi"], d:2, a:"Horon, Karadeniz Bölgesi’nin halk oyunudur."},
            {s:"Geleneksel gölge oyunumuzun iki ünlü kahramanı kimlerdir?", sec:["Nasreddin Hoca ile Keloğlan","Dede Korkut ile Köroğlu","Karagöz ile Hacivat","Keloğlan ile Köroğlu"], d:2, a:"Gölge oyunumuzun kahramanları Karagöz ile Hacivat’tır."},
            {s:"Geleneksel çocuk oyunlarının ortak özelliği hangisidir?", sec:["Kuşaktan kuşağa aktarılarak günümüze ulaşmaları","Hepsinin pahalı oyuncaklarla oynanması","Yalnızca tek kişiyle oynanmaları","Yeni icat edilmiş olmaları"], d:0, a:"Bu oyunlar büyüklerden çocuklara aktarılarak günümüze gelmiştir."},
            {s:"Aşağıdakilerden hangisi millî bayramlarımızdan biridir?", sec:["Ramazan Bayramı","Kurban Bayramı","Yılbaşı","29 Ekim Cumhuriyet Bayramı"], d:3, a:"29 Ekim Cumhuriyet Bayramı millî bayramdır. Ramazan ve Kurban bayramları dinî bayramlardır.", r:{tur:"emoji", m:"🇹🇷 🎉"}},
            {s:"Zeybek, hangi bölgemizle özdeşleşmiş bir halk oyunudur?", sec:["Karadeniz Bölgesi","Ege Bölgesi","Doğu Anadolu Bölgesi","Güneydoğu Anadolu Bölgesi"], d:1, a:"Zeybek, Ege Bölgesi’nin halk oyunudur."},
            {s:"Dede: ‘Biz çocukken sokakta beştaş, birdirbir oynardık. Oyuncaklarımızı kendimiz yapardık.’ Torunu Ali: ‘Ben de arkadaşlarımla saklambaç oynuyorum ama tablette de oyun oynuyorum.’ Bu konuşmadan hangi sonuç çıkarılır?", sec:["Zamanla bazı oyunlar değişirken bazıları sürmektedir.","Geçmişte çocuklar hiç oyun oynamazdı.","Bugün geleneksel oyunları kimse bilmiyor.","Dede ile torun aynı oyuncaklarla büyümüştür."], d:0, a:"Saklambaç gibi oyunlar sürerken tablet oyunları gibi yeni oyunlar da ortaya çıkmıştır.", zor:true},
            {s:"Oyun bilgileri şöyle: Beştaş – 5 küçük taş – en az 2 oyuncu. Mendil kapmaca – 1 mendil – iki takım. İp atlama – 1 ip – en az 1 oyuncu. Seksek – tebeşir ve 1 taş – en az 1 oyuncu. Yanında yalnızca bir tebeşir ile bir taş olan ve tek başına oynamak isteyen Duru hangi oyunu oynayabilir?", sec:["Beştaş","Mendil kapmaca","İp atlama","Seksek"], d:3, a:"Tebeşir ve bir taşla, tek kişiyle oynanabilen oyun seksektir.", zor:true},
            {s:"‘Çini, halı dokuma ve bakır işlemeciliği yüzyıllardır ustalardan çıraklara öğretilerek yaşatılmıştır.’ Bu el sanatlarının gelecekte de yaşaması için en çok ne gereklidir?", sec:["Eski ürünlerin saklanıp kimseye gösterilmemesi","Yeni kuşakların bu sanatları öğrenmesi ve onlara değer vermesi","Bu sanatların yalnızca kitaplarda kalması","Ustaların bildiklerini kimseye öğretmemesi"], d:1, a:"El sanatları, yeni kuşaklar öğrenip sahip çıktıkça yaşar.", zor:true, r:{tur:"emoji", m:"🧶 🏺 🎨"}},
            {s:"Aşağıdakilerden hangisi misafirperverliğimize örnektir?", sec:["Kapıyı çalan misafire açmamak","Misafir gelince odasına kapanmak","Eve gelen konuğu güler yüzle karşılayıp ikramda bulunmak","Misafirin ne zaman gideceğini sormak"], d:2, a:"Konuğu güler yüzle karşılamak ve ikram etmek misafirperverliktir."}
          ]
        },
        {
          id: "4sos-06",
          ad: "Millî Mücadele ve Kahramanları",
          simge: "🇹🇷",
          ozet: "Milletimizin Mustafa Kemal Atatürk önderliğinde bağımsızlığını nasıl kazandığını öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Osmanlı Devleti, Birinci Dünya Savaşı’ndan yenilmiş sayılarak çıktı ve **30 Ekim 1918**’de Mondros Ateşkes Antlaşması’nı imzaladı. Ardından yurdumuzun birçok yeri işgal edildi. **15 Mayıs 1919**’da İzmir’in işgal edilmesi milletimizi derinden üzdü. Ama milletimiz bağımsızlığından vazgeçmedi."},
            {t:"p", m:"**Mustafa Kemal Paşa, 19 Mayıs 1919’da Samsun’a çıktı** ve Millî Mücadele’yi başlattı. Amasya’da bir genelge yayımladı; Erzurum ve Sivas’ta kongreler topladı. **23 Nisan 1920’de Ankara’da Türkiye Büyük Millet Meclisi (TBMM)** açıldı. Artık kararları milletin temsilcileri alıyordu."},
            {t:"resim", r:{tur:"dogru", bas:1919, son:1923, adim:1, isaret:[1919,1920,1922,1923]}, alt:"1919 Samsun’a çıkış, 1920 TBMM’nin açılışı, 1922 Büyük Taarruz, 1923 Cumhuriyet’in ilanı."},
            {t:"baslik", m:"Cepheler"},
            {t:"tablo", bas:["Cephe","Kime karşı?","Önemli bilgi"], sat:[["Doğu Cephesi","Ermeniler","Komutan Kâzım Karabekir Paşa. Zaferle sonuçlandı."],["Güney Cephesi","Fransızlar","Halk, Kuvâ-yi Millîye birlikleriyle direndi. Antep ‘Gazi’, Maraş ‘Kahraman’, Urfa ‘Şanlı’ unvanını aldı."],["Batı Cephesi","Yunanlılar","Birinci ve İkinci İnönü, Sakarya, Büyük Taarruz zaferleri kazanıldı."]]},
            {t:"p", m:"**Sakarya Meydan Muharebesi** (1921) kazanılınca TBMM, Mustafa Kemal Paşa’ya **Gazi** unvanını ve **Mareşal** rütbesini verdi. **26 Ağustos 1922**’de **Büyük Taarruz** başladı, **30 Ağustos 1922**’de büyük zafer kazanıldı. **9 Eylül 1922**’de İzmir kurtarıldı."},
            {t:"baslik", m:"Millî Mücadele kahramanları"},
            {t:"liste", m:["**Mustafa Kemal Atatürk:** Millî Mücadele’nin önderi ve Başkomutanı.", "**İsmet Paşa (İnönü):** Batı Cephesi komutanı, İnönü zaferlerinin komutanı.", "**Kâzım Karabekir Paşa:** Doğu Cephesi komutanı.", "**Şerife Bacı:** Kastamonu’da kağnısıyla cepheye cephane taşırken şehit oldu.", "**Sütçü İmam:** Maraş’ta işgale karşı direnişin simgesi oldu.", "**Şahin Bey:** Antep savunmasının kahramanı.", "**Hasan Tahsin:** İzmir’in işgaline karşı ilk kurşunu atan gazeteci."]},
            {t:"resim", r:{tur:"emoji", m:"🇹🇷 🕊️ 🏛️"}, alt:"Bağımsızlık, barış ve Cumhuriyet: Millî Mücadele’nin bize armağanı."},
            {t:"ipucu", m:"Sonuç: **24 Temmuz 1923**’te Lozan Barış Antlaşması ile bağımsızlığımız dünyaca tanındı. **29 Ekim 1923**’te Cumhuriyet ilan edildi ve Mustafa Kemal Atatürk ilk cumhurbaşkanımız oldu."}
          ],
          sorular: [
            {s:"Mustafa Kemal Paşa, Millî Mücadele’yi başlatmak için Samsun’a hangi tarihte çıkmıştır?", sec:["23 Nisan 1920","30 Ağustos 1922","19 Mayıs 1919","29 Ekim 1923"], d:2, a:"Mustafa Kemal Paşa 19 Mayıs 1919’da Samsun’a çıkmıştır."},
            {s:"Türkiye Büyük Millet Meclisi hangi tarihte ve nerede açılmıştır?", sec:["23 Nisan 1920 – Ankara","19 Mayıs 1919 – Samsun","29 Ekim 1923 – İstanbul","4 Eylül 1919 – Sivas"], d:0, a:"TBMM 23 Nisan 1920’de Ankara’da açılmıştır."},
            {s:"Cumhuriyet hangi tarihte ilan edilmiştir?", sec:["23 Nisan 1920","9 Eylül 1922","24 Temmuz 1923","29 Ekim 1923"], d:3, a:"Cumhuriyet 29 Ekim 1923’te ilan edilmiştir.", r:{tur:"emoji", m:"🇹🇷 🏛️ 🎉"}},
            {s:"Millî Mücadele’de Doğu Cephesi’nin komutanı kimdir?", sec:["İsmet Paşa","Kâzım Karabekir Paşa","Şahin Bey","Hasan Tahsin"], d:1, a:"Doğu Cephesi komutanı Kâzım Karabekir Paşa’dır."},
            {s:"Batı Cephesi’nde hangi devletin ordusuna karşı savaşılmıştır?", sec:["Fransa","Yunanistan","Ermenistan","İtalya"], d:1, a:"Batı Cephesi’nde Yunan ordusuna karşı savaşılmıştır."},
            {s:"Mustafa Kemal Paşa’ya ‘Gazi’ unvanı ve ‘Mareşal’ rütbesi hangi zaferden sonra verilmiştir?", sec:["Birinci İnönü Muharebesi","İkinci İnönü Muharebesi","Büyük Taarruz","Sakarya Meydan Muharebesi"], d:3, a:"Bu unvan ve rütbe, 1921’deki Sakarya zaferinden sonra TBMM tarafından verilmiştir.", r:{tur:"emoji", m:"🎖️ ⭐"}},
            {s:"Güney Cephesi’ndeki kahramanca direnişi nedeniyle ‘Gazi’ unvanını alan şehrimiz hangisidir?", sec:["Antep","Maraş","Urfa","Kars"], d:0, a:"Antep ‘Gazi’, Maraş ‘Kahraman’, Urfa ‘Şanlı’ unvanını almıştır."},
            {s:"Yeni Türk devletinin bağımsızlığı hangi antlaşma ile dünyaca tanınmıştır?", sec:["Mondros Ateşkes Antlaşması","Mudanya Ateşkes Antlaşması","Lozan Barış Antlaşması","Gümrü Antlaşması"], d:2, a:"24 Temmuz 1923’te imzalanan Lozan Barış Antlaşması ile bağımsızlığımız dünyaca tanınmıştır."},
            {s:"Şu olaylar veriliyor: (I) TBMM’nin açılması. (II) Mustafa Kemal’in Samsun’a çıkması. (III) Cumhuriyet’in ilanı. (IV) Büyük Taarruz. Bu olayların kronolojik sırası hangisidir?", sec:["I – II – III – IV","II – IV – I – III","I – II – IV – III","II – I – IV – III"], d:3, a:"Samsun’a çıkış 1919, TBMM 1920, Büyük Taarruz 1922, Cumhuriyet 1923.", zor:true},
            {s:"‘Kastamonulu Şerife Bacı, kış ortasında kağnısıyla cepheye cephane taşıdı. Antep’te, Maraş’ta halk işgale karşı sokak sokak direndi. Köylüler ellerindeki yiyeceği ve giyeceği orduyla paylaştı.’ Bu bilgiler Millî Mücadele ile ilgili neyi gösterir?", sec:["Zaferin, kadın erkek bütün milletin katkısıyla kazanıldığını","Savaşın yalnızca tek bir şehirde yapıldığını","Halkın mücadeleye katılmadığını","Mücadelenin yalnızca askerlerle kazanıldığını"], d:0, a:"Kadınlar, köylüler, şehir halkı; herkes mücadeleye katkı vermiştir.", zor:true},
            {s:"Zaman şeridinde dört yıl işaretlenmiştir. Bu yıllara sırasıyla şu olaylar yazılacaktır: Samsun’a çıkış, ?, Büyük Taarruz, Cumhuriyet’in ilanı. Soru işaretinin yerine hangisi yazılmalıdır?", sec:["Lozan Barış Antlaşması","Sakarya Meydan Muharebesi","TBMM’nin açılması","İzmir’in kurtuluşu"], d:2, a:"İkinci işaretli yıl 1920’dir. TBMM 23 Nisan 1920’de açılmıştır.", zor:true, r:{tur:"dogru", bas:1919, son:1923, adim:1, isaret:[1919,1920,1922,1923]}},
            {s:"Büyük Taarruz’un zaferle sonuçlandığı ve her yıl Zafer Bayramı olarak kutladığımız tarih hangisidir?", sec:["19 Mayıs 1919","30 Ağustos 1922","23 Nisan 1920","29 Ekim 1923"], d:1, a:"30 Ağustos 1922 zaferini her yıl Zafer Bayramı olarak kutlarız."}
          ]
        }
      ]
    },
    {
      ad: "İnsanlar, Yerler ve Çevreler",
      konular: [
        {
          id: "4sos-07",
          ad: "Yönler, Konum ve Kroki",
          simge: "🧭",
          ozet: "Yönleri bulmayı, bir yerin konumunu tarif etmeyi ve kroki okumayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Arkadaşına evini tarif ederken ‘Parkın yanında, fırının karşısında’ dersin. Peki ormanda ya da denizde olsaydın? Orada fırın da park da yok! İşte o zaman **yönler** yardımımıza koşar."},
            {t:"baslik", m:"Ana yönler ve ara yönler"},
            {t:"liste", m:["**Ana yönler:** Kuzey, Güney, Doğu, Batı", "**Ara yönler:** Kuzeydoğu, Kuzeybatı, Güneydoğu, Güneybatı", "Haritalarda ve krokilerde genellikle **üst taraf kuzeyi** gösterir."]},
            {t:"resim", r:{tur:"emoji", m:"⬆️ Kuzey   ➡️ Doğu   ⬇️ Güney   ⬅️ Batı"}, alt:"Haritada yukarısı kuzey, aşağısı güney, sağ taraf doğu, sol taraf batıdır."},
            {t:"ornek", m:"**Güneş ile yön bulma:** Güneş **doğudan doğar, batıdan batar**. Sabah yüzünü Güneş’in doğduğu yöne dön. **Önün doğu**, **arkan batı**, **sol kolun kuzey**, **sağ kolun güney** olur."},
            {t:"tablo", bas:["Yöntem","Nasıl yardımcı olur?"], sat:[["Pusula","Renkli ucu her zaman kuzeyi gösterir."],["Kutup Yıldızı","Geceleri kuzey yönünü gösterir."],["Ağaçlardaki yosun","Ağaçların yosunlu yüzü çoğunlukla kuzeye bakar."],["Karınca yuvası","Karıncalar toprağı yuvanın kuzeyine yığar; yuvanın ağzı güneye bakar."]]},
            {t:"resim", r:{tur:"emoji", m:"🧭 🌅 ⭐"}, alt:"Pusula, Güneş ve Kutup Yıldızı yön bulmamıza yardım eder."},
            {t:"baslik", m:"Kroki nedir?"},
            {t:"p", m:"Bir yerin **kuş bakışı** (yukarıdan) görünüşünün, ölçü kullanmadan kabataslak çizilmesine **kroki** denir. Sınıfımızın, okul bahçesinin, mahallemizin krokisini çizebiliriz. Krokide yerleri birbirine göre tarif ederiz: ‘Kütüphane okulun doğusundadır.’"},
            {t:"ipucu", m:"Bir yerin yönünü söylerken hep **neye göre** olduğunu düşün. Park okulun kuzeyindeyse, okul parkın güneyindedir!"}
          ],
          sorular: [
            {s:"Güneş hangi yönden doğar?", sec:["Batı","Doğu","Kuzey","Güney"], d:1, a:"Güneş doğudan doğar, batıdan batar."},
            {s:"Pusulanın renkli ucu her zaman hangi yönü gösterir?", sec:["Doğu","Batı","Güney","Kuzey"], d:3, a:"Pusulanın renkli ucu kuzeyi gösterir."},
            {s:"Ali sabah yüzünü Güneş’in doğduğu yöne dönüp kollarını iki yana açtı. Ali’nin sol kolu hangi yönü gösterir?", sec:["Kuzey","Güney","Batı","Doğu"], d:0, a:"Yüzümüz doğuya dönükken sol kolumuz kuzeyi, sağ kolumuz güneyi gösterir.", r:{tur:"emoji", m:"🌅 🧍"}},
            {s:"Bir yerin kuş bakışı görünüşünün ölçüsüz ve kabataslak çizimine ne denir?", sec:["Zaman şeridi","Pusula","Kroki","Soy ağacı"], d:2, a:"Ölçüsüz, kabataslak kuş bakışı çizime kroki denir."},
            {s:"Kuzey ile doğu arasında kalan ara yön hangisidir?", sec:["Güneybatı","Kuzeybatı","Kuzeydoğu","Güneydoğu"], d:2, a:"Kuzey ile doğunun arasındaki ara yön kuzeydoğudur."},
            {s:"Geceleyin kuzey yönünü bulmamıza hangisi yardım eder?", sec:["Kutup Yıldızı","Ay’ın şekli","Bulutlar","Sokak lambaları"], d:0, a:"Kutup Yıldızı kuzey yönünü gösterir."},
            {s:"Resimdeki araç ne işe yarar?", sec:["Sıcaklığı ölçmeye","Zamanı ölçmeye","Ağırlık ölçmeye","Yön bulmaya"], d:3, a:"Resimdeki araç pusuladır ve yön bulmaya yarar.", r:{tur:"emoji", m:"🧭"}},
            {s:"Yüzümüz kuzeye dönükken arkamız hangi yönü gösterir?", sec:["Doğu","Güney","Batı","Kuzeydoğu"], d:1, a:"Kuzeyin tam tersi güneydir."},
            {s:"Bir mahalle krokisi şöyle anlatılıyor: ‘Okul ortadadır. Okulun kuzeyinde park, güneyinde fırın, doğusunda kütüphane, batısında hastane vardır.’ Parktan çıkıp fırına doğru yürüyen biri hangi yöne gider?", sec:["Güneye","Kuzeye","Doğuya","Batıya"], d:0, a:"Park kuzeyde, fırın güneydedir. Parktan fırına giden kişi güneye yürür.", zor:true},
            {s:"‘Deniz’in evi marketin batısındadır. Market de eczanenin batısındadır.’ Buna göre eczane, Deniz’in evinin hangi yönündedir?", sec:["Kuzeyinde","Batısında","Güneyinde","Doğusunda"], d:3, a:"Batıdan doğuya sıra: Ev – Market – Eczane. Eczane evin doğusundadır.", zor:true},
            {s:"Ece okuldan çıkıp önce 2 sokak kuzeye, sonra 2 sokak doğuya yürüyerek parka varıyor. Park, okulun hangi yönündedir?", sec:["Güneybatısında","Kuzeydoğusunda","Kuzeybatısında","Güneydoğusunda"], d:1, a:"Hem kuzeye hem doğuya gidildiği için park okulun kuzeydoğusundadır.", zor:true, r:{tur:"emoji", m:"🏫 ⬆️ ➡️ 🌳"}},
            {s:"Can akşam Güneş batarken yüzünü Güneş’e döndü. Can’ın sağ kolu hangi yönü gösterir?", sec:["Güney","Doğu","Kuzey","Batı"], d:2, a:"Güneş batıdan batar. Yüzü batıya dönük birinin sağ kolu kuzeyi gösterir."}
          ]
        },
        {
          id: "4sos-08",
          ad: "Doğal ve Beşerî Unsurlar, Yer Şekilleri",
          simge: "⛰️",
          ozet: "Çevremizde doğanın oluşturduğu ve insanların yaptığı unsurları ayırt ediyor, yer şekillerini tanıyoruz.",
          anlatim: [
            {t:"p", m:"Pencereden dışarı bak. Uzakta bir dağ, belki bir dere görürsün. Yakında ise evler, yollar, köprüler var. Bunların bir kısmını doğa, bir kısmını insanlar oluşturdu."},
            {t:"tablo", bas:["Doğal unsurlar","Beşerî unsurlar"], sat:[["Dağ, tepe, ova","Ev, okul, hastane"],["Göl, akarsu, deniz","Köprü, yol, tünel"],["Orman, mağara, şelale","Baraj, fabrika, liman"]]},
            {t:"ipucu", m:"Kendine sor: ‘Bunu insanlar mı yaptı?’ Cevap **evet** ise **beşerî unsur**, **hayır** ise **doğal unsur**."},
            {t:"resim", r:{tur:"emoji", m:"🏔️ 🌲 🏞️   |   🏠 🌉 🏭"}, alt:"Solda doğal unsurlar, sağda beşerî unsurlar."},
            {t:"baslik", m:"Yer şekilleri"},
            {t:"liste", m:["**Dağ:** Çevresine göre çok yüksek, yamaçları eğimli yer.", "**Tepe:** Dağdan daha alçak yükselti.", "**Ova:** Çevresine göre alçakta kalan, tarıma elverişli geniş düzlük.", "**Plato (yayla):** Çevresine göre yüksekte kalan, akarsularla derin yarılmış düzlük.", "**Vadi:** Akarsuların açtığı, uzun çukurluk.", "**Ada:** Dört tarafı sularla çevrili kara parçası.", "**Yarımada:** Üç tarafı sularla çevrili kara parçası.", "**Göl:** Karaların içindeki çukurlarda birikmiş su."]},
            {t:"resim", r:{tur:"emoji", m:"⛰️ 🌾 🏝️ 🏞️"}, alt:"Dağ, ova, ada ve akarsu vadisi."},
            {t:"ornek", m:"Ülkemizin **üç tarafı denizlerle çevrilidir**: Kuzeyde Karadeniz, batıda Ege Denizi, güneyde Akdeniz. Bu yüzden ülkemiz bir **yarımada** örneğidir."},
            {t:"p", m:"Yer şekilleri insanların yaşamını etkiler. Ovalarda tarım yapmak ve yol açmak kolaydır; bu yüzden ovalarda nüfus fazladır. Dağlık yerlerde ise ulaşım zordur, daha çok hayvancılık yapılır."}
          ],
          sorular: [
            {s:"İnsan eliyle yapılmamış, doğada kendiliğinden oluşmuş varlıklara ne denir?", sec:["Beşerî unsur","Kroki","Doğal unsur","Teknolojik ürün"], d:2, a:"Doğada kendiliğinden oluşan varlıklar doğal unsurdur."},
            {s:"Aşağıdakilerden hangisi doğal unsurdur?", sec:["Göl","Köprü","Baraj","Otoyol"], d:0, a:"Göl doğada kendiliğinden oluşur; diğerlerini insanlar yapar."},
            {s:"Resimdeki varlıkların ortak adı nedir?", sec:["Doğal unsurlar","Yer şekilleri","Hava olayları","Beşerî unsurlar"], d:3, a:"Köprü, ev ve fabrikayı insanlar yapar; bunlar beşerî unsurlardır.", r:{tur:"emoji", m:"🌉 🏠 🏭"}},
            {s:"Çevresine göre çok yüksek olan ve yamaçları eğimli yer şekli hangisidir?", sec:["Ova","Dağ","Vadi","Göl"], d:1, a:"Çevresine göre yüksek ve eğimli yer şekli dağdır."},
            {s:"Tarıma elverişli, çevresine göre alçakta kalan geniş düzlüklere ne denir?", sec:["Tepe","Ova","Vadi","Dağ"], d:1, a:"Alçakta kalan geniş düzlükler ovadır."},
            {s:"Resimdeki gibi dört tarafı sularla çevrili kara parçasına ne denir?", sec:["Yarımada","Göl","Ova","Ada"], d:3, a:"Dört tarafı sularla çevrili kara parçası adadır.", r:{tur:"emoji", m:"🌊 🏝️ 🌊"}},
            {s:"Akarsuların aşındırarak açtığı uzun çukurluklara ne denir?", sec:["Vadi","Tepe","Ada","Plato"], d:0, a:"Akarsuların açtığı uzun çukurluk vadidir."},
            {s:"Aşağıdakilerden hangisi beşerî unsurdur?", sec:["Şelale","Mağara","Tünel","Orman"], d:2, a:"Tüneli insanlar yapar; şelale, mağara ve orman doğaldır."},
            {s:"‘Köyümüz yüksek dağların arasındadır. Evlerin önünden küçük bir dere akar. Geçen yıl derenin üzerine taş bir köprü yapıldı, köye asfalt yol geldi.’ Bu anlatımdaki doğal unsurlar hangileridir?", sec:["Köprü ve yol","Dağlar ve köprü","Dere ve asfalt yol","Dağlar ve dere"], d:3, a:"Dağlar ve dere doğaldır; evler, köprü ve yol beşerî unsurlardır.", zor:true},
            {s:"Üç yerin özellikleri şöyle: A – Üç tarafı denizle çevrili kara parçası. B – Çevresine göre yüksekte kalan, akarsularla derin yarılmış düzlük. C – Karaların içindeki çukurda birikmiş su. A, B ve C sırasıyla hangi yer şekilleridir?", sec:["Yarımada – Plato – Göl","Ada – Ova – Göl","Yarımada – Ova – Vadi","Ada – Plato – Vadi"], d:0, a:"Üç tarafı su: yarımada. Yüksek ve yarılmış düzlük: plato. Çukurda birikmiş su: göl.", zor:true},
            {s:"Bir kasabada halkın çoğu buğday ve ayçiçeği yetiştiriyor. Yollar dümdüz, tarlalar göz alabildiğine uzanıyor. Bu kasaba büyük olasılıkla hangi yer şekli üzerinde kurulmuştur?", sec:["Dik bir dağ yamacı","Dar bir vadi","Ova","Küçük bir ada"], d:2, a:"Geniş tarlalar ve düz yollar ovaların özelliğidir.", zor:true, r:{tur:"emoji", m:"🌾 🚜 🌻"}},
            {s:"Üç tarafı denizlerle çevrili olan ülkemiz hangi yer şekline örnektir?", sec:["Ada","Yarımada","Ova","Vadi"], d:1, a:"Üç tarafı sularla çevrili kara parçası yarımadadır."}
          ]
        },
        {
          id: "4sos-09",
          ad: "Hava Olayları ve Hava Durumu",
          simge: "🌦️",
          ozet: "Hava olaylarını gözlemliyor, hava durumu tablolarını ve simgelerini yorumluyoruz.",
          anlatim: [
            {t:"p", m:"Sabah pencereden bakıp ‘Bugün mont mu giysem, tişört mü?’ diye düşündün mü? Cevap, o günkü **hava durumuna** bağlıdır. Yağmur, kar, rüzgâr, sis gibi olaylara **hava olayları** denir."},
            {t:"resim", r:{tur:"emoji", m:"☀️ ⛅ 🌧️ ⛈️ 🌨️ 🌫️"}, alt:"Güneşli, parçalı bulutlu, yağmurlu, gök gürültülü, karlı ve sisli hava simgeleri."},
            {t:"baslik", m:"Hava olaylarını tanıyalım"},
            {t:"tablo", bas:["Hava olayı","Açıklama"], sat:[["Yağmur","Bulutlardaki su damlalarının yere düşmesi"],["Kar","Soğuk havada yağışın beyaz kristaller hâlinde düşmesi"],["Dolu","Yağışın buz taneleri hâlinde düşmesi"],["Rüzgâr","Havanın yer değiştirmesi, esmesi"],["Sis","Yere yakın su buharının yoğunlaşıp görüşü azaltması"],["Çiy","Sabahları bitkilerin üzerinde oluşan su damlacıkları"],["Kırağı","Soğuk gecelerde bitkilerin üzerinde oluşan ince buz"]]},
            {t:"p", m:"Havanın ne kadar sıcak ya da soğuk olduğunu **termometre** ile ölçeriz. Sıcaklığın birimi **derece**dir (°C). Hava tahminlerini **Meteoroloji Genel Müdürlüğü** yapar; bu işi yapan uzmanlara **meteorolog** denir."},
            {t:"resim", r:{tur:"grafik", baslik:"Haftalık Sıcaklık (°C)", veri:[["Pzt",14],["Sal",17],["Çar",20],["Per",16],["Cum",11]]}, alt:"Sıcaklık grafiği: En sıcak gün çarşamba, en soğuk gün cuma."},
            {t:"baslik", m:"Hava durumu yaşamımızı nasıl etkiler?"},
            {t:"liste", m:["**Giyimimizi:** Soğukta mont ve atkı, sıcakta ince giysiler.", "**Ulaşımı:** Siste ve yoğun karda yollar kapanabilir, uçuşlar ertelenebilir.", "**Meslekleri:** Çiftçi, balıkçı, pilot hava durumunu mutlaka takip eder.", "**Planlarımızı:** Piknik ya da gezi için güneşli günleri seçeriz."]},
            {t:"ipucu", m:"Rüzgâr bir **yağış türü değildir**. Yağmur, kar ve dolu ise yağıştır."}
          ],
          sorular: [
            {s:"Havanın sıcaklığını hangi araçla ölçeriz?", sec:["Pusula","Termometre","Cetvel","Terazi"], d:1, a:"Sıcaklık termometre ile ölçülür."},
            {s:"Aşağıdakilerden hangisi bir yağış türü değildir?", sec:["Yağmur","Kar","Dolu","Rüzgâr"], d:3, a:"Rüzgâr havanın yer değiştirmesidir; yağış değildir."},
            {s:"Hava durumu tablosunda bu simgeyi gören biri o gün havanın nasıl olacağını anlar?", sec:["Güneşli","Karlı","Yağmurlu","Sisli"], d:0, a:"Güneş simgesi havanın güneşli ve açık olacağını gösterir.", r:{tur:"emoji", m:"☀️"}},
            {s:"Ülkemizde hava tahminlerini hangi kurum yapar?", sec:["AFAD","Nüfus Müdürlüğü","Meteoroloji Genel Müdürlüğü","Belediye"], d:2, a:"Hava tahminlerini Meteoroloji Genel Müdürlüğü yapar."},
            {s:"Havanın yer değiştirmesine, esmesine ne denir?", sec:["Sis","Dolu","Rüzgâr","Çiy"], d:2, a:"Havanın yer değiştirmesi rüzgârdır."},
            {s:"Yağışın buz taneleri hâlinde yere düşmesine ne denir?", sec:["Dolu","Çiy","Sis","Kırağı"], d:0, a:"Buz taneleri hâlindeki yağış doludur."},
            {s:"Resimdeki hava durumunda dışarı çıkacak biri ne yapmalıdır?", sec:["Güneş gözlüğü ve şapka takmalı","Mayosunu giymeli","Kızağını almalı","Şemsiye ve yağmurluk almalı"], d:3, a:"Resimde yağmur vardır; ıslanmamak için şemsiye ve yağmurluk gerekir.", r:{tur:"emoji", m:"🌧️ ☔"}},
            {s:"Yere yakın su buharının yoğunlaşarak görüş mesafesini azaltmasına ne denir?", sec:["Dolu","Sis","Kar","Rüzgâr"], d:1, a:"Görüşü azaltan hava olayı sistir."},
            {s:"Haftalık hava tahmini şöyle: Pazartesi 12 °C yağmurlu. Salı 15 °C parçalı bulutlu ve çok rüzgârlı. Çarşamba 21 °C güneşli. Perşembe 9 °C karla karışık yağmurlu. 4-A sınıfı piknik için en uygun günü seçecek. Hangi günü seçmelidir?", sec:["Çarşamba","Pazartesi","Salı","Perşembe"], d:0, a:"Yağışsız, rüzgârsız ve en sıcak gün çarşambadır.", zor:true},
            {s:"Akşam haberlerinde ‘Yarın denizlerimizde kuvvetli rüzgâr ve fırtına bekleniyor.’ uyarısı yapıldı. Balıkçı Hasan amcanın en doğru kararı hangisidir?", sec:["Her zamankinden erken denize açılmak","Küçük teknesiyle daha uzağa gitmek","Uyarıyı önemsememek","Denize açılmayı fırtına geçene kadar ertelemek"], d:3, a:"Fırtınada denize açılmak tehlikelidir; uyarılara uyulmalıdır.", zor:true},
            {s:"Grafik bir haftanın sıcaklıklarını gösteriyor. Grafiğe göre hangisi doğrudur?", sec:["Sıcaklık hafta boyunca sürekli artmıştır.","En sıcak gün ile en soğuk gün arasında 9 derece fark vardır.","En soğuk gün pazartesidir.","Salı günü perşembeden daha soğuktur."], d:1, a:"En sıcak gün çarşamba (20), en soğuk gün cuma (11). 20 − 11 = 9 derece.", zor:true, r:{tur:"grafik", baslik:"Haftalık Sıcaklık (°C)", veri:[["Pzt",14],["Sal",17],["Çar",20],["Per",16],["Cum",11]]}},
            {s:"Bugün hava karlı ve çok soğuk. Okula giderken nasıl giyinmeliyiz?", sec:["Şort ve tişört","Sandalet ve şapka","Mont, atkı ve eldiven","İnce bir gömlek"], d:2, a:"Soğuk ve karlı havada kalın giyinmeliyiz."}
          ]
        },
        {
          id: "4sos-10",
          ad: "Doğal Afetler ve Hazırlık",
          simge: "🌋",
          ozet: "Doğal afetleri tanıyor, afet öncesinde, sırasında ve sonrasında yapılması gerekenleri öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Doğada bazen insanlara ve çevreye büyük zarar veren olaylar yaşanır. Bunlara **doğal afet** denir. Afetleri önleyemeyiz ama **hazırlıklı olursak** zararlarını azaltabiliriz."},
            {t:"tablo", bas:["Afet","Açıklama"], sat:[["Deprem","Yer kabuğunun sarsılması"],["Sel","Aşırı yağış sonucu suların taşarak çevreyi basması"],["Heyelan","Eğimli yerlerde toprağın ve kayaların kayması"],["Çığ","Dağ yamacından büyük kar kütlesinin kayması"],["Erozyon","Toprağın su ve rüzgârla taşınıp yok olması"],["Orman yangını","Ormanların yanarak yok olması"]]},
            {t:"resim", r:{tur:"emoji", m:"🌊 🏔️ ❄️ 🔥 🌪️"}, alt:"Sel, heyelan, çığ, yangın ve fırtına doğal afetlerdendir."},
            {t:"baslik", m:"Deprem anında: Çök – Kapan – Tutun"},
            {t:"liste", m:["**Çök:** Sağlam bir sıranın ya da masanın yanına çök.", "**Kapan:** Başını ve enseni ellerinle koru.", "**Tutun:** Sağlam bir yere tutun ve sarsıntı bitene kadar bekle.", "Pencerelerden, devrilebilecek dolaplardan uzak dur.", "Sarsıntı bitince **asansöre binmeden**, sakin bir şekilde toplanma alanına git."]},
            {t:"baslik", m:"Afetlere hazırlık"},
            {t:"liste", m:["Ailenizle bir **afet planı** yapın, buluşma yerinizi belirleyin.", "Dolap ve kitaplıkları **duvara sabitleyin**; ağır eşyaları alt raflara koyun.", "**Deprem çantası** hazırlayın: su, bozulmayan yiyecek, el feneri, düdük, pilli radyo, ilk yardım malzemeleri, battaniye, önemli belgelerin kopyaları.", "Erozyon ve heyelana karşı **ağaç dikin**. Dere yataklarına ev yapılmamalıdır."]},
            {t:"resim", r:{tur:"emoji", m:"🎒 💧 🔦 📻 🩹"}, alt:"Deprem çantası: su, el feneri, radyo ve ilk yardım malzemeleri."},
            {t:"ipucu", m:"Acil durumlarda **112**’yi ara. Afetlerde arama kurtarma ve yardım çalışmalarını **AFAD** yürütür."}
          ],
          sorular: [
            {s:"Yer kabuğunun sarsılmasına ne denir?", sec:["Sel","Çığ","Deprem","Erozyon"], d:2, a:"Yer kabuğunun sarsılması depremdir."},
            {s:"Aşırı yağışlar sonucu suların taşarak çevreyi basmasına ne denir?", sec:["Sel","Erozyon","Deprem","Çığ"], d:0, a:"Suların taşarak çevreyi basması seldir."},
            {s:"Resimdeki gibi karlı dağ yamaçlarından büyük kar kütlelerinin kaymasına ne denir?", sec:["Heyelan","Sel","Erozyon","Çığ"], d:3, a:"Kar kütlesinin yamaçtan kayması çığdır.", r:{tur:"emoji", m:"🏔️ ❄️ ⬇️"}},
            {s:"Deprem anında sınıftaysak ne yapmalıyız?", sec:["Koşarak merdivenlere gitmeliyiz","Sıranın yanına çöküp başımızı korumalı, sağlam bir yere tutunmalıyız","Pencereyi açıp dışarı bakmalıyız","Asansöre binmeliyiz"], d:1, a:"Deprem anında ‘Çök – Kapan – Tutun’ hareketi yapılır."},
            {s:"Acil durumlarda aramamız gereken numara hangisidir?", sec:["121","112","211","122"], d:1, a:"Acil çağrı numarası 112’dir."},
            {s:"Aşağıdakilerden hangisinin deprem çantasında bulunmasına gerek yoktur?", sec:["El feneri","Su","İlk yardım malzemeleri","Oyun konsolu"], d:3, a:"Deprem çantasına yaşamsal ihtiyaçlar konur; oyun konsolu bunlardan değildir.", r:{tur:"emoji", m:"🎒 🔦 💧 🩹"}},
            {s:"Toprağın su ve rüzgârla taşınarak yok olmasına ne denir?", sec:["Erozyon","Deprem","Çığ","Sis"], d:0, a:"Toprağın taşınması erozyondur."},
            {s:"Erozyonu önlemek için en etkili yol hangisidir?", sec:["Ormanları kesmek","Anız yakmak","Ağaç dikmek","Dere yatağına ev yapmak"], d:2, a:"Ağaç kökleri toprağı tutar ve erozyonu önler."},
            {s:"Okuldayken deprem oldu ve sarsıntı bitti. Bundan sonra öğrencilerin yapması gereken en doğru davranış hangisidir?", sec:["Asansöre binip hızla inmek","Pencereden bahçeye atlamak","Çantalarını toplamak için sınıfta beklemek","Öğretmenin yönlendirmesiyle sakince merdivenlerden inip toplanma alanına gitmek"], d:3, a:"Sarsıntı bitince asansör kullanılmadan, sakin biçimde toplanma alanına gidilir.", zor:true},
            {s:"Üç yerin özellikleri şöyle: A – Evler dere yatağının hemen kıyısına yapılmış. B – Dik ve ağaçsız bir yamaç, çok yağış alıyor. C – Yüksek ve çok kar yağan bir dağ köyü. Bu yerlerde en çok hangi afet riski vardır (sırasıyla)?", sec:["Sel – Heyelan – Çığ","Çığ – Sel – Heyelan","Heyelan – Çığ – Sel","Sel – Çığ – Heyelan"], d:0, a:"Dere yatağında sel, dik ve ağaçsız yamaçta heyelan, karlı dağda çığ riski vardır.", zor:true},
            {s:"Yılmaz ailesi depreme hazırlık yapıyor. Aşağıdakilerden hangisi yanlış bir hazırlıktır?", sec:["Dolapları duvara sabitlemek","Aile afet planı yapıp buluşma yerini belirlemek","Ağır eşyaları yüksek rafların en üstüne koymak","Deprem çantası hazırlamak"], d:2, a:"Ağır eşyalar sarsıntıda düşüp zarar verebilir; alt raflara konmalıdır.", zor:true, r:{tur:"emoji", m:"🏠 📚 🧰"}},
            {s:"Afetlerde arama kurtarma ve yardım çalışmalarını yürüten kurum hangisidir?", sec:["Meteoroloji","AFAD","PTT","Nüfus Müdürlüğü"], d:1, a:"Afet ve acil durumlarda görev yapan kurum AFAD’dır."}
          ]
        }
      ]
    },
    {
      ad: "Bilim, Teknoloji ve Toplum",
      konular: [
        {
          id: "4sos-11",
          ad: "Teknolojik Ürünler ve Zaman İçindeki Değişimi",
          simge: "📱",
          ozet: "Kullandığımız teknolojik ürünlerin geçmişten bugüne nasıl değiştiğini inceliyoruz.",
          anlatim: [
            {t:"p", m:"Bir gün boyunca neler kullandığını düşün: çalar saat, buzdolabı, otobüs, tablet, ampul... İnsanların yaşamını kolaylaştırmak için geliştirdiği araç ve gereçlere **teknolojik ürün** denir. Kalem ve makas da birer teknolojik üründür!"},
            {t:"resim", r:{tur:"emoji", m:"☎️ ➡️ 📞 ➡️ 📱"}, alt:"Telefon zaman içinde çok değişti: çevirmeli telefondan akıllı telefona."},
            {t:"baslik", m:"Dün – Bugün"},
            {t:"tablo", bas:["Alan","Geçmişte","Günümüzde"], sat:[["Aydınlanma","Mum, gaz lambası","Elektrik ampulü, LED lamba"],["Haberleşme","Mektup, telgraf","Cep telefonu, internet"],["Ulaşım","At arabası, kağnı","Otomobil, hızlı tren, uçak"],["Yazı","Daktilo","Bilgisayar"],["Hesap","Abaküs","Hesap makinesi"],["Temizlik","Çalı süpürgesi, elde çamaşır yıkama","Elektrikli süpürge, çamaşır makinesi"]]},
            {t:"p", m:"Teknolojik ürünler neden değişir? Çünkü insanların **ihtiyaçları değişir** ve bilim insanları **yeni buluşlar** yapar. Her yeni ürün, bir öncekinin eksiklerini gidermeye çalışır."},
            {t:"baslik", m:"Teknoloji hayatımızda"},
            {t:"liste", m:["**Evde:** buzdolabı, çamaşır makinesi, fırın", "**İletişimde:** telefon, televizyon, bilgisayar", "**Ulaşımda:** otobüs, tren, uçak, gemi", "**Sağlıkta:** röntgen cihazı, ateş ölçer, tansiyon aleti", "**Eğitimde:** akıllı tahta, tablet, projeksiyon"]},
            {t:"resim", r:{tur:"emoji", m:"🐎 ➡️ 🚂 ➡️ 🚗 ➡️ ✈️"}, alt:"Ulaşım araçları geliştikçe yolculuklar kısaldı."},
            {t:"ornek", m:"Eskiden çamaşırlar elde yıkanır, bu iş saatler sürerdi. Çamaşır makinesi sayesinde bugün aynı iş için birkaç dakika harcıyoruz. Teknoloji bize **zaman ve emek** kazandırır."}
          ],
          sorular: [
            {s:"İnsanların yaşamını kolaylaştırmak için geliştirdiği araç ve gereçlere ne denir?", sec:["Doğal unsur","Teknolojik ürün","Yer şekli","Hava olayı"], d:1, a:"Yaşamı kolaylaştıran araç gereçler teknolojik ürünlerdir."},
            {s:"Elektrik yaygınlaşmadan önce evler çoğunlukla hangisiyle aydınlatılırdı?", sec:["LED lamba","Elektrik ampulü","Projeksiyon","Gaz lambası"], d:3, a:"Elektrikten önce mum ve gaz lambası kullanılırdı."},
            {s:"Resim bize neyi anlatmaktadır?", sec:["Telefonun zaman içinde değiştiğini","Telefonun hiç değişmediğini","Eski telefonların daha hızlı olduğunu","Telefonun yeni icat edildiğini"], d:0, a:"Resimde eski telefondan akıllı telefona doğru değişim görülüyor.", r:{tur:"emoji", m:"☎️ ➡️ 📱"}},
            {s:"Aşağıdakilerden hangisi iletişim alanında kullanılan bir teknolojik üründür?", sec:["Buzdolabı","Çamaşır makinesi","Telefon","Fırın"], d:2, a:"Telefon iletişim kurmamızı sağlar."},
            {s:"Çamaşır makinesinin icadı insanlara en çok ne kazandırmıştır?", sec:["Daha çok kirli çamaşır","Daha zor bir yaşam","Zaman ve emek tasarrufu","Daha uzun yolculuklar"], d:2, a:"Makine, saatler süren işi kısaltarak zaman ve emek kazandırır."},
            {s:"Telefon ve internet yokken uzaktaki insanlar çoğunlukla nasıl haberleşirdi?", sec:["Mektup ve telgrafla","Görüntülü aramayla","E-postayla","Mesajlaşma uygulamalarıyla"], d:0, a:"Geçmişte haberleşme mektup ve telgrafla sağlanırdı."},
            {s:"Resimdeki değişimin insan yaşamına en önemli etkisi hangisidir?", sec:["Yolculuklar daha uzun sürmeye başladı.","İnsanlar seyahat etmeyi bıraktı.","Hayvanlar ulaşımda daha çok kullanıldı.","Uzak yerlere daha kısa sürede gidilmeye başlandı."], d:3, a:"Ulaşım araçları geliştikçe yolculuk süreleri kısaldı.", r:{tur:"emoji", m:"🐎 ➡️ 🚗 ➡️ ✈️"}},
            {s:"Aşağıdakilerden hangisi sağlık alanında kullanılan bir teknolojik üründür?", sec:["Traktör","Röntgen cihazı","Matkap","Dikiş makinesi"], d:1, a:"Röntgen cihazı hastanelerde kullanılır."},
            {s:"Dede: ‘Biz köyden şehre at arabasıyla iki günde giderdik. Şimdi otobüsle iki saatte varıyoruz.’ Dedenin sözlerinden hangi sonuç çıkarılır?", sec:["Ulaşım teknolojisindeki gelişmeler zaman kazandırmıştır.","Eskiden yolculuklar daha kısa sürerdi.","Şehir köye eskisinden daha uzaktır.","Teknoloji ulaşımı zorlaştırmıştır."], d:0, a:"İki günlük yol iki saate inmiştir; teknoloji zaman kazandırmıştır.", zor:true},
            {s:"Tablo şöyle: Yazı yazma – geçmişte daktilo – bugün bilgisayar. Hesap yapma – geçmişte abaküs – bugün (I). Yerleri süpürme – geçmişte (II) – bugün elektrikli süpürge. I ve II numaralı yerlere sırasıyla ne yazılmalıdır?", sec:["Telgraf – Çalı süpürgesi","Hesap makinesi – Bulaşık makinesi","Radyo – Gaz lambası","Hesap makinesi – Çalı süpürgesi"], d:3, a:"Abaküsün yerini hesap makinesi almıştır; elektrikli süpürgeden önce çalı süpürgesi kullanılırdı.", zor:true},
            {s:"Grafik, 4-B sınıfındaki 20 ailenin evinde bulunan ürünleri gösteriyor. Grafiğe göre hangi yorum doğrudur?", sec:["Her ailenin evinde tablet vardır.","Daktilo artık çok az evde bulunmaktadır.","Bilgisayarı olan aile sayısı televizyonu olandan fazladır.","Tableti olan aile sayısı bilgisayarı olandan fazladır."], d:1, a:"Daktilo yalnızca 1 evde vardır; yerini yeni ürünlere bırakmıştır.", zor:true, r:{tur:"grafik", baslik:"Evlerdeki Ürünler (20 aile)", veri:[["Televizyon",20],["Bilgisayar",14],["Tablet",11],["Daktilo",1]]}},
            {s:"Teknolojik ürünler zaman içinde neden değişir?", sec:["İnsanlar eski ürünleri sevmediği için","Değişmeleri zorunlu tutulduğu için","İnsanların ihtiyaçları değiştiği ve yeni buluşlar yapıldığı için","Eski ürünler kaybolduğu için"], d:2, a:"İhtiyaçlar değiştikçe ve yeni buluşlar yapıldıkça ürünler de gelişir."}
          ]
        },
        {
          id: "4sos-12",
          ad: "Mucitler, İcatlar ve Bilinçli Teknoloji Kullanımı",
          simge: "💡",
          ozet: "Hayatımızı değiştiren mucitleri tanıyor, teknolojiyi kendimize ve çevremize zarar vermeden kullanmayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Düğmeye basınca yanan ampul, uzaktaki dedenle konuştuğun telefon, gökyüzünde uçan uçak... Bunların hepsi bir zamanlar yoktu. Daha önce olmayan bir şeyi ilk kez yapmaya **icat**, icat yapan kişiye **mucit** denir."},
            {t:"tablo", bas:["Mucit / Bilim insanı","Katkısı"], sat:[["Johannes Gutenberg","Matbaayı geliştirdi; kitaplar hızla çoğaltıldı."],["Alexander Graham Bell","Telefonu icat etti."],["Thomas Edison","Uzun süre yanan ampulü geliştirdi."],["Wright Kardeşler","İlk motorlu uçağı uçurdu."],["Louis Pasteur","Kuduz aşısını buldu."],["Cezerî","Yüzyıllar önce su saatleri ve kendiliğinden çalışan makineler tasarladı."],["Aziz Sancar","Hücrelerimizle ilgili çalışmalarıyla Nobel Ödülü kazanan bilim insanımız."]]},
            {t:"resim", r:{tur:"emoji", m:"📖 📞 💡 ✈️ 💉"}, alt:"Matbaa, telefon, ampul, uçak ve aşı: Dünyayı değiştiren buluşlar."},
            {t:"baslik", m:"Mucitlerin ortak özellikleri"},
            {t:"liste", m:["**Meraklıdırlar:** Sürekli ‘Neden? Nasıl?’ diye sorarlar.", "**Gözlem yaparlar:** Çevrelerindeki sorunları fark ederler.", "**Sabırlı ve azimlidirler:** Başarısız olsalar da denemekten vazgeçmezler.", "**Çalışkandırlar:** Çok okur, çok deney yaparlar."]},
            {t:"baslik", m:"Teknolojiyi bilinçli kullanalım"},
            {t:"liste", m:["Ekran başında geçirdiğin süreyi **sınırla**; oyuna, spora ve kitaba da zaman ayır.", "İnternette **kişisel bilgilerini** (adres, kimlik numarası, şifre) tanımadığın kişilerle paylaşma.", "İnternetteki her bilgi doğru değildir; **güvenilir kaynaklardan** kontrol et.", "Yaşına uygun olmayan içeriklerden uzak dur; seni rahatsız eden bir şey olursa büyüklerine söyle.", "Cihazları gereksiz yere açık bırakma; **enerjiyi boşa harcama**."]},
            {t:"resim", r:{tur:"emoji", m:"📱 ⏰ ➡️ ⚽ 📚 😴"}, alt:"Ekran süresi bitince oyun, kitap ve uyku zamanı!"},
            {t:"ipucu", m:"Teknoloji iyi ya da kötü değildir; önemli olan onu **nasıl kullandığımızdır**. Doğru kullanırsak öğrenmemizi kolaylaştırır, yanlış kullanırsak sağlığımıza zarar verebilir."}
          ],
          sorular: [
            {s:"Telefonun mucidi kimdir?", sec:["Thomas Edison","Wright Kardeşler","Alexander Graham Bell","Johannes Gutenberg"], d:2, a:"Telefonu Alexander Graham Bell icat etmiştir."},
            {s:"Uzun süre yanan ampulü geliştirerek evlerin aydınlanmasını sağlayan mucit kimdir?", sec:["Thomas Edison","Alexander Graham Bell","Louis Pasteur","Wright Kardeşler"], d:0, a:"Ampulü geliştiren mucit Thomas Edison’dır."},
            {s:"Resimdeki aracın ilk motorlu olanını uçurmayı başaran mucitler kimlerdir?", sec:["Thomas Edison","Johannes Gutenberg","Louis Pasteur","Wright Kardeşler"], d:3, a:"İlk motorlu uçağı Wright Kardeşler uçurmuştur.", r:{tur:"emoji", m:"✈️"}},
            {s:"Daha önce olmayan bir şeyi ilk kez ortaya koyan kişiye ne denir?", sec:["Tüketici","Mucit","Muhtar","Rehber"], d:1, a:"İcat yapan kişiye mucit denir."},
            {s:"Mucitlerin ortak özelliği aşağıdakilerden hangisidir?", sec:["Çabuk vazgeçmeleri","Meraklı ve sabırlı olmaları","Soru sormayı sevmemeleri","Hiç hata yapmamaları"], d:1, a:"Mucitler meraklı, sabırlı ve azimli insanlardır."},
            {s:"Her gece geç saatlere kadar tablette oyun oynayan bir çocuk için hangisi söylenebilir?", sec:["Derslerinde daha başarılı olur.","Gözleri daha iyi görür.","Sabah daha dinç uyanır.","Uykusuz kalır ve derslerine odaklanmakta zorlanır."], d:3, a:"Uzun ekran süresi uykuyu azaltır, dikkati dağıtır.", r:{tur:"emoji", m:"📱 🌙 😴"}},
            {s:"Kitapların hızlı ve çok sayıda basılmasını sağlayan matbaayı geliştiren mucit kimdir?", sec:["Johannes Gutenberg","Thomas Edison","Alexander Graham Bell","Louis Pasteur"], d:0, a:"Matbaayı Gutenberg geliştirmiştir."},
            {s:"Aşağıdakilerden hangisi internette güvenli bir davranıştır?", sec:["Şifresini arkadaşlarına söylemek","Ev adresini herkese açık yazmak","Tanımadığı kişilerle kişisel bilgilerini paylaşmamak","Tanımadığı kişilerin gönderdiği her bağlantıya tıklamak"], d:2, a:"Kişisel bilgiler tanımadığımız kişilerle paylaşılmaz."},
            {s:"Bir mucit, yeni bir ampul yapmak için yüzlerce deneme yaptı. Denemelerin çoğu başarısız oldu ama o her seferinde hatasından ders çıkarıp yeniden denedi ve sonunda başardı. Bu mucidin hangi özelliği öne çıkmaktadır?", sec:["Şanslı olması","Aceleci olması","Çabuk vazgeçmesi","Azimli ve kararlı olması"], d:3, a:"Başarısızlığa rağmen denemeyi sürdürmek azim ve kararlılıktır.", zor:true},
            {s:"Üç çocuğun günlük teknoloji kullanımı şöyle: Ada – 1 saat; ödevi için araştırma yapıyor, belgesel izliyor, sonra parkta oynuyor. Baran – 5 saat; sürekli oyun oynuyor, dışarı hiç çıkmıyor. Ceren – yarım saat; büyükannesiyle görüntülü konuşuyor, sonra kitap okuyor. Teknolojiyi bilinçli kullananlar hangileridir?", sec:["Ada ve Ceren","Yalnız Baran","Baran ve Ceren","Ada ve Baran"], d:0, a:"Ada ve Ceren süreyi sınırlı tutup yararlı işler yapıyor; Baran aşırı kullanıyor.", zor:true},
            {s:"Lale ödevi için internette araştırma yapıyor. Bir sitede okuduğu bilgi, ders kitabındaki bilgiyle çelişiyor. Lale’nin en doğru davranışı hangisidir?", sec:["İlk bulduğu bilgiyi hemen ödevine yazmak","Ödevi yapmaktan vazgeçmek","Bilgiyi güvenilir kaynaklardan kontrol etmek ve öğretmenine danışmak","En çok beğeni alan siteye inanmak"], d:2, a:"İnternetteki her bilgi doğru değildir; güvenilir kaynaklardan doğrulanmalıdır.", zor:true, r:{tur:"emoji", m:"💻 🔍 ❓"}},
            {s:"Kuduz aşısını bularak pek çok insanın hayatını kurtaran bilim insanı kimdir?", sec:["Alexander Graham Bell","Louis Pasteur","Johannes Gutenberg","Thomas Edison"], d:1, a:"Kuduz aşısını Louis Pasteur bulmuştur."}
          ]
        }
      ]
    },
    {
      ad: "Üretim, Dağıtım ve Tüketim",
      konular: [
        {
          id: "4sos-13",
          ad: "İstek ve İhtiyaçlarımız",
          simge: "🛒",
          ozet: "İstek ile ihtiyaç arasındaki farkı öğreniyor, önceliklerimizi belirliyoruz.",
          anlatim: [
            {t:"p", m:"Markette dolaşırken gözün çikolataya, oyuncaklara, renkli kalemlere takılır. Hepsini almak istersin! Ama acaba hepsine gerçekten ihtiyacın var mı?"},
            {t:"tablo", bas:["İhtiyaç","İstek"], sat:[["Yaşamak için **zorunlu** olan şeyler","Olmasa da yaşayabileceğimiz, sahip olunca **mutlu olduğumuz** şeyler"],["Beslenme, su, barınma, giyinme, sağlık, eğitim","Oyuncak, oyun konsolu, lunapark, süslü kalem kutusu"]]},
            {t:"resim", r:{tur:"emoji", m:"🍞 💧 🏠 🧥"}, alt:"Temel ihtiyaçlarımız: beslenme, su, barınma ve giyinme."},
            {t:"baslik", m:"Önce ihtiyaç, sonra istek"},
            {t:"p", m:"İsteklerimiz **sınırsızdır** ama paramız ve kaynaklarımız **sınırlıdır**. Bu yüzden her istediğimizi alamayız. Akıllıca davranmak için **önce ihtiyaçlarımızı** karşılar, param artarsa isteklerimi düşünürüm."},
            {t:"ornek", m:"Emre’nin 200 lirası var. Okul ayakkabısı yırtıldı (180 lira). Bir de oyuncak robot istiyor (150 lira). İkisine parası yetmez: 180 + 150 = 330 lira. Emre önce **ayakkabıyı** almalı (ihtiyaç), robot için **para biriktirmelidir** (istek)."},
            {t:"resim", r:{tur:"emoji", m:"👟 ✅   🤖 ⏳"}, alt:"Önce ihtiyaç olan ayakkabı; oyuncak robot biraz bekleyebilir."},
            {t:"baslik", m:"Aynı şey bazen ihtiyaç, bazen istek olabilir"},
            {t:"p", m:"Kışlık botun küçüldüyse yeni bot almak **ihtiyaçtır**. Ama sağlam botun varken sırf rengi güzel diye ikincisini almak **istektir**. Karar verirken ‘Bu olmazsa ne olur?’ diye düşün."},
            {t:"ipucu", m:"Alışverişten önce kendine üç soru sor: **Gerçekten ihtiyacım var mı? Evde benzeri var mı? Param yeter mi?**"}
          ],
          sorular: [
            {s:"Yaşamımızı sürdürebilmek için karşılamak zorunda olduğumuz şeylere ne denir?", sec:["İstek","İhtiyaç","Hobi","Tasarruf"], d:1, a:"Yaşamak için zorunlu olan şeyler ihtiyaçtır."},
            {s:"Aşağıdakilerden hangisi temel ihtiyaçlarımızdan biridir?", sec:["Oyun konsolu","Lunaparka gitmek","Yeni bir oyuncak","Beslenme"], d:3, a:"Beslenme olmadan yaşayamayız; temel ihtiyaçtır."},
            {s:"Resimdeki ekmek, su, ev ve mont için hangisi söylenebilir?", sec:["Temel ihtiyaçlarımızı karşılarlar.","Hepsi birer istektir.","Hiçbiri gerekli değildir.","Yalnızca çocuklar için gereklidirler."], d:0, a:"Beslenme, su, barınma ve giyinme temel ihtiyaçlardır.", r:{tur:"emoji", m:"🍞 💧 🏠 🧥"}},
            {s:"Aşağıdakilerden hangisi bir istektir?", sec:["Su içmek","Kışın mont giymek","Uzaktan kumandalı oyuncak araba almak","Hastalanınca doktora gitmek"], d:2, a:"Oyuncak araba olmadan da yaşayabiliriz; bu bir istektir."},
            {s:"Paramız sınırlıysa önce hangisini karşılamalıyız?", sec:["En pahalı isteğimizi","Arkadaşımızda olan oyuncağı","İhtiyaçlarımızı","Reklamı yapılan ürünü"], d:2, a:"Önce zorunlu olan ihtiyaçlar karşılanır."},
            {s:"‘Olmasa da yaşamımızı sürdürebileceğimiz ama sahip olunca mutlu olduğumuz şeyler’ hangisinin tanımıdır?", sec:["İstek","İhtiyaç","Gelir","Bütçe"], d:0, a:"Zorunlu olmayan ama arzu ettiğimiz şeyler istektir."},
            {s:"Annesiyle markete giden Efe’nin sepetinde bunlar var. Paraları yalnızca birine yeterse öncelikle hangisi alınmalıdır?", sec:["Oyun konsolu","Çikolata","Çıkartma albümü","Süt"], d:3, a:"Süt beslenme ihtiyacımızı karşılar; diğerleri istektir.", r:{tur:"emoji", m:"🥛 🍫 🎮"}},
            {s:"Bütün isteklerimizi aynı anda karşılayamamamızın nedeni nedir?", sec:["İsteklerimizin çok az olması","Paramızın ve kaynaklarımızın sınırlı olması","Marketlerin erken kapanması","İhtiyaçlarımızın hiç olmaması"], d:1, a:"İstekler sınırsız, kaynaklar sınırlıdır."},
            {s:"Emre’nin 200 lirası var. Okul ayakkabısı yırtılmış; yenisi 180 lira. Ayrıca 150 liralık bir oyuncak robot istiyor. Emre’nin en doğru kararı hangisidir?", sec:["Önce ayakkabıyı almak, robot için para biriktirmek","Robotu almak, yırtık ayakkabıyla okula gitmek","İkisini de alıp kalan parayı borçlanmak","Hiçbirini almamak"], d:0, a:"Ayakkabı ihtiyaçtır, önce o alınır. Robot istektir; para biriktirilerek sonra alınabilir.", zor:true},
            {s:"Mina’nın listesi: (1) Kışlık bot – eski botu ayağına küçük geliyor. (2) Oyun kartları. (3) Okul defteri – defteri bitti. (4) Üçüncü bir futbol topu. Bu listedeki ihtiyaçlar hangileridir?", sec:["1 ve 2","2 ve 4","3 ve 4","1 ve 3"], d:3, a:"Küçülen botun yenisi ve biten defter ihtiyaçtır; oyun kartları ve üçüncü top istektir.", zor:true},
            {s:"Grafik Zeynep’in almak istediklerinin fiyatlarını gösteriyor. Zeynep’in 350 lirası var ve yalnızca ihtiyaçları olan defter ile montu alacak. Zeynep’in kaç lirası artar?", sec:["0","10","20","60"], d:1, a:"Defter 40 + mont 300 = 340 lira. 350 − 340 = 10 lira artar.", zor:true, r:{tur:"grafik", baslik:"Zeynep’in Listesi (TL)", veri:[["Defter",40],["Mont",300],["Oyuncak",250],["Çıkartma",30]]}},
            {s:"Aşağıdakilerden hangisi her yaştan insanın ortak temel ihtiyacıdır?", sec:["Otomobil","Tatil","Barınma","Televizyon"], d:2, a:"Herkesin güvenle yaşayacağı bir yere, yani barınmaya ihtiyacı vardır."}
          ]
        },
        {
          id: "4sos-14",
          ad: "Aile Bütçesi: Gelir ve Gider",
          simge: "💰",
          ozet: "Ailemizin gelir ve giderlerini tanıyor, örnek bir bütçe hazırlıyoruz.",
          anlatim: [
            {t:"p", m:"Evde bazen şu cümleyi duyarsın: ‘Bu ay bütçemizi aşmayalım.’ Peki bütçe nedir? Ailenin kazandığı parayı ve harcamalarını **planlamasına bütçe** denir."},
            {t:"tablo", bas:["Gelir (kazanılan para)","Gider (harcanan para)"], sat:[["Maaş","Kira"],["Ticaretten kazanç","Mutfak alışverişi"],["Tarladan, bahçeden satılan ürün","Elektrik, su, doğal gaz faturaları"],["Kira geliri","Ulaşım, eğitim, sağlık, giyim"]]},
            {t:"resim", r:{tur:"emoji", m:"💵 ➡️ 🏠 🛒 💡 🚌"}, alt:"Gelirimizle kira, mutfak, fatura ve ulaşım giderlerimizi karşılarız."},
            {t:"baslik", m:"Bütçenin üç durumu"},
            {t:"liste", m:["**Gelir > Gider:** Para artar, **tasarruf** yapılabilir. 😊", "**Gelir = Gider:** Bütçe **denktir**; para artmaz ama borç da olmaz.", "**Gelir < Gider:** Bütçe **açık verir**; aile borçlanır. 😟"]},
            {t:"ornek", m:"Yıldız ailesinin aylık geliri **40.000 lira**. Giderleri: kira 14.000, mutfak 12.000, faturalar 5.000, ulaşım ve okul 6.000 lira. Toplam gider: 14.000 + 12.000 + 5.000 + 6.000 = **37.000 lira**. Artan para: 40.000 − 37.000 = **3.000 lira**. Aile bu parayı biriktirebilir."},
            {t:"resim", r:{tur:"grafik", baslik:"Aylık Giderler (bin TL)", veri:[["Kira",14],["Mutfak",12],["Fatura",5],["Ulaşım",6]]}, alt:"Yıldız ailesinin giderleri: En büyük gider kira."},
            {t:"baslik", m:"Ben bütçeye nasıl katkı sağlarım?"},
            {t:"liste", m:["Gereksiz yanan lambaları söndürürüm.", "Suyu boşa akıtmam.", "Eşyalarımı ve kıyafetlerimi özenli kullanırım.", "Her gördüğümü istemem; harçlığımı planlı harcarım."]},
            {t:"ipucu", m:"Bütçe yaparken **önce zorunlu giderler** (kira, mutfak, fatura) yazılır. İstekler en sona kalır."}
          ],
          sorular: [
            {s:"Bir ailenin çalışarak kazandığı paraya ne denir?", sec:["Gider","Borç","Gelir","Fatura"], d:2, a:"Kazanılan para gelirdir."},
            {s:"Aşağıdakilerden hangisi bir giderdir?", sec:["Kira ödemek","Maaş almak","Bahçedeki meyveleri satıp para kazanmak","Kiraya verilen evden para almak"], d:0, a:"Kira ödemek harcamadır, yani giderdir. Diğerleri gelirdir."},
            {s:"Gelir ve giderlerin planlanmasına ne denir?", sec:["Kronoloji","Kroki","İsraf","Bütçe"], d:3, a:"Gelir ve giderin planlanması bütçedir.", r:{tur:"emoji", m:"💵 ⚖️ 🧾"}},
            {s:"Bir ailenin geliri giderinden fazlaysa ne olur?", sec:["Aile borçlanır.","Aile tasarruf yapabilir.","Bütçe açık verir.","Aile faturalarını ödeyemez."], d:1, a:"Gelir giderden fazlaysa para artar ve biriktirilebilir."},
            {s:"Aşağıdakilerden hangisi bir gelirdir?", sec:["Elektrik faturası","Maaş","Market alışverişi","Okul servisi ücreti"], d:1, a:"Maaş kazanılan paradır; diğerleri harcamadır."},
            {s:"Grafiğe göre ailenin en çok para harcadığı gider hangisidir?", sec:["Mutfak","Fatura","Ulaşım","Kira"], d:3, a:"En uzun sütun 15 bin lira ile kiradır.", r:{tur:"grafik", baslik:"Aylık Giderler (bin TL)", veri:[["Kira",15],["Mutfak",12],["Fatura",5],["Ulaşım",4]]}},
            {s:"Bir ailenin gideri gelirinden fazla olursa hangisi yaşanır?", sec:["Bütçe açık verir, aile borçlanabilir.","Aile çok para biriktirir.","Bütçe denk olur.","Ailenin geliri artar."], d:0, a:"Harcama kazançtan fazlaysa bütçe açık verir."},
            {s:"Bir çocuk aile bütçesine nasıl katkı sağlayabilir?", sec:["Her gün yeni oyuncak isteyerek","Muslukları açık bırakarak","Gereksiz yanan lambaları söndürerek","Defterlerinin sayfalarını boş bırakıp atarak"], d:2, a:"Elektriği boşa harcamamak faturayı düşürür, bütçeye katkı sağlar."},
            {s:"Yıldız ailesinin aylık geliri 40.000 liradır. Giderleri: kira 14.000, mutfak 12.000, faturalar 5.000, ulaşım ve okul 6.000 lira. Ay sonunda ailenin kaç lirası artar?", sec:["1.000","2.000","4.000","3.000"], d:3, a:"Toplam gider 37.000 liradır. 40.000 − 37.000 = 3.000 lira artar.", zor:true},
            {s:"Üç ailenin aylık bütçesi şöyle: Ak ailesi – gelir 30.000, gider 28.000. Bal ailesi – gelir 45.000, gider 47.000. Can ailesi – gelir 38.000, gider 38.000. Buna göre hangisi doğrudur?", sec:["Bal ailesinin bütçesi açık vermiştir.","En çok para biriktiren Can ailesidir.","Ak ailesi borçlanmıştır.","Can ailesi 2.000 lira biriktirmiştir."], d:0, a:"Bal ailesinin gideri gelirinden 2.000 lira fazladır. Ak ailesi 2.000 lira biriktirmiş, Can ailesinin bütçesi denktir.", zor:true},
            {s:"Grafik Demir ailesinin aylık gelir ve giderini gösteriyor. Aile her ay artan parasını biriktirirse 3 ayda kaç bin lira biriktirir?", sec:["6 bin","12 bin","18 bin","24 bin"], d:2, a:"Her ay 50 − 44 = 6 bin lira artar. 3 ayda 3 × 6 = 18 bin lira.", zor:true, r:{tur:"grafik", baslik:"Demir Ailesi (bin TL)", veri:[["Gelir",50],["Gider",44]]}},
            {s:"Bütçe hazırlanırken öncelik hangi harcamalara verilmelidir?", sec:["Eğlence harcamalarına","Kira, mutfak ve fatura gibi zorunlu giderlere","Hediye alışverişine","Oyuncak alışverişine"], d:1, a:"Önce zorunlu ihtiyaçlar karşılanır."}
          ]
        },
        {
          id: "4sos-15",
          ad: "Bilinçli Tüketici ve Tasarruf",
          simge: "♻️",
          ozet: "Alışverişte nelere dikkat edeceğimizi ve kaynaklarımızı israf etmeden kullanmayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Para verip bir ürün ya da hizmet satın alan herkes **tüketicidir**. Kalem alırken sen de bir tüketicisin! Peki **bilinçli tüketici** kimdir? İhtiyacını bilen, araştıran, hakkını arayan ve israf etmeyen kişidir."},
            {t:"baslik", m:"Bilinçli tüketici ne yapar?"},
            {t:"liste", m:["Alışverişe **ihtiyaç listesi** ile çıkar.", "Fiyatları ve kaliteyi **karşılaştırır**.", "Paketli ürünlerin **son tüketim tarihine** bakar.", "Ürünün üzerinde **TSE** gibi kalite ve güvenlik işaretlerini arar.", "Elektronik ürünlerde **garanti belgesini** ister.", "Mutlaka **fiş ya da fatura** alır.", "Reklamlara kanıp gereksiz ürün almaz."]},
            {t:"resim", r:{tur:"emoji", m:"📝 🛒 🔍 🧾"}, alt:"Liste yap, karşılaştır, etiketi oku, fişini al."},
            {t:"ornek", m:"Aldığın oyuncak eve gelince bozuk mu çıktı? Üzülme! **Fişinle birlikte** mağazaya git; ürünün **değiştirilmesini** ya da **paranın geri verilmesini** isteyebilirsin. Bu senin tüketici hakkındır. Sorun çözülmezse büyüklerin **Tüketici Hakem Heyeti**’ne başvurabilir."},
            {t:"baslik", m:"Tasarruf ve israf"},
            {t:"p", m:"Kaynakları gerektiği kadar, dikkatli kullanmaya **tasarruf**; gereksiz yere harcamaya **israf** denir. Yalnızca para değil; **su, elektrik, yiyecek ve zaman** da tasarruf edilebilir."},
            {t:"tablo", bas:["Kaynak","Tasarruf örneği"], sat:[["Su","Diş fırçalarken musluğu kapatmak"],["Elektrik","Boş odanın ışığını söndürmek"],["Yiyecek","Tabağına yiyebileceği kadar yemek almak"],["Kâğıt","Defterin iki yüzünü de kullanmak"],["Para","Harçlığın bir kısmını kumbaraya atmak"]]},
            {t:"resim", r:{tur:"emoji", m:"🚰 💡 🍽️ 🐷"}, alt:"Suyu, elektriği, yiyeceği ve parayı tutumlu kullanalım."},
            {t:"ipucu", m:"Kâğıt, cam, plastik ve metal atıkları **geri dönüşüm kutusuna** at. Böylece hem doğayı hem ülke ekonomisini korursun."}
          ],
          sorular: [
            {s:"Alışveriş yaptıktan sonra satıcıdan mutlaka ne almalıyız?", sec:["Reklam broşürü","Fiş ya da fatura","Poşet","Hediye paketi"], d:1, a:"Fiş ya da fatura, alışverişimizin kanıtıdır; hakkımızı ararken gerekir."},
            {s:"Paketli bir yiyecek alırken öncelikle neye bakmalıyız?", sec:["Paketin rengine","Reklamındaki şarkıya","Paketin büyüklüğüne","Son tüketim tarihine"], d:3, a:"Tarihi geçmiş yiyecekler sağlığımıza zarar verebilir."},
            {s:"Resme göre dişlerimizi fırçalarken su tasarrufu için ne yapmalıyız?", sec:["Musluğu kapatmalıyız","Suyu sonuna kadar açmalıyız","Dişlerimizi fırçalamamalıyız","Suyu akar hâlde bırakmalıyız"], d:0, a:"Fırçalarken musluğu kapatmak litrelerce suyu kurtarır.", r:{tur:"emoji", m:"🪥 🚰 💧"}},
            {s:"Aşağıdakilerden hangisi israftır?", sec:["Kullanmadığı oyuncağı ihtiyacı olana vermek","Defterin iki yüzünü de kullanmak","Yiyemeyeceği kadar yemeği tabağına alıp çöpe atmak","Harçlığını biriktirmek"], d:2, a:"Yiyeceği çöpe atmak israftır."},
            {s:"Bir ürünün belirlenen standartlara uygun üretildiğini gösteren işaret hangisidir?", sec:["AFAD","PTT","TSE","TBMM"], d:2, a:"TSE (Türk Standardları Enstitüsü) işareti ürünün standartlara uygun olduğunu gösterir."},
            {s:"Aşağıdakilerden hangisi bilinçli tüketici davranışıdır?", sec:["Alışverişe ihtiyaç listesi hazırlayarak çıkmak","Reklamda gördüğü her şeyi almak","Fiş almadan mağazadan çıkmak","Fiyatına hiç bakmadan alışveriş yapmak"], d:0, a:"Liste hazırlamak gereksiz harcamayı önler."},
            {s:"Resme göre elektrik tasarrufu yapan bir çocuk hangisini yapar?", sec:["Televizyonu izlemese de açık bırakır","Gündüz bütün lambaları yakar","Buzdolabının kapağını uzun süre açık tutar","Boş odanın ışığını söndürür"], d:3, a:"Kullanılmayan lambayı söndürmek elektrik tasarrufudur.", r:{tur:"emoji", m:"💡 ❌ 🔌"}},
            {s:"Kaan’ın yeni aldığı oyuncak araba bozuk çıktı. Kaan’ın fişi duruyor. Ne yapmalıdır?", sec:["Oyuncağı çöpe atmalı","Fişiyle birlikte mağazaya gidip değişim ya da iade istemeli","Hiçbir şey yapmamalı","Yenisini parasını ödeyerek satın almalı"], d:1, a:"Bozuk (ayıplı) ürünü fişle birlikte değiştirmek ya da iade etmek tüketici hakkıdır."},
            {s:"Ece’ye 3 kurşun kalem lazım. A markasının 3’lü paketi 45 lira. Aynı kalitedeki B markasının kalemleri tek tek satılıyor ve tanesi 18 lira. Ece hangisini almalı ve bu seçimle kaç lira tasarruf eder?", sec:["A paketini almalı, 9 lira tasarruf eder.","B kalemlerini almalı, 9 lira tasarruf eder.","A paketini almalı, 27 lira tasarruf eder.","İkisi de aynı tutar, fark etmez."], d:0, a:"B’den 3 kalem 3 × 18 = 54 lira eder. A paketi 45 lira. 54 − 45 = 9 lira tasarruf.", zor:true},
            {s:"Üç el fenerinin bilgileri şöyle: X – 80 lira, TSE işareti var, 2 yıl garantili. Y – 60 lira, TSE işareti yok, garantisi yok. Z – 95 lira, TSE işareti var, 2 yıl garantili, X ile aynı özelliklerde. Bilinçli bir tüketici hangisini seçer?", sec:["En ucuz olduğu için Y","En pahalı olduğu için Z","Y ile Z’yi birlikte","Güvenli ve daha uygun fiyatlı olduğu için X"], d:3, a:"X hem standartlara uygun ve garantili hem de aynı özellikteki Z’den ucuzdur.", zor:true},
            {s:"Bir aile ocak ayının sonunda su tasarrufu için önlemler aldı. Grafik ailenin su faturalarını gösteriyor. Grafiğe göre hangisi doğrudur?", sec:["Fatura her ay artmıştır.","Önlemler işe yaramış, fatura ocaktan nisana 90 lira azalmıştır.","En düşük fatura mart ayında gelmiştir.","Şubat faturası ocak faturasından yüksektir."], d:1, a:"Fatura 300 liradan 210 liraya düşmüştür: 300 − 210 = 90 lira.", zor:true, r:{tur:"grafik", baslik:"Su Faturası (TL)", veri:[["Ocak",300],["Şubat",280],["Mart",240],["Nisan",210]]}},
            {s:"Aşağıdakilerden hangisi geri dönüşüm kutusuna atılarak yeniden değerlendirilebilir?", sec:["Yemek artığı","Kullanılmış peçete","Cam şişe","Meyve kabuğu"], d:2, a:"Cam, geri dönüştürülerek yeniden kullanılabilir."}
          ]
        }
      ]
    },
    {
      ad: "Etkin Vatandaşlık",
      konular: [
        {
          id: "4sos-16",
          ad: "Çocuk Hakları ve Sorumluluklarımız",
          simge: "🧒",
          ozet: "Çocuk olarak sahip olduğumuz hakları ve bu hakların yanında gelen sorumlulukları öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Okula gitmek, oyun oynamak, hastalanınca tedavi olmak, fikrini söylemek... Bunlar sana verilmiş birer hediye değil, senin **hakkındır**! Dünyadaki bütün çocukların doğuştan sahip olduğu haklara **çocuk hakları** denir."},
            {t:"p", m:"Çocuk hakları, **Birleşmiş Milletler Çocuk Haklarına Dair Sözleşme** ile korunur. Bu sözleşme **20 Kasım 1989**’da kabul edilmiştir. Sözleşmeye göre **18 yaşına kadar herkes çocuktur**. Her yıl **20 Kasım**, Dünya Çocuk Hakları Günü olarak kutlanır."},
            {t:"resim", r:{tur:"emoji", m:"🏫 ⚽ 🏥 🏠 💬"}, alt:"Eğitim, oyun, sağlık, barınma ve düşünceni söyleme senin hakkın."},
            {t:"baslik", m:"Haklarımızdan bazıları"},
            {t:"liste", m:["**Yaşama ve sağlıklı büyüme hakkı**", "**Eğitim hakkı**", "**Oyun oynama ve dinlenme hakkı**", "**Bir ada ve vatandaşlığa sahip olma hakkı**", "**Düşüncesini söyleme ve kendisiyle ilgili kararlara katılma hakkı**", "**Korunma hakkı:** Şiddetten, ihmalden ve ağır işlerde çalıştırılmaktan korunma", "**Ayrım görmeme hakkı:** Dili, rengi, cinsiyeti ne olursa olsun her çocuk eşittir."]},
            {t:"baslik", m:"Her hakkın bir sorumluluğu vardır"},
            {t:"tablo", bas:["Hakkım","Sorumluluğum"], sat:[["Eğitim görmek","Okula düzenli gitmek, derslerime çalışmak"],["Oyun oynamak","Oyun kurallarına uymak, arkadaşlarıma saygı göstermek"],["Temiz bir çevrede yaşamak","Çevreyi kirletmemek, çöpleri kutuya atmak"],["Düşüncemi söylemek","Başkalarının düşüncesini de saygıyla dinlemek"],["Sağlıklı yaşamak","Kişisel temizliğime dikkat etmek, dengeli beslenmek"]]},
            {t:"resim", r:{tur:"emoji", m:"🧒👧🧒🏽👧🏻 🤝 🌍"}, alt:"Dünyanın her yerindeki bütün çocuklar aynı haklara sahiptir."},
            {t:"ipucu", m:"Haklarının çiğnendiğini düşünürsen susma: **Ailene, öğretmenine ya da güvendiğin bir büyüğe** anlat."}
          ],
          sorular: [
            {s:"Çocuk Haklarına Dair Sözleşme’ye göre kaç yaşına kadar herkes çocuk sayılır?", sec:["12","15","18","21"], d:2, a:"Sözleşmeye göre 18 yaşına kadar herkes çocuktur."},
            {s:"Aşağıdakilerden hangisi bir çocuk hakkıdır?", sec:["Eğitim görmek","Araba kullanmak","Seçimlerde oy kullanmak","Bir fabrikada tam gün çalışmak"], d:0, a:"Eğitim görmek her çocuğun hakkıdır."},
            {s:"Resimde hastalanan bir çocuğun hastanede tedavi edildiği görülüyor. Bu durum hangi hakla ilgilidir?", sec:["Oyun hakkı","Eğitim hakkı","İsim hakkı","Sağlık hakkı"], d:3, a:"Hastalanınca tedavi olmak sağlık hakkıdır.", r:{tur:"emoji", m:"🤒 🏥 👩‍⚕️"}},
            {s:"Dünya Çocuk Hakları Günü hangi tarihte kutlanır?", sec:["23 Nisan","20 Kasım","19 Mayıs","29 Ekim"], d:1, a:"Sözleşmenin kabul edildiği 20 Kasım, Dünya Çocuk Hakları Günü’dür."},
            {s:"Aşağıdakilerden hangisi bir sorumluluktur?", sec:["Oyun oynamak","Ödevlerini zamanında yapmak","Sağlık hizmeti almak","Bir ada sahip olmak"], d:1, a:"Ödev yapmak sorumluluğumuzdur; diğerleri haklarımızdır."},
            {s:"Resimde parkta oynayan çocuklar görülüyor. Çocuklar hangi haklarını kullanmaktadır?", sec:["Sağlık hakkı","Eğitim hakkı","Barınma hakkı","Oyun ve dinlenme hakkı"], d:3, a:"Oyun oynamak ve dinlenmek çocukların hakkıdır.", r:{tur:"emoji", m:"🛝 ⚽ 😀"}},
            {s:"‘Eğitim hakkım var.’ diyen bir öğrencinin bu hakla ilgili sorumluluğu hangisidir?", sec:["Okula düzenli gitmek ve derslerine çalışmak","Çöpleri kutuya atmak","Dişlerini fırçalamak","Oyun kurallarına uymak"], d:0, a:"Eğitim hakkının karşılığı okula düzenli gitmek ve çalışmaktır."},
            {s:"Aşağıdakilerden hangisi çocuk haklarına aykırıdır?", sec:["Çocukların aşı olması","Çocukların parkta oynaması","Bir çocuğun okula gönderilmeyip çalıştırılması","Çocukların fikirlerinin sorulması"], d:2, a:"Çocukların okuldan alıkonup çalıştırılması eğitim ve korunma haklarına aykırıdır."},
            {s:"4-C sınıfında gezi yeri seçilecek. Öğretmen her öğrencinin önerisini dinledi, sonra oylama yapıldı. Bu uygulamada çocukların hangi hakkı gözetilmiştir?", sec:["Barınma hakkı","Sağlık hakkı","İsim hakkı","Düşüncesini söyleme ve kararlara katılma hakkı"], d:3, a:"Fikirlerin dinlenmesi ve oylama, düşünceyi söyleme ve karara katılma hakkıdır.", zor:true},
            {s:"Tabloda hak ve sorumluluklar eşleştirilecek: Temiz bir çevrede yaşama hakkı → (I). Kütüphaneden yararlanma hakkı → (II). I ve II numaralı yerlere sırasıyla hangileri yazılmalıdır?", sec:["Çöpleri çöp kutusuna atmak – Kitapları yıpratmadan zamanında geri vermek","Derslere çalışmak – Dişlerini fırçalamak","Kitapları zamanında geri vermek – Erken yatmak","Oyun kurallarına uymak – Çöpleri kutuya atmak"], d:0, a:"Temiz çevre hakkının sorumluluğu çevreyi kirletmemek; kütüphane hakkının sorumluluğu kitapları korumaktır.", zor:true},
            {s:"Arda’nın bazı arkadaşları, sınıfa yeni gelen ve farklı bir şiveyle konuşan öğrenciyi oyunlarına almıyor. Bu davranış çocuk haklarının hangi ilkesine aykırıdır?", sec:["Her çocuğun bir adı olması","Her çocuğun aşı olması","Çocuklar arasında ayrım yapılmaması","Çocukların okula gitmesi"], d:2, a:"Konuşması farklı diye birini dışlamak ayrımcılıktır; her çocuk eşittir.", zor:true, r:{tur:"emoji", m:"🧒 🙅 😔"}},
            {s:"Çocuk hakları kimler için geçerlidir?", sec:["Yalnızca büyük şehirlerde yaşayan çocuklar için","Hiçbir ayrım yapılmadan dünyadaki bütün çocuklar için","Yalnızca okula giden çocuklar için","Yalnızca başarılı çocuklar için"], d:1, a:"Çocuk hakları ayrım gözetmeksizin bütün çocuklar içindir."}
          ]
        },
        {
          id: "4sos-17",
          ad: "Bağımsızlık, Millî Egemenlik ve Kamu Kurumları",
          simge: "🏛️",
          ozet: "Bağımsızlığın ve millî egemenliğin anlamını, bize hizmet eden kamu kurumlarını öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Bir ülkenin başka hiçbir devletin yönetimi altına girmeden, kendi kararlarını **kendisinin vermesine bağımsızlık** denir. Milletimiz bağımsızlığını Millî Mücadele ile kazanmıştır. **Bayrağımız** ve **İstiklal Marşımız** bağımsızlığımızın sembolleridir."},
            {t:"resim", r:{tur:"emoji", m:"🇹🇷 🎶 🕊️"}, alt:"Bayrağımız ve İstiklal Marşımız bağımsızlığımızın simgeleridir."},
            {t:"baslik", m:"Millî egemenlik"},
            {t:"p", m:"**Egemenlik**, yönetme yetkisi demektir. Bu yetkinin tek bir kişiye değil, **millete ait olmasına millî egemenlik** denir. Mustafa Kemal Atatürk bunu şu sözle anlatmıştır: ‘**Egemenlik kayıtsız şartsız milletindir.**’"},
            {t:"liste", m:["Millet, kendisini yönetecek kişileri **seçimle** belirler.", "Ülkemizde **18 yaşını dolduran** vatandaşlar oy kullanır.", "Seçilen **milletvekilleri**, Türkiye Büyük Millet Meclisinde (TBMM) millet adına yasaları yapar.", "TBMM **23 Nisan 1920**’de açılmıştır. Atatürk bu günü çocuklara armağan etmiştir: **23 Nisan Ulusal Egemenlik ve Çocuk Bayramı**."]},
            {t:"ornek", m:"Sınıf başkanını nasıl seçersiniz? Adaylar çıkar, herkes oy verir, en çok oyu alan başkan olur. İşte bu küçük bir **demokrasi** örneğidir. Kararı tek kişi değil, sınıfın tamamı verir."},
            {t:"p", m:"**Kamu kurumları:** Devletin, halkın ihtiyaçlarını karşılamak için kurduğu kurumlara **kamu kurumu** denir."},
            {t:"tablo", bas:["Kurum","Görevi"], sat:[["Okul","Eğitim ve öğretim hizmeti verir."],["Hastane","Sağlık hizmeti verir."],["Belediye","Çöpleri toplar, yol, park, su gibi hizmetleri sağlar."],["Valilik","İlin yönetiminden sorumludur; başında vali bulunur."],["Muhtarlık","Mahalle ya da köyün işleriyle ilgilenir."],["Emniyet (polis)","Güvenliğimizi sağlar."],["İtfaiye","Yangınları söndürür, kurtarma çalışması yapar."],["Nüfus müdürlüğü","Kimlik kartı verir; doğum, evlenme kayıtlarını tutar."],["PTT","Mektup ve kargo taşır."]]},
            {t:"resim", r:{tur:"emoji", m:"🏫 🏥 🚒 👮 📮"}, alt:"Okul, hastane, itfaiye, emniyet ve PTT bize hizmet eden kamu kurumlarıdır."},
            {t:"ipucu", m:"Kamu kurumlarının eşyaları **hepimizin ortak malıdır**. Park bankını, okul sırasını, otobüs koltuğunu kendi eşyamız gibi korumalıyız."}
          ],
          sorular: [
            {s:"Yönetme yetkisinin millete ait olmasına ne denir?", sec:["Kronoloji","Millî egemenlik","Tasarruf","Sözlü tarih"], d:1, a:"Yönetme yetkisinin millette olması millî egemenliktir."},
            {s:"‘Egemenlik kayıtsız şartsız milletindir.’ sözü kime aittir?", sec:["Mehmet Âkif Ersoy","Kâzım Karabekir","İsmet İnönü","Mustafa Kemal Atatürk"], d:3, a:"Bu söz Mustafa Kemal Atatürk’e aittir."},
            {s:"Resimdeki bayrağımız neyin sembolüdür?", sec:["Bağımsızlığımızın","Hava durumunun","Aile bütçesinin","Yer şekillerinin"], d:0, a:"Bayrağımız bağımsızlığımızın sembolüdür.", r:{tur:"emoji", m:"🇹🇷"}},
            {s:"Milletin seçtiği milletvekilleri yasaları nerede yapar?", sec:["Belediyede","Valilikte","Türkiye Büyük Millet Meclisinde","Muhtarlıkta"], d:2, a:"Yasalar TBMM’de yapılır."},
            {s:"Evde yangın çıktığında hangi kamu kurumu yardıma gelir?", sec:["Nüfus müdürlüğü","PTT","İtfaiye","Okul"], d:2, a:"Yangınları itfaiye söndürür. Acil durumda 112 aranır."},
            {s:"İstiklal Marşımızın şairi kimdir?", sec:["Mehmet Âkif Ersoy","Mustafa Kemal Atatürk","Şerife Bacı","Kâzım Karabekir"], d:0, a:"İstiklal Marşı’nı Mehmet Âkif Ersoy yazmıştır."},
            {s:"Resme göre hastalandığımızda sağlık hizmeti aldığımız kamu kurumu hangisidir?", sec:["Belediye","Valilik","Emniyet","Hastane"], d:3, a:"Sağlık hizmetini hastaneler verir.", r:{tur:"emoji", m:"🚑 🏥 👨‍⚕️"}},
            {s:"Mahalle halkının seçtiği ve mahallenin işleriyle ilgilenen görevli nerede çalışır?", sec:["Valilikte","Muhtarlıkta","Postanede","İtfaiyede"], d:1, a:"Mahallenin işleriyle muhtar ilgilenir; muhtarlıkta çalışır."},
            {s:"4-A sınıfı gezi için iki yer arasında kararsız kaldı. Öğretmen oylama yaptı; müze 18, hayvanat bahçesi 12 oy aldı ve sınıf müzeye gitti. Bu uygulama aşağıdakilerden hangisine benzer?", sec:["Milletin, yöneticilerini seçimle belirlemesine","Kararları tek bir kişinin vermesine","Bir ailenin bütçe yapmasına","Hava durumunun tahmin edilmesine"], d:0, a:"Oylamayla karar vermek, seçim ve demokrasi uygulamasına benzer.", zor:true},
            {s:"Üç durum veriliyor: (1) Sokaktaki çöpler toplanmıyor, park lambaları yanmıyor. (2) Ayşe’nin kimlik kartının süresi doldu. (3) Dedesi başka şehirdeki torununa koli gönderecek. Bu durumlarda sırasıyla hangi kurumlara başvurulur?", sec:["Nüfus müdürlüğü – Belediye – PTT","PTT – Nüfus müdürlüğü – Belediye","Belediye – PTT – Nüfus müdürlüğü","Belediye – Nüfus müdürlüğü – PTT"], d:3, a:"Çöp ve park işleri belediyenin, kimlik nüfus müdürlüğünün, koli gönderme PTT’nin işidir.", zor:true},
            {s:"‘Ülkemizde 18 yaşını dolduran vatandaşlar seçimlerde oy kullanarak milletvekillerini seçer.’ Bu durum neyin göstergesidir?", sec:["Kararları tek kişinin verdiğinin","Egemenliğin millete ait olduğunun","Seçimlerin önemsiz olduğunun","Yalnızca yöneticilerin oy kullandığının"], d:1, a:"Halkın yöneticilerini seçmesi egemenliğin millette olduğunu gösterir.", zor:true, r:{tur:"emoji", m:"🗳️ 🙋 🙋‍♀️"}},
            {s:"Bir ilin yönetiminden sorumlu olan en üst görevli kimdir?", sec:["Muhtar","Okul müdürü","Vali","İtfaiye eri"], d:2, a:"İlin yönetiminden vali sorumludur."}
          ]
        }
      ]
    },
    {
      ad: "Küresel Bağlantılar",
      konular: [
        {
          id: "4sos-18",
          ad: "Komşularımız, Dünya Ülkeleri ve Farklı Kültürler",
          simge: "🌍",
          ozet: "Komşu ülkelerimizi ve dünyadaki farklı kültürleri tanıyor, kültürlere saygı duymayı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Evinin çevresinde komşuların olduğu gibi, ülkemizin de komşuları vardır. Ülkemiz **Asya** ve **Avrupa** kıtalarında toprağı olan, üç tarafı denizlerle çevrili bir ülkedir. **Sekiz** ülkeyle kara sınırımız bulunur."},
            {t:"tablo", bas:["Komşumuz","Bize göre yönü","Başkenti"], sat:[["Yunanistan","Batı","Atina"],["Bulgaristan","Kuzeybatı","Sofya"],["Gürcistan","Kuzeydoğu","Tiflis"],["Ermenistan","Doğu","Erivan"],["Azerbaycan (Nahçıvan)","Doğu","Bakü"],["İran","Doğu","Tahran"],["Irak","Güneydoğu","Bağdat"],["Suriye","Güney","Şam"]]},
            {t:"resim", r:{tur:"emoji", m:"🇬🇷 🇧🇬 🇹🇷 🇬🇪 🇮🇷"}, alt:"Ülkemiz batıda Yunanistan ve Bulgaristan, doğuda Gürcistan ve İran gibi ülkelerle komşudur."},
            {t:"ipucu", m:"Denizlerimiz: **Kuzeyde Karadeniz**, **batıda Ege Denizi**, **güneyde Akdeniz**. Marmara Denizi ise tamamen ülkemizin içindedir."},
            {t:"baslik", m:"Dünyadan ülkeler"},
            {t:"tablo", bas:["Ülke","Başkenti","Kültüründen bir örnek"], sat:[["Japonya","Tokyo","Kimono giysisi, suşi, yemek çubukları"],["İtalya","Roma","Pizza ve makarna"],["Hindistan","Yeni Delhi","Sari adlı renkli giysi, baharatlı yemekler"],["Meksika","Meksiko","Sombrero adlı geniş şapka, mısır ekmeği"],["Çin","Pekin","Ejderha dansı, çay kültürü"]]},
            {t:"resim", r:{tur:"emoji", m:"👘 🍕 🥻 🌮 🐉"}, alt:"Her ülkenin kendine özgü giysileri, yemekleri ve gelenekleri vardır."},
            {t:"baslik", m:"Farklı kültürlere saygı"},
            {t:"p", m:"Dünyada insanlar farklı diller konuşur, farklı yemekler yer, farklı bayramlar kutlar. Ama hepimiz güleriz, oyun oynarız, ailemizi severiz. **Farklılıklar dünyamızın zenginliğidir.** Başka kültürleri merakla öğrenmek ve onlara saygı göstermek bizi daha anlayışlı insanlar yapar."},
            {t:"ornek", m:"Japonya’da da ülkemizdeki gibi eve girerken ayakkabılar çıkarılır: bu bir **benzerlik**. Japonya’da yemek çoğunlukla çubuklarla yenir, bizde ise çatal ve kaşıkla: bu bir **farklılık**. İkisi de doğrudur, yalnızca farklıdır."}
          ],
          sorular: [
            {s:"Aşağıdakilerden hangisi ülkemizin komşusudur?", sec:["Almanya","Mısır","Bulgaristan","İtalya"], d:2, a:"Bulgaristan kuzeybatı komşumuzdur."},
            {s:"Ülkemizin batısındaki komşusu hangisidir?", sec:["Yunanistan","İran","Irak","Gürcistan"], d:0, a:"Yunanistan batı komşumuzdur."},
            {s:"Ülkemizin toprakları hangi iki kıtada yer alır?", sec:["Asya ve Afrika","Avrupa ve Afrika","Asya ve Amerika","Asya ve Avrupa"], d:3, a:"Ülkemizin Asya ve Avrupa kıtalarında toprağı vardır.", r:{tur:"emoji", m:"🇹🇷 🌍"}},
            {s:"Ülkemizin güneyinde ve güneydoğusunda yer alan komşularımız hangileridir?", sec:["Yunanistan ve Bulgaristan","Suriye ve Irak","Gürcistan ve Ermenistan","Bulgaristan ve Gürcistan"], d:1, a:"Suriye güney, Irak güneydoğu komşumuzdur."},
            {s:"Ülkemizin kuzeyinde hangi deniz bulunur?", sec:["Akdeniz","Karadeniz","Ege Denizi","Kızıldeniz"], d:1, a:"Kuzeyimizde Karadeniz vardır."},
            {s:"Resimdeki kimono ve suşi hangi ülkenin kültürüne aittir?", sec:["İtalya","Meksika","Hindistan","Japonya"], d:3, a:"Kimono ve suşi Japon kültürünün ögeleridir.", r:{tur:"emoji", m:"👘 🍣 🥢"}},
            {s:"Sınıfımıza başka bir ülkeden yeni bir arkadaş geldi. Ona karşı en doğru davranış hangisidir?", sec:["Kültürünü merakla öğrenmek ve saygı göstermek","Konuşmasıyla alay etmek","Onu oyunlara almamak","Yemeklerini beğenmediğimizi söylemek"], d:0, a:"Farklı kültürlere saygı göstermek ve onları tanımak en doğrusudur."},
            {s:"Ülkemizin kaç ülke ile kara sınırı vardır?", sec:["6","7","8","9"], d:2, a:"Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye: 8 komşu."},
            {s:"Tablo şöyle: İran – başkenti Tahran – doğu komşumuz. Gürcistan – başkenti Tiflis – kuzeydoğu komşumuz. Yunanistan – başkenti Atina – batı komşumuz. Suriye – başkenti Şam – güney komşumuz. Bir gezgin ülkemizden kara yoluyla doğu sınırımızdan çıkıp girdiği ülkenin başkentine gidiyor. Gezgin hangi şehre varır?", sec:["Atina","Şam","Tiflis","Tahran"], d:3, a:"Tabloda doğu komşumuz İran’dır ve başkenti Tahran’dır.", zor:true},
            {s:"Japonya’dan gelen Yuki anlatıyor: ‘Bizde de eve girerken ayakkabılar çıkarılır. Ama biz yemeği çoğunlukla çubuklarla yeriz, bayramlarımız da sizinkinden farklıdır.’ Bu sözlerden hangi sonuç çıkarılır?", sec:["Kültürler arasında hem benzerlikler hem farklılıklar vardır.","Bütün ülkelerin kültürü tamamen aynıdır.","Kültürler arasında hiçbir ortak nokta yoktur.","Bir kültür diğerinden daha üstündür."], d:0, a:"Ayakkabı çıkarmak benzerlik, çubukla yemek ve bayramlar farklılıktır.", zor:true},
            {s:"Okulda ‘Dünya Mutfakları Günü’ düzenlendi. Öğrenciler İtalya’dan pizza, Japonya’dan suşi, Meksika’dan mısır ekmeği ve ülkemizden gözleme tanıttı. Bu etkinliğin asıl amacı nedir?", sec:["En lezzetli yemeği seçip diğerlerini elemek","Yalnızca kendi yemeğimizin güzel olduğunu göstermek","Farklı kültürleri tanımak ve onlara saygı duymayı öğrenmek","Öğrencilerin daha çok yemek yemesini sağlamak"], d:2, a:"Böyle etkinlikler farklı kültürleri tanımamızı ve saygı duymamızı sağlar.", zor:true, r:{tur:"emoji", m:"🍕 🍣 🌮 🫓"}},
            {s:"Aşağıdakilerden hangisi ülkemizin doğu komşularından biridir?", sec:["Bulgaristan","İran","Yunanistan","Suriye"], d:1, a:"İran doğu komşumuzdur. Bulgaristan ve Yunanistan batıda, Suriye güneydedir."}
          ]
        }
      ]
    }
  ]
});
