/* Sayıları her seferinde değişen matematik soruları.
   URETEC[konuId]() tek bir soru döndürür: { s, sec:[4], d, a }.
   Doğru cevap hesapla bulunur; yanlış şıklar sık yapılan hatalardan seçilir. */
(function () {
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function sec1(l) { return l[r(0, l.length - 1)]; }
  function kar(d) { var a = d.slice(); for (var i = a.length - 1; i > 0; i--) { var j = r(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function yaz(n) { return n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : String(n); }
  /* dogru ve yanlislar sayı ya da yazı olabilir; birim varsa hepsine eklenir */
  function sor(s, dogru, yanlislar, a, birim) {
    var b = birim ? " " + birim : "", bic = function (x) { return (typeof x === "number" ? yaz(x) : x) + b; };
    var sik = [bic(dogru)], i = 0, ek = 1;
    kar(yanlislar).forEach(function (y) { var t = bic(y); if (sik.length < 4 && sik.indexOf(t) < 0 && !(typeof y === "number" && y < 0)) sik.push(t); });
    while (sik.length < 4 && typeof dogru === "number" && i < 40) { var t2 = bic(dogru + (i % 2 ? -ek : ek) * (dogru >= 1000 ? 100 : dogru >= 100 ? 10 : 1)); if (sik.indexOf(t2) < 0 && t2.charAt(0) !== "-") sik.push(t2); if (i % 2) ek++; i++; }
    var k = kar(sik);
    return { s: s, sec: k, d: k.indexOf(bic(dogru)), a: a };
  }
  var AD = ["Elif", "Mert", "Zeynep", "Ali", "Defne", "Kerem", "Ada", "Emir", "Nil", "Can"];
  var BAS3 = ["birler", "onlar", "yüzler"], BAS6 = ["birler", "onlar", "yüzler", "binler", "on binler", "yüz binler"];
  function basamak(n, kac, adlar) {
    var s = String(n), i = r(0, kac - 1), rak = +s.charAt(kac - 1 - i), deger = rak * Math.pow(10, i);
    if (r(0, 1)) return sor(yaz(n) + " sayısında " + adlar[i] + " basamağındaki rakamın basamak değeri kaçtır?", deger, [rak, rak * Math.pow(10, (i + 1) % kac), rak * Math.pow(10, (i + 2) % kac), deger + 10], adlar[i].charAt(0).toUpperCase() + adlar[i].slice(1) + " basamağında " + rak + " var. Basamak değeri " + yaz(deger) + " olur.");
    var yan = []; for (var j = 0; j < kac; j++) if (j !== i) yan.push(+s.charAt(kac - 1 - j));
    return sor(yaz(n) + " sayısının " + adlar[i] + " basamağında hangi rakam vardır?", rak, yan.concat([(rak + 1) % 10, (rak + 9) % 10]), "Sağdan sola sayarız: " + adlar.slice(0, i + 1).join(", ") + ". " + adlar[i].charAt(0).toUpperCase() + adlar[i].slice(1) + " basamağında " + rak + " vardır.");
  }
  function farkliRakamli(alt, ust) { var n; do { n = r(alt, ust); } while (/(\d).*\1/.test(String(n)) || String(n).indexOf("0") >= 0); return n; }
  function karsilastir(alt, ust) {
    var l = []; while (l.length < 4) { var n = r(alt, ust); if (l.indexOf(n) < 0) l.push(n); }
    var buyuk = r(0, 1), d = buyuk ? Math.max.apply(null, l) : Math.min.apply(null, l), sirali = l.slice().sort(function (a, b) { return a - b; });
    return sor(l.map(yaz).join(", ") + " sayılarından en " + (buyuk ? "büyüğü" : "küçüğü") + " hangisidir?", d, l.filter(function (x) { return x !== d; }), "Küçükten büyüğe sıra: " + sirali.map(yaz).join(" < ") + ". En " + (buyuk ? "büyük" : "küçük") + " sayı " + yaz(d) + " olur.");
  }
  function oruntu(sinif) {
    var adim = sinif === 3 ? sec1([2, 3, 4, 5, 6, 10, 25, 50, 100]) : sec1([6, 7, 8, 9, 15, 25, 50, 125, 250]), azalan = r(0, 3) === 0;
    var bas = azalan ? adim * r(8, 14) + r(0, adim - 1) : r(1, sinif === 3 ? 60 : 400), l = [];
    for (var i = 0; i < 5; i++) l.push(bas + (azalan ? -1 : 1) * adim * i);
    var d = l[4];
    return sor(l.slice(0, 4).map(yaz).join(", ") + ", ? örüntüsünde soru işareti yerine hangi sayı gelir?", d, [d + 1, d - 1, d + adim, d - adim, l[3] + (azalan ? adim : -adim)], "Sayılar her adımda " + adim + (azalan ? " azalıyor" : " artıyor") + ". " + yaz(l[3]) + (azalan ? " − " : " + ") + adim + " = " + yaz(d));
  }
  function islem(tur, sinif) {
    var a, b, c, s, yan;
    if (tur === "+") { a = sinif === 3 ? r(120, 590) : r(1200, 48000); b = sinif === 3 ? r(45, 380) : r(800, 39000); c = a + b; s = yaz(a) + " + " + yaz(b); yan = [c + 10, c - 10, c + 100, c - 100, c + 1, c - 1]; }
    else if (tur === "-") { a = sinif === 3 ? r(300, 990) : r(5000, 90000); b = sinif === 3 ? r(45, a - 20) : r(900, a - 200); c = a - b; s = yaz(a) + " − " + yaz(b); yan = [c + 10, c - 10, c + 100, c - 100, c + 2, c - 2]; }
    else if (tur === "x") { a = sinif === 3 ? r(2, 10) : r(12, 240); b = sinif === 3 ? r(2, 10) : r(3, 25); c = a * b; s = yaz(a) + " × " + b; yan = [c + a, c - a, c + b, c - b, c + 10, c - 10]; }
    else { b = sinif === 3 ? r(2, 10) : r(3, 9); c = sinif === 3 ? r(2, 10) : r(14, 110); a = b * c; s = yaz(a) + " ÷ " + b; yan = [c + 1, c - 1, c + 2, c + 10, c - 10, b]; }
    return sor(s + " = ?", c, yan, s + " = " + yaz(c));
  }
  function kalanli(sinif) {
    var b = sinif === 3 ? r(2, 9) : r(3, 9), c = sinif === 3 ? r(2, 9) : r(12, 60), k = r(1, b - 1), a = b * c + k;
    return sor(yaz(a) + " ÷ " + b + " işleminde kalan kaçtır?", k, [0, k + 1, k - 1, c, b], b + " × " + c + " = " + yaz(b * c) + ". " + yaz(a) + " − " + yaz(b * c) + " = " + k + ". Kalan " + k + " olur.");
  }
  function problem(sinif) {
    var ad = sec1(AD), t = r(0, 4), a, b, c;
    if (t === 0) { a = sinif === 3 ? r(4, 9) : r(12, 45); b = sinif === 3 ? r(3, 9) : r(6, 24); c = a * b; return sor("Bir kolide " + a + " kitap var. " + b + " kolide toplam kaç kitap olur?", c, [a + b, c + a, c - b, c + 10], "Her kolide " + a + " kitap, " + b + " koli: " + a + " × " + b + " = " + yaz(c)); }
    if (t === 1) { b = sinif === 3 ? r(2, 8) : r(4, 12); c = sinif === 3 ? r(3, 9) : r(11, 45); a = b * c; return sor(ad + ", " + yaz(a) + " cevizi " + b + " arkadaşına eşit paylaştırıyor. Her birine kaç ceviz düşer?", c, [c + 1, c - 1, a - b, c + b], "Eşit paylaştırma bölmedir: " + yaz(a) + " ÷ " + b + " = " + c); }
    if (t === 2) { a = sinif === 3 ? r(120, 480) : r(1500, 9000); b = sinif === 3 ? r(35, 110) : r(250, 1400); var d = sinif === 3 ? r(20, 90) : r(120, 900); c = a - b + d; return sor("Bir kütüphanede " + yaz(a) + " kitap vardı. " + yaz(b) + " kitap ödünç verildi, sonra " + yaz(d) + " yeni kitap geldi. Kütüphanede kaç kitap oldu?", c, [a - b - d, a + b + d, a - b, a + d], "Önce çıkar: " + yaz(a) + " − " + yaz(b) + " = " + yaz(a - b) + ". Sonra ekle: " + yaz(a - b) + " + " + yaz(d) + " = " + yaz(c)); }
    if (t === 3) { a = sinif === 3 ? r(3, 8) : r(6, 15); b = sinif === 3 ? r(5, 25) : r(15, 85); var p = sinif === 3 ? 200 : 2000; if (a * b >= p) p = Math.ceil((a * b + 1) / 100) * 100; c = p - a * b; return sor(ad + ", tanesi " + b + " lira olan defterlerden " + a + " tane aldı ve " + yaz(p) + " lira verdi. Kaç lira para üstü alır?", c, [a * b, c + 10, c - 10, p - b, p - a], "Tutar: " + a + " × " + b + " = " + yaz(a * b) + " lira. Para üstü: " + yaz(p) + " − " + yaz(a * b) + " = " + yaz(c) + " lira.", "lira"); }
    a = sinif === 3 ? r(15, 60) : r(120, 600); b = r(2, 4); c = a * b + a; return sor(ad + "’in " + yaz(a) + " bilyesi var. Kardeşinin bilyesi onun " + b + " katı. İkisinin toplam kaç bilyesi vardır?", c, [a * b, a + b, c - a + b, c + a], "Kardeşi: " + yaz(a) + " × " + b + " = " + yaz(a * b) + ". Toplam: " + yaz(a * b) + " + " + yaz(a) + " = " + yaz(c));
  }
  function birimKesir() {
    var n = sec1([2, 3, 4, 5, 6, 8, 10]), c = r(2, 12), a = n * c;
    return sor(a + " elmanın 1/" + n + "’" + ekI(1) + " kaç elmadır?", c, [a - n, c + 1, c - 1, n, c * 2], "1/" + n + " demek, " + n + " eş parçadan biri demek. " + a + " ÷ " + n + " = " + c);
  }
  function ekI(pay) { return { 1: "i", 2: "si", 3: "ü", 4: "ü", 5: "i", 6: "sı", 7: "si", 8: "i", 9: "u", 10: "u", 11: "i" }[pay] || "i"; }
  function kesirCokluk() {
    var n = sec1([3, 4, 5, 6, 8, 10]), p = r(2, n - 1), c = r(3, 15), a = n * c, d = c * p;
    return sor(yaz(a) + " sayısının " + p + "/" + n + "’" + ekI(p) + " kaçtır?", d, [c, a - d, d + c, a * p, d - 1], "Önce paydaya böl: " + a + " ÷ " + n + " = " + c + ". Sonra payla çarp: " + c + " × " + p + " = " + d);
  }
  function kesirIslem() {
    var n = sec1([5, 6, 7, 8, 9, 10, 12]), topla = r(0, 1), a, b, c;
    if (topla) { a = r(1, n - 2); b = r(1, n - 1 - a); c = a + b; } else { a = r(2, n - 1); b = r(1, a - 1); c = a - b; }
    var bic = function (x, y) { return x + "/" + y; };
    return sor(bic(a, n) + (topla ? " + " : " − ") + bic(b, n) + " = ?", bic(c, n), [bic(c, n * 2), bic(topla ? a + b + 1 : a - b + 1, n), bic(topla ? Math.abs(a - b) || n : a + b, n), bic(c + 1, n), bic(c > 1 ? c - 1 : c + 2, n), bic(c + 1, n * 2), bic(n, c + n)], "Paydalar eşitse yalnız paylar " + (topla ? "toplanır" : "çıkarılır") + ", payda aynı kalır: " + a + (topla ? " + " : " − ") + b + " = " + c + ", sonuç " + bic(c, n));
  }
  function zaman(sinif) {
    var t = r(0, 2), a, b, c;
    if (t === 0) { a = r(2, sinif === 3 ? 5 : 9); b = sec1([0, 10, 15, 20, 30, 45]); c = a * 60 + b; return sor(a + " saat" + (b ? " " + b + " dakika" : "") + " kaç dakikadır?", c, [a * 100 + b, a * 60, c + 60, c - 60, a + b], "1 saat 60 dakikadır. " + a + " × 60 = " + a * 60 + (b ? ", " + a * 60 + " + " + b + " = " + c : "") + " dakika.", "dakika"); }
    if (t === 1) { var s0 = r(7, 17), d0 = sec1([0, 15, 30, 45]), sure = sec1([20, 30, 40, 45, 50, 75, 90]), top = s0 * 60 + d0 + sure, ss = function (m) { var h = Math.floor(m / 60), k = m % 60; return (h < 10 ? "0" : "") + h + "." + (k < 10 ? "0" : "") + k; }; return sor("Saat " + ss(s0 * 60 + d0) + "’te başlayan film " + sure + " dakika sürdü. Film saat kaçta bitti?", ss(top), [ss(top + 10), ss(top - 10), ss(top + 60), ss(top - 30), ss(s0 * 60 + d0 + 100)], ss(s0 * 60 + d0) + " üzerine " + sure + " dakika eklenir. 60 dakika 1 saat eder. Sonuç: " + ss(top)); }
    if (sinif === 3) { a = r(2, 9); c = a * 60; return sor(a + " dakika kaç saniyedir?", c, [a * 100, a * 6, c + 60, c - 60], "1 dakika 60 saniyedir. " + a + " × 60 = " + c + " saniye.", "saniye"); }
    a = r(2, 8); b = r(1, 6); c = a * 7 + b; return sor(a + " hafta " + b + " gün toplam kaç gündür?", c, [a * 10 + b, a * 7, c + 7, a + b], "1 hafta 7 gündür. " + a + " × 7 = " + a * 7 + ", " + a * 7 + " + " + b + " = " + c + " gün.", "gün");
  }
  function donusum(buyuk, kucuk, kat, sinif, ornek) {
    var t = r(0, 2), a, b, c;
    if (t === 0) { a = r(2, sinif === 3 ? 9 : 25); c = a * kat; return sor(a + " " + buyuk + " kaç " + kucuk + " eder?", c, [a * kat / 10, a * kat * 10, a + kat, c + kat], "1 " + buyuk + " = " + yaz(kat) + " " + kucuk + ". " + a + " × " + yaz(kat) + " = " + yaz(c) + " " + kucuk + ".", kucuk); }
    if (t === 1) { a = r(1, sinif === 3 ? 6 : 12); b = r(1, 9) * (kat / 10); c = a * kat + b; return sor(a + " " + buyuk + " " + yaz(b) + " " + kucuk + " toplam kaç " + kucuk + " eder?", c, [a * kat, a + b, a * kat / 10 + b, c + kat], a + " " + buyuk + " = " + yaz(a * kat) + " " + kucuk + ". " + yaz(a * kat) + " + " + yaz(b) + " = " + yaz(c) + " " + kucuk + ".", kucuk); }
    a = r(2, 9); c = a; return sor(yaz(a * kat) + " " + kucuk + " kaç " + buyuk + " eder?", c, [a * 10, a + 1, a - 1, a * 100], yaz(kat) + " " + kucuk + " 1 " + buyuk + " eder. " + yaz(a * kat) + " ÷ " + yaz(kat) + " = " + a + " " + buyuk + ".", buyuk);
  }
  function para(sinif) {
    var ad = sec1(AD), p = sinif === 3 ? sec1([50, 100, 200]) : sec1([200, 500, 1000]), a = r(Math.round(p * 0.15), Math.round(p * 0.8)), c = p - a;
    return sor(ad + " " + a + " liralık alışveriş yaptı ve kasaya " + p + " lira verdi. Kaç lira para üstü alır?", c, [c + 10, c - 10, p + a, c + 1, c - 5], p + " − " + a + " = " + c + " lira.", "lira");
  }
  function yuvarla() {
    var on = r(0, 1), n = on ? r(1201, 9899) : r(12010, 98990), birim = on ? 10 : 100;
    if (n % birim === 0) n += r(1, birim - 1);
    var c = Math.round(n / birim) * birim, asagi = Math.floor(n / birim) * birim, yukari = asagi + birim;
    return sor(yaz(n) + " sayısı en yakın " + (on ? "onluğa" : "yüzlüğe") + " yuvarlanırsa kaç olur?", c, [c === asagi ? yukari : asagi, c + birim * (c === asagi ? -1 : 1), Math.round(n / (birim * 10)) * birim * 10, asagi - birim], yaz(n) + ", " + yaz(asagi) + " ile " + yaz(yukari) + " arasındadır. " + (on ? "Birler" : "Onlar") + " basamağı 5 ve üstüyse yukarı, altındaysa aşağı yuvarlanır. Sonuç: " + yaz(c));
  }
  function cevreAlan() {
    var kare = r(0, 2) === 0, alan = r(0, 1), a = r(3, 14), b = kare ? a : r(a + 1, a + 9), c = alan ? a * b : 2 * (a + b), sekil = kare ? "Bir kenarı " + a + " cm olan karenin" : "Kısa kenarı " + a + " cm, uzun kenarı " + b + " cm olan dikdörtgenin";
    return sor(sekil + " " + (alan ? "alanı kaç santimetrekaredir?" : "çevresi kaç santimetredir?"), c, [alan ? 2 * (a + b) : a * b, a + b, c + a, c - a, a * 2 + b], alan ? "Alan = kenar × kenar: " + a + " × " + b + " = " + c + " cm²" : "Çevre bütün kenarların toplamıdır: " + (kare ? "4 × " + a : "2 × (" + a + " + " + b + ")") + " = " + c + " cm", alan ? "cm²" : "cm");
  }
  function aci() {
    var d = sec1([r(10, 85), 90, r(95, 175), 180]), tur = d < 90 ? "Dar açı" : d === 90 ? "Dik açı" : d < 180 ? "Geniş açı" : "Doğru açı";
    return sor("Ölçüsü " + d + "° olan açı hangi tür açıdır?", tur, ["Dar açı", "Dik açı", "Geniş açı", "Doğru açı"].filter(function (x) { return x !== tur; }), "90°’den küçük açılar dar, tam 90° dik, 90° ile 180° arası geniş, tam 180° doğru açıdır. " + d + "° " + tur.toLowerCase() + "dır.");
  }
  function tekCift() {
    var n = r(101, 998), tek = n % 2 === 1;
    return sor(n + " sayısı tek mi, çift mi?", tek ? "Tek" : "Çift", [tek ? "Çift" : "Tek", "İkisi de", "Hiçbiri"], "Birler basamağına bakarız: " + (n % 10) + ". 0, 2, 4, 6, 8 ile bitenler çift, diğerleri tektir.");
  }
  function sec(l) { return function () { return sec1(l)(); }; }
  window.URETEC = {
    "3mat-01": function () { return basamak(farkliRakamli(123, 987), 3, BAS3); },
    "3mat-02": function () { return karsilastir(100, 999); },
    "3mat-03": sec([function () { return oruntu(3); }, function () { return oruntu(3); }, tekCift]),
    "3mat-04": birimKesir,
    "3mat-05": function () { return zaman(3); },
    "3mat-06": function () { return donusum("metre", "santimetre", 100, 3); },
    "3mat-07": function () { return donusum("kilogram", "gram", 1000, 3); },
    "3mat-08": function () { return para(3); },
    "3mat-09": function () { return islem("+", 3); },
    "3mat-10": function () { return islem("-", 3); },
    "3mat-11": function () { return islem("x", 3); },
    "3mat-12": sec([function () { return islem(":", 3); }, function () { return islem(":", 3); }, function () { return kalanli(3); }]),
    "3mat-13": function () { return problem(3); },
    "4mat-01": function () { return basamak(farkliRakamli(123456, 987654), 6, BAS6); },
    "4mat-02": sec([yuvarla, function () { return karsilastir(10000, 99999); }, function () { return oruntu(4); }]),
    "4mat-03": function () { return islem("+", 4); },
    "4mat-04": function () { return islem("-", 4); },
    "4mat-05": function () { return islem("x", 4); },
    "4mat-06": sec([function () { return islem(":", 4); }, function () { return kalanli(4); }]),
    "4mat-07": kesirCokluk,
    "4mat-08": kesirIslem,
    "4mat-12": aci,
    "4mat-13": sec([function () { return donusum("metre", "santimetre", 100, 4); }, function () { return donusum("kilometre", "metre", 1000, 4); }]),
    "4mat-14": cevreAlan,
    "4mat-15": function () { return zaman(4); },
    "4mat-16": sec([function () { return donusum("kilogram", "gram", 1000, 4); }, function () { return donusum("ton", "kilogram", 1000, 4); }]),
    "4mat-17": function () { return donusum("litre", "mililitre", 1000, 4); }
  };
})();
