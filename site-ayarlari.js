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
  sahip: "Şevket Cihan",    // sitenin altında ve gizlilik sayfasında görünür
  sirketAdi: "",            // Şirket kurulunca. Örn: "Şevket Cihan Yazılım" (henüz yok)

  // ---- İletişim (hepsi boş; doldurulunca görünür) ----
  eposta: "ilkdersarkadasim@gmail.com",   // Örn: "destek@eysaneliz.com"
  whatsapp: "",             // Örn: "0545 000 00 00"
  whatsappLink: "",         // Örn: "https://wa.me/905450000000"
  calismaSaatleri: "",      // Örn: "Hafta içi 09.00 – 18.00"
  adres: "Egemenlik Mahallesi, 6123 Sokak, No 24, Işıkkent, Bornova, İzmir",                // Şirket kurulunca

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
      "Merhaba, ben Şevket Cihan.",
      "Bu siteyi kızımın derslerine destek olmak için yapmaya başladım. Kendi hızında çalışabileceği, anlamadığı konuyu yeniden dinleyebileceği bir yer olsun istedim.",
      "Sonra başka çocuklar da yararlansın diye herkese açtım. Özel gereksinimli çocuklar ve gençler için de ayrı bir bölüm hazırladık. O bölüm hâlâ gelişiyor; içeriğini henüz bir uzman incelemedi.",
      "Site ücretsizdir, reklam yoktur. Çocuğunuzun gerçek adını istemiyoruz. Gelişimini izlemek isteyen velilerden yalnız ad, yakınlık ve bir iletişim bilgisi alıyoruz.",
      "Bir yanlış görürseniz ya da bir öneriniz olursa bana yazın: ilkdersarkadasim@gmail.com"
    ],
    imza: "Şevket Cihan"
  },

  // ---- Yasal sayfalar (hazır olunca yol yazılır; boşsa bağlantı gösterilmez) ----
  yasal: {
    gizlilik: "gizlilik.html",           // Örn: "gizlilik.html"
    kullanimKosullari: "",  // Örn: "kullanim.html"
    cerez: "",              // Örn: "cerez.html"
    sss: ""                 // Örn: "#sss" (ana sayfadaki SSS bölümü)
  },

  // ---- Ücretli sürüm (ileride açılacak; şu an kapalı) ----
  ucretliSurum: false
};
