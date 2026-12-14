/* Başka bir yoldan düşün: zor konular için ikinci bir anlatım yolu.
   Her kayıt: { ad, bloklar:[anlatım blokları], soru:{s, sec[3], d, a} } */
(function () {
  var M = "var(--murekkep)", D = "var(--ders)", K = "var(--kagit)", Y = "color-mix(in srgb, var(--ders) 22%, var(--kagit))";
  function S(w, h, ic) { return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" role="img" font-family="Nunito,sans-serif">' + ic + "</svg>"; }
  function yazi(x, y, t, b, k, r) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (b || 13) + '" font-weight="' + (k ? 800 : 600) + '" fill="' + (r || M) + '">' + t + "</text>"; }
  /* sayı / zaman çizgisi: noktalar [{p:0..1, e:"etiket", dolu}], zıplamalar [{a:0..1, b:0..1, e:"etiket"}] */
  function cizgi(noktalar, ziplar) {
    var W = 360, x0 = 28, L = W - 56, y = 66, ic = '<line x1="10" y1="' + y + '" x2="' + (W - 10) + '" y2="' + y + '" stroke="' + M + '" stroke-width="3"/>';
    (ziplar || []).forEach(function (z) {
      var a = x0 + z.a * L, b = x0 + z.b * L, o = (a + b) / 2, yuk = Math.min(46, 14 + Math.abs(b - a) * 0.28);
      ic += '<path d="M' + a.toFixed(1) + " " + (y - 4) + " Q" + o.toFixed(1) + " " + (y - 4 - yuk * 1.5).toFixed(1) + " " + b.toFixed(1) + " " + (y - 4) + '" fill="none" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>';
      ic += yazi(o.toFixed(1), (y - 10 - yuk * 0.75).toFixed(1), z.e, 12, true, D);
    });
    noktalar.forEach(function (n) {
      var x = x0 + n.p * L;
      ic += '<line x1="' + x.toFixed(1) + '" y1="' + (y - 8) + '" x2="' + x.toFixed(1) + '" y2="' + (y + 8) + '" stroke="' + M + '" stroke-width="2"/>';
      if (n.dolu) ic += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="7" fill="' + D + '"/>';
      if (n.e) ic += yazi(x.toFixed(1), y + 26, n.e, 12, n.dolu);
    });
    return S(W, 100, ic);
  }
  function esit(n, etiket, dolular) { var a = []; for (var i = 0; i <= n; i++) a.push({ p: i / n, e: etiket(i), dolu: (dolular || []).indexOf(i) >= 0 }); return a; }
  function kutu(x, y, w, h, dolgu) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (dolgu || Y) + '" stroke="' + M + '" stroke-width="2.5"/>'; }
  function resim(svg, alt) { return { t: "resim", r: { tur: "svg", svg: svg }, alt: alt }; }

  /* --- çizimler --- */
  var carpma = (function () {
    var b = 20, ic = "", i, j;
    for (i = 0; i < 7; i++) for (j = 0; j < 12; j++) ic += kutu(20 + j * b + (j >= 10 ? 14 : 0), 30 + i * b, b, b, j >= 10 ? K : Y);
    ic += yazi(120, 20, "10", 14, true) + yazi(254, 20, "2", 14, true) + yazi(9, 105, "7", 14, true);
    ic += yazi(120, 190, "7 × 10 = 70", 13, true, D) + yazi(254, 190, "7 × 2 = 14", 13, true, D);
    return S(300, 198, ic);
  })();
  var bahce = (function () {
    var b = 16, ic = "";
    function d(x, en, boy, alan) {
      for (var i = 0; i < boy; i++) for (var j = 0; j < en; j++) ic += kutu(x + j * b, 96 - boy * b + i * b, b, b);
      ic += yazi(x + en * b / 2, 114, en + " × " + boy, 12, true) + yazi(x + en * b / 2, 130, "alan " + alan, 12, false, D);
    }
    d(8, 7, 1, 7); d(132, 6, 2, 12); d(240, 5, 3, 15); d(332, 4, 4, 16);
    return S(404, 138, ic);
  })();
  var donme = (function () {
    var ic = "";
    function tur(cx, a, ad, der) {
      var r = 34, ra = a * Math.PI / 180, x = cx + r * Math.cos(ra), y = 52 - r * Math.sin(ra);
      ic += '<circle cx="' + cx + '" cy="52" r="' + r + '" fill="none" stroke="' + M + '" stroke-width="1.5" stroke-dasharray="4 4"/>';
      ic += '<path d="M' + cx + " 52 L" + (cx + r) + " 52 A" + r + " " + r + " 0 " + (a > 180 ? 1 : 0) + " 0 " + x.toFixed(1) + " " + y.toFixed(1) + ' Z" fill="' + Y + '" stroke="' + D + '" stroke-width="3" stroke-linejoin="round"/>';
      ic += yazi(cx, 108, ad, 12, true) + yazi(cx, 124, der, 12, false, D);
    }
    tur(50, 90, "çeyrek tur", "90°"); tur(160, 180, "yarım tur", "180°"); tur(270, 359.9, "tam tur", "360°");
    return S(320, 132, ic);
  })();
  var yanyana = (function () {
    var ox = 60, oy = 120, L = 96;
    function uc(a) { var r = a * Math.PI / 180; return (ox + L * Math.cos(r)).toFixed(1) + " " + (oy - L * Math.sin(r)).toFixed(1); }
    function kol(a, renk) { return '<line x1="' + ox + '" y1="' + oy + '" x2="' + uc(a).replace(" ", '" y2="') + '" stroke="' + renk + '" stroke-width="4" stroke-linecap="round"/>'; }
    var ic = '<path d="M' + ox + " " + oy + " L" + uc(0) + " A" + L + " " + L + " 0 0 0 " + uc(30) + ' Z" fill="' + Y + '"/>';
    ic += kol(0, M) + kol(30, D) + kol(90, M);
    ic += yazi(128, 108, "30°", 13, true) + yazi(104, 62, "60°", 13, true) + yazi(196, 60, "30° + 60° = 90°", 13, true, D);
    return S(270, 134, ic);
  })();
  function devre(x, ad, kesik, yanar) {
    var ic = '<rect x="' + (x + 12) + '" y="34" width="84" height="54" rx="8" fill="none" stroke="' + M + '" stroke-width="3"/>';
    if (kesik) ic += '<rect x="' + (x + 40) + '" y="28" width="28" height="12" fill="' + K + '"/><line x1="' + (x + 40) + '" y1="34" x2="' + (x + 62) + '" y2="20" stroke="' + M + '" stroke-width="3" stroke-linecap="round"/>';
    ic += '<rect x="' + (x + 38) + '" y="78" width="32" height="20" rx="3" fill="' + K + '" stroke="' + M + '" stroke-width="2.5"/>' + yazi(x + 54, 93, "pil", 11, true);
    ic += '<circle cx="' + (x + 96) + '" cy="61" r="12" fill="' + (yanar ? "#fde047" : K) + '" stroke="' + M + '" stroke-width="2.5"/>';
    if (yanar) ic += yazi(x + 96, 40, "✨", 13);
    ic += yazi(x + 54, 118, ad, 12, true) + yazi(x + 54, 134, yanar ? "yol tam" : "yol kesik", 12, false, D);
    return ic;
  }
  var devreler = S(250, 140, devre(0, "anahtar kapalı", false, true) + devre(126, "anahtar açık", true, false));
  var golge = (function () {
    var ic = '<line x1="6" y1="96" x2="354" y2="96" stroke="' + M + '" stroke-width="3"/>';
    function sahne(cx, gx, gy, boy, ad) {
      ic += '<circle cx="' + gx + '" cy="' + gy + '" r="11" fill="#fbbf24" stroke="' + M + '" stroke-width="2"/>';
      ic += '<line x1="' + cx + '" y1="96" x2="' + (cx + boy) + '" y2="96" stroke="' + D + '" stroke-width="7" stroke-linecap="round"/>';
      ic += '<line x1="' + cx + '" y1="96" x2="' + cx + '" y2="62" stroke="' + M + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + cx + '" cy="55" r="7" fill="' + K + '" stroke="' + M + '" stroke-width="2.5"/>';
      ic += yazi(cx + boy / 2, 116, ad, 12, true) + yazi(cx + boy / 2, 132, Math.abs(boy) > 20 ? "uzun gölge" : "kısa gölge", 12, false, D);
    }
    sahne(40, 18, 60, 52, "sabah"); sahne(176, 176, 16, 8, "öğle"); sahne(322, 344, 60, -52, "akşam");
    return S(360, 138, ic);
  })();

  window.BASKA_YOL = {
    "3mat-01": {
      ad: "Aynı sayı, farklı paketler",
      bloklar: [
        { t: "p", m: "Bir sayıyı yalnızca bir şekilde değil, **birkaç şekilde** paketleyebiliriz. 347'yi düşün: 3 yüzlük, 4 onluk, 7 birlik. Ama yüzlükleri açıp onluk yaparsak aynı sayı **34 onluk ve 7 birlik** olur." },
        { t: "tablo", bas: ["Paketleme", "Toplam"], sat: [["3 yüzlük + 4 onluk + 7 birlik", "347"], ["34 onluk + 7 birlik", "347"], ["2 yüzlük + 14 onluk + 7 birlik", "347"]] },
        resim(cizgi(esit(10, function (i) { return i % 5 === 0 || i === 7 ? String(340 + i) : ""; }, [7]), [{ a: 0, b: 0.7, e: "7 birlik" }]), "347, sayı doğrusunda 340 ile 350 arasındadır: 34 onluktan sonra 7 birlik ilerledik. 350'ye daha yakındır."),
        { t: "ipucu", m: "1 yüzlük = 10 onluk, 1 onluk = 10 birlik. Paketi açınca sayı değişmez, yalnızca görünüşü değişir." }
      ],
      soru: { s: "52 onluk ve 6 birlik hangi sayıdır?", sec: ["526", "562", "5206"], d: 0, a: "52 onluk = 520 eder. Üstüne 6 birlik eklenince 526 olur." }
    },
    "3mat-04": {
      ad: "Kesir de bir sayıdır",
      bloklar: [
        { t: "p", m: "Kesri hep pizza dilimi gibi düşünürüz. Ama kesir aynı zamanda bir **sayıdır** ve sayı doğrusunda bir **yeri** vardır. 0 ile 1 arasını 4 eş parçaya bölelim: her adım **çeyrek** kadardır." },
        resim(cizgi(esit(4, function (i) { return i === 0 ? "0" : i === 4 ? "1" : i + "/4"; }, [1]), [{ a: 0, b: 0.25, e: "1 adım" }]), "0'dan bir adım atınca 1/4'e varırız. İki adım 2/4, üç adım 3/4, dört adım 1 bütün eder."),
        { t: "p", m: "Dikkat et: **2/4** ile **yarım (1/2)** sayı doğrusunda **aynı noktadadır**. İkisi de tam ortadır." },
        { t: "ipucu", m: "Payda, 0 ile 1 arasının kaç eş adıma bölündüğünü söyler. Pay, kaç adım attığını söyler." }
      ],
      soru: { s: "0 ile 1 arası 8 eş adıma bölündü. 0'dan 3 adım atan kurbağa hangi sayının üstündedir?", sec: ["3/8", "8/3", "3"], d: 0, a: "Her adım 1/8'dir. Üç adım 3/8 eder." }
    },
    "3mat-05": {
      ad: "Zaman çizgisinde zıpla",
      bloklar: [
        { t: "p", m: "\"Kaç dakika geçti?\" sorusunu çıkarma yapmadan da bulabiliriz. Zamanı bir **çizgi** gibi düşün ve **tam saate kadar** bir zıpla, sonra kalanını zıpla." },
        { t: "ornek", m: "Teneffüs **8.40**'ta başladı, **9.15**'te bitti. Kaç dakika sürdü?" },
        resim(cizgi([{ p: 0, e: "8.40", dolu: true }, { p: 0.57, e: "9.00" }, { p: 1, e: "9.15", dolu: true }], [{ a: 0, b: 0.57, e: "20 dk" }, { a: 0.57, b: 1, e: "15 dk" }]), "Önce 9.00'a kadar 20 dakika, sonra 15 dakika daha: 20 + 15 = 35 dakika."),
        { t: "ipucu", m: "Tam saat, zıplarken basacağın sağlam taştır. Önce oraya var, sonra devam et." }
      ],
      soru: { s: "Çizgi film 10.50'de başladı, 11.20'de bitti. Kaç dakika sürdü?", sec: ["30 dakika", "70 dakika", "40 dakika"], d: 0, a: "11.00'a kadar 10 dakika, sonra 20 dakika daha: 10 + 20 = 30 dakika." }
    },
    "3mat-11": {
      ad: "Büyük çarpmayı parçala",
      bloklar: [
        { t: "p", m: "Ezberinde olmayan bir çarpmayı, bildiğin **iki küçük çarpmaya** bölebilirsin. 7 × 12'yi bilmiyor musun? 12'yi **10 ve 2** diye ayır." },
        resim(carpma, "7 sıra, 12 sütun. Sol parça 7 × 10 = 70, sağ parça 7 × 2 = 14."),
        { t: "ornek", m: "7 × 12 = (7 × 10) + (7 × 2) = 70 + 14 = **84**" },
        { t: "ipucu", m: "10 ile çarpmak kolaydır. Bu yüzden sayıyı \"10 ve kalanı\" diye ayırmak çoğu zaman en rahat yoldur." }
      ],
      soru: { s: "6 × 13 işlemini parçalayarak bul: (6 × 10) + (6 × 3) = ?", sec: ["78", "68", "63"], d: 0, a: "6 × 10 = 60 ve 6 × 3 = 18. Toplamı 60 + 18 = 78." }
    },
    "3mat-12": {
      ad: "İçinde kaç tane var?",
      bloklar: [
        { t: "p", m: "Bölmenin iki yüzü vardır. Birincisi **paylaştırmak**: 12 kurabiyeyi 3 kişiye dağıtırız. İkincisi **gruplamak**: 12 kurabiyeyi **3'er 3'er** paketleriz ve \"12'nin içinde kaç tane 3 var?\" diye sorarız." },
        resim(cizgi(esit(4, function (i) { return String(i * 3); }), [{ a: 1, b: 0.75, e: "−3" }, { a: 0.75, b: 0.5, e: "−3" }, { a: 0.5, b: 0.25, e: "−3" }, { a: 0.25, b: 0, e: "−3" }]), "12'den geriye 3'er 3'er zıplıyoruz. 0'a varmak için 4 zıplayış gerekti: 12 ÷ 3 = 4."),
        { t: "tablo", bas: ["Soru", "İşlem", "Cevabın anlamı"], sat: [["12 kurabiye 3 kişiye paylaştırılıyor", "12 ÷ 3 = 4", "Kişi başı 4 kurabiye"], ["12 kurabiye 3'erli paketleniyor", "12 ÷ 3 = 4", "4 paket"]] },
        { t: "ipucu", m: "İşlem aynı, cevap aynı; ama cevabın **ne olduğu** değişir. Soruyu okurken \"kişi başı mı, kaç grup mu?\" diye kendine sor." }
      ],
      soru: { s: "20 yumurta 5'erli kutulara konuyor. Kaç kutu gerekir?", sec: ["4 kutu", "5 kutu", "15 kutu"], d: 0, a: "20'nin içinde 4 tane 5 vardır: 20 ÷ 5 = 4 kutu." }
    },
    "4mat-08": {
      ad: "Kesir kadar zıpla",
      bloklar: [
        { t: "p", m: "Paydaları eşit kesirleri toplamak, sayı doğrusunda **aynı boyda adımlarla** yürümek gibidir. Payda adımın boyunu söyler, o yüzden **hiç değişmez**. Yalnızca adımları sayarız." },
        resim(cizgi(esit(8, function (i) { return i === 0 ? "0" : i === 8 ? "1" : i + "/8"; }, [5]), [{ a: 0, b: 0.25, e: "2/8" }, { a: 0.25, b: 0.625, e: "3/8" }]), "Önce 2 adım, sonra 3 adım: toplam 5 adım. 2/8 + 3/8 = 5/8."),
        { t: "p", m: "Çıkarma da aynı yolun tersidir: 5/8'den **geriye** 3 adım gidersen 2/8'e varırsın." },
        { t: "ipucu", m: "Paydaları toplamayız! 2/8 + 3/8, 5/16 etmez. Adımın boyu hâlâ sekizde birdir." }
      ],
      soru: { s: "1/6 + 4/6 işleminin sonucu kaçtır?", sec: ["5/6", "5/12", "4/6"], d: 0, a: "Adım boyu altıda bir. 1 adım + 4 adım = 5 adım, yani 5/6." }
    },
    "4mat-12": {
      ad: "Açı bir dönmedir",
      bloklar: [
        { t: "p", m: "Açıyı yalnızca iki çizgi gibi düşünme. Açı, bir kolun **ne kadar döndüğünü** gösterir. Kollarını öne uzat, sonra sağa dön: **çeyrek tur** attın, bu bir **dik açıdır**." },
        resim(donme, "Çeyrek tur 90°, yarım tur 180°, tam tur 360° eder."),
        { t: "p", m: "Dönmeler **üst üste eklenir**. Önce 30° döner, sonra 60° daha dönersen toplam 90° dönmüş olursun." },
        resim(yanyana, "Yan yana duran 30° ve 60° açılar birlikte bir dik açı yapar."),
        { t: "ipucu", m: "Dar açı çeyrek turdan az, geniş açı çeyrek turdan çok dönmektir." }
      ],
      soru: { s: "40°'lik ve 50°'lik iki açı yan yana geldi. Birlikte hangi açıyı oluştururlar?", sec: ["Dik açı", "Dar açı", "Doğru açı"], d: 0, a: "40° + 50° = 90°. 90°'lik açı dik açıdır." }
    },
    "4mat-14": {
      ad: "Aynı çit, farklı bahçe",
      bloklar: [
        { t: "p", m: "Elinde **16 metre** çit var. Bununla farklı dikdörtgen bahçeler kurabilirsin. Hepsinin **çevresi aynıdır** (16 m), ama **alanları aynı değildir**!" },
        resim(bahce, "Dört bahçenin de çevresi 16 metre. Alanları: 7, 12, 15 ve 16 birim kare."),
        { t: "p", m: "Demek ki çevre ile alan **farklı şeylerdir**. Çevre **çitin uzunluğudur**, alan ise **içine serilen halının büyüklüğüdür**." },
        { t: "ornek", m: "Çevresi 16 m, uzun kenarı 5 m olan dikdörtgenin kısa kenarı kaçtır? Çevrenin yarısı 8 m eder (bir uzun + bir kısa kenar). 8 − 5 = **3 m**." },
        { t: "ipucu", m: "Aynı çitle en geniş bahçeyi **kare** verir." }
      ],
      soru: { s: "Çevresi 20 m olan bir dikdörtgenin uzun kenarı 6 m. Kısa kenarı kaç metredir?", sec: ["4 m", "14 m", "8 m"], d: 0, a: "Çevrenin yarısı 10 m'dir. 10 − 6 = 4 m." }
    },
    "4mat-15": {
      ad: "Zaman çizgisiyle problem çöz",
      bloklar: [
        { t: "p", m: "Zaman problemlerinde sayıları alt alta yazmak yerine bir **zaman çizgisi** çiz. Önce **tam saatleri**, sonra **dakikaları** ekle." },
        { t: "ornek", m: "Film **14.45**'te başlıyor ve **1 saat 30 dakika** sürüyor. Ne zaman biter?" },
        resim(cizgi([{ p: 0, e: "14.45", dolu: true }, { p: 0.67, e: "15.45" }, { p: 1, e: "16.15", dolu: true }], [{ a: 0, b: 0.67, e: "1 saat" }, { a: 0.67, b: 1, e: "30 dk" }]), "Önce 1 saat: 15.45. Sonra 30 dakika: 16.15."),
        { t: "p", m: "30 dakikayı eklerken de parçalayabilirsin: 15.45'ten 16.00'a **15 dakika**, sonra **15 dakika** daha." },
        { t: "ipucu", m: "60 dakika dolunca saat bir artar. Çizgide tam saate basmak bunu unutturmaz." }
      ],
      soru: { s: "Ders 9.30'da başlıyor ve 45 dakika sürüyor. Ne zaman biter?", sec: ["10.15", "9.75", "10.45"], d: 0, a: "9.30'dan 10.00'a 30 dakika, sonra 15 dakika daha: 10.15." }
    },
    "4fen-04": {
      ad: "Gölgeni izle",
      bloklar: [
        { t: "p", m: "Dünya'nın döndüğünü uzaya çıkmadan da görebilirsin: **gölgene bak**. Güneşli bir günde aynı yerde dur ve sabah, öğle, akşam gölgenin **boyunu ve yönünü** işaretle." },
        resim(golge, "Sabah gölge uzundur ve bir yana düşer. Öğle vakti kısalır. Akşam yine uzar ama öbür yana düşer."),
        { t: "p", m: "Güneş yerinde duruyor; dönen **Dünya'dır**. Dünya döndükçe Güneş gökyüzünde yer değiştiriyormuş gibi görünür, gölgen de buna göre değişir." },
        { t: "tablo", bas: ["Zaman", "Güneş nerede görünür?", "Gölge"], sat: [["Sabah", "Alçakta, doğuda", "Uzun"], ["Öğle", "En yüksekte", "En kısa"], ["Akşam", "Alçakta, batıda", "Uzun"]] },
        { t: "ipucu", m: "Güneş'e **asla doğrudan bakma**; gözlerine zarar verir. Biz yalnızca yerdeki gölgeye bakarız." }
      ],
      soru: { s: "Gün içinde gölgen en kısa ne zaman olur?", sec: ["Öğle vakti", "Sabah erken", "Akşamüstü"], d: 0, a: "Öğle vakti Güneş gökyüzünde en yüksekte görünür, bu yüzden gölge en kısadır." }
    },
    "4fen-11": {
      ad: "Tahmin et, dene, yaz",
      bloklar: [
        { t: "p", m: "Bilim insanları önce **tahmin eder**, sonra **dener**, sonra **yazar**. Sen de evde küçük bir gözlem yapabilirsin. Gereken: iki buz küpü, iki tabak ve bir saat." },
        { t: "liste", m: ["Bir buz küpünü **güneş alan** pencere kenarına, öbürünü **gölgeye** koy.", "Önce tahmin et: hangisi daha çabuk erir? Kaç dakika sürer?", "Beş dakikada bir bak ve gördüğünü yaz.", "Eriyen suyu tabakta bırak. Ertesi gün tabakta su kaldı mı?"] },
        { t: "tablo", bas: ["Ne gördün?", "Ne oldu?", "Hâl değişimi"], sat: [["Buz küçüldü, tabakta su birikti", "Buz ısı aldı", "Katı → sıvı (erime)"], ["Ertesi gün su azaldı", "Su ısı aldı, havaya karıştı", "Sıvı → gaz (buharlaşma)"]] },
        { t: "ipucu", m: "Tahminin yanlış çıkarsa üzülme. Bilimde yanlış tahmin de bir şey öğretir." }
      ],
      soru: { s: "Buz küpü eriyip su olurken ne olur?", sec: ["Buz çevresinden ısı alır", "Buz çevresine ısı verir", "Buz gaz hâline geçer"], d: 0, a: "Erime, katının ısı alarak sıvıya dönüşmesidir." }
    },
    "4fen-18": {
      ad: "Parmağınla yolu izle",
      bloklar: [
        { t: "p", m: "Bir devrede ampulün yanıp yanmayacağını anlamanın kolay bir yolu var: çizimde **parmağını pilin bir ucuna koy**, kablo boyunca yürü, ampulden geç ve **pilin öbür ucuna dön**. Hiç kesilmeden dönebildiysen yol **tamdır**, ampul yanar." },
        resim(devreler, "Soldaki devrede yol tam: ampul yanar. Sağdaki devrede anahtar açık, yol kesik: ampul yanmaz."),
        { t: "p", m: "Anahtar bir **köprü** gibidir. Kapalıyken köprü iner, yol tamamlanır. Açıkken köprü kalkar, yol kesilir." },
        { t: "liste", m: ["Kablo kopuksa yol kesiktir.", "Pil yoksa yolu başlatan şey yoktur.", "Ampul gevşekse ya da bozuksa yol ampulde kesilir."] },
        { t: "ipucu", m: "Bu oyunu yalnızca **çizimde** ve küçük pillerle oyna. **Prizlere ve evdeki elektriğe asla dokunma.**" }
      ],
      soru: { s: "Devrede pil, ampul ve kablolar sağlam ama anahtar açık. Ampul yanar mı?", sec: ["Yanmaz, yol kesik", "Yanar, pil var", "Önce yanar, sonra söner"], d: 0, a: "Anahtar açıkken yol tamamlanmaz. Parmağın pile geri dönemez, ampul yanmaz." }
    }
  };
})();
