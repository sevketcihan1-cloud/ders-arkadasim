/* 5. sınıf matematik: sayıları her seferinde değişen sorular (4 ve öncesi uretec.js'te).
   Doğru cevap hesapla bulunur; yanlış şıklar sık yapılan hatalardan gelir. */
(function () {
  "use strict";
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bir(l) { return l[r(0, l.length - 1)]; }
  function kar(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = r(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function obeb(a, b) { return b ? obeb(b, a % b) : a; }
  function yaz(n) { var p = String(Math.round(n * 1000) / 1000).split("."); return (p[0].length > 3 ? p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") : p[0]) + (p[1] ? "," + p[1] : ""); }
  function sor(s, dogru, yanlislar, a, birim) {
    var b = birim ? (birim === "°" ? "°" : " " + birim) : "", bic = function (x) { return (typeof x === "number" ? yaz(x) : x) + b; }, sik = [bic(dogru)], ek = 1, adim = dogru >= 10000 ? 1000 : dogru >= 1000 ? 100 : dogru >= 100 ? 10 : 1;
    kar(yanlislar).forEach(function (y) { var t = bic(y); if (sik.length < 4 && sik.indexOf(t) < 0 && !(typeof y === "number" && (y < 0 || !isFinite(y)))) sik.push(t); });
    while (sik.length < 4 && typeof dogru === "number") { [dogru + ek * adim, dogru - ek * adim].forEach(function (x) { if (sik.length < 4 && x > 0 && sik.indexOf(bic(x)) < 0) sik.push(bic(x)); }); ek++; }
    var k = kar(sik); return { s: s, sec: k, d: k.indexOf(bic(dogru)), a: a };
  }
  function sec(l) { return function () { return bir(l)(); }; }
  var AD = ["Elif", "Baran", "Nehir", "Umut", "Azra", "Kerem", "Defne", "Mert", "Ada", "Yusuf"];
  var BAS = ["birler", "onlar", "yüzler", "binler", "on binler", "yüz binler", "milyonlar", "on milyonlar", "yüz milyonlar"];
  function sayi(n) { var s = String(r(1, 9)); while (s.length < n) s += r(1, 9); return s; }

  function basamakDegeri() {
    var n = sayi(r(7, 9)), i = r(2, n.length - 1), rk = +n[n.length - 1 - i], d = rk * Math.pow(10, i);
    return sor(yaz(+n) + " sayısının " + BAS[i] + " basamağındaki rakamın basamak değeri kaçtır?", d, [rk, d * 10, d / 10, d / 100], "Bu basamakta " + rk + " var: " + rk + " × " + yaz(Math.pow(10, i)) + " = " + yaz(d));
  }
  function bolukler() {
    var a = r(2, 999), b = r(1, 99), c = r(1, 99), d = a * 1e6 + b * 1e3 + c;
    return sor("Milyonlar bölüğü " + a + ", binler bölüğü " + b + ", birler bölüğü " + c + " olan sayı hangisidir?", d, [a * 1e6 + b * 1e4 + c, a * 1e6 + b * 1e3 + c * 10, a * 1e6 + b * 1e5 + c, a * 1e5 + b * 1e3 + c], "Binler ve birler bölüğü üç basamakla yazılır, boş basamağa 0 konur: " + yaz(d));
  }
  function enBuyuk() {
    var t = sayi(8), i = r(1, 4), l = [+t], k; while (l.length < 4) { k = +(t.slice(0, i) + r(1, 9) + sayi(7 - i)); if (l.indexOf(k) < 0) l.push(k); }
    var d = Math.max.apply(null, l); return sor("Aşağıdaki sayıların en büyüğü hangisidir?" + "\n" + l.map(yaz).join(" · "), d, l.filter(function (x) { return x !== d; }), "Soldan başlayarak aynı basamaktaki rakamlar karşılaştırılır. En büyüğü " + yaz(d));
  }
  function topCik() {
    var ad = bir(AD), a = r(12500, 89000), b = r(3200, 28000), c = r(1100, 9000), d = a + b - c;
    return sor("Bir kitaplıkta " + yaz(a) + " kitap vardı. " + yaz(b) + " yeni kitap alındı, " + yaz(c) + " kitap başka okullara gönderildi. Kaç kitap oldu?", d, [a + b + c, a - b + c > 0 ? a - b + c : a + c, a + b, d + 1000], yaz(a) + " + " + yaz(b) + " = " + yaz(a + b) + "; " + yaz(a + b) + " − " + yaz(c) + " = " + yaz(d));
  }
  function carpBol() {
    if (r(0, 1)) { var a = r(24, 96), b = r(12, 45), p = r(3, 9), d = a * b * p; return sor("Bir kamyonda " + a + " koli, her kolide " + b + " paket var. Bir paketin ağırlığı " + p + " kg ise yükün tamamı kaç kilogramdır?", d, [a * b, a * b + p, a * p, (a + b) * p], a + " × " + b + " = " + yaz(a * b) + "; " + yaz(a * b) + " × " + p + " = " + yaz(d), "kg"); }
    var k = r(12, 36), q = r(14, 60), kal = r(1, k - 1), n = k * q + kal;
    return sor(yaz(n) + " yolcu, " + k + " kişilik servislerle taşınacak. Herkesin binmesi için en az kaç servis gerekir?", q + 1, [q, q + 2, q - 1, kal], yaz(n) + " ÷ " + k + " = " + q + ", kalan " + kal + ". Kalanlar için bir servis daha gerekir: " + (q + 1));
  }
  function denk() {
    var b = r(3, 9), a = r(1, b - 1); while (obeb(a, b) > 1) a = r(1, b - 1); var k = r(2, 6);
    if (r(0, 1)) return sor("**" + a + "/" + b + "** kesrine denk kesir hangisidir?", a * k + "/" + b * k, [(a + k) + "/" + (b + k), a * k + "/" + b * (k + 1), a * k + "/" + (b * k + 1), a + "/" + b * k], "Pay ve payda aynı sayıyla, " + k + " ile çarpılır.");
    return sor(a + "/" + b + " = ?/" + b * k + " eşitliğinde ? yerine kaç gelir?", a * k, [a + k, a, b * k - b + a, k], "Payda " + k + " katına çıkmış; pay da " + k + " ile çarpılır: " + a * k);
  }
  function bilesik() {
    var b = r(3, 10), t = r(2, 7), p = r(1, b - 1), u = t * b + p;
    if (r(0, 1)) return sor(t + " tam " + p + "/" + b + " kesrinin bileşik kesir hâli hangisidir?", u + "/" + b, [(t + p) + "/" + b, t * p + "/" + b, t * p + b + "/" + b, (t * b) + "/" + b, (u + 1) + "/" + b, (u - 1) + "/" + b, (u + 2) + "/" + b], t + " × " + b + " + " + p + " = " + u);
    return sor(u + "/" + b + " kesrinin tam sayılı hâli hangisidir?", t + " tam " + p + "/" + b, [p + " tam " + t + "/" + b, (t + 1) + " tam " + p + "/" + b, t + " tam " + (b - p === p ? p + 1 : b - p) + "/" + b, (t - 1) + " tam " + p + "/" + b], u + " ÷ " + b + " = " + t + ", kalan " + p);
  }
  function kdo() {
    var b = bir([2, 4, 5, 10, 20, 25, 50]), a = r(1, b - 1), y = a * 100 / b, o = yaz(y / 100);
    if (r(0, 1)) return sor(a + "/" + b + " kesri yüzde olarak nasıl yazılır?", "%" + y, ["%" + a, "%" + (a * 10 === y ? y + 5 : a * 10), "%" + (100 - y === y ? y + 10 : 100 - y), "%" + (y > 20 ? y - 5 : y + 5), "%" + (y + 1)], "Payda 100 olacak biçimde genişletilir: " + a + "/" + b + " = " + y + "/100");
    return sor("%" + y + " yüzdesinin ondalık gösterimi hangisidir?", o, [yaz(y / 10), yaz(y), yaz(y / 1000), yaz((y + 1) / 100)], "Yüzde " + y + ", " + y + "/100 demektir: " + o);
  }
  function kdoKarsilastir() {
    var l = [], y; while (l.length < 4) { y = r(2, 19) * 5; if (l.indexOf(y) < 0) l.push(y); }
    var g = l.map(function (v, i) { var e = obeb(v, 100); return i % 3 === 0 ? "%" + v : i % 3 === 1 ? yaz(v / 100) : v / e + "/" + 100 / e; }), m = Math.max.apply(null, l), j = l.indexOf(m);
    return sor("Hangisi en büyüktür?", g[j], g.filter(function (x, i) { return i !== j; }), "Hepsini yüzdeye çevir: " + g.map(function (x, i) { return x + " → %" + l[i]; }).join(", "));
  }
  function esitlik() {
    var a = r(14, 80), b = r(12, 60), c = r(5, a + b - 5), d = a + b - c;
    if (r(0, 1)) return sor(a + " + " + b + " = " + c + " + ▲ eşitliğinde ▲ kaçtır?", d, [a + b, a + b + c, Math.abs(a - c), b], "Sol taraf " + (a + b) + ". " + (a + b) + " − " + c + " = " + d);
    var k = r(3, 9), m = r(4, 15), n = bir([2, 3]), t = n * r(2, 6);
    return sor("■ × " + k + " = " + m * k + " eşitliğinin iki yanı da " + n + " ile çarpılırsa sağ taraf kaç olur?", m * k * n, [m * k + n, m * k, m * n, k * n], "Eşitlik bozulmasın diye iki yana da aynı işlem yapılır: " + m * k + " × " + n + " = " + yaz(m * k * n));
  }
  function ozellik() {
    var a = r(3, 12), b = r(11, 48), c = r(2, 9);
    if (r(0, 1)) return sor(a + " × (" + b + " + " + c + ") = " + a + " × " + b + " + " + a + " × ? ifadesinde ? kaçtır?", c, [a, b, b + c, a * c], "Çarpma, toplamadaki her iki sayıya da dağıtılır; ikinci sayı " + c);
    var t = bir([99, 98, 101, 102]), d = a * t;
    return sor(a + " × " + t + " işleminin kolay yolu ve sonucu hangisidir?", a + " × 100 " + (t > 100 ? "+ " : "− ") + a * Math.abs(t - 100) + " = " + d, [a + " × 100 " + (t > 100 ? "− " : "+ ") + a * Math.abs(t - 100) + " = " + (200 * a - d), a + " × 100 " + (t > 100 ? "+ " : "− ") + Math.abs(t - 100) + " = " + (a * 100 + t - 100), a + " × 100 = " + a * 100], t + " sayısını 100 " + (t > 100 ? "+ " : "− ") + Math.abs(t - 100) + " diye yazıp dağıtırız.");
  }
  function oncelik() {
    var a = r(12, 60), b = r(3, 9), c = r(3, 9), d = r(2, 8);
    return bir([
      function () { return sor(a + " + " + b + " × " + c + " = ?", a + b * c, [(a + b) * c, a + b + c, a * b + c], "Önce çarpma: " + b * c + ". Sonra " + a + " + " + b * c + " = " + (a + b * c)); },
      function () { var p = b * c; return sor("(" + a + " + " + p + ") − " + p + " ÷ " + b + " = ?", a + p - c, [a, Math.round((a + 0) / b), a + p - p, a + p + c], "Parantez " + (a + p) + ", bölme " + c + "; fark " + (a + p - c)); },
      function () { return sor(c + " × (" + a + " − " + b + ") + " + d + " = ?", c * (a - b) + d, [c * a - b + d, c * (a - b + d), c * (a - b) - d], "Önce parantez: " + (a - b) + ". Sonra çarpma " + c * (a - b) + ", en son toplama."); }
    ])();
  }
  function oruntu() {
    var a = r(2, 12), k = r(3, 9), n = r(8, 20), d = a + (n - 1) * k;
    return sor(a + ", " + (a + k) + ", " + (a + 2 * k) + ", " + (a + 3 * k) + " ... örüntüsünün " + n + ". adımı kaçtır?", d, [a + n * k, n * k, d - k - 1, a * n], "Her adımda " + k + " artar. " + n + ". adıma kadar " + (n - 1) + " artış var: " + a + " + " + (n - 1) + " × " + k + " = " + d);
  }
  function algoritma() {
    var x = r(3, 15), a = r(2, 6), b = r(4, 20), c = r(1, 3 * a), s = x * a + b;
    if (r(0, 1)) return sor("Adımlar: 1) Bir sayı al. 2) " + a + " ile çarp. 3) " + b + " ekle. Sayı " + x + " ise sonuç kaçtır?", s, [(x + b) * a, x + a + b, x * a, x * a - b], x + " × " + a + " = " + x * a + "; " + x * a + " + " + b + " = " + s);
    return sor("Adımlar: 1) Bir sayı al. 2) " + a + " ile çarp. 3) " + b + " ekle. Sonuç " + s + " çıktıysa başlangıç sayısı kaçtır?", x, [s - b, x + a, x + 1, x + b], "Sondan başa git: " + s + " − " + b + " = " + x * a + "; " + x * a + " ÷ " + a + " = " + x);
  }
  function aciTur() {
    var d = r(12, 168); if (d === 90) d = 91;
    return bir([
      function () { return sor("Doğru üzerindeki iki komşu açıdan biri " + d + "° ise diğeri kaç derecedir?", 180 - d, [Math.abs(90 - d), 360 - d, d, 190 - d], "İkisi birlikte doğru açı eder: 180 − " + d + " = " + (180 - d), "°"); },
      function () { return sor("İki doğru kesişiyor. Oluşan açılardan biri " + d + "° ise tam karşısındaki (ters) açı kaç derecedir?", d, [180 - d, Math.abs(90 - d), 360 - d], "Ters açılar birbirine eşittir.", "°"); },
      function () { var k = r(10, 80); return sor("Dik açı iki parçaya ayrılıyor. Bir parçası " + k + "° ise diğeri kaç derecedir?", 90 - k, [180 - k, k, 100 - k], "90 − " + k + " = " + (90 - k), "°"); }
    ])();
  }
  function cember() {
    var y = r(3, 48); if (r(0, 1)) return sor("Yarıçapı " + y + " cm olan çemberin çapı kaç santimetredir?", 2 * y, [y, 4 * y, y + 2, 2 * y + 2], "Çap, yarıçapın 2 katıdır: " + 2 * y, "cm");
    return sor("Çapı " + 2 * y + " cm olan çemberin yarıçapı kaç santimetredir?", y, [4 * y, 2 * y, y + 2, y * 2 - 2], "Yarıçap, çapın yarısıdır: " + y, "cm");
  }
  function cevre() {
    var a = r(8, 45), b = r(4, a - 1), c = 2 * (a + b);
    if (r(0, 1)) return sor("Uzun kenarı " + a + " m, kısa kenarı " + b + " m olan dikdörtgenin çevresi kaç metredir?", c, [a + b, a * b, 2 * a + b, a + 2 * b], "2 × (" + a + " + " + b + ") = " + c, "m");
    return sor("Çevresi " + c + " cm, uzun kenarı " + a + " cm olan dikdörtgenin kısa kenarı kaç santimetredir?", b, [c - a, c - 2 * a, 2 * b, a + b], "İki uzun kenar " + 2 * a + ". Kalan " + 2 * b + ", iki kısa kenardır: " + b, "cm");
  }
  function alan() {
    var a = r(6, 24), b = r(3, a - 1);
    if (r(0, 1)) return sor("Kenarları " + a + " cm ve " + b + " cm olan dikdörtgenin alanı kaç santimetrekaredir?", a * b, [2 * (a + b), a + b, a * b + a, 2 * a * b], a + " × " + b + " = " + a * b, "cm²");
    return sor("Alanı " + a * b + " m² olan dikdörtgen bahçenin bir kenarı " + a + " m. Çevresi kaç metredir?", 2 * (a + b), [a + b, a * b, 2 * a + b, b], "Diğer kenar " + a * b + " ÷ " + a + " = " + b + ". Çevre 2 × (" + a + " + " + b + ") = " + 2 * (a + b), "m");
  }
  function grafik() {
    var ad = kar(["Futbol", "Yüzme", "Basketbol", "Satranç", "Voleybol"]).slice(0, 4), v = [], n;
    while (v.length < 4) { n = r(4, 24); if (v.indexOf(n) < 0) v.push(n); }
    var t = v.reduce(function (a, b) { return a + b; }, 0), l = ad.map(function (a, i) { return a + ": " + v[i]; }).join(" · "), m = Math.max.apply(null, v), k = Math.min.apply(null, v), q;
    if (r(0, 1)) q = sor("Öğrencilerin seçtiği sporlar sütun grafiğinde gösteriliyor. Toplam kaç öğrenciye sorulmuştur?", t, [t - k, t - m, t + 2, 4 * m], "Bütün sütunlar toplanır: " + v.join(" + ") + " = " + t);
    else q = sor("Öğrencilerin seçtiği sporlar sütun grafiğinde gösteriliyor. En çok ve en az seçilen spor arasındaki fark kaçtır?", m - k, [m, k, m + k, m - k + 1], "En çok " + m + ", en az " + k + ". Fark " + (m - k));
    q.r = { tur: "grafik", baslik: "Sevilen sporlar", veri: ad.map(function (a, i) { return [a, v[i]]; }) }; return q;
  }
  function olasilik() {
    var t = r(5, 12), k = bir([0, t, r(1, t - 1), r(1, t - 1)]), d = k === 0 ? "İmkânsız" : k === t ? "Kesin" : 2 * k === t ? "Eşit olasılıklı" : 2 * k > t ? "Olması daha olası" : "Olmaması daha olası";
    return sor("Torbada " + k + " kırmızı, " + (t - k) + " mavi bilye var. Bakmadan çekilen bilyenin kırmızı olması için hangisi söylenir?", d, ["İmkânsız", "Kesin", "Eşit olasılıklı", "Olması daha olası", "Olmaması daha olası"].filter(function (x) { return x !== d; }), t + " bilyenin " + k + " tanesi kırmızı.");
  }
  var Y = { "01": sec([bolukler, enBuyuk]), "02": basamakDegeri, "03": topCik, "04": carpBol, "05": denk, "06": bilesik, "07": kdo, "08": kdoKarsilastir, "09": esitlik, "10": ozellik, "11": oncelik, "12": oruntu, "13": algoritma, "15": aciTur, "17": cember, "18": cevre, "19": alan, "21": grafik, "22": olasilik };
  Object.keys(Y).forEach(function (k) { window.URETEC["5mat-" + k] = Y[k]; });
})();
