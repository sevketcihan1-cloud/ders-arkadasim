DERS_EKLE({
  sinif: 4,
  ders: "trafik",
  uniteler: [
    {
      ad: "Trafikte Güvenlik",
      konular: [
        {
          id: "4trf-01",
          ad: "Trafik İşaretleri ve İşaret Levhaları",
          simge: "🛑",
          ozet: "Yol kenarındaki levhaların şekil ve renklerine bakarak ne söylediklerini öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Yollarda konuşmadan anlaşmanın bir yolu var: **trafik işaretleri**! Levhalar, ışıklar ve yol çizgileri; yayalara ve sürücülere ne yapmaları gerektiğini söyler. Bu işaretler **herkes için aynı anlama** gelir."},
            {t:"baslik", m:"Levhanın şekli ipucu verir"},
            {t:"tablo", bas:["Levha türü", "Şekli ve rengi", "Ne söyler?"], sat:[["Tehlike uyarı işaretleri", "Üçgen, kırmızı çerçeveli", "Dikkat! İleride tehlike olabilir."], ["Yasaklama ve kısıtlama işaretleri", "Daire, kırmızı çerçeveli", "Bunu yapma!"], ["Mecburiyet işaretleri", "Daire, mavi zeminli", "Bunu yapmak zorundasın."], ["Bilgi işaretleri", "Kare ya da dikdörtgen, çoğunlukla mavi", "Burada şu var: hastane, durak, geçit..."]]},
            {t:"resim", r:{tur:"sekil", ad:"ucgen"}, alt:"Üçgen levha: ‘Dikkat, tehlike olabilir!’ der."},
            {t:"resim", r:{tur:"sekil", ad:"daire"}, alt:"Daire levha: yasak ya da mecburiyet bildirir."},
            {t:"baslik", m:"Mutlaka tanıman gereken işaretler"},
            {t:"liste", m:["**DUR levhası:** Kırmızı, sekiz köşeli. Sürücü mutlaka durur.", "**Okul geçidi:** Sürücülere yakında okul olduğunu, çocukların geçebileceğini bildirir.", "**Yaya geçidi:** Yayaların karşıya geçeceği yeri gösterir.", "**Yaya giremez:** Yayaların o yola girmesi yasaktır.", "**Bisiklet giremez:** O yola bisikletle girilmez.", "**Hastane:** Yakında hastane var; gürültü yapılmaz."]},
            {t:"resim", r:{tur:"emoji", m:"🛑 ⚠️ 🚸 🚷 🚳"}, alt:"Dur, dikkat, okul geçidi, yaya giremez, bisiklet giremez."},
            {t:"ornek", m:"Ela okul yolunda **üçgen** ve kırmızı çerçeveli bir levha gördü; içinde el ele iki çocuk vardı. Şekli üçgen olduğuna göre bu bir **uyarı** levhası. Sürücülere ‘Dikkat, okul geçidi var, yavaşla!’ diyor."},
            {t:"ipucu", m:"Trafik levhalarına yazı yazmak, çıkartma yapıştırmak, onları eğmek ya da sökmek **çok tehlikelidir**. Levha görünmezse kaza olabilir. Levhaları korumak hepimizin görevidir."}
          ],
          sorular: [
            {s:"Trafik işaret levhaları ne işe yarar?", sec:["Yolları süsler.", "Yayalara ve sürücülere ne yapacaklarını bildirir.", "Reklam yapar.", "Yolun adını değiştirir."], d:1, a:"Trafik levhaları yayalara ve sürücülere uyarı, yasak ve bilgi verir."},
            {s:"Tehlike uyarı işaretleri hangi şekildedir?", r:{tur:"sekil", ad:"ucgen"}, sec:["Daire", "Kare", "Üçgen", "Dikdörtgen"], d:2, a:"Tehlike uyarı işaretleri üçgen ve kırmızı çerçevelidir."},
            {s:"Kırmızı çerçeveli daire biçimindeki levhalar ne bildirir?", r:{tur:"sekil", ad:"daire"}, sec:["Yasaklama ve kısıtlama", "Yakındaki hastaneyi", "Otobüs durağını", "Yolun bittiğini"], d:0, a:"Daire biçimli kırmızı çerçeveli levhalar yasaklama ve kısıtlama bildirir."},
            {s:"DUR levhası hangi renktedir ve kaç köşelidir?", sec:["Mavi, dört köşeli", "Sarı, üç köşeli", "Yeşil, altı köşeli", "Kırmızı, sekiz köşeli"], d:3, a:"DUR levhası kırmızıdır ve sekiz köşelidir (sekizgen)."},
            {s:"Görseldeki işareti gören bir sürücü ne yapmalıdır?", r:{tur:"emoji", m:"🚸"}, sec:["Kornaya basıp hızlanmalı", "Yavaşlamalı, çocuklara dikkat etmeli", "Hemen park etmeli", "Geri dönmeli"], d:1, a:"Okul geçidi işareti çocukların geçebileceğini bildirir; sürücü yavaşlar ve dikkatli olur."},
            {s:"Kare ya da dikdörtgen biçimindeki mavi levhalar çoğunlukla ne verir?", sec:["Ceza", "Yasak", "Bilgi", "Tehlike uyarısı"], d:2, a:"Kare ve dikdörtgen levhalar bilgi işaretleridir: hastane, durak, yaya geçidi gibi."},
            {s:"Görseldeki işaret ne anlama gelir?", r:{tur:"emoji", m:"🚳"}, sec:["Bisiklet giremez", "Bisiklet yolu", "Bisiklet tamircisi", "Bisiklet park yeri"], d:0, a:"Üzeri çizili bisiklet işareti, o yola bisikletle girilemeyeceğini bildirir."},
            {s:"Hastane levhasının bulunduğu yerde sürücüler neye dikkat etmelidir?", sec:["Daha hızlı gitmeye", "Kornayı sık çalmaya", "Yol ortasında durmaya", "Gürültü yapmamaya"], d:3, a:"Hastane yakınında hastalar rahatsız olmasın diye gürültü yapılmaz, korna çalınmaz."},
            {s:"Trafik levhalarına çıkartma yapıştırmak neden yanlıştır?", sec:["Levha daha güzel görünür.", "Levha okunmaz ve kazaya yol açabilir.", "Levha daha dayanıklı olur.", "Çıkartmalar pahalıdır."], d:1, a:"Levha görünmez ya da okunmaz olursa sürücüler ve yayalar uyarıyı göremez; kaza olabilir."},
            {s:"Yağız yolda dört levha gördü: 1) Üçgen, kırmızı çerçeveli 2) Daire, mavi zeminli 3) Daire, kırmızı çerçeveli 4) Dikdörtgen, mavi. Hangi levha Yağız’a ‘Dikkat, ileride tehlike olabilir!’ demektedir?", sec:["1 numaralı levha", "2 numaralı levha", "3 numaralı levha", "4 numaralı levha"], d:0, zor:true, a:"Tehlike uyarı işaretleri üçgen ve kırmızı çerçevelidir. Bu, 1 numaralı levhadır."},
            {s:"Bir mahalledeki levhalar türlerine göre sayıldı. Grafiğe göre aşağıdakilerden hangisi doğrudur?", r:{tur:"grafik", baslik:"Mahalledeki Levhalar", veri:[["Uyarı",9],["Yasaklama",7],["Mecburiyet",3],["Bilgi",11]]}, sec:["En az levha yasaklama türündedir.", "Uyarı levhaları bilgi levhalarından fazladır.", "Mahallede toplam 28 levha vardır.", "Daire biçimli levhaların toplamı 10’dur."], d:3, zor:true, a:"Daire biçimli olanlar yasaklama (7) ve mecburiyet (3) levhalarıdır: 7 + 3 = 10. Toplam levha 30’dur."},
            {s:"Okulun önündeki ‘okul geçidi’ levhası fırtınada devrildi. Ceren bunu fark etti. Ceren’in yapması gereken en doğru davranış hangisidir?", sec:["Levhayı evine götürmek", "Görmezden gelip yoluna devam etmek", "Durumu bir yetişkine ya da okul yönetimine haber vermek", "Levhayı yolun ortasına koymak"], d:2, zor:true, a:"Levha olmazsa sürücüler uyarılmaz. Ceren durumu yetişkinlere bildirerek levhanın yerine konmasını sağlamalıdır."}
          ]
        },
        {
          id: "4trf-02",
          ad: "Trafik Işıkları, Yaya Geçitleri ve Güvenli Yollar",
          simge: "🚦",
          ozet: "Işıkların ne dediğini, karşıdan karşıya nerelerden geçeceğimizi ve güvenli yolu seçmeyi öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Kavşaklarda taşıtlar ve yayalar aynı anda geçmek isterse ne olur? Karışıklık! Bu yüzden **trafik ışıkları** sırayı belirler. Onlara **ışıklı trafik işaret cihazı** da denir."},
            {t:"resim", r:{tur:"emoji", m:"🔴 🟡 🟢"}, alt:"Kırmızı: dur. Sarı: hazırlan. Yeşil: geç."},
            {t:"tablo", bas:["Işık", "Taşıtlar için", "Yayalar için"], sat:[["Kırmızı", "Dur", "Dur, bekle"], ["Sarı", "Hazırlan", "(Yaya ışığında sarı yoktur)"], ["Yeşil", "Geç", "Önce kontrol et, sonra geç"]]},
            {t:"p", m:"Yayalar için olan ışıklarda **iki renk** bulunur: **kırmızı** (duran insan figürü) ve **yeşil** (yürüyen insan figürü). Yeşil yanıp sönmeye başladıysa süre bitiyor demektir; **geçmeye başlama, bir sonraki yeşili bekle**."},
            {t:"baslik", m:"Karşıya nereden geçilir?"},
            {t:"liste", m:["**Yaya geçidi:** Yola çizilmiş beyaz çizgili bölüm.", "**Okul geçidi:** Okul önlerindeki yaya geçidi.", "**Üst geçit:** Yolun üzerinden geçen köprü.", "**Alt geçit:** Yolun altından geçen tünel.", "**Işıklı kavşak:** Yaya ışığı yeşil yanınca geçilir.", "**Trafik polisinin ya da geçit görevlisinin** yönettiği yerler."]},
            {t:"resim", r:{tur:"emoji", m:"🚸 🌉 🚶 👮"}, alt:"Okul geçidi, üst geçit ve trafik polisi: güvenli geçiş yerleri."},
            {t:"p", m:"Okula giden iki yol düşün. Biri **kısa** ama kaldırımı yok, araçlar hızlı. Diğeri biraz **uzun** ama kaldırımı, ışığı ve yaya geçidi var. Hangisini seçersin? Her zaman **güvenli olanı**! Birkaç dakika fazla yürümek, tehlikeye girmekten iyidir."},
            {t:"ornek", m:"Işık yeşil yandı. Tuna hemen yola atılmadı. Önce **sola**, sonra **sağa**, sonra **yine sola** baktı. Araçların durduğunu görünce yaya geçidinden, koşmadan ve oyalanmadan karşıya geçti."},
            {t:"ipucu", m:"Kavşakta **trafik polisi** varsa onun işaretine uyulur. Trafik polisinin işareti, ışıklardan ve levhalardan **önce gelir**."}
          ],
          sorular: [
            {s:"Trafik ışıklarında kırmızı ışık ne anlama gelir?", r:{tur:"emoji", m:"🔴"}, sec:["Geç", "Hazırlan", "Dur", "Hızlan"], d:2, a:"Kırmızı ışık ‘dur’ demektir."},
            {s:"Yayalar için olan trafik ışıklarında hangi renkler bulunur?", sec:["Kırmızı ve yeşil", "Sarı ve mavi", "Yalnızca yeşil", "Kırmızı, sarı ve mavi"], d:0, a:"Yaya ışıklarında iki renk vardır: kırmızı ve yeşil."},
            {s:"Yolun üzerinden köprü şeklinde geçen yaya yoluna ne denir?", sec:["Alt geçit", "Kaldırım", "Kavşak", "Üst geçit"], d:3, a:"Yolun üstünden geçen köprü üst geçittir."},
            {s:"Taşıtlar için sarı ışık ne anlama gelir?", r:{tur:"emoji", m:"🟡"}, sec:["Dur ve motoru kapat", "Hazırlan", "Geri git", "Park et"], d:1, a:"Sarı ışık ‘hazırlan’ demektir."},
            {s:"Aşağıdakilerden hangisi güvenli bir geçiş yeri değildir?", sec:["Yaya geçidi", "Alt geçit", "Park etmiş iki arabanın arası", "Işıklı kavşak"], d:2, a:"Park etmiş arabaların arasından çıkan yayayı sürücüler göremez; burası tehlikelidir."},
            {s:"Yaya ışığı yeşilken yanıp sönmeye başladı. Henüz kaldırımda olan bir yaya ne yapmalıdır?", sec:["Geçmeye başlamamalı, bir sonraki yeşili beklemeli", "Koşarak geçmeli", "Yolun ortasında beklemeli", "Gözünü kapatıp geçmeli"], d:0, a:"Yanıp sönen yeşil, sürenin bittiğini gösterir. Geçişe başlanmaz, sonraki yeşil beklenir."},
            {s:"Görseldeki kişi kavşakta işaret veriyor. Işık yeşil yanıyor ama o ‘dur’ işareti yapıyor. Ne yapılmalıdır?", r:{tur:"emoji", m:"👮 ✋ 🟢"}, sec:["Işık yeşil olduğu için geçilir.", "Hızla geçilir.", "Korna çalınır.", "Trafik polisinin işaretine uyulur, durulur."], d:3, a:"Trafik polisinin işareti ışıklardan önce gelir. Polis dur diyorsa durulur."},
            {s:"Yeşil ışık yandığında yaya karşıya geçmeden önce ne yapmalıdır?", sec:["Hemen koşmalı", "Sola, sağa ve tekrar sola bakıp araçların durduğundan emin olmalı", "Telefonuna bakmalı", "Arkadaşını itmeli"], d:1, a:"Yeşil yansa bile önce sola, sağa, tekrar sola bakılır; araçların durduğu görülünce geçilir."},
            {s:"Yaya geçidi yolda nasıl gösterilir?", sec:["Kırmızı noktalarla", "Mavi oklarla", "Sarı dairelerle", "Beyaz kalın çizgilerle"], d:3, a:"Yaya geçitleri yola çizilmiş beyaz kalın çizgilerle gösterilir."},
            {s:"Derin’in okuluna iki yol var. A yolu 5 dakika sürüyor; kaldırımı yok ve yaya geçidi bulunmuyor. B yolu 9 dakika sürüyor; kaldırımı, ışıklı yaya geçidi ve üst geçidi var. Derin hangi yolu, neden seçmelidir?", sec:["A yolunu, çünkü daha kısa", "A yolunu, çünkü arabaları yakından görebilir", "B yolunu, çünkü daha güvenli", "B yolunu, çünkü daha uzun yürümek gerekir"], d:2, zor:true, a:"Yol seçerken kısalığa değil güvenliğe bakılır. B yolunda kaldırım ve güvenli geçiş yerleri vardır."},
            {s:"Bir okulun önünde bir saat boyunca yayaların karşıya nereden geçtiği sayıldı. Grafiğe göre kaç yaya güvenli olmayan bir yerden geçmiştir?", r:{tur:"grafik", baslik:"Yayalar Nereden Geçti?", veri:[["Yaya geçidi",18],["Üst geçit",10],["Araçların arası",6],["Yolun ortası",4]]}, sec:["10", "4", "6", "28"], d:0, zor:true, a:"Araçların arası (6) ve yolun ortası (4) güvenli değildir: 6 + 4 = 10 yaya."},
            {s:"Kavşakta ışıklar arızalandı ve sürekli sarı yanıp sönüyor. Yaya geçidinde bekleyen Asya ne yapmalıdır?", sec:["Sarı ışık ‘geç’ demek olduğundan koşmalı", "Çok dikkatli olmalı; araçların durduğundan emin olunca ya da bir yetişkinle birlikte geçmeli", "Işık düzelene kadar yolun ortasında beklemeli", "Gözünü ışıktan ayırmadan geçmeli"], d:1, zor:true, a:"Işık düzgün çalışmıyorsa geçiş daha risklidir. Çok dikkatli olunur, araçların durduğu görülmeden geçilmez."}
          ]
        },
        {
          id: "4trf-03",
          ad: "Yaya Olarak Trafik Kuralları",
          simge: "🚶",
          ozet: "Yolda yürürken ve karşıya geçerken uymamız gereken kuralları öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Okula, markete, parka yürürken sen de trafiğin bir parçasısın. Trafikte yürüyen kişiye **yaya** denir. Yayaların da uyması gereken kurallar vardır."},
            {t:"baslik", m:"Nerede yürürüm?"},
            {t:"liste", m:["Her zaman **kaldırımda** yürü. Kaldırımın taşıt yolundan uzak tarafını kullan.", "Kaldırım yoksa yolun **sol kenarından**, yani **araçların geliş yönüne karşı** yürü. Böylece gelen aracı görürsün.", "Arkadaşlarınla yan yana dizilip yolu kapatma; **tek sıra** ol.", "Kaldırımda koşma, itişme, top oynama."]},
            {t:"resim", r:{tur:"emoji", m:"🚶 ⬅️ 🚗"}, alt:"Kaldırım yoksa: yolun solundan, gelen aracı görerek yürü."},
            {t:"baslik", m:"Karşıya nasıl geçerim?"},
            {t:"tablo", bas:["Adım", "Yapılacak"], sat:[["1", "Yaya geçidi, ışık, alt ya da üst geçit bul"], ["2", "Kaldırımın kenarında dur"], ["3", "Önce sola, sonra sağa, sonra tekrar sola bak"], ["4", "Yol boşsa ya da araçlar durduysa geç"], ["5", "Koşmadan, oyalanmadan, en kısa yoldan (dik) geç"]]},
            {t:"p", m:"Sürücü seni görmezse duramaz. Akşam ve sisli havalarda **açık renkli** giysiler giy, çantana **reflektör** (ışığı yansıtan şerit) tak. Yürürken **telefona bakma, kulaklık takma**; çünkü trafikte hem gözlerin hem kulakların lazım."},
            {t:"resim", r:{tur:"emoji", m:"🌙 🦺 🔦 👀 👂"}, alt:"Karanlıkta görünür ol; gözün ve kulağın yolda olsun."},
            {t:"ornek", m:"Topun yola kaçtı. Ne yaparsın? Peşinden **koşmazsın**! Durursun, yolu kontrol edersin ya da bir yetişkinden yardım istersin. Top yenisiyle değişir, sen değişmezsin."},
            {t:"ipucu", m:"Duran otobüsün ya da servisin **hemen önünden ve arkasından** karşıya geçme. Araç uzaklaşsın, yol iki yönde de görünsün, sonra geç."}
          ],
          sorular: [
            {s:"Trafikte yürüyen kişiye ne denir?", sec:["Sürücü", "Yolcu", "Yaya", "Kaptan"], d:2, a:"Trafikte yürüyen kişi yayadır."},
            {s:"Yayalar yolda yürürken nereyi kullanmalıdır?", sec:["Taşıt yolunun ortasını", "Kaldırımı", "Bisiklet yolunu", "Tramvay raylarını"], d:1, a:"Yayalar kaldırımda yürür."},
            {s:"Kaldırım olmayan bir yolda yaya nereden yürümelidir?", r:{tur:"emoji", m:"🚶 ⬅️ 🚗"}, sec:["Yolun ortasından", "Yolun sağından, araçlara arkasını dönerek", "Yol çizgisinin üzerinden", "Yolun solundan, araçların geliş yönüne karşı"], d:3, a:"Kaldırım yoksa yolun sol kenarından yürünür; böylece gelen araçlar görülür."},
            {s:"Karşıya geçmeden önce hangi sırayla bakılır?", sec:["Sola, sağa, tekrar sola", "Yukarı, aşağı, yukarı", "Sağa, arkaya, sağa", "Yalnızca öne"], d:0, a:"Önce sola, sonra sağa, sonra tekrar sola bakılır."},
            {s:"Görseldeki durumda çocuk ne yapmalıdır?", r:{tur:"emoji", m:"⚽ ➡️ 🛣️ 🚗"}, sec:["Topun peşinden yola koşmalı", "Arabaya el sallayıp yola girmeli", "Durmalı, yolu kontrol etmeli ya da bir yetişkinden yardım istemeli", "Gözlerini kapatmalı"], d:2, a:"Yola kaçan topun peşinden koşulmaz. Durulur ve bir yetişkinden yardım istenir."},
            {s:"Akşam karanlığında yürüyen bir yaya ne yaparsa sürücüler onu daha kolay görür?", sec:["Koyu renk giysi giyerse", "Açık renk giysi giyer ve reflektör takarsa", "Yolun ortasından yürürse", "Şemsiyesini kapatırsa"], d:1, a:"Açık renk giysiler ve reflektör, karanlıkta yayanın fark edilmesini sağlar."},
            {s:"Karşıya geçerken aşağıdakilerden hangisi doğrudur?", sec:["Koşarak geçilir.", "Yolda durup arkadaşla konuşulur.", "Çapraz ve uzun yoldan geçilir.", "Koşmadan, oyalanmadan, en kısa yoldan geçilir."], d:3, a:"Koşmak düşmeye, oyalanmak yolda uzun kalmaya neden olur. En kısa yoldan, normal adımlarla geçilir."},
            {s:"Görseldeki yayanın davranışı neden tehlikelidir?", r:{tur:"emoji", m:"🚶 🎧 📱 🚗"}, sec:["Araçları göremez ve duyamaz.", "Telefonun şarjı biter.", "Kulaklık pahalıdır.", "Daha yavaş yürür."], d:0, a:"Telefona bakan ve kulaklık takan yaya, yaklaşan aracı ne görebilir ne duyabilir."},
            {s:"Otobüsten inen bir yaya karşıya geçmek için ne yapmalıdır?", sec:["Otobüsün hemen önünden geçmeli", "Otobüsün hemen arkasından koşmalı", "Otobüsün uzaklaşmasını bekleyip yolu görünce geçmeli", "Otobüsün altından bakmalı"], d:2, a:"Otobüs yolu kapatır; diğer sürücüler yayayı göremez. Otobüs gidince yol görünür ve güvenle geçilir."},
            {s:"Dört arkadaş kaldırımı olmayan bir köy yolunda yürüyor. Hangisi doğru davranmaktadır?", sec:["Ali: Yolun sağından, şarkı söyleyerek yürüyor.", "Buse: Yolun solundan, arkadaşlarıyla tek sıra hâlinde yürüyor.", "Cem: Yolun ortasından, top sektirerek yürüyor.", "Dila: Arkadaşlarıyla yan yana dizilip yolu kaplayarak yürüyor."], d:1, zor:true, a:"Kaldırımsız yolda sol kenardan ve tek sıra hâlinde yürünür. Bunu yapan Buse’dir."},
            {s:"Bir okulda öğrencilere ‘Karşıya geçerken en çok hangi hatayı yapıyorsun?’ diye soruldu. Grafiğe göre aşağıdakilerden hangisi doğrudur?", r:{tur:"grafik", baslik:"Yapılan Hatalar", veri:[["Koşarak geçme",10],["Bakmadan geçme",8],["Telefonla yürüme",5],["Geçit kullanmama",7]]}, sec:["En az yapılan hata geçit kullanmamaktır.", "Bakmadan geçenler, koşarak geçenlerden fazladır.", "Ankete 25 öğrenci katılmıştır.", "Koşarak geçme ve telefonla yürüme hatasını yapanlar toplam 15 kişidir."], d:3, zor:true, a:"10 + 5 = 15. En az yapılan hata telefonla yürüme (5), toplam katılım 30’dur."},
            {s:"Yağmurlu ve karanlık bir akşam, Nehir koyu lacivert montuyla eve yürüyecek. Sokak lambaları yanmıyor. Nehir’in güvenliği için en etkili önlem hangisidir?", sec:["Çantasına reflektör takıp açık renkli yağmurluğunu giymek", "Daha hızlı koşmak", "Yolun ortasından yürümek", "Kulaklıkla müzik dinlemek"], d:0, zor:true, a:"Karanlıkta en büyük tehlike görünmemektir. Reflektör ve açık renk giysi Nehir’i sürücülere gösterir."}
          ]
        },
        {
          id: "4trf-04",
          ad: "Taşıtlarda Yolcu Sorumlulukları",
          simge: "🚌",
          ozet: "Arabada, otobüste ve okul servisinde güvenli yolculuk için yapmamız gerekenleri öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Taşıtı kullanan kişiye **sürücü**, taşıtta yolculuk eden kişiye **yolcu** denir. Yolcu olmak ‘oturup beklemek’ gibi görünse de yolcuların da **sorumlulukları** vardır."},
            {t:"baslik", m:"Emniyet kemeri: hayat kurtaran kuşak"},
            {t:"p", m:"Araç aniden fren yaptığında vücudumuz öne doğru fırlamak ister. **Emniyet kemeri** bizi koltukta tutar. Yol kısa da olsa, arka koltukta da otursan kemerini **mutlaka** tak. Çocuklar **arka koltukta** oturur; küçük çocuklar için **çocuk koltuğu** ya da yükseltici kullanılır."},
            {t:"resim", r:{tur:"emoji", m:"🚗 🧒 💺 ✅"}, alt:"Arka koltuk + emniyet kemeri = güvenli yolculuk."},
            {t:"liste", m:["Kemerini tak, yolculuk bitene kadar çıkarma.", "Başını, elini, kolunu **camdan çıkarma**.", "Sürücüyle gereksiz konuşma, bağırma; **dikkatini dağıtma**.", "Kapı kollarıyla, düğmelerle oynama.", "Araç **tamamen durmadan** kapıyı açma.", "Araçtan **kaldırım tarafındaki kapıdan** in.", "Camdan dışarı çöp atma."]},
            {t:"baslik", m:"Okul servisi ve otobüste"},
            {t:"tablo", bas:["Ne zaman?", "Doğru davranış"], sat:[["Beklerken", "Kaldırımda bekle, yola inme, sıraya gir"], ["Binerken", "İtişmeden, sırayla bin"], ["Yolculukta", "Yerine otur, kemerini tak, ayakta dolaşma"], ["İnerken", "Araç tam durunca in, basamaklara dikkat et"], ["İndikten sonra", "Aracın önünden ve arkasından geçme; uzaklaşmasını bekle"]]},
            {t:"resim", r:{tur:"emoji", m:"🚸 🚌 🧒🧒🧒 ➡️"}, alt:"Servise sırayla binilir; rehber personelin uyarılarına uyulur."},
            {t:"ornek", m:"Servis okulun önünde yavaşladı. Efe çantasını alıp ayağa kalkmak istedi. Rehber abla ‘Servis durmadan kalkmıyoruz.’ dedi. Tam o sırada şoför fren yaptı. Efe oturduğu ve kemeri takılı olduğu için hiçbir şey olmadı."},
            {t:"ipucu", m:"Otobüs, metro ve tramvayda oturacak yer yoksa **tutunma demirlerinden** sıkıca tutun. Yaşlılara, hamilelere, engellilere ve bebekli yolculara **yer ver**."}
          ],
          sorular: [
            {s:"Taşıtta yolculuk eden kişiye ne denir?", sec:["Yolcu", "Yaya", "Sürücü", "Görevli"], d:0, a:"Taşıtta yolculuk eden kişi yolcudur; taşıtı kullanan ise sürücüdür."},
            {s:"Emniyet kemeri ne işe yarar?", r:{tur:"emoji", m:"💺 🧒 ✅"}, sec:["Aracı hızlandırır.", "Koltuğu süsler.", "Ani frende ve çarpışmada bizi koltukta tutar.", "Camı kapatır."], d:2, a:"Emniyet kemeri ani frende ve kazada vücudun fırlamasını engeller."},
            {s:"Çocuklar otomobilde nerede oturmalıdır?", sec:["Sürücünün kucağında", "Arka koltukta", "Ön koltukta", "Bagajda"], d:1, a:"Çocuklar için en güvenli yer arka koltuktur."},
            {s:"Aşağıdakilerden hangisi araçta yapılmaması gereken bir davranıştır?", sec:["Kemer takmak", "Sessizce oturmak", "Araç durunca inmek", "Başını camdan çıkarmak"], d:3, a:"Başı ya da kolu camdan çıkarmak çok tehlikelidir."},
            {s:"Otomobilden hangi taraftaki kapıdan inilmelidir?", sec:["Kaldırım tarafındaki kapıdan", "Yol tarafındaki kapıdan", "Bagaj kapağından", "Camdan"], d:0, a:"Yol tarafında araçlar geçer. Güvenli olan kaldırım tarafındaki kapıdır."},
            {s:"Görseldeki çocuklar servis beklerken nasıl davranmalıdır?", r:{tur:"emoji", m:"🧒🧒🧒 ⏳ 🚌"}, sec:["Yolun ortasında beklemeli", "Kaldırımda, sıraya girerek beklemeli", "Servise doğru koşmalı", "Birbirini itmeli"], d:1, a:"Servis kaldırımda, sıra hâlinde beklenir; yola inilmez."},
            {s:"Okul servisinden ne zaman inilir?", sec:["Servis yavaşlayınca", "Kapı açılır açılmaz atlayarak", "Okul görününce", "Servis tamamen durunca"], d:3, a:"Araç tamamen durmadan ayağa kalkılmaz ve inilmez."},
            {s:"Yolculukta sürücüyle neden gereksiz konuşulmaz?", sec:["Sürücüler konuşmayı sevmez.", "Araç daha çok yakıt harcar.", "Sürücünün dikkati dağılır ve kaza olabilir.", "Yolculuk daha uzun sürer."], d:2, a:"Sürücünün gözü ve aklı yolda olmalıdır. Dikkati dağılırsa kaza riski artar."},
            {s:"Görseldeki yolcuya otobüste kim yer vermelidir?", r:{tur:"emoji", m:"👵 🚌 💺"}, sec:["Hiç kimse", "Yalnızca şoför", "Oturan genç ve sağlıklı yolcular", "Yalnızca diğer yaşlılar"], d:2, a:"Yaşlılara, hamilelere ve engellilere yer vermek görgü kuralı ve yolcu sorumluluğudur."},
            {s:"Mete’nin babası ‘Market iki sokak ötede, kemere gerek yok.’ dedi. Mete ise kemerini taktı ve ‘Baba, lütfen sen de tak.’ dedi. Mete’nin davranışı için hangisi doğrudur?", sec:["Yanlıştır, kısa yolda kemer gereksizdir.", "Doğrudur, çünkü kaza kısa yolda da olabilir.", "Yanlıştır, çocuklar büyüklere bir şey söyleyemez.", "Doğrudur, çünkü kemer yalnızca çocuklar içindir."], d:1, zor:true, a:"Kazalar yolun uzunluğuna bakmaz. Kemer her yolculukta, herkes tarafından takılır."},
            {s:"Bir okul servisinde bir hafta boyunca görülen yanlış davranışlar sayıldı. Rehber personel en çok görülen iki davranış için sınıflarda bilgilendirme yapacak. Bilgilendirme hangi konularda olmalıdır?", r:{tur:"grafik", baslik:"Serviste Yanlış Davranışlar", veri:[["Kemer takmama",12],["Ayakta dolaşma",9],["Bağırma",6],["Camdan sarkma",2]]}, sec:["Bağırma ve camdan sarkma", "Ayakta dolaşma ve bağırma", "Kemer takmama ve camdan sarkma", "Kemer takmama ve ayakta dolaşma"], d:3, zor:true, a:"En yüksek iki sütun kemer takmama (12) ve ayakta dolaşmadır (9)."},
            {s:"Servisten inen İlkim’in evi yolun karşısında. Servis hâlâ kapısı açık, duruyor. İlkim’in yapması gereken en doğru davranış hangisidir?", sec:["Servis uzaklaşana kadar kaldırımda beklemek, yol iki yönde görününce yaya geçidinden geçmek", "Servisin önünden hızla karşıya koşmak", "Servisin arkasından başını uzatıp geçmek", "Servisin altından karşıya bakmak"], d:0, zor:true, a:"Duran servis yolu kapatır ve İlkim’i diğer sürücülerden gizler. Servis gidince yol görünür, güvenle geçilir."}
          ]
        },
        {
          id: "4trf-05",
          ad: "Bisiklet, Kaykay ve Paten Güvenliği",
          simge: "🚲",
          ozet: "Bisiklet, kaykay ve paten kullanırken kendimizi nasıl koruyacağımızı öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Rüzgârı yüzünde hissetmek harika! Ama bisiklet, kaykay ve paten **hızlı** araçlardır; düşünce canımız yanabilir. Güvenlik kurallarını bilirsen eğlencen yarıda kalmaz."},
            {t:"liste", m:["**Kask:** Başını korur. En önemlisi budur; çenenin altından bağlanır.", "**Dizlik ve dirseklik:** Düşünce diz ve dirseklerini korur.", "**Eldiven / bileklik:** Ellerini ve bileklerini korur.", "**Açık renkli ya da reflektörlü giysi:** Görünür olmanı sağlar.", "**Kapalı, bağcıkları sıkı ayakkabı:** Terlikle binilmez."]},
            {t:"resim", r:{tur:"emoji", m:"⛑️ 🧤 🦺 👟"}, alt:"Kask, eldiven, reflektörlü yelek, spor ayakkabı: koruyucu donanım."},
            {t:"baslik", m:"Bisikletimde neler olmalı?"},
            {t:"tablo", bas:["Parça", "Görevi"], sat:[["Fren (ön ve arka)", "Durmayı sağlar"], ["Zil", "Yayaları ve diğer sürücüleri uyarır"], ["Ön beyaz ışık, arka kırmızı ışık", "Karanlıkta görmeyi ve görünmeyi sağlar"], ["Reflektörler", "Işığı yansıtır, fark edilmeni sağlar"], ["Havası uygun lastikler", "Dengeli ve güvenli sürüş sağlar"]]},
            {t:"baslik", m:"Nerede, nasıl sürerim?"},
            {t:"liste", m:["Varsa **bisiklet yolunu** kullan. Park, bahçe gibi trafiğe kapalı alanlar çocuklar için en güvenli yerlerdir.", "Bisiklet bir **taşıttır**; trafik ışıklarına ve levhalara uyar.", "Gidonu **iki elinle** tut; telefonla, kulaklıkla sürme.", "Arkana, önüne **başka birini bindirme**; başka araca tutunma.", "Yaya geçidinden geçerken bisikletten **in, yürüterek geç**.", "**Kaykay ve paten** taşıt yolunda kullanılmaz; park ve oyun alanı gibi güvenli yerlerde kullanılır."]},
            {t:"resim", r:{tur:"emoji", m:"🚲 🛹 🛼 ➡️ 🏞️"}, alt:"Bisiklet, kaykay ve paten için en güvenli yer: parklar ve özel alanlar."},
            {t:"ornek", m:"Kuzey bisikletine binmeden önce **kontrol** yapar: Frenler tutuyor mu? Lastikler sert mi? Zil çalıyor mu? Zincir yerinde mi? Sonra kaskını takar. Bu kontrol bir dakika sürer ama büyük kazaları önler."},
            {t:"ipucu", m:"Kask ancak **doğru takılırsa** korur: Alnını örtmeli, sallanmamalı ve çene kayışı bağlı olmalı."}
          ],
          sorular: [
            {s:"Bisiklet sürerken başımızı koruyan donanım hangisidir?", r:{tur:"emoji", m:"⛑️"}, sec:["Dizlik", "Kask", "Eldiven", "Zil"], d:1, a:"Kask, düşme ve çarpmalarda başı korur."},
            {s:"Bisiklette yayaları uyarmak için ne kullanılır?", sec:["Fren", "Reflektör", "Pedal", "Zil"], d:3, a:"Zil, yayaları ve diğer sürücüleri sesle uyarır."},
            {s:"Kaykay ve paten nerede kullanılmalıdır?", r:{tur:"emoji", m:"🛹 🛼"}, sec:["Park ve oyun alanı gibi güvenli yerlerde", "Taşıt yolunda", "Otoparkta araçların arasında", "Yokuş aşağı caddede"], d:0, a:"Kaykay ve paten taşıt yolunda kullanılmaz; trafiğe kapalı güvenli alanlarda kullanılır."},
            {s:"Düşme anında diz ve dirseklerimizi ne korur?", sec:["Kask", "Zil", "Dizlik ve dirseklik", "Reflektör"], d:2, a:"Dizlik ve dirseklik, düşünce diz ve dirseklerin yaralanmasını önler."},
            {s:"Bisikletin arkasındaki ışık hangi renktedir?", sec:["Beyaz", "Kırmızı", "Yeşil", "Mavi"], d:1, a:"Bisikletlerde ön ışık beyaz, arka ışık kırmızıdır."},
            {s:"Aşağıdakilerden hangisi güvenli bir bisiklet sürüşüdür?", sec:["Tek elle sürmek", "Arkaya arkadaşını bindirmek", "Kulaklıkla müzik dinleyerek sürmek", "Gidonu iki elle tutarak bisiklet yolunda sürmek"], d:3, a:"Gidon iki elle tutulur ve varsa bisiklet yolu kullanılır."},
            {s:"Bisikletli, yaya geçidinden karşıya nasıl geçmelidir?", r:{tur:"emoji", m:"🚲 🚸"}, sec:["Bisikletten inip yürüterek", "Hızlanarak", "Zil çalıp durmadan", "Tek teker üzerinde"], d:0, a:"Yaya geçidinde bisikletten inilir ve bisiklet elle yürütülerek geçilir."},
            {s:"Bisiklete binmeden önce hangisi kontrol edilmelidir?", sec:["Bisikletin rengi", "Selenin markası", "Frenlerin tutup tutmadığı", "Sepetin büyüklüğü"], d:2, a:"Frenler durmayı sağlar; her sürüşten önce kontrol edilmelidir."},
            {s:"Bisiklet kullanan kişi trafik ışıklarına uymak zorunda mıdır?", sec:["Hayır, ışıklar yalnızca arabalar içindir.", "Hayır, bisiklet oyuncaktır.", "Evet, ama yalnızca geceleri.", "Evet, çünkü bisiklet de bir taşıttır."], d:3, a:"Bisiklet bir taşıttır; bisikletli de ışıklara ve levhalara uyar."},
            {s:"Rüzgâr kaskını taktı ama çene kayışını bağlamadı; kask başında sallanıyor. ‘Nasılsa kaskım var.’ dedi. Rüzgâr’ın durumu için hangisi doğrudur?", sec:["Tam güvendedir, kask başında olması yeterlidir.", "Güvende değildir; bağlanmamış kask düşme anında başından çıkabilir.", "Kask yalnızca yağmurdan korur.", "Çene kayışı yalnızca süs içindir."], d:1, zor:true, a:"Kask ancak doğru takılırsa korur. Kayışı bağlı olmayan kask düşerken baştan fırlar."},
            {s:"Bir parkta bisiklet, kaykay ve paten kullanan çocukların koruyucu donanımları sayıldı. 20 çocuğun her biri için hangi donanımı kullandığı işaretlendi. Grafiğe göre kaç çocuk kask kullanmamaktadır?", r:{tur:"grafik", baslik:"Kullanılan Donanım (20 çocuk)", veri:[["Kask",13],["Dizlik",8],["Dirseklik",6],["Eldiven",4]]}, sec:["13", "12", "7", "14"], d:2, zor:true, a:"20 çocuktan 13’ü kask kullanıyor. 20 − 13 = 7 çocuk kask kullanmıyor."},
            {s:"Hava kararmak üzere. Ozan’ın bisikletinde zil ve fren var ama ışık ve reflektör yok. Ozan’ın evi parktan 10 dakika uzakta ve yol taşıt trafiğine açık. Ozan için en güvenli seçenek hangisidir?", sec:["Bisikletten inip kaldırımda yürüterek eve gitmek", "Çok hızlı sürerek eve yetişmek", "Bir arabanın arkasına tutunmak", "Yolun ortasından sürmek"], d:0, zor:true, a:"Işık ve reflektör olmadan karanlıkta sürücüler Ozan’ı göremez. En güvenlisi bisikleti kaldırımda yürütmektir."}
          ]
        },
        {
          id: "4trf-06",
          ad: "Trafikle İlgili Meslekler ve Kurumlar",
          simge: "👮",
          ozet: "Trafiğin güvenli akması için çalışan meslekleri ve kurumları tanıyoruz.",
          anlatim: [
            {t:"p", m:"Sen okula giderken yolların açık, ışıkların çalışır, otobüslerin zamanında olması tesadüf değil. Bunun için pek çok **meslek** ve **kurum** birlikte çalışır."},
            {t:"baslik", m:"Trafikle ilgili meslekler"},
            {t:"tablo", bas:["Meslek", "Ne yapar?"], sat:[["Trafik polisi", "Trafiği düzenler, kurallara uyulup uyulmadığını denetler"], ["Şoför", "Otobüs, kamyon, taksi gibi kara taşıtlarını kullanır"], ["Makinist", "Tren kullanır"], ["Vatman", "Tramvay ve metro kullanır"], ["Pilot", "Uçak kullanır"], ["Kaptan", "Gemi, vapur kullanır"], ["Oto tamircisi", "Taşıtların bakım ve onarımını yapar"], ["Ambulans görevlisi", "Kazalarda yaralılara ilk müdahaleyi yapar"]]},
            {t:"resim", r:{tur:"emoji", m:"👮 🚌 🚆 ✈️ 🚢"}, alt:"Trafik polisi, şoför, makinist, pilot, kaptan."},
            {t:"baslik", m:"Trafikle ilgili kurumlar"},
            {t:"liste", m:["**Emniyet Genel Müdürlüğü (trafik polisi):** Trafiği denetler, kazalara müdahale eder.", "**Jandarma:** Polisin görev alanı dışındaki yerlerde, köy ve kırsal yollarda trafiği denetler.", "**Karayolları Genel Müdürlüğü:** Şehirler arası yolları, köprüleri, tünelleri yapar ve bakımını üstlenir.", "**Belediyeler:** Şehir içi yolları, kaldırımları, ışıkları yapar; toplu taşıma hizmeti verir.", "**Sağlık Bakanlığı:** 112 ambulansları ile kazazedelere ulaşır.", "**Millî Eğitim Bakanlığı:** Okullarda trafik eğitimi verir."]},
            {t:"resim", r:{tur:"emoji", m:"🚓 🚑 🚒 🛣️ 🏫"}, alt:"Polis, ambulans, itfaiye, yol yapımı ve eğitim: trafik güvenliği ekip işidir."},
            {t:"ornek", m:"Mahalledeki yaya geçidinin çizgileri silinmiş. Kime haber verilir? Şehir içi yollar **belediyenin** işidir. Mahalleli belediyeye başvurur, çizgiler yeniden boyanır."},
            {t:"p", m:"**Ambulans, itfaiye ve polis araçları** görev başındayken **geçiş üstünlüğüne** sahiptir. Sirenlerini duyan sürücüler yol verir; yayalar da karşıya geçmek için bekler."},
            {t:"ipucu", m:"Trafik polisi seni durdurup bir şey söylerse korkma; o, güvenliğin için orada. Yolda kaybolursan yardım isteyebileceğin kişilerden biri de trafik polisidir."}
          ],
          sorular: [
            {s:"Trafiği düzenleyen ve kurallara uyulup uyulmadığını denetleyen meslek hangisidir?", r:{tur:"emoji", m:"👮 🚦"}, sec:["Trafik polisi", "Makinist", "Kaptan", "Pilot"], d:0, a:"Trafik polisi trafiği düzenler ve denetler."},
            {s:"Tren kullanan kişiye ne denir?", sec:["Kaptan", "Pilot", "Makinist", "Şoför"], d:2, a:"Treni makinist kullanır."},
            {s:"Tramvay ve metro kullanan kişiye ne ad verilir?", sec:["Kaptan", "Pilot", "Muavin", "Vatman"], d:3, a:"Tramvay ve metroyu vatman kullanır."},
            {s:"Görseldeki taşıtı kullanan kişi hangisidir?", r:{tur:"emoji", m:"🚢 ⚓"}, sec:["Pilot", "Kaptan", "Makinist", "Vatman"], d:1, a:"Gemi ve vapuru kaptan kullanır."},
            {s:"Şehirler arası yolları, köprüleri ve tünelleri yapan kurum hangisidir?", sec:["Millî Eğitim Bakanlığı", "Sağlık Bakanlığı", "Karayolları Genel Müdürlüğü", "Okul yönetimi"], d:2, a:"Şehirler arası yolların yapım ve bakımı Karayolları Genel Müdürlüğünün görevidir."},
            {s:"Şehir içindeki kaldırımları ve yaya geçidi çizgilerini yapmak hangi kurumun görevidir?", sec:["Belediye", "Jandarma", "Hastane", "Okul"], d:0, a:"Şehir içi yollar, kaldırımlar ve ışıklar belediyenin sorumluluğundadır."},
            {s:"Görseldeki araç sirenini çalarak geliyor. Yayalar ve sürücüler ne yapmalıdır?", r:{tur:"emoji", m:"🚑 🚨"}, sec:["Önüne geçip el sallamalı", "Yarışmalı", "Korna çalmalı", "Yol vermeli, geçmesini beklemeli"], d:3, a:"Ambulans geçiş üstünlüğüne sahiptir. Sürücüler yol verir, yayalar bekler."},
            {s:"Köy ve kırsal yollarda trafiği kim denetler?", sec:["Belediye zabıtası", "Jandarma", "Okul müdürü", "Muhtar"], d:1, a:"Polisin görev alanı dışındaki köy ve kırsal yollarda trafiği jandarma denetler."},
            {s:"Taşıtların bakım ve onarımını yapan meslek hangisidir?", sec:["Vatman", "Trafik polisi", "Oto tamircisi", "Pilot"], d:2, a:"Araçların bakım ve onarımını oto tamircisi yapar. Bakımlı araç daha güvenlidir."},
            {s:"Kavşakta ışık yeşile döndü. Tam o sırada dört araç kavşağa yaklaştı: sireni çalan bir ambulans, sireni çalan bir itfaiye aracı, tepe lambası yanan bir polis aracı ve bir okul servisi. Sürücüler bu araçlardan hangisine geçiş üstünlüğü tanımak zorunda değildir?", sec:["Ambulans", "İtfaiye aracı", "Polis aracı", "Okul servisi"], d:3, zor:true, a:"Ambulans, itfaiye ve polis araçları görev başında geçiş üstünlüğüne sahiptir. Okul servisinin geçiş üstünlüğü yoktur."},
            {s:"Ada’nın sokağında dört sorun var: 1) Trafik ışığı bozuk. 2) Kaldırım taşları kırık. 3) Bir sürücü hep kırmızıda geçiyor. 4) Otobüs durağının camı kırık. Bu sorunlardan hangisi için belediyeye değil, trafik polisine haber verilir?", sec:["1", "2", "3", "4"], d:2, zor:true, a:"Işık, kaldırım ve durak belediyenin işidir. Kural ihlali yapan sürücüyü trafik polisi denetler."},
            {s:"Bir sınıfta öğrencilere ‘Büyüyünce trafikle ilgili hangi mesleği yapmak istersin?’ diye soruldu. Grafiğe göre aşağıdakilerden hangisi doğrudur?", r:{tur:"grafik", baslik:"İstenen Meslekler", veri:[["Pilot",9],["Trafik polisi",6],["Makinist",3],["Kaptan",6]]}, sec:["Hava taşıtı kullanmak isteyenler, deniz taşıtı kullanmak isteyenlerden 3 fazladır.", "Makinist olmak isteyenler en çoktur.", "Ankete 20 öğrenci katılmıştır.", "Trafik polisi olmak isteyenler kaptan olmak isteyenlerden fazladır."], d:0, zor:true, a:"Pilot (hava) 9, kaptan (deniz) 6 kişidir: 9 − 6 = 3. Toplam 24 öğrenci katılmıştır."}
          ]
        },
        {
          id: "4trf-07",
          ad: "Trafikte Sabır, Saygı ve Sorumlu Davranış",
          simge: "🤝",
          ozet: "Trafikte sabırlı, saygılı ve sorumlu olmanın kazaları nasıl önlediğini öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Trafik, binlerce insanın **aynı yolu paylaşmasıdır**. Herkes bir yere yetişmek ister. Herkes ‘önce ben!’ derse kimse ilerleyemez. Trafikte en önemli üç kelime: **sabır, saygı, sorumluluk**."},
            {t:"p", m:"**Sabır:** Kırmızı ışıkta beklemek, otobüs kuyruğunda sıranı beklemek, yaşlı bir yayanın geçmesini beklemek **sabırdır**. Aceleyle kazanılan birkaç saniye, bir kazaya değmez."},
            {t:"resim", r:{tur:"emoji", m:"🔴 🧒 ⏳ 😊"}, alt:"Kırmızıda sabırla beklemek güvenli davranıştır."},
            {t:"baslik", m:"Saygı"},
            {t:"liste", m:["Otobüse binerken **inenlere öncelik ver**.", "Kaldırımda yaşlılara, engellilere, bebek arabalı ailelere **yol ver**.", "Görme engelliler için yapılan **sarı kabartmalı yolu** ve rampaları kapatma.", "Gereksiz gürültü yapma; bağırma, sürücülere el kol hareketi yapma.", "Hata yapan birine kızmak yerine anlayışlı ol; sen de hata yapabilirsin."]},
            {t:"baslik", m:"Sorumluluk"},
            {t:"tablo", bas:["Sorumlu davranış", "Sorumsuz davranış"], sat:[["Kuralları kimse görmese de uygulamak", "‘Polis yok’ diye kırmızıda geçmek"], ["Küçük kardeşinin elinden tutmak", "Kardeşini yolda yalnız bırakmak"], ["Büyükleri kemer için nazikçe uyarmak", "Sürücüyü ‘Daha hızlı git!’ diye zorlamak"], ["Yol kenarında top oynamamak", "Araçlara tutunmak, yola taş atmak"]]},
            {t:"resim", r:{tur:"emoji", m:"🧑‍🦯 🟨 👵 🤝 🧒"}, alt:"Trafikte yardıma ihtiyacı olanlara yol vermek ve yardım etmek saygıdır."},
            {t:"ornek", m:"Işıkta bekleyen Doruk’un yanındaki çocuklar ‘Araba yok, geçelim!’ deyip kırmızıda geçti. Doruk bekledi. Çünkü biliyordu ki kural, **polis ya da araba varken değil, her zaman** geçerlidir. Üstelik küçük çocuklar büyükleri **örnek alır**."},
            {t:"ipucu", m:"Trafikte **öfke** kötü bir yol arkadaşıdır. Geciktiysen derin bir nefes al: Geç kalmak telafi edilir, kaza edilmez."}
          ],
          sorular: [
            {s:"Kırmızı ışıkta, yol boş olsa bile yeşili beklemek hangi değerle ilgilidir?", r:{tur:"emoji", m:"🔴 🧒 ⏳"}, sec:["Cesaret", "Sabır", "Merak", "Cömertlik"], d:1, a:"Acele etmeden beklemek sabırdır."},
            {s:"Otobüse binerken önce ne yapılmalıdır?", sec:["Hemen içeri girilmeli", "Kapı önünde durulmalı", "İnenler itilmeli", "İnen yolcuların inmesi beklenmeli"], d:3, a:"Önce inenlere yol verilir, sonra binilir. Bu saygılı davranıştır."},
            {s:"Kaldırımlardaki sarı kabartmalı yol kimler için yapılmıştır?", r:{tur:"emoji", m:"🧑‍🦯 🟨"}, sec:["Görme engelliler", "Bisikletliler", "Kaykaycılar", "Motosikletliler"], d:0, a:"Sarı kabartmalı yol, görme engellilerin bastonlarıyla yönlerini bulması içindir."},
            {s:"Aşağıdakilerden hangisi trafikte sorumsuz bir davranıştır?", sec:["Kardeşinin elinden tutmak", "Kemerini takmak", "Hareket hâlindeki araca tutunmak", "Kaldırımda yürümek"], d:2, a:"Hareket eden araca tutunmak çok tehlikelidir ve sorumsuzluktur."},
            {s:"‘Kuralları kimse görmese de uygulamak’ hangi kavramla ilgilidir?", sec:["Sorumluluk", "Öfke", "Acelecilik", "Bencillik"], d:0, a:"Denetleyen olmasa da doğru olanı yapmak sorumluluktur."},
            {s:"Görseldeki kişi karşıya geçmekte zorlanıyor. Yanındaki çocuk ne yapmalıdır?", r:{tur:"emoji", m:"👵 🚸 🧒"}, sec:["Önüne geçip koşmalı", "Görmezden gelmeli", "‘Yardım edebilir miyim?’ diye sorup birlikte geçmeli", "Arkasından bağırmalı"], d:2, a:"İhtiyacı olana nazikçe yardım teklif etmek saygılı ve sorumlu davranıştır."},
            {s:"Araçta sürücüye aşağıdakilerden hangisi söylenmemelidir?", sec:["‘Kemerini takar mısın?’", "‘Daha hızlı git, sollayalım!’", "‘Yavaş gidebilir miyiz?’", "‘Işık kırmızı yanıyor.’"], d:1, a:"Sürücüyü hız yapmaya zorlamak kazaya davet çıkarır."},
            {s:"Trafikte öfkelenen birinin yapması gereken en doğru şey hangisidir?", sec:["Bağırmak", "Korna çalmak", "Yola taş atmak", "Derin nefes alıp sakinleşmek"], d:3, a:"Öfke dikkati dağıtır. Sakinleşmek hem kendimizi hem başkalarını korur."},
            {s:"Aşağıdakilerden hangisi trafikte saygılı bir davranıştır?", sec:["Bebek arabalı aileye kaldırımda yol vermek", "Rampanın önüne bisiklet bırakmak", "Durakta sıranın önüne geçmek", "Sürücülere el kol hareketi yapmak"], d:0, a:"Kaldırımı paylaşmak ve yol vermek saygıdır."},
            {s:"Işıkta bekleyen Doruk’un yanında anaokuluna giden küçük bir çocuk var. Bazı büyükler ‘Araba yok.’ diyerek kırmızıda geçti. Doruk beklemeye devam etti. Doruk’un davranışının en önemli yararı hangisidir?", sec:["Okula daha erken varması", "Büyüklerden daha akıllı görünmesi", "Hem kendini koruması hem de küçük çocuğa doğru örnek olması", "Işığın daha çabuk yeşile dönmesi"], d:2, zor:true, a:"Doruk kurala uyarak güvende kalır; küçük çocuk da onu görerek doğru davranışı öğrenir."},
            {s:"Bir durakta sabah otobüs bekleyen 30 kişinin davranışları gözlendi. Grafiğe göre kaç kişi saygılı ve sabırlı davranmamıştır?", r:{tur:"grafik", baslik:"Duraktaki Davranışlar", veri:[["Sırada bekledi",19],["Öne geçti",6],["İnenleri beklemedi",5]]}, sec:["5", "11", "6", "19"], d:1, zor:true, a:"Öne geçenler (6) ve inenleri beklemeyenler (5): 6 + 5 = 11 kişi."},
            {s:"Servis trafik yüzünden gecikti. Bazı öğrenciler şoföre ‘Kırmızıda geç, geç kalacağız!’ diye bağırdı. Melis ise ‘Geç kalırsak öğretmene durumu anlatırız, güvenli gidelim.’ dedi. Melis’in düşüncesinin dayandığı fikir hangisidir?", sec:["Geç kalmak hiç önemli değildir.", "Şoförler öğrencilerin her dediğini yapmalıdır.", "Kırmızı ışık yalnızca yayalar içindir.", "Gecikme telafi edilebilir ama kaza telafi edilemez."], d:3, zor:true, a:"Melis güvenliği zamandan önemli görüyor: geç kalmak açıklanabilir, kazanın sonucu ise geri alınamaz."}
          ]
        },
        {
          id: "4trf-08",
          ad: "Trafik Kazalarında İlk Yardım ve Acil Numaralar",
          simge: "🚑",
          ozet: "Bir kaza gördüğümüzde ne yapacağımızı, 112’yi nasıl arayacağımızı ve ilk yardım çantasını öğreniyoruz.",
          anlatim: [
            {t:"p", m:"Kurallara uysak da bazen kazalar olabilir. Böyle bir anda **panik yapmamak** ve **doğru kişilere hızlıca haber vermek** hayat kurtarır."},
            {t:"p", m:"**İlk yardım**, sağlık görevlileri gelene kadar **olay yerinde**, eldeki imkânlarla ve **ilaç kullanmadan** yapılan uygulamalardır. İlk yardımı **eğitim almış kişiler** yapar. Çocukların en önemli görevi **yardım çağırmaktır**."},
            {t:"baslik", m:"Kaza gördüm, ne yapmalıyım?"},
            {t:"liste", m:["**Önce kendi güvenliğin:** Yola koşma, güvenli bir yerde dur.", "**Sakin ol**, derin nefes al.", "Yakındaki bir **yetişkine haber ver**.", "Yetişkin yoksa **112**’yi ara.", "Yaralıya **dokunma, onu hareket ettirme, su içirme**.", "Olay yerinde kalabalık yapma; görevlilere yer aç."]},
            {t:"resim", r:{tur:"emoji", m:"📞 1️⃣1️⃣2️⃣ 🚑 🚒 🚓"}, alt:"112: ambulans, itfaiye, polis ve jandarma için tek acil çağrı numarası."},
            {t:"tablo", bas:["Görevli sorar", "Sen söylersin"], sat:[["Kimsiniz?", "Adın ve soyadın"], ["Ne oldu?", "‘İki araba çarpıştı.’ gibi kısa bilgi"], ["Neredesiniz?", "Sokak, cadde adı; yakındaki okul, market gibi bilinen bir yer"], ["Kaç kişi yaralı?", "Gördüğün kadarını söyle"]]},
            {t:"p", m:"Görevli ‘kapatabilirsin’ demeden **telefonu kapatma**. 112 **ücretsizdir** ve günün her saati aranabilir. **Şaka için ya da gereksiz yere aranmaz**; çünkü o sırada gerçekten yardıma ihtiyacı olan biri hatta bekliyor olabilir."},
            {t:"p", m:"Taşıtlarda **ilk yardım çantası** bulundurmak zorunludur. İçinde sargı bezi, gazlı bez, yara bandı, üçgen sargı, flaster, makas, çengelli iğne, tek kullanımlık eldiven ve el feneri gibi malzemeler bulunur. **İlaç bulunmaz.**"},
            {t:"resim", r:{tur:"emoji", m:"🧰 🩹 ✂️ 🧤 🔦"}, alt:"İlk yardım çantası: yara bandı, makas, eldiven, el feneri... İlaç yok!"},
            {t:"ipucu", m:"Ev adresini ve anne babandan birinin telefon numarasını **ezbere bil**. Acil durumda en çok işine yarayacak bilgiler bunlardır."}
          ],
          sorular: [
            {s:"Ülkemizde acil durumlarda aranan tek acil çağrı numarası hangisidir?", r:{tur:"emoji", m:"📞 🚑"}, sec:["121", "211", "112", "102"], d:2, a:"Ambulans, itfaiye, polis ve jandarma için tek acil çağrı numarası 112’dir."},
            {s:"Sağlık görevlileri gelene kadar olay yerinde ilaçsız yapılan uygulamalara ne denir?", sec:["İlk yardım", "Ameliyat", "Tedavi", "Aşı"], d:0, a:"Olay yerinde, ilaç kullanmadan yapılan uygulamalar ilk yardımdır."},
            {s:"Bir kaza gören çocuğun ilk dikkat etmesi gereken şey nedir?", sec:["Yaralıyı taşımak", "Fotoğraf çekmek", "Yola koşmak", "Kendi güvenliğini sağlamak"], d:3, a:"Önce kendi güvenliğimizi sağlarız; yola koşmaz, güvenli yerde dururuz."},
            {s:"Aşağıdakilerden hangisi ilk yardım çantasında bulunmaz?", r:{tur:"emoji", m:"🧰 🩹 ✂️ 🧤"}, sec:["Sargı bezi", "Ağrı kesici ilaç", "Makas", "Yara bandı"], d:1, a:"İlk yardım ilaçsız yapılır; çantada ilaç bulunmaz."},
            {s:"Kazada yaralanan birine ilk yardımı kim yapmalıdır?", sec:["Olay yerindeki en küçük çocuk", "Meraklı kalabalık", "İlk yardım eğitimi almış kişiler", "Yoldan ilk geçen kişi"], d:2, a:"Yanlış müdahale zarar verebilir. İlk yardımı eğitim almış kişiler yapar."},
            {s:"112’yi arayan biri telefonu ne zaman kapatmalıdır?", sec:["Görevli ‘kapatabilirsiniz’ dediğinde", "Adını söyler söylemez", "Ambulans sesi duyunca", "Hemen, hiç konuşmadan"], d:0, a:"Görevlinin başka sorusu olabilir. O ‘kapatabilirsiniz’ diyene kadar hatta kalınır."},
            {s:"Kaza yerinde yaralı biri için aşağıdakilerden hangisi yapılmamalıdır?", sec:["112’yi aramak", "Yetişkine haber vermek", "Görevlilere yer açmak", "Yaralıyı çekip kaldırmaya çalışmak"], d:3, a:"Yaralıyı hareket ettirmek ona daha çok zarar verebilir. Yaralıya dokunulmaz, yardım çağrılır."},
            {s:"112’yi şaka için aramak neden yanlıştır?", sec:["Telefon faturası çok gelir.", "Gerçekten yardıma ihtiyacı olan birinin yardım alması gecikebilir.", "Telefon bozulur.", "Hat yalnızca gündüz çalışır."], d:1, a:"Gereksiz aramalar hattı meşgul eder; gerçek acil durumdaki insanlara yardım gecikebilir."},
            {s:"Görseldeki araç hangi durumda çağrılır?", r:{tur:"emoji", m:"🚒 🔥"}, sec:["Diş ağrısında", "Kaybolan kalem için", "Ödev yaparken", "Yangında"], d:3, a:"Yangında itfaiye çağrılır. Bunun için de 112 aranır."},
            {s:"Arda, evlerinin önünde iki arabanın çarpıştığını gördü; çevrede yetişkin yok. 112’yi aradı. Görevliye aşağıdakilerden hangisini söylemesi en yararlıdır?", sec:["‘Çabuk gelin!’ deyip kapatması", "Arabaların rengini ve markasını uzun uzun anlatması", "Adını, ne olduğunu, bulunduğu yerin adresini ve gördüğü yaralı sayısını söylemesi", "Yalnızca kendi yaşını söylemesi"], d:2, zor:true, a:"Ekiplerin doğru yere, doğru araçla gelmesi için kim, ne oldu, nerede ve kaç yaralı bilgileri gerekir."},
            {s:"112 Acil Çağrı Merkezine bir günde gelen aramalar gruplandı. Grafiğe göre aşağıdakilerden hangisi doğrudur?", r:{tur:"grafik", baslik:"Bir Günde Gelen Aramalar", veri:[["Sağlık",40],["Yangın",10],["Güvenlik",20],["Gereksiz/şaka",30]]}, sec:["Gereksiz aramalar, yangın aramalarının 3 katıdır.", "En az arama güvenlik için yapılmıştır.", "Gereksiz aramalar sağlık aramalarından fazladır.", "Toplam 90 arama yapılmıştır."], d:0, zor:true, a:"Gereksiz arama 30, yangın 10’dur: 30 = 3 × 10. Toplam 100 arama yapılmıştır; gereksiz aramalar hattı boşuna meşgul eder."},
            {s:"Bisikletten düşen bir çocuk yerde yatıyor ve bacağını tutarak ağlıyor. Yanına dört arkadaşı geldi. Hangisinin önerisi doğrudur?", sec:["Sarp: ‘Hemen ayağa kaldırıp yürütelim.’", "Pelin: ‘Onu kımıldatmayalım, ben hemen bir büyük çağırıyorum.’", "Umut: ‘Bacağını çekip düzeltelim.’", "Gizem: ‘Ağrı geçsin diye evden ilaç getirip verelim.’"], d:1, zor:true, a:"Kırık olabilir; yaralı hareket ettirilmez, ilaç verilmez. En doğrusu kımıldatmadan bir yetişkini çağırmaktır."}
          ]
        }
      ]
    }
  ]
});
