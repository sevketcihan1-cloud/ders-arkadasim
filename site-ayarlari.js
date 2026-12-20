/*
  Site ayarları — TEK KAYNAK.
  Bu dosyadaki boş alanlar sitede gösterilmez. Bilgi hazır olunca doldur:
  - Kontrol paneli (taslak/kontrol.html) bu dosyayı üretir; çıkan metni buraya yapıştır.
  - Ya da doğrudan burayı düzenle.
  Yayına almak için: bu dosyayı ana sayfanın yanına (site-ayarlari.js) kopyala.
*/
window.SITE_AYARLARI = {
  // ---- Kimlik ----
  siteAdi: "Ders Arkadaşım",
  siteAdresi: "eysaneliz.com",
  programAdi: "Ders Arkadaşım",
  sirketAdi: "",            // Şirket kurulunca. Örn: "Şevket Cihan Yazılım" (henüz yok)

  // ---- İletişim (hepsi boş; doldurulunca görünür) ----
  eposta: "",               // Örn: "destek@eysaneliz.com"
  whatsapp: "",             // Örn: "0545 000 00 00"
  whatsappLink: "",         // Örn: "https://wa.me/905450000000"
  calismaSaatleri: "",      // Örn: "Hafta içi 09.00 – 18.00"
  adres: "",                // Şirket kurulunca

  // ---- YouTube ----
  youtubeKanalUrl: "https://www.youtube.com/channel/UCjmvVkezlQnERYvcIfsg7IA",
  // Videolar: { id: "YouTube video kodu", baslik: "..." } listesi. Boşken "yakında" kutusu görünür.
  videolar: [
    { id: "TSVhCKO6j1w", baslik: "Saatleri Öğreniyorum · 3. Sınıf Matematik" },
    { id: "PZb3l3Rx944", baslik: "Basamak Değeri Nedir? · 3. Sınıf Matematik" },
    { id: "KJavAv38zMY", baslik: "Kesirler: Yarım ve Çeyrek · 3. Sınıf Matematik" },
    { id: "FnwGJ-gN3JA", baslik: "Maddenin Hâlleri · 4. Sınıf Fen Bilimleri" }
  ],

  // ---- Hakkımızda (taslak metin; onaylanınca güncellenir) ----
  hakkimizda: {
    baslik: "Hikâyemiz",
    paragraflar: [
      "Ders Arkadaşım, okul derslerine çalışan çocuklar ve İngilizce öğrenmek isteyen herkes için hazırlanmış ücretsiz bir çalışma sitesidir. Konu anlatımı, testler ve çözümlü örnekler tek yerde.",
      "Her şey, bir babanın kızının eğitim hayatına destek olmak için yola çıkmasıyla başladı. Ders kitaplarının yanında, çocuğun kendi hızında ilerleyebileceği bir yer aradı.",
      "Bugünün çocukları tablet ve telefonla büyüyor. Bu yatkınlığı bir yük değil, öğrenmenin kapısı yapmak istedik. Kısa anlatımlar, sesli okumalar ve adım adım sorularla her konu kendi hızında ilerler.",
      "Sitede reklam ve kişisel bilgi istenmez. Şimdilik tamamen ücretsizdir. İleride ücretli bir sürüm olursa bu sayfada ve fiyat bölümünde önceden açıkça duyurulacaktır."
    ],
    imza: ""
  },

  // ---- Yasal sayfalar (hazır olunca yol yazılır; boşsa bağlantı gösterilmez) ----
  yasal: {
    gizlilik: "",           // Örn: "gizlilik.html"
    kullanimKosullari: "",  // Örn: "kullanim.html"
    cerez: "",              // Örn: "cerez.html"
    sss: ""                 // Örn: "#sss" (ana sayfadaki SSS bölümü)
  },

  // ---- Ücretli sürüm (ileride açılacak; şu an kapalı) ----
  ucretliSurum: false
};
