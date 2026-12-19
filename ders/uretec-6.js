/* 6. sınıf matematik: sayıları her seferinde değişen sorular.
   Doğru cevap hesapla bulunur; yanlış şıklar sık yapılan hatalardan gelir. */
(function () {
  "use strict";
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bir(l) { return l[r(0, l.length - 1)]; }
  function kar(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = r(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function obeb(a, b) { return b ? obeb(b, a % b) : a; }
  function okek(a, b) { return a / obeb(a, b) * b; }
  function yuv(n) { return Math.round(n * 10000) / 10000; }
  function yaz(n) { var p = String(yuv(n)).split("."); return (p[0].length > 4 ? p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") : p[0]) + (p[1] ? "," + p[1] : ""); }
  function kes(a, b) { var o = obeb(a, b); a /= o; b /= o; return b === 1 ? String(a) : a + "/" + b; }
  function carp(n) { var l = []; for (var i = 1; i <= n; i++) if (n % i === 0) l.push(i); return l; }
  function sor(s, dogru, yanlislar, a, birim) {
    var b = birim ? (birim === "°" ? "°" : " " + birim) : "", bic = function (x) { return (typeof x === "number" ? yaz(x) : x) + b; }, sik = [bic(dogru)], ek = 1;
    var tam = typeof dogru === "number" && dogru === Math.round(dogru), adim = dogru >= 1000 ? 100 : dogru >= 100 ? 10 : tam ? 1 : 0.1;
    kar(yanlislar).forEach(function (y) { var t = bic(y); if (sik.length < 4 && sik.indexOf(t) < 0 && !(typeof y === "number" && (y <= 0 || !isFinite(y) || Math.abs(y * 1000 - Math.round(y * 1000)) > 1e-6))) sik.push(t); });
    while (sik.length < 4 && typeof dogru === "number") { [dogru + ek * adim, dogru - ek * adim].forEach(function (x) { if (sik.length < 4 && yuv(x) > 0 && sik.indexOf(bic(x)) < 0) sik.push(bic(x)); }); ek++; }
    var k = kar(sik); return { s: s, sec: k, d: k.indexOf(bic(dogru)), a: a };
  }
  function kesirSor(s, p, q, yanlis, a) {
    var l = yanlis.filter(function (y) { return y[0] > 0 && y[1] > 0; }).map(function (y) { return kes(y[0], y[1]); }), n = 1;
    while (l.filter(function (x, i) { return x !== kes(p, q) && l.indexOf(x) === i; }).length < 3) { l.push(kes(p + n, q)); n++; }
    return sor(s, kes(p, q), l, a);
  }
  function sec(l) { return function () { return bir(l)(); }; }
  var AD = ["Elif", "Baran", "Nehir", "Umut", "Azra", "Kerem", "Defne", "Mert", "Ada", "Yusuf"];

  function carpanlar() {
    var n = bir([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60]), l = carp(n);
    if (r(0, 1)) return sor(n + " sayısının kaç tane çarpanı vardır?", l.length, [l.length - 1, l.length - 2, l.length + 1, l.length / 2], "Çarpanlar: " + l.join(", ") + ". Toplam " + l.length + " tane.");
    var y = []; for (var i = 2; i < n; i++) if (n % i) y.push(i);
    var d = bir(l.slice(1, -1)), uc = kar(y.filter(function (x) { return x !== d; })).slice(0, 1)[0], dogru = kar(l.slice(1, -1)).slice(0, 3);
    return sor("Hangisi " + n + " sayısının çarpanı **değildir**?", uc, dogru, n + " ÷ " + uc + " kalansız olmaz; ötekiler " + n + " sayısını kalansız böler.");
  }
  function bolunebilme() {
    var b = bir([3, 4, 6, 9]), l = [], d, k = { 3: "rakamları toplamı 3’ün katı olmalı", 4: "son iki basamağı 4’ün katı olmalı", 6: "hem çift olmalı hem rakamları toplamı 3’ün katı olmalı", 9: "rakamları toplamı 9’un katı olmalı" }[b];
    d = b * r(Math.ceil(120 / b), Math.floor(980 / b));
    while (l.length < 3) { var x = b === 6 ? bir([6 * r(20, 160) + 3, 2 * r(60, 480)]) : b === 9 ? 3 * r(40, 320) : b === 4 ? 2 * r(60, 480) : r(120, 980); if (x % b && l.indexOf(x) < 0) l.push(x); }
    return sor("Hangisi " + b + " ile kalansız bölünür?", d, l, b + " ile bölünme kuralı: Sayının " + k + ". " + d + " ÷ " + b + " = " + d / b);
  }
  function asal() {
    var A = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], B = [1, 9, 15, 21, 25, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93];
    if (r(0, 1)) { var a = bir(A), y = kar(B).slice(0, 3); return sor("Hangisi asal sayıdır?", a, y, a + " sayısının yalnız iki çarpanı vardır: 1 ve kendisi. " + y.map(function (x) { return x === 1 ? "1’in tek çarpanı var" : x + " = " + carp(x)[1] + " × " + x / carp(x)[1]; }).join("; ") + "."); }
    var n = bir([12, 18, 20, 28, 30, 36, 42, 45, 50, 60, 66, 70, 84, 90]), p = carp(n).filter(function (x) { return A.indexOf(x) >= 0; });
    var t = p.reduce(function (x, z) { return x + z; }, 0);
    return sor(n + " sayısının birbirinden farklı asal çarpanlarının toplamı kaçtır?", t, [t + 1, t - p[0], n / 2, t + p[0]], "Farklı asal çarpanlar: " + p.join(", ") + ". Toplam " + t);
  }
  function ortak() {
    var o = r(2, 9), x = r(2, 6), y = r(2, 7); while (x === y || obeb(x, y) > 1) y = r(2, 7);
    var a = o * x, b = o * y, k = okek(a, b);
    return bir([
      function () { return sor(a + " ve " + b + " sayılarının ortak bölenlerinin en büyüğü kaçtır?", o, [k, a, b, o * 2, Math.abs(a - b)], o + " ikisini de böler: " + a + " = " + o + " × " + x + ", " + b + " = " + o + " × " + y + ". Daha büyük ortak bölen yok."); },
      function () { return sor(a + " ve " + b + " sayılarının ortak katlarının en küçüğü kaçtır?", k, [a * b, a + b, o, 2 * k], k + " = " + a + " × " + k / a + " = " + b + " × " + k / b + ". Daha küçük ortak kat yok."); },
      function () { return sor("İki zil aynı anda çalıyor. Biri " + a + ", öbürü " + b + " dakikada bir çaldığına göre en az kaç dakika sonra yeniden birlikte çalarlar?", k, [a * b, a + b, o, 2 * k], a + " ve " + b + " sayılarının en küçük ortak katı " + k, "dakika"); }
    ])();
  }
  function ondalik() {
    var t = r(1, 60), a = r(1, 9), b = r(1, 9), c = r(1, 9), n = yuv(t + a / 10 + b / 100 + c / 1000), i = r(0, 2), rk = [a, b, c][i], B = ["onda birler", "yüzde birler", "binde birler"], d = yuv(rk / Math.pow(10, i + 1));
    if (r(0, 1)) return sor(yaz(n) + " sayısında " + B[i] + " basamağındaki rakamın basamak değeri kaçtır?", d, [rk, yuv(d / 10), yuv(d * 10), yuv(rk / 10000)], "Bu basamakta " + rk + " var. Değeri " + yaz(d));
    return sor(t + " + " + a + "/10 + " + c + "/1000 toplamı hangi ondalık gösterimdir?", yuv(t + a / 10 + c / 1000), [yuv(t + a / 10 + c / 100), yuv(t + a / 100 + c / 1000), yuv(t + c / 10 + a / 1000)], "Yüzde birler basamağı boş kalır, oraya 0 yazılır.");
  }
  function kesirBolme() {
    var b = bir([4, 5, 8, 20, 25]), a = r(1, 3 * b); while (a % b === 0) a = r(1, 3 * b);
    var d = yuv(a / b);
    if (r(0, 1)) return sor(a + " ÷ " + b + " işleminin sonucu hangi kesirdir?", a + "/" + b, [b + "/" + a, (a + 1) + "/" + b, a + "/" + (b + 1), "1/" + b === a + "/" + b ? "1/" + (b + 2) : "1/" + b], "Bölünen paya, bölen paydaya yazılır: " + a + "/" + b);
    return sor(a + "/" + b + " kesrinin ondalık gösterimi hangisidir?", d, [yuv(d / 10), yuv(d * 10), yuv(a + b / 10), yuv(b / a)], a + " ÷ " + b + " = " + yaz(d));
  }
  function topCik() {
    var b = r(2, 9), d = r(3, 10); while (b === d) d = r(3, 10);
    var a = r(1, b - 1), c = r(1, d - 1), o = okek(b, d);
    if (a * d < c * b) { var t = a; a = c; c = t; t = b; b = d; d = t; }
    var A = a * o / b, C = c * o / d;
    if (r(0, 1) || A === C) return kesirSor(a + "/" + b + " + " + c + "/" + d + " işleminin sonucu kaçtır?", A + C, o, [[a + c, b + d], [a + c, o], [A + C, 2 * o], [a * c, b * d]], "Ortak payda " + o + ": " + A + "/" + o + " + " + C + "/" + o + " = " + (A + C) + "/" + o + (kes(A + C, o) === (A + C) + "/" + o ? "" : " = " + kes(A + C, o)));
    return kesirSor(a + "/" + b + " − " + c + "/" + d + " işleminin sonucu kaçtır?", A - C, o, [[Math.abs(a - c), Math.abs(b - d)], [Math.abs(a - c), o], [A + C, o], [a * c, b * d]], "Ortak payda " + o + ": " + A + "/" + o + " − " + C + "/" + o + " = " + (A - C) + "/" + o + (kes(A - C, o) === (A - C) + "/" + o ? "" : " = " + kes(A - C, o)));
  }
  function carpma() {
    var b = r(3, 9), a = r(1, b - 1), d = r(3, 9), c = r(1, d - 1);
    if (r(0, 1)) { var k = r(3, 15), n = k * b, ad = bir(AD); return sor(ad + " " + n + " sayfalık kitabın " + a + "/" + b + " kadarını okudu. Kaç sayfa okudu?", k * a, [n - k * a, k, n - a, k * b - b], n + " ÷ " + b + " = " + k + "; " + k + " × " + a + " = " + k * a, "sayfa"); }
    return kesirSor(a + "/" + b + " × " + c + "/" + d + " işleminin sonucu kaçtır?", a * c, b * d, [[a * d, b * c], [a + c, b + d], [a * c, b + d], [a * c + 1, b * d]], "Pay ile pay, payda ile payda çarpılır: " + a * c + "/" + b * d + (kes(a * c, b * d) === a * c + "/" + b * d ? "" : " = " + kes(a * c, b * d)));
  }
  function bolme() {
    var b = r(3, 9), a = r(1, b - 1), d = r(3, 9), c = r(1, d - 1), k = r(2, 12);
    if (r(0, 1)) return sor(k + " litre süt, her biri 1/" + b + " litre alan bardaklara dolduruluyor. Kaç bardak dolar?", k * b, [k + b, k * b - k, b, k * b + b], "1 litre " + b + " bardak eder. " + k + " × " + b + " = " + k * b, "bardak");
    return kesirSor(a + "/" + b + " ÷ " + c + "/" + d + " işleminin sonucu kaçtır?", a * d, b * c, [[a * c, b * d], [b * c, a * d], [a + d, b + c], [a * d, b * d]], "İkinci kesir ters çevrilip çarpılır: " + a + "/" + b + " × " + d + "/" + c + " = " + a * d + "/" + b * c + (kes(a * d, b * c) === a * d + "/" + b * c ? "" : " = " + kes(a * d, b * c)));
  }
  function ondalikIslem() {
    var a = r(12, 98) / 10, b = r(105, 985) / 100, c = r(2, 9) / 10;
    return bir([
      function () { return sor(yaz(a) + " + " + yaz(b) + " işleminin sonucu kaçtır?", yuv(a + b), [yuv(a / 10 + b), yuv(a + b + 0.1), yuv(a + b - 1), yuv(a + b * 10)], "Virgüller alt alta: " + yaz(a) + "0 + " + yaz(b) + " = " + yaz(a + b)); },
      function () { return sor(yaz(a) + " × " + yaz(c) + " işleminin sonucu kaçtır?", yuv(a * c), [yuv(a * c * 10), yuv(a * c / 10), yuv(a + c), yuv(a * c + 0.1)], yuv(a * 10) + " × " + yuv(c * 10) + " = " + yuv(a * c * 100) + ". Çarpanlarda toplam 2 ondalık basamak var: " + yaz(a * c)); },
      function () { var q = r(3, 24), n = yuv(q * c); return sor(yaz(n) + " ÷ " + yaz(c) + " işleminin sonucu kaçtır?", q, [q * 10, yuv(q / 10), q + 1, yuv(n * c)], "İkisini de 10 ile çarp: " + yaz(n * 10) + " ÷ " + yuv(c * 10) + " = " + q); }
    ])();
  }
  function yuzde() {
    var y = bir([5, 10, 20, 25, 30, 40, 50, 60, 75]), n = 20 * r(4, 45), p = n * y / 100;
    return bir([
      function () { return sor(n + " sayısının %" + y + "’" + { 5: "i", 10: "u", 20: "si", 25: "i", 30: "u", 40: "ı", 50: "si", 60: "ı", 75: "i" }[y] + " kaçtır?", p, [n - p, p / 10, p * 2, y], n + " × " + y + "/100 = " + yaz(p)); },
      function () { return sor("Etiketi " + n + " TL olan ayakkabıda %" + y + " indirim var. Ödenecek tutar kaç liradır?", n - p, [p, n + p, n - y, n - p / 2], "İndirim " + yaz(p) + " TL. " + n + " − " + yaz(p) + " = " + yaz(n - p), "TL"); },
      function () { return sor("Hangi sayının yüzde " + y + " kadarı " + yaz(p) + " eder?", n, [p + y, yuv(p * y / 100), n - p, n + p], yaz(p) + " ÷ " + y + " = " + yaz(p / y) + " (%1). " + yaz(p / y) + " × 100 = " + n); }
    ])();
  }
  function uzunluk() {
    var l = [["km", "m", 1000], ["m", "cm", 100], ["m", "mm", 1000], ["cm", "mm", 10], ["m", "dm", 10], ["dm", "cm", 10]], b = bir(l), n = r(11, 98) / 10, c = yuv(n * b[2]);
    if (r(0, 1)) return sor(yaz(n) + " " + b[0] + " kaç " + b[1] + " eder?", c, [yuv(c * 10), yuv(c / 10), yuv(n / b[2]), yuv(c / 100)], "1 " + b[0] + " = " + b[2] + " " + b[1] + ". " + yaz(n) + " × " + b[2] + " = " + yaz(c), b[1]);
    return sor(yaz(c) + " " + b[1] + " kaç " + b[0] + " eder?", n, [yuv(n * 10), yuv(n / 10), yuv(c * b[2]), yuv(n * 100)], yaz(c) + " ÷ " + b[2] + " = " + yaz(n), b[0]);
  }
  function cebir() {
    var a = r(2, 9), b = r(2, 15), x = r(2, 12); while (b === a) b = r(2, 15);
    return bir([
      function () { return sor("“Bir sayının " + a + " katının " + b + " fazlası” hangi cebirsel ifadedir?", a + "x + " + b, [a + "x − " + b, "x + " + (a + b), b + "x + " + a, a + "(x + " + b + ")"], "Önce " + a + " katı: " + a + "x. Sonra " + b + " fazlası: " + a + "x + " + b); },
      function () { return sor("x = " + x + " için " + a + "x + " + b + " ifadesinin değeri kaçtır?", a * x + b, [a * (x + b), a + x + b, a * x, Number(String(a) + x) + b], a + " × " + x + " + " + b + " = " + a * x + " + " + b + " = " + (a * x + b)); },
      function () { return sor("“Bir sayının " + b + " fazlasının " + a + " katı” hangi cebirsel ifadedir?", a + "(x + " + b + ")", [a + "x + " + b, "x + " + a * b, b + "(x + " + a + ")", a + "x − " + b], "Önce " + b + " fazlası: x + " + b + ". Sonra tamamının " + a + " katı: " + a + "(x + " + b + ")"); }
    ])();
  }
  function oruntu() {
    var k = r(2, 9), b = r(1, 12), i = r(0, 1) && k > 1 ? -1 : 1, s, n = r(12, 40), l; if (i < 0) b = r(1, k - 1);
    var f = function (x) { return k * x + i * b; }; l = [f(1), f(2), f(3), f(4)]; s = k + "n " + (i > 0 ? "+ " : "− ") + b;
    if (r(0, 1)) return sor(l.join(", ") + " ... örüntüsünün genel terimi hangisidir?", s, ["n + " + k, k + "n", k + "n " + (i > 0 ? "− " : "+ ") + b, (k + 1) + "n " + (i > 0 ? "+ " : "− ") + b], "Artış " + k + " olduğu için " + k + "n ile başla. n = 1 için " + k + (i > 0 ? " + " : " − ") + b + " = " + l[0] + " olur.");
    return sor("Genel terimi " + s + " olan örüntünün " + n + ". terimi kaçtır?", f(n), [k * n, f(n) + k, n + k + b, k * n - i * b], k + " × " + n + (i > 0 ? " + " : " − ") + b + " = " + f(n));
  }
  var COKGEN = { 3: "üçgenin", 4: "dörtgenin", 5: "beşgenin", 6: "altıgenin", 8: "sekizgenin", 9: "dokuzgenin", 10: "ongenin" };
  function cokgen() {
    var n = bir([5, 6, 8, 9, 10]), t = (n - 2) * 180;
    return bir([
      function () { return sor("Bir " + COKGEN[n] + " iç açılarının ölçüleri toplamı kaç derecedir?", t, [n * 180, t - 180, t + 180, 360], "Bir köşeden çizilen köşegenler şekli " + (n - 2) + " üçgene ayırır: " + (n - 2) + " × 180 = " + t, "°"); },
      function () { return sor("Düzgün " + COKGEN[n] + " bir iç açısı kaç derecedir?", t / n, [360 / n, t, 180 - 180 / n, t / n - 10], "İç açılar toplamı " + t + "°. " + t + " ÷ " + n + " = " + t / n, "°"); },
      function () { return sor("Düzgün " + COKGEN[n] + " bir dış açısı kaç derecedir?", 360 / n, [180 - 360 / n, 180 / n, 360 / n + 5, 360 / (n - 2)], "Dış açılar toplamı 360°. 360 ÷ " + n + " = " + 360 / n, "°"); }
    ])();
  }
  function algoritma() {
    var x = r(3, 12), a = r(2, 6), b = r(2, 15), s = a * x + b, e = r(s - 12, s + 12), q;
    if (r(0, 1)) { q = sor("Akış şemasına x = " + x + " giriliyor. Çıktı kaçtır?", a * (x + b), [s, x + a + b, a * x, a * (x + b) + a], "Sırayla uygula: " + x + " + " + b + " = " + (x + b) + "; " + (x + b) + " × " + a + " = " + a * (x + b)); q.r = { tur: "akis", adim: ["x sayısını al", b + " ekle", a + " ile çarp", "Sonucu yaz"] }; return q; }
    var evet = s > e; q = sor("Akış şemasına x = " + x + " giriliyor. Çıktı kaçtır?", evet ? s : 2 * s, [evet ? 2 * s : s, a * (x + b), s + e, a * x], a + " × " + x + " + " + b + " = " + s + ". " + s + (evet ? " sayısı " + e + " sayısından büyük, olduğu gibi yazılır." : " sayısı " + e + " sayısından büyük değil, 2 ile çarpılır: " + 2 * s));
    q.r = { tur: "sema", adim: [{ s: "veri", m: "x sayısını al" }, { s: "islem", m: "y = " + a + " × x + " + b }, { s: "karar", m: "y > " + e + " mi?", hayir: "2 × y yaz" }, { s: "veri", m: "y yaz" }] }; return q;
  }
  function kesen() {
    var a = r(45, 135); if (a === 90) a = 91; var i = r(0, 3), al = ["", "", "", ""], d = i % 2 ? 180 - a : a; al[i] = "?";
    var q = sor("d ve k doğruları paraleldir. “?” ile gösterilen açı kaç derecedir?", d, [180 - d, Math.abs(90 - a), 180 - d + 10, 360 - 2 * a], i % 2 ? "Altta sağ üst açı, üstteki " + a + "° ile yöndeştir. “?” onun komşusu: 180 − " + a + " = " + d : i ? "Altta sağ üst açı, üstteki " + a + "° ile yöndeştir. “?” onun ters açısıdır: " + d + "°" : "İki açı yöndeştir, ölçüleri eşittir.", "°");
    q.r = { tur: "kesen", derece: a, ust: [a + "°", "", "", ""], alt: al }; return q;
  }
  function ucgenAci() {
    var a = r(25, 80), b = r(30, 85), c = 180 - a - b;
    return bir([
      function () { return sor("Bir üçgenin iki iç açısı " + a + "° ve " + b + "°dir. Üçüncü iç açı kaç derecedir?", c, [a + b, 180 - a, c + 10, 360 - a - b], "180 − (" + a + " + " + b + ") = " + c, "°"); },
      function () { return sor("ABC üçgeninde A açısı " + a + "°, B açısı " + b + "°dir. C köşesindeki dış açı kaç derecedir?", a + b, [c, 180 - a, 180 - b, 360 - a - b], "Dış açı, kendisine komşu olmayan iki iç açının toplamıdır: " + a + " + " + b + " = " + (a + b), "°"); },
      function () { var t = 2 * r(10, 70); return sor("İkizkenar üçgenin tepe açısı " + t + "°dir. Taban açılarından biri kaç derecedir?", (180 - t) / 2, [180 - t, t, (180 - t) / 2 + 5, t / 2], "180 − " + t + " = " + (180 - t) + "; iki eşit açı: " + (180 - t) + " ÷ 2 = " + (180 - t) / 2, "°"); }
    ])();
  }
  function dortgen() {
    var a = r(35, 85), b = r(60, 120), c = r(60, 110), q, rad = a * Math.PI / 180, h = 4, k = yuv(h / Math.tan(rad));
    if (r(0, 1)) return sor("Bir dörtgenin üç iç açısı " + a + "°, " + b + "° ve " + c + "°dir. Dördüncü iç açı kaç derecedir?", 360 - a - b - c, [a + b + c - 180, 180 - a, 360 - a - b, 370 - a - b - c], "360 − (" + a + " + " + b + " + " + c + ") = " + (360 - a - b - c), "°");
    var v = r(0, 1); q = sor("ABCD paralelkenarında A açısı " + a + "°dir. " + (v ? "C" : "B") + " açısı kaç derecedir?", v ? a : 180 - a, [v ? 180 - a : a, 90 - a, 360 - 2 * a, 180 - 2 * a], v ? "Karşılıklı açılar eşittir: " + a + "°" : "Komşu açıların toplamı 180°dir: 180 − " + a + " = " + (180 - a), "°");
    q.r = { tur: "geo", k: [["A", 0, 0], ["B", 7, 0], ["C", 7 + k, h], ["D", k, h]], aci: [a + "°", v ? "" : "?", v ? "?" : "", ""] }; return q;
  }
  function kosegen() {
    var a = r(4, 25), b = r(3, 24); while (b === a) b = r(3, 24);
    return bir([
      function () { return sor("ABCD dikdörtgeninde köşegenler O noktasında kesişiyor. |AO| = " + a + " cm ise |BD| kaç santimetredir?", 2 * a, [a, 4 * a, a + 2, a / 2], "|AC| = 2 × " + a + " = " + 2 * a + ". Dikdörtgende köşegenler eşittir.", "cm"); },
      function () { return sor("Paralelkenarın köşegenleri O noktasında kesişiyor. |AO| = " + a + " cm, |BO| = " + b + " cm ise köşegenlerin toplamı kaç santimetredir?", 2 * (a + b), [a + b, 2 * a + b, a + 2 * b, 4 * a], "Köşegenler birbirini ortalar: 2 × " + a + " + 2 × " + b + " = " + 2 * (a + b), "cm"); }
    ])();
  }
  function alanBirim() {
    var l = [["m²", "cm²", 10000], ["m²", "dm²", 100], ["dm²", "cm²", 100], ["cm²", "mm²", 100]], b = bir(l), n = r(2, 45) / bir([1, 10]), c = yuv(n * b[2]);
    if (r(0, 1)) return sor(yaz(n) + " " + b[0] + " kaç " + b[1] + " eder?", c, [yuv(c / 10), yuv(c * 10), yuv(c * 100), yuv(c / 100)], "1 " + b[0] + " = " + yaz(b[2]) + " " + b[1] + ". " + yaz(n) + " × " + yaz(b[2]) + " = " + yaz(c), b[1]);
    return sor(yaz(c) + " " + b[1] + " kaç " + b[0] + " eder?", n, [yuv(n * 10), yuv(n / 10), yuv(n * 100), yuv(n / 100)], yaz(c) + " ÷ " + yaz(b[2]) + " = " + yaz(n), b[0]);
  }
  function alan() {
    var t = r(5, 18), h = r(3, 12), v = r(0, 2), q; if (t === h) t++;
    if (v === 2) return sor("Alanı " + t * h + " cm² olan paralelkenarın bir kenarı " + t + " cm’dir. Bu kenara ait yükseklik kaç santimetredir?", h, [2 * h, h / 2, t * h - t, h + 2], t * h + " ÷ " + t + " = " + h, "cm");
    if (v === 0) { q = sor("Şekildeki paralelkenarın alanı kaç santimetrekaredir?", t * h, [t * h / 2, 2 * (t + h), t + h, t * h + t], "Taban × yükseklik: " + t + " × " + h + " = " + t * h, "cm²"); q.r = { tur: "geo", k: [["", 0, 0], ["", t, 0], ["", t + h / 2, h], ["", h / 2, h]], kenar: [t + " cm", "", "", ""], yuk: [3, h / 2, h + " cm"] }; return q; }
    if (t * h % 2) t++;
    q = sor("Şekildeki üçgenin alanı kaç santimetrekaredir?", t * h / 2, [t * h, t + h, t * h / 2 + t, t * h / 4], "Taban × yükseklik ÷ 2: " + t + " × " + h + " ÷ 2 = " + t * h / 2, "cm²");
    var x = bir([t * 0.3, t * 0.6, t * 1.25]); q.r = { tur: "geo", k: [["", 0, 0], ["", t, 0], ["", x, h]], kenar: [t + " cm", "", ""], yuk: [2, x, h + " cm"] }; return q;
  }
  function cember() {
    var y = r(2, 25), c = 6 * y;
    if (r(0, 2) === 0) return sor("Çevresi " + c + " cm olan çemberin yarıçapı kaç santimetredir? (π yerine 3 alınız.)", y, [2 * y, c / 2, y + 3, 3 * y], "Çap: " + c + " ÷ 3 = " + 2 * y + ". Yarıçap: " + y, "cm");
    return r(0, 1) ? sor("Yarıçapı " + y + " cm olan çemberin uzunluğu kaç santimetredir? (π yerine 3 alınız.)", c, [3 * y, 3 * y * y, 12 * y, c + 3], "2 × 3 × " + y + " = " + c, "cm") : sor("Çapı " + 2 * y + " m olan yuvarlak havuzun çevresi kaç metredir? (π yerine 3 alınız.)", c, [2 * c, 3 * y, 2 * y + 3, c + 6], "3 × " + 2 * y + " = " + c, "m");
  }
  function merkezAci() {
    var p = bir([[30, 12], [40, 9], [45, 8], [60, 6], [72, 5], [90, 4], [120, 3]]), k = r(2, 9), c = p[1] * k;
    if (r(0, 1)) return sor("Çevresi " + c + " cm olan çemberde " + p[0] + "°lik merkez açının gördüğü yay kaç santimetredir?", k, [c - k, 2 * k, c / 2, p[1]], "360 ÷ " + p[0] + " = " + p[1] + ". Yay, çevrenin " + p[1] + " eş parçasından biridir: " + c + " ÷ " + p[1] + " = " + k, "cm");
    return sor("Çevresi " + c + " cm olan çemberde " + k + " cm’lik yayı gören merkez açı kaç derecedir?", p[0], [180 - p[0], 2 * p[0], p[1] * 10, p[0] + 10], c + " ÷ " + k + " = " + p[1] + " eş yay. 360 ÷ " + p[1] + " = " + p[0], "°");
  }
  function kokYaprak() {
    var l = [], n; while (l.length < 8) { n = r(11, 49); if (l.indexOf(n) < 0) l.push(n); } l.sort(function (a, b) { return a - b; });
    var S = {}, sat = []; l.forEach(function (x) { var k = Math.floor(x / 10); (S[k] = S[k] || []).push(x % 10); }); Object.keys(S).forEach(function (k) { sat.push("**" + k + "** | " + S[k].join(" ")); });
    var b = r(15, 35), m = l.filter(function (x) { return x > b; }).length, g = l[7] - l[0], s = "Kök-yaprak gösterimi (kök: onlar, yaprak: birler)\n" + sat.join("\n") + "\n";
    if (r(0, 1)) return sor(s + "En büyük veri ile en küçük veri arasındaki fark kaçtır?", g, [l[7], l[0], g + 10, l[7] + l[0]], l[7] + " − " + l[0] + " = " + g);
    return sor(s + "Kaç veri " + b + " sayısından büyüktür?", m, [8 - m, m + 1, m - 1, m + 2], "Büyük olanlar: " + (l.filter(function (x) { return x > b; }).join(", ") || "yok") + ". Toplam " + m);
  }
  function ortalama() {
    var l, t; do { l = []; while (l.length < 4) l.push(r(3, 30)); l.push(l[r(0, 3)]); t = l.reduce(function (a, b) { return a + b; }, 0); } while (t % 5 || l.filter(function (x, i) { return l.indexOf(x) === i; }).length !== 4);
    l = kar(l); var s = l.slice().sort(function (a, b) { return a - b; }), tepe = l.filter(function (x, i) { return l.indexOf(x) !== i; })[0], o = t / 5, m = s[2], a = s[4] - s[0], bas = "Veriler: " + l.join(", ") + "\n";
    return bir([
      function () { return sor(bas + "Aritmetik ortalama kaçtır?", o, [m, tepe, t, a, t / 4], t + " ÷ 5 = " + o); },
      function () { return sor(bas + "Ortanca (medyan) kaçtır?", m, [l[2], o, tepe, a], "Küçükten büyüğe: " + s.join(", ") + ". Ortadaki " + m); },
      function () { return sor(bas + "Açıklık kaçtır?", a, [s[4], o, m, s[4] + s[0]], s[4] + " − " + s[0] + " = " + a); },
      function () { return sor(bas + "Tepe değer (mod) kaçtır?", tepe, [m, o, s[4], a], "En çok tekrar eden veri " + tepe); }
    ])();
  }
  function deneysel() {
    var t = bir([20, 25, 40, 50, 100]), k = r(3, t - 3), b = bir([["Bir raptiye", "ucu yukarı gelmiştir", "ucu yukarı"], ["Bir para", "yazı gelmiştir", "yazı"], ["Bir şişe kapağı", "ters düşmüştür", "ters"]]);
    return kesirSor(b[0] + " " + t + " kez atılmış, " + k + " kez " + b[1] + ". “" + b[2] + "” gelmesinin deneysel olasılığı kaçtır?", k, t, [[t - k, t], [1, 2], [k, t - k], [1, k]], k + " ÷ " + t + ": olan ÷ bütün denemeler" + (kes(k, t) === k + "/" + t ? "" : ". Sade hâli " + kes(k, t)));
  }
  var Y = { "01": carpanlar, "02": bolunebilme, "03": asal, "04": ortak, "05": ondalik, "06": kesirBolme, "07": topCik, "08": carpma, "09": bolme, "10": ondalikIslem, "11": yuzde, "12": uzunluk, "13": cebir, "14": oruntu, "15": cokgen, "16": algoritma, "17": kesen, "18": ucgenAci, "19": dortgen, "20": kosegen, "21": alanBirim, "22": alan, "23": cember, "24": merkezAci, "25": kokYaprak, "26": ortalama, "27": deneysel };
  Object.keys(Y).forEach(function (k) { window.URETEC["6mat-" + k] = Y[k]; });
})();
