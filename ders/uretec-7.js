/* 7. sınıf matematik: sayıları her seferinde değişen sorular.
   Doğru cevap hesapla bulunur; yanlış şıklar sık yapılan hatalardan gelir (işaret, sıra, birim). */
(function () {
  "use strict";
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(a, b) { var n = r(a, b); return r(0, 1) ? n : -n; } // sıfır olmayan işaretli sayı
  function bir(l) { return l[r(0, l.length - 1)]; }
  function kar(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = r(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function obeb(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? obeb(b, a % b) : a; }
  function okek(a, b) { return a / obeb(a, b) * b; }
  function yuv(n) { return Math.round(n * 10000) / 10000; }
  function yaz(n) { n = yuv(n); var p = String(Math.abs(n)).split("."); return (n < 0 ? "−" : "") + (p[0].length > 4 ? p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") : p[0]) + (p[1] ? "," + p[1] : ""); }
  function ay(n) { return n < 0 ? "(" + yaz(n) + ")" : yaz(n); } // işlem içinde eksi sayı ayraçla
  function kes(a, b) { var o = obeb(a, b), e = a * b < 0 ? "−" : ""; a = Math.abs(a / o); b = Math.abs(b / o); return b === 1 ? e + a : e + a + "/" + b; }
  function ka(a, b) { var t = kes(a, b); return t.charAt(0) === "−" ? "(" + t + ")" : t; }
  function tx(k) { return (k < 0 ? "−" : "") + (Math.abs(k) === 1 ? "x" : Math.abs(k) + "x"); } // 1x yerine x
  function ts(n) { return n === 0 ? "" : (n < 0 ? " − " : " + ") + Math.abs(n); }
  function ifade(k, n) { return k === 0 ? yaz(n) : tx(k) + ts(n); }
  // eksi: şıklarda negatif sayı olabilir
  function sor(s, dogru, yanlislar, a, birim, eksi) {
    var b = birim ? (birim === "°" ? "°" : " " + birim) : "", bic = function (x) { return (typeof x === "number" ? yaz(x) : x) + b; }, sik = [bic(dogru)], ek = 1, m = Math.abs(dogru);
    var tam = typeof dogru === "number" && dogru === Math.round(dogru), adim = m >= 1000 ? 100 : m >= 100 ? 10 : tam ? 1 : 0.1;
    kar(yanlislar).forEach(function (y) { var t = bic(y); if (sik.length < 4 && sik.indexOf(t) < 0 && !(typeof y === "number" && ((!eksi && y <= 0) || !isFinite(y) || Math.abs(y * 1000 - Math.round(y * 1000)) > 1e-6))) sik.push(t); });
    while (sik.length < 4 && typeof dogru === "number") { [dogru + ek * adim, dogru - ek * adim].forEach(function (x) { if (sik.length < 4 && (eksi || yuv(x) > 0) && sik.indexOf(bic(x)) < 0) sik.push(bic(x)); }); ek++; }
    var k = kar(sik); return { s: s, sec: k, d: k.indexOf(bic(dogru)), a: a };
  }
  function tsor(s, d, y, a, birim) { return sor(s, d, y, a, birim, true); }
  function kesirSor(s, p, q, yanlis, a) {
    var l = yanlis.filter(function (y) { return y[1] !== 0; }).map(function (y) { return kes(y[0], y[1]); }), n = 1;
    while (l.filter(function (x, i) { return x !== kes(p, q) && l.indexOf(x) === i; }).length < 3) { l.push(kes(p + n, q)); n++; }
    return sor(s, kes(p, q), l, a);
  }
  // Metin şıklı soru; aynı yazıya düşen yanlışlar elenir, üçten az kalırsa soru yeniden üretilir
  function metinSor(s, d, y, a) { var l = []; y.forEach(function (x) { if (x !== d && l.indexOf(x) < 0) l.push(x); }); return l.length < 3 ? null : sor(s, d, l, a); }
  function yine(f) { return function () { var q, n = 0; do { q = f(); n++; } while (!q && n < 200); return q; }; }
  function sade(a, b) { return kes(a, b) === a + "/" + b ? a + "/" + b : a + "/" + b + " = " + kes(a, b); }
  var AD = ["Elif", "Baran", "Nehir", "Umut", "Azra", "Kerem", "Defne", "Mert", "Ada", "Yusuf"];

  function mutlak() {
    var a = r(2, 40), b = r(2, 40); while (b === a) b = r(2, 40);
    return bir([
      function () { return tsor("|−" + a + "| + |" + b + "| toplamı kaçtır?", a + b, [b - a, a - b, -(a + b)], "Mutlak değer sıfıra uzaklıktır: " + a + " + " + b + " = " + (a + b)); },
      function () { return tsor("−" + a + " sayısının sıfıra uzaklığı kaç birimdir?", a, [-a, 0, 2 * a], "Uzaklık eksi olmaz: |−" + a + "| = " + a); },
      function () { return tsor("|−" + (a + b) + "| − |−" + b + "| işleminin sonucu kaçtır?", a, [-a, a + 2 * b, -(a + 2 * b)], (a + b) + " − " + b + " = " + a); },
      function () { return tsor("Bir sayının mutlak değeri " + a + " ve sayı sıfırın solunda. Bu sayı kaçtır?", -a, [a, 0, -a - 1], "Sıfırın solundakiler negatiftir: −" + a); }
    ])();
  }
  function rasyonel() {
    var b = r(3, 9), a = r(1, b - 1); while (obeb(a, b) > 1) { b = r(3, 9); a = r(1, b - 1); }
    var k = r(2, 6), t = r(1, 6);
    if (r(0, 1)) return metinSor("Hangisi −" + a + "/" + b + " sayısına eşittir?", "−" + a * k + "/" + b * k, ["−" + (a + k) + "/" + (b + k), a * k + "/" + b * k, "−" + b * k + "/" + a * k, "−" + a * k + "/" + b], "Pay ve payda " + k + " ile çarpılır, işaret değişmez.");
    return metinSor("−" + t + " tam " + a + "/" + b + " sayısı hangi iki tam sayının arasındadır?", "−" + (t + 1) + " ile −" + t, ["−" + t + " ile " + (t === 1 ? "0" : "−" + (t - 1)), "−" + (t + 2) + " ile −" + (t + 1), t + " ile " + (t + 1)], "−" + t + " sayısından " + a + "/" + b + " kadar daha sola gidilir.");
  }
  function ondalikG() {
    var v = r(0, 2), n = r(1, 8);
    if (v === 0) { var b = bir([2, 4, 5, 8, 20, 25]), a = r(1, 3 * b); while (a % b === 0) a = r(1, 3 * b); var d = -yuv(a / b); return tsor("−" + a + "/" + b + " sayısının ondalık gösterimi hangisidir?", d, [-d, d / 10, d * 10, -yuv(a + b / 10)], a + " ÷ " + b + " = " + yaz(-d) + "; işaret eksi kalır."); }
    if (v === 1) return metinSor("0," + n + n + n + "... devirli sayısı hangi kesre eşittir?", kes(n, 9), [kes(n, 10), kes(n * 111, 1000), kes(n, 99), kes(9, n)], "Bir rakam yineleniyor, payda 9 olur: " + sade(n, 9));
    return metinSor("Hangi kesrin ondalık gösterimi **sonludur** (devirsizdir)?", "1/" + bir([8, 20, 25, 40, 50]), ["1/" + bir([7, 14, 35]), "1/" + bir([11, 22, 55]), "1/" + bir([13, 26, 9])], "Sade kesrin paydasının asal çarpanları yalnız 2 ve 5 ise payda 10, 100, 1000... yapılabilir.");
  }
  function sirala() {
    var B = bir([6, 8, 10, 12]), l = []; while (l.length < 4) { var n = -r(1, 2 * B); if (l.indexOf(n) < 0) l.push(n); }
    l.sort(function (a, b) { return a - b; }); var buyuk = r(0, 1), d = buyuk ? l[3] : l[0];
    return metinSor("Aşağıdaki sayılardan hangisi en " + (buyuk ? "büyüktür" : "küçüktür") + "?", kes(d, B), l.filter(function (x) { return x !== d; }).map(function (x) { return kes(x, B); }), "Ortak payda " + B + " yapılır: " + l.map(function (x) { return "−" + -x + "/" + B; }).join(" < ") + ". Negatiflerde sıfıra yakın olan büyüktür.");
  }
  function tamTopCik() {
    var a = rs(1, 30), b = rs(1, 30), v = r(0, 2);
    if (v === 0) return tsor(ay(a) + " + " + ay(b) + " işleminin sonucu kaçtır?", a + b, [-(a + b), Math.abs(a) + Math.abs(b), a - b, b - a], a * b > 0 ? "İşaretler aynı: " + Math.abs(a) + " + " + Math.abs(b) + " = " + Math.abs(a + b) + ", işaret korunur." : a + b ? "İşaretler farklı: mutlak değerlerin farkı " + Math.abs(a + b) + ". Sonuç, mutlak değeri büyük olanın işaretini alır." : "Ters işaretli sayıların toplamı 0’dır.");
    if (v === 1) return tsor(ay(a) + " − " + ay(b) + " işleminin sonucu kaçtır?", a - b, [a + b, b - a, -(a + b)], "Çıkarmak, ters işaretlisini eklemektir: " + ay(a) + " + " + ay(-b) + " = " + yaz(a - b));
    var s = -r(1, 12), f = r(3, 20); return tsor("Sabah " + yaz(s) + " °C olan sıcaklık öğleye kadar " + f + " °C arttı. Öğle sıcaklığı kaç derecedir?", s + f, [s - f, -(s + f), f - s], yaz(s) + " + " + f + " = " + yaz(s + f), "°C");
  }
  function tamCarpBol() {
    var a = rs(2, 12), b = rs(2, 12), c = a * b, not = function (p) { return p > 0 ? "Aynı işaretliler, sonuç pozitif. " : "Farklı işaretliler, sonuç negatif. "; };
    if (r(0, 1)) return tsor(ay(a) + " × " + ay(b) + " işleminin sonucu kaçtır?", c, [-c, a + b, a - b], not(c) + Math.abs(a) + " × " + Math.abs(b) + " = " + Math.abs(c));
    return tsor(ay(c) + " ÷ " + ay(b) + " işleminin sonucu kaçtır?", a, [-a, c - b, c + b], not(c * b) + Math.abs(c) + " ÷ " + Math.abs(b) + " = " + Math.abs(a));
  }
  function rasIslem() {
    var b = r(2, 8), d = r(2, 8), a = rs(1, 2 * b), c = rs(1, 2 * d); while (obeb(a, b) > 1) a = rs(1, 2 * b); while (obeb(c, d) > 1) c = rs(1, 2 * d);
    var o = okek(b, d), A = a * o / b, C = c * o / d, x = ka(a, b), y = ka(c, d);
    return bir([
      function () { return kesirSor(x + " + " + y + " işleminin sonucu kaçtır?", A + C, o, [[a + c, b + d], [-(A + C), o], [A - C, o], [a + c, o]], "Ortak payda " + o + ", paylar: " + ay(A) + " + " + ay(C) + " = " + yaz(A + C) + ". Sonuç " + kes(A + C, o)); },
      function () { return kesirSor(x + " − " + y + " işleminin sonucu kaçtır?", A - C, o, [[A + C, o], [C - A, o], [a - c, o], [-(A + C), o]], "Ortak payda " + o + ", paylar: " + ay(A) + " − " + ay(C) + " = " + yaz(A - C) + ". Sonuç " + kes(A - C, o)); },
      function () { return kesirSor(x + " × " + y + " işleminin sonucu kaçtır?", a * c, b * d, [[-a * c, b * d], [a * d, b * c], [a * c, b + d], [a + c, b * d]], "Paylar çarpılır, paydalar çarpılır: " + kes(a * c, b * d)); },
      function () { return kesirSor(x + " ÷ " + y + " işleminin sonucu kaçtır?", a * d, b * c, [[-a * d, b * c], [a * c, b * d], [b * c, a * d], [-a * c, b * d]], "İkinci sayı ters çevrilip çarpılır: " + x + " × " + ka(d, c) + " = " + kes(a * d, b * c)); }
    ])();
  }
  function cokAdim() {
    var a = rs(2, 9), b = rs(2, 9), c = rs(2, 15), v = r(0, 2);
    if (v === 0) return tsor(yaz(c) + " + " + ay(a) + " × " + ay(b) + " işleminin sonucu kaçtır?", c + a * b, [(c + a) * b, c - a * b, -(c + a * b)], "Önce çarpma: " + ay(a) + " × " + ay(b) + " = " + yaz(a * b) + ". Sonra " + yaz(c) + " + " + ay(a * b) + " = " + yaz(c + a * b));
    if (v === 1) { var t = r(2, 5), u = r(2, 4), z = Math.pow(-t, u); return tsor("(−" + t + ")" + { 2: "²", 3: "³", 4: "⁴" }[u] + " kaçtır?", z, [-z, -t * u, t * u], u + " tane (−" + t + ") çarpılır. Çarpan sayısı " + (u % 2 ? "tek, sonuç negatif" : "çift, sonuç pozitif") + ": " + yaz(z)); }
    while (Math.abs(a + b) < 2) b = rs(2, 9);
    var k = a + b, n = rs(2, 6), m = k * n; return tsor(ay(m) + " ÷ [" + ay(a) + " + " + ay(b) + "] işleminin sonucu kaçtır?", n, [-n, m - k, m + k], "Önce ayraç: " + yaz(k) + ". Sonra " + ay(m) + " ÷ " + ay(k) + " = " + yaz(n));
  }
  function oran() {
    var k = r(2, 9), x = r(1, 7), y = r(2, 8); while (x === y || obeb(x, y) > 1) { x = r(1, 7); y = r(2, 8); }
    var a = k * x, b = k * y;
    if (r(0, 1)) return metinSor("Bir kursta " + a + " kız, " + b + " erkek öğrenci var. Kızların sayısının **bütün kursa** oranı kaçtır?", kes(a, a + b), [kes(a, b), kes(b, a + b), kes(b, a), kes(a + b, a)], "Bütün kurs " + a + " + " + b + " = " + (a + b) + " kişi. Oran " + sade(a, a + b));
    return metinSor(a + " mavi, " + b + " kırmızı boncuk var. Mavilerin sayısının kırmızılarınkine oranı kaçtır?", kes(a, b), [kes(b, a), kes(a, a + b), kes(b, a + b), String(Math.abs(a - b))], "Sıra önemlidir: önce mavi, sonra kırmızı. " + sade(a, b));
  }
  function birimOran() {
    var f = r(5, 25), n = r(3, 9), m = r(3, 9), g = f + r(1, 3); while (m === n) m = r(3, 9);
    if (r(0, 1)) return sor("Bir makine " + n + " dakikada " + n * f + " şişe dolduruyor. 1 dakikada kaç şişe doldurur?", f, [n * f - n, n, f + n, f * 2], n * f + " ÷ " + n + " = " + f, "şişe");
    return metinSor("Aynı defterin " + n + " tanesi K dükkânında " + n * f + " TL, " + m + " tanesi L dükkânında " + m * g + " TL. Hangisinde tanesi daha ucuzdur?", "K, tanesi " + f + " TL", ["L, tanesi " + g + " TL", "L, tanesi " + (f - 1) + " TL", "İkisinde de " + f + " TL"], "K: " + n * f + " ÷ " + n + " = " + f + " TL. L: " + m * g + " ÷ " + m + " = " + g + " TL.");
  }
  function oranti() {
    var b = r(2, 12), n = r(2, 8), m = r(3, 15); while (m === n) m = r(3, 15);
    return bir([
      function () { return sor("Eş kutuların " + n + " tanesinde " + n * b + " kalem var. " + m + " kutuda kaç kalem vardır?", m * b, [n * b + m - n, n * b + m, m * b + b, n * m], "1 kutuda " + b + " kalem. " + m + " × " + b + " = " + m * b, "kalem"); },
      function () { return sor(n + "/" + n * b + " = " + m + "/x orantısında x kaçtır?", m * b, [n * b + m - n, m * n, m + b, n * b], "Birinci oranda payda payın " + b + " katı. " + m + " × " + b + " = " + m * b); },
      function () { var o = bir([20, 50, 100, 200]), u = r(2, 12); return sor("1/" + o + " ölçekli planda " + u + " cm olan uzunluk gerçekte kaç santimetredir?", u * o, [u + o, u * o * 10, u * o / 10], u + " × " + o + " = " + yaz(u * o), "cm"); }
    ])();
  }
  function yuzde() {
    var p = bir([5, 10, 15, 20, 25, 30, 40, 60, 75, 80]), t = 20 * r(2, 30), k = t * p / 100;
    return bir([
      function () { return sor("Bir sayının %" + p + " kadarı " + yaz(k) + ". Bu sayının tamamı kaçtır?", t, [k * p / 100, k + p, t / 2, k * 2], "%1’i " + yaz(k) + " ÷ " + p + " = " + yaz(k / p) + ". Tamamı bunun 100 katı: " + yaz(t)); },
      function () { return sor(yaz(t) + " TL’lik ürüne %" + p + " indirim yapılıyor. Yeni fiyat kaç TL’dir?", t - k, [k, t + k, t - p], "İndirim " + yaz(k) + " TL. " + yaz(t) + " − " + yaz(k) + " = " + yaz(t - k), "TL"); },
      function () { return sor("Öğrenci sayısı " + yaz(t) + " olan okulda sayı %" + p + " arttı. Yeni sayı kaçtır?", t + k, [t - k, k, t + p], "Artış " + yaz(k) + ". " + yaz(t) + " + " + yaz(k) + " = " + yaz(t + k)); },
      function () { return metinSor(yaz(k) + " sayısı " + yaz(t) + " sayısının yüzde kaçıdır?", "%" + p, ["%" + (100 - p), "%" + (p + 5), "%" + p / 5, "%" + 2 * p], yaz(k) + " ÷ " + yaz(t) + " = " + yaz(p / 100) + " = %" + p); }
    ])();
  }
  function cebir() {
    var a = rs(2, 9), b = rs(1, 12), c = rs(2, 9), d = rs(1, 12), k = rs(2, 6), v = r(0, 2);
    if (v === 0) return metinSor(ifade(a, b) + (c < 0 ? " − " : " + ") + Math.abs(c) + "x" + ts(d) + " ifadesinin sade hâli hangisidir?", ifade(a + c, b + d), [ifade(a - c, b + d), ifade(a + c, b - d), ifade(a + b + c + d, 0), ifade(-(a + c), b + d)], "x’li terimler toplanır: " + (a + c ? tx(a + c) : "0") + ". Sayılar toplanır: " + yaz(b + d));
    if (v === 1) return metinSor(yaz(k) + " · (" + ifade(a, b) + ") ifadesine denk olan hangisidir?", ifade(k * a, k * b), [ifade(k * a, b), ifade(k * a, -k * b), ifade(k + a, k + b), ifade(-k * a, k * b)], "Dışarıdaki sayı iki terimle de çarpılır: " + tx(k * a) + " ve " + yaz(k * b));
    return metinSor("(" + ifade(a, b) + ") − (" + ifade(c, d) + ") işleminin sonucu hangisidir?", ifade(a - c, b - d), [ifade(a - c, b + d), ifade(a + c, b - d), ifade(a + c, b + d), ifade(c - a, d - b)], "Eksi, ikinci ayraçtaki iki terimin de işaretini değiştirir.");
  }
  function denklem() {
    var x = rs(1, 12), a = r(2, 9), b = rs(1, 20), v = r(0, 2);
    if (v === 0) return tsor(ifade(a, b) + " = " + yaz(a * x + b) + " denkleminde x kaçtır?", x, [-x, a * x, x + 1, x - 1], (b > 0 ? "İki taraftan " + b + " çıkar: " : "İki tarafa " + -b + " ekle: ") + a + "x = " + yaz(a * x) + ". x = " + yaz(x));
    if (v === 1) { var c = r(1, a - 1), d = a * x + b - c * x; return tsor(ifade(a, b) + " = " + ifade(c, d) + " denkleminde x kaçtır?", x, [-x, x + 1, x - 2], "İki taraftan " + tx(c) + " çıkar: " + ifade(a - c, b) + " = " + yaz(d) + ". Buradan x = " + yaz(x)); }
    var k = r(2, 5); b = rs(1, 9); return tsor(k + " · (" + ifade(1, b) + ") = " + yaz(k * (x + b)) + " denkleminde x kaçtır?", x, [-x, x + b, x + 2 * b, k * x], "İki tarafı " + k + " ile böl: " + ifade(1, b) + " = " + yaz(x + b) + ". x = " + yaz(x));
  }
  function denklemP() {
    return bir([
      function () { var n = r(5, 60); return sor("Ardışık üç doğal sayının toplamı " + (3 * n + 3) + ". En küçük sayı kaçtır?", n, [n + 1, n + 2, n - 1], "x + (x + 1) + (x + 2) = " + (3 * n + 3) + ", 3x = " + 3 * n + ", x = " + n); },
      function () { var x = r(8, 15), k = r(2, 4), f = r(2, 9), ad = bir(AD); return sor("Amcasının yaşı, " + ad + " adlı çocuğun yaşının " + k + " katından " + f + " fazla. Amcası " + (k * x + f) + " yaşında ise çocuk kaç yaşındadır?", x, [x + f, x + 1, x - 1, k * x], k + "x + " + f + " = " + (k * x + f) + ", " + k + "x = " + k * x + ", x = " + x); },
      function () { var e = r(3, 20), f = r(2, 12), c = 2 * (2 * e + f); return sor("Uzun kenarı kısa kenarından " + f + " cm fazla olan dikdörtgenin çevresi " + c + " cm. Kısa kenar kaç santimetredir?", e, [e + f, c / 4, 2 * e, e + 1], "2 · (x + x + " + f + ") = " + c + ", 2x + " + f + " = " + c / 2 + ", x = " + e, "cm"); },
      function () { var b = 10 * r(2, 20), h = 5 * r(3, 12), n = r(3, 12); return sor("Kumbarasında " + b + " TL olan " + bir(AD) + " her hafta " + h + " TL ekliyor. Kaç hafta sonra " + (b + h * n) + " TL’si olur?", n, [n + 1, n - 1, n + 2, 2 * n], b + " + " + h + "x = " + (b + h * n) + ", " + h + "x = " + h * n + ", x = " + n, "hafta"); }
    ])();
  }
  function esitsizlik() {
    var s = rs(1, 9), a = r(2, 6), b = rs(1, 12), z = r(0, 1);
    if (r(0, 1)) return metinSor("−" + a + "x " + (z ? "<" : ">") + " " + yaz(-a * s) + " eşitsizliğinin çözümü hangisidir?", "x " + (z ? ">" : "<") + " " + yaz(s), ["x " + (z ? "<" : ">") + " " + yaz(s), "x " + (z ? ">" : "<") + " " + yaz(-s), "x " + (z ? "<" : ">") + " " + yaz(-s)], "İki taraf −" + a + " ile bölünür; negatif sayıyla bölünce yön değişir.");
    return metinSor(ifade(a, b) + " " + (z ? "≤" : "≥") + " " + yaz(a * s + b) + " eşitsizliğinin çözümü hangisidir?", "x " + (z ? "≤" : "≥") + " " + yaz(s), ["x " + (z ? "≥" : "≤") + " " + yaz(s), "x " + (z ? "≤" : "≥") + " " + yaz(a * s), "x " + (z ? "<" : ">") + " " + yaz(s)], a + "x " + (z ? "≤" : "≥") + " " + yaz(a * s) + ". Pozitif " + a + " ile bölünce yön değişmez.");
  }
  function ispat() {
    return bir([
      function () { var tek = r(0, 1), T = "2n + " + (2 * r(0, 9) + 1), C = "2n + " + 2 * r(1, 9); return metinSor("n bir tam sayı. Hangisi her zaman **" + (tek ? "tek" : "çift") + "** sayıdır?", tek ? T : C, [tek ? C : T, "n + " + r(1, 9), bir(["3n", "5n", "7n"])], "2n her zaman çifttir. " + (tek ? "Çift sayıya tek sayı eklenince tek olur." : "Çift sayıya çift sayı eklenince çift olur.")); },
      function () { var n = r(4, 60); return sor("Ardışık üç tam sayının ortancası " + n + ". Toplamları kaçtır?", 3 * n, [3 * n + 3, 3 * n - 3, 2 * n, n + 3], "(x − 1) + x + (x + 1) = 3x. 3 × " + n + " = " + 3 * n); },
      function () { var k = bir([9, 15, 21, 25, 27, 33, 35, 39, 45, 49]), p = kar([3, 5, 7, 11, 13, 17, 19]); return metinSor("“1’den büyük her tek sayı asaldır.” sözünün yanlış olduğunu hangi sayı gösterir?", String(k), [String(p[0]), String(p[1]), "2"], k + " tektir ama asal değildir; bu bir karşı örnektir. 2 tek sayı değildir, öbürleri hem tek hem asaldır."); },
      function () { var k = bir([4, 10, 14, 20, 22, 26]); return metinSor("“Çift sayıların hepsi 4’e bölünür.” sözü için **karşı örnek** hangisidir?", String(k % 4 ? k : k + 2), [String(4 * r(2, 4)), String(4 * r(5, 8)), String(2 * r(3, 9) + 1)], (k % 4 ? k : k + 2) + " çifttir ama 4’e bölünmez. Karşı örnek olacak sayının çift olması gerekir."); }
    ])();
  }
  function algoritma() {
    var k = r(2, 5), c = rs(1, 12), x = rs(1, 9), d, q;
    if (r(0, 1)) { d = x * k + c; q = tsor("Şemaya x = " + yaz(x) + " giriliyor. Hangi sonuç yazılır?", d, [(x + c) * k, x * k - c, -d], yaz(x) + " × " + k + " = " + yaz(x * k) + ". " + yaz(x * k) + (c < 0 ? " − " : " + ") + Math.abs(c) + " = " + yaz(d)); q.r = { tur: "sema", adim: [{ s: "uc", m: "Başla" }, { s: "veri", m: "x sayısını al" }, { s: "islem", m: k + " ile çarp" }, { s: "islem", m: Math.abs(c) + (c < 0 ? " çıkar" : " ekle") }, { s: "veri", m: "Sonucu yaz" }] }; return q; }
    d = x < 0 ? -x * k : x + c;
    return tsor("1. Sayıyı al.\n2. Sayı 0’dan küçükse −" + k + " ile çarp.\n3. Değilse sayıya " + ay(c) + " ekle.\n4. Sonucu yaz.\nBu adımlara " + yaz(x) + " girilirse ne yazılır?", d, x < 0 ? [x * k, x + c, -x] : [-x * k, x - c, x * k], x < 0 ? yaz(x) + " sıfırdan küçük: " + ay(x) + " × (−" + k + ") = " + yaz(d) : yaz(x) + " sıfırdan küçük değil: " + yaz(x) + " + " + ay(c) + " = " + yaz(d));
  }
  function yansima() {
    var x = r(0, 3), e = r(x + 1, Math.min(x + 4, 6)), u = e - x, q;
    if (r(0, 1)) { u = r(2, 30); return sor("Bir nokta simetri doğrusuna " + u + " cm uzaklıkta. Nokta ile görüntüsü arasındaki uzaklık kaç santimetredir?", 2 * u, [u, u / 2, 2 * u + 2, 3 * u], "Görüntü de doğruya aynı uzaklıktadır: 2 × " + u + " = " + 2 * u, "cm"); }
    q = sor("A noktası ile kesikli doğruya göre görüntüsü arasındaki uzaklık kaç birimdir?", 2 * u, [u, 2 * u + 1, 3 * u], "A, doğruya " + u + " birim uzaktadır. Görüntü öbür tarafta yine " + u + " birim: toplam " + 2 * u, "birim"); q.r = { tur: "simetri", en: 12, boy: 8, k: [["A", x, r(1, 6)]], eksen: [e, 0, e, 8] }; return q;
  }
  function ortaDikme() {
    var n = r(3, 25), a = 2 * r(10, 80);
    return bir([
      function () { return sor("P noktası AB doğru parçasının orta dikmesi üzerinde ve PA = " + n + " cm. PB kaç santimetredir?", n, [2 * n, n / 2, n + 1], "Orta dikmedeki her nokta iki uca eşit uzaklıktadır.", "cm"); },
      function () { return sor("AB = " + 2 * n + " cm. Orta dikme AB’yi M noktasında kesiyor. AM kaç santimetredir?", n, [2 * n, 4 * n, n + 1], "M orta noktadır: " + 2 * n + " ÷ 2 = " + n, "cm"); },
      function () { return sor(a + "° ölçülü açının açıortayı çiziliyor. Oluşan küçük açılardan biri kaç derecedir?", a / 2, [a, 180 - a, a / 2 + 10], a + " ÷ 2 = " + a / 2, "°"); }
    ])();
  }
  function gorunum() {
    var A = [], O = [], j, on = 0, ust = 0, top = 0, q; for (j = 0; j < 3; j++) { O[j] = r(0, 2); A[j] = r(Math.max(1, O[j]), 3); on += A[j]; ust += O[j] ? 2 : 1; top += A[j] + O[j]; }
    var not = "\nKat sayıları: arka sıra " + A.join(", ") + "; ön sıra " + O.join(", ") + ".";
    q = bir([
      function () { return sor("Yapı kaç eş küpten oluşur?" + not, top, [on, ust, top + 1, top - 1], A.concat(O).join(" + ") + " = " + top, "küp"); },
      function () { return sor("Yapının **önden** görünümünde kaç kare vardır?" + not, on, [ust, top, on + 1], "Her sütunda en yüksek kat görünür: " + A.join(" + ") + " = " + on, "kare"); },
      function () { return sor("Yapının **üstten** görünümünde kaç kare vardır?" + not, ust, [on, top, ust + 1], "Üstten, küp bulunan her yer bir kare görünür: " + ust, "kare"); }
    ])(); q.r = { tur: "kupler", kat: [A, O] }; return q;
  }
  function yuzey() {
    var a = r(2, 9), b = r(2, 9), c = r(2, 9), S = 2 * (a * b + a * c + b * c), v = r(0, 2), q;
    if (v === 0) return sor("Bir ayrıtı " + a + " cm olan küpün yüzey alanı kaç santimetrekaredir?", 6 * a * a, [a * a * a, 4 * a * a, 12 * a, a * a], "6 × " + a + " × " + a + " = " + 6 * a * a, "cm²");
    if (v === 1) return sor("Tabanı " + a + " cm ve " + b + " cm, yüksekliği " + c + " cm olan **üstü açık** kutu için kaç santimetrekare karton gerekir?", S - a * b, [S, S - 2 * a * b, a * b * c], "Taban bir kez: " + a * b + ". Yanlar: " + 2 * (a * c + b * c) + ". Toplam " + (S - a * b), "cm²");
    q = sor("Şekildeki prizmanın yüzey alanı kaç santimetrekaredir?", S, [S / 2, a * b * c, S - a * b], "2 × (" + a * b + " + " + a * c + " + " + b * c + ") = " + S, "cm²"); q.r = { tur: "kutu", en: a, boy: b, yuk: c, yazi: [a + " cm", b + " cm", c + " cm"] }; return q;
  }
  function hacim() {
    var a = r(2, 8), b = r(2, 8), c = r(2, 8), V = a * b * c, k = r(2, 4), v = r(0, 2), q;
    if (v === 0) return sor("Taban alanı " + a * b + " cm² olan dikdörtgenler prizmasının hacmi " + V + " cm³. Yüksekliği kaç santimetredir?", c, [c + 1, 2 * c, c - 1, V - a * b], V + " ÷ " + a * b + " = " + c, "cm");
    if (v === 1) return sor("Ayrıtları " + a * k + " cm, " + b * k + " cm ve " + c * k + " cm olan kutuya, ayrıtı " + k + " cm olan küplerden en çok kaç tane sığar?", V, [V * k, V * k * k, a * b, a + b + c], "Ayrıtlar boyunca " + a + ", " + b + " ve " + c + " küp dizilir: " + a + " × " + b + " × " + c + " = " + V, "küp");
    q = sor("Şekildeki prizmanın hacmi kaç santimetreküptür?", V, [2 * (a * b + a * c + b * c), a * b + c, a + b + c], a + " × " + b + " × " + c + " = " + V, "cm³"); q.r = { tur: "kutu", en: a, boy: b, yuk: c, yazi: [a + " cm", b + " cm", c + " cm"] }; return q;
  }
  function hacimBirim() {
    var n = bir([r(2, 60), r(2, 90) / 10]), m = 50 * r(2, 60), a = 10 * r(2, 6), b = 10 * r(2, 4), c = 10 * r(2, 4), V = a * b * c;
    return bir([
      function () { return sor(yaz(n) + " m³ kaç desimetreküptür?", n * 1000, [n * 100, n * 10, n / 1000], "1 m³ = 1000 dm³. " + yaz(n) + " × 1000 = " + yaz(n * 1000), "dm³"); },
      function () { return sor(yaz(n) + " litre kaç santimetreküptür?", n * 1000, [n * 100, n * 10, n], "1 L = 1 dm³ = 1000 cm³. Sonuç " + yaz(n * 1000), "cm³"); },
      function () { return sor(yaz(m) + " mL kaç litredir?", m / 1000, [m / 100, m / 10, m * 10], "1000 mL = 1 L. " + yaz(m) + " ÷ 1000 = " + yaz(m / 1000), "L"); },
      function () { return sor("İç ayrıtları " + a + " cm, " + b + " cm ve " + c + " cm olan akvaryum en çok kaç litre su alır?", V / 1000, [V / 100, V / 10000, V, a + b + c], a + " × " + b + " × " + c + " = " + yaz(V) + " cm³ = " + yaz(V / 1000) + " L", "L"); }
    ])();
  }
  function daire() {
    var y = r(2, 12), S = 3 * y * y, v = r(0, 2), p, q;
    if (v === 0) return sor("Yarıçapı " + y + " cm olan dairenin alanı kaç santimetrekaredir? (π yerine 3 alınız.)", S, [6 * y, 12 * y * y, y * y, 3 * y], "3 × " + y + " × " + y + " = " + S, "cm²");
    if (v === 1) return sor("Çapı " + 2 * y + " m olan yuvarlak havuzun taban alanı kaç metrekaredir? (π yerine 3 alınız.)", S, [12 * y * y, 6 * y, 2 * S], "Yarıçap " + y + " m. 3 × " + y + " × " + y + " = " + S, "m²");
    p = bir([[30, 12], [60, 6], [90, 4], [120, 3], [180, 2]]); y = 2 * r(1, 7); S = 3 * y * y;
    q = sor("Yarıçapı " + y + " cm olan dairenin " + p[0] + "°’lik diliminin alanı kaç santimetrekaredir? (π yerine 3 alınız.)", S / p[1], [S, S / p[1] * 2, 6 * y / p[1], S - S / p[1]], "Dilim, dairenin " + p[0] + "/360 = 1/" + p[1] + " kadarıdır. " + S + " ÷ " + p[1] + " = " + yaz(S / p[1]), "cm²"); q.r = { tur: "dilim", derece: p[0], m: y + " cm", yazi: p[0] + "°" }; return q;
  }
  function yamuk() {
    var e = 2 * r(2, 9), f = 2 * r(2, 9), u = r(2, 6), h = r(3, 7), t = u + r(2, 5), x, q; while (e === f) f = 2 * r(2, 9);
    if (r(0, 1)) return sor("Köşegenleri " + e + " cm ve " + f + " cm olan eşkenar dörtgenin alanı kaç santimetrekaredir?", e * f / 2, [e * f, e + f, e * f / 4], e + " × " + f + " ÷ 2 = " + e * f / 2, "cm²");
    if ((t + u) * h % 2) h++; x = Math.floor((t - u) / 2);
    q = sor("Şekildeki yamuğun alanı kaç santimetrekaredir?", (t + u) * h / 2, [(t + u) * h, t * h, u * h, t + u + h], "(" + t + " + " + u + ") × " + h + " ÷ 2 = " + (t + u) * h / 2, "cm²"); q.r = { tur: "geo", k: [["", 0, 0], ["", t, 0], ["", x + u, h], ["", x, h]], kenar: [t + " cm", "", u + " cm", ""], yuk: [3, x, h + " cm"] }; return q;
  }
  function ucgenEl() {
    var n = r(3, 20), a = 2 * r(15, 60), b = r(25, 80); if (b === 45) b = 40;
    return bir([
      function () { return sor("ABC üçgeninde BC kenarına ait kenarortay BC’yi D noktasında kesiyor. BC = " + 2 * n + " cm ise BD kaç santimetredir?", n, [2 * n, 4 * n, n + 2], "Kenarortay kenarı ortalar: " + 2 * n + " ÷ 2 = " + n, "cm"); },
      function () { return sor("ABC üçgeninde A açısı " + a + "°. A köşesinden çizilen açıortayın AB kenarıyla yaptığı açı kaç derecedir?", a / 2, [a, 180 - a, a / 2 + 10], a + " ÷ 2 = " + a / 2, "°"); },
      function () { return sor("Dar açılı ABC üçgeninde A köşesinden BC’ye inen yükseklik D noktasına geliyor. B açısı " + b + "° ise BAD açısı kaç derecedir?", 90 - b, [b, 180 - b, 90 + b], "ABD dik üçgendir: 90 − " + b + " = " + (90 - b), "°"); }
    ])();
  }
  function cizgiG() {
    var G = [["Pzt", "pazartesi"], ["Sal", "salı"], ["Çar", "çarşamba"], ["Per", "perşembe"], ["Cum", "cuma"]], l = [r(8, 20)], A = [], i, f, m, q, b, k;
    for (i = 1; i < 5; i++) { do { f = rs(1, 6); } while (l[i - 1] + f < 2); A.push(f); l.push(l[i - 1] + f); }
    m = Math.max.apply(0, A); b = Math.max.apply(0, l); k = Math.min.apply(0, l);
    if (r(0, 1) && m > 0 && A.filter(function (x) { return x === m; }).length === 1) { var ara = function (j) { return G[j][1] + " – " + G[j + 1][1]; }; i = A.indexOf(m); q = metinSor("Sıcaklık en çok hangi iki gün arasında **artmıştır**?", ara(i), [0, 1, 2, 3].filter(function (j) { return j !== i; }).map(ara), l[i] + " °C’den " + l[i + 1] + " °C’ye çıkmış; artış " + m + " °C."); }
    else q = sor("En yüksek ve en düşük sıcaklık arasındaki fark kaç derecedir?", b - k, [b, k, b - k + 2, b + k], b + " − " + k + " = " + (b - k), "°C");
    q.r = { tur: "cizgi", baslik: "Öğle sıcaklığı (°C)", veri: G.map(function (g, i) { return [g[0], l[i]]; }) }; return q;
  }
  function ozet() {
    var l, t, n; do { l = []; while (l.length < 4) { n = r(4, 20); if (l.indexOf(n) < 0) l.push(n); } l.push(r(40, 90)); t = l.reduce(function (a, b) { return a + b; }, 0); } while (t % 5);
    var u = l[4], o = t / 5, y = (t - u) / 4, bas = "Veriler: " + kar(l).join(", ") + "\n";
    if (r(0, 1)) return sor(bas + "Bu gruba bir veri daha eklenince ortalama " + (o + 1) + " oluyor. Eklenen veri kaçtır?", o + 6, [o + 1, o, o + 5], "Yeni toplam 6 × " + (o + 1) + " = " + 6 * (o + 1) + ". Eski toplam " + t + ". Fark " + (o + 6));
    return metinSor(bas + "Ötekilerden çok uzak olan " + u + " çıkarılırsa ortalama ne olur?", o + " iken " + yaz(y) + " olur", [o + " olarak kalır", o + " iken " + yaz(o + 2) + " olur", o + " iken " + yaz((t - u) / 5) + " olur"], "Kalan dört verinin toplamı " + (t - u) + ". " + (t - u) + " ÷ 4 = " + yaz(y));
  }
  function olasilik() {
    var k = r(2, 9), m = r(2, 9), y = r(1, 6), t = k + m + y, s = "Bir torbada " + k + " kırmızı, " + m + " mavi, " + y + " yeşil eş bilye var. Rastgele çekilen bilyenin ";
    if (r(0, 1)) return kesirSor(s + "kırmızı **olmama** olasılığı kaçtır?", t - k, t, [[k, t], [k, m + y], [1, 3], [m, t]], "Kırmızı olmayan " + (t - k) + " bilye var: " + sade(t - k, t));
    return kesirSor(s + "mavi olma olasılığı kaçtır?", m, t, [[m, k + y], [t - m, t], [1, 3], [1, m]], "Bütün bilyeler " + t + ", mavi " + m + ": " + sade(m, t));
  }
  function ayrik() {
    if (r(0, 1)) { var k = r(2, 8), m = k + r(1, 6); return sor("Torbada " + k + " sarı, " + m + " mor eş top var. İki rengin çekilme olasılığı eşit olsun diye torbaya kaç **sarı** top eklenmelidir?", m - k, [m, k, m - k + 1, m + k], "Sayılar eşit olmalı: " + m + " − " + k + " = " + (m - k), "top"); }
    var D = bir([["Çift gelmesi ile tek gelmesi", "3 gelmesi ile tek gelmesi", "Çift gelmesi ile 4’ten büyük gelmesi", "Asal gelmesi ile 5 gelmesi"], ["2’den küçük gelmesi ile 4’ten büyük gelmesi", "Tek gelmesi ile asal gelmesi", "6 gelmesi ile çift gelmesi", "4’ten küçük gelmesi ile 2 gelmesi"], ["Asal gelmesi ile 4 gelmesi", "Asal gelmesi ile tek gelmesi", "5 gelmesi ile 3’ten büyük gelmesi", "Çift gelmesi ile asal gelmesi"]]);
    return sor("Bir zar atılıyor. Hangi iki olay **ayrık** olaydır?", D[0], D.slice(1), "Ayrık olayların ortak çıktısı yoktur; öteki çiftlerin en az bir ortak çıktısı var.");
  }
  var Y = { "01": mutlak, "02": rasyonel, "03": ondalikG, "04": sirala, "05": tamTopCik, "06": tamCarpBol, "07": rasIslem, "08": cokAdim, "09": oran, "10": birimOran, "11": oranti, "12": yuzde, "13": cebir, "14": denklem, "15": denklemP, "16": esitsizlik, "17": ispat, "18": algoritma, "19": yansima, "20": ortaDikme, "21": gorunum, "22": yuzey, "23": hacim, "24": hacimBirim, "25": daire, "26": yamuk, "27": ucgenEl, "28": cizgiG, "29": ozet, "30": olasilik, "31": ayrik };
  Object.keys(Y).forEach(function (k) { window.URETEC["7mat-" + k] = yine(Y[k]); });
})();
