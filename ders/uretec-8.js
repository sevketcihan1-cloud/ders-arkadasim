/* 8. sınıf matematik: sayıları her seferinde değişen sorular.
   Doğru cevap hesapla bulunur; yanlış şıklar sık yapılan hatalardan gelir (üs, kök, işaret, birim). */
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
  function us(n) { return String(n).replace("-", "⁻").replace(/\d/g, function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+c); }); }
  function kok(a, b) { return (a === 1 && b !== 1 ? "" : a) + (b === 1 ? "" : "√" + b); } // a√b
  function kat(k, h) { return k === 1 ? h : k === -1 ? "−" + h : yaz(k) + h; }
  function asallar(n) { var l = [], p = 2; while (n > 1) { if (n % p === 0) { l.push(p); while (n % p === 0) n /= p; } p++; } return l; }
  function ustlu(n) { return asallar(n).map(function (p) { var k = 0, m = n; while (m % p === 0) { m /= p; k++; } return p + (k > 1 ? us(k) : ""); }).join(" × "); }
  function bolen(n) { var s = 0, i; for (i = 1; i <= n; i++) if (n % i === 0) s++; return s; }
  function kokSade(n) { var i, a = 1; for (i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; a *= i; } return [a, n]; }
  function terim2(a, b, c) { return kat(a, "x²") + (b ? (b < 0 ? " − " : " + ") + kat(Math.abs(b), "x") : "") + ts(c); } // ax² + bx + c
  function nk(a, b) { return "(" + yaz(a) + ", " + yaz(b) + ")"; }
  function asalCift(f) { var o = f, x = r(2, 7), y = r(2, 7); while (x === y || obeb(x, y) > 1) { x = r(2, 7); y = r(2, 7); } return { o: o, x: x, y: y, a: o * x, b: o * y, e: o * x * y }; }
  var DIK = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20]];

  function carpan() {
    var n = bir([12, 18, 20, 24, 28, 36, 40, 45, 48, 50, 54, 60, 72, 75, 84, 90, 100, 108, 120]), l = asallar(n), t = l.reduce(function (a, b) { return a + b; }, 0), m = bir([24, 36, 40, 60, 72, 84, 90]);
    return bir([
      function () { return sor(n + " sayısının kaç tane pozitif tam sayı çarpanı vardır?", bolen(n), [bolen(n) - 1, bolen(n) - 2, l.length, bolen(n) + 1], "Çarpanlar ikişer ikişer yazılır (1 × " + n + ", ...). 1 ve sayının kendisi de sayılır: " + bolen(n) + " tane."); },
      function () { return sor(n + " sayısının **farklı** asal çarpanlarının toplamı kaçtır?", t, [t + 1, n, t + l[0], l.length], n + " = " + ustlu(n) + ". Asal çarpanlar: " + l.join(", ") + ". Toplam " + t); },
      function () { return metinSor(m + " sayısının asal çarpanlarına ayrılmış hâli hangisidir?", ustlu(m), [ustlu(m * 2), ustlu(m * 3), ustlu(m / 2), ustlu(m * 5)], "Sayı en küçük asaldan başlayarak bölünür: " + m + " = " + ustlu(m)); }
    ])();
  }
  function ebobEkok() {
    var v = asalCift(r(2, 12));
    return bir([
      function () { return sor(v.a + " ve " + v.b + " sayılarının EBOB’u kaçtır?", v.o, [v.e, 1, v.o * 2, v.x * v.y], v.a + " = " + v.o + " × " + v.x + ", " + v.b + " = " + v.o + " × " + v.y + ". En büyük ortak bölen " + v.o); },
      function () { return sor(v.a + " ve " + v.b + " sayılarının EKOK’u kaçtır?", v.e, [v.o, v.a * v.b, v.e * 2, v.a + v.b], "EBOB " + v.o + ". EKOK = " + v.a + " × " + v.b + " ÷ " + v.o + " = " + yaz(v.e)); },
      function () { var a, b; do { a = 2 * r(2, 7) + 1; b = 2 * r(4, 12); } while (obeb(a, b) > 1); return metinSor("Hangi sayılar **aralarında asaldır**?", a + " ile " + b, [2 * r(2, 6) + " ile " + 2 * r(7, 12), 3 * r(1, 4) + " ile " + 3 * r(5, 9), 5 * r(1, 4) + " ile " + 5 * r(5, 9)], "Ortak bölenleri yalnız 1 olan sayılar aralarında asaldır. Öteki çiftlerin 1’den büyük ortak böleni vardır."); }
    ])();
  }
  function ebobP() {
    var v = asalCift(r(3, 12)), a = v.a, b = v.b, o = v.o;
    return bir([
      function () { return sor(a + " kg pirinç ile " + b + " kg bulgur, karıştırılmadan ve hiç artmadan eşit kütleli torbalara konacak. Bir torba **en çok** kaç kilogram olur?", o, [v.e, o * 2, v.x + v.y, 1], "Miktarlar eşit ve en büyük parçalara bölünüyor, EBOB aranır: EBOB(" + a + ", " + b + ") = " + o, "kg"); },
      function () { return sor(a + " m ve " + b + " m uzunluğundaki iki ip, hiç artmadan eşit ve **en uzun** parçalara kesilecek. Toplam kaç parça olur?", v.x + v.y, [o, v.x * v.y, v.x + v.y - 2, a + b], "Parça boyu EBOB = " + o + " m. Parça sayıları " + v.x + " ve " + v.y + ", toplam " + (v.x + v.y), "parça"); },
      function () { return sor("İki ışıktan biri " + a + " saniyede bir, öteki " + b + " saniyede bir yanıyor. İkisi birlikte yandıktan **en az** kaç saniye sonra yine birlikte yanar?", v.e, [o, a + b, a * b, v.e * 2], "Ortak zaman aranıyor, EKOK bulunur: EKOK(" + a + ", " + b + ") = " + yaz(v.e), "saniye"); }
    ])();
  }
  function kuvvet() {
    var t = r(2, 5), u = r(2, 3), z = Math.pow(t, u), n = r(5, 60);
    return bir([
      function () { return metinSor(t + us(-u) + " kaça eşittir?", "1/" + z, ["−" + z, "−1/" + z, String(z), "−" + t * u], "Eksi üs sonucu eksi yapmaz, sayıyı ters çevirir: 1/" + t + us(u) + " = 1/" + z); },
      function () { return tsor("−" + t + us(u) + " kaçtır?", -z, [z, -t * u, t * u], "Ayraç yok; üs yalnız " + t + " sayısına aittir: −(" + t + us(u) + ") = −" + z); },
      function () { return metinSor("(−" + t + ")" + us(-u) + " kaça eşittir?", (u % 2 ? "−" : "") + "1/" + z, [(u % 2 ? "" : "−") + "1/" + z, "−" + z, String(z)], "(−" + t + ")" + us(u) + " = " + (u % 2 ? "−" : "") + z + ". Eksi üs bunun tersini alır."); },
      function () { return tsor("(−" + n + ")⁰ kaçtır?", 1, [0, -1, -n, n], "Sıfırdan farklı her sayının 0. kuvveti 1’dir."); }
    ])();
  }
  function usKural() {
    var t = bir([2, 3, 5, 7]), a, b = r(2, 6), y = function (n) { return n === 1 ? String(t) : t + us(n); }; do { a = r(-6, 9); } while (a === 0 || a === b || a === 1 || a + b === 0);
    return bir([
      function () { return metinSor(y(a) + " × " + y(b) + " işleminin sonucu hangisidir?", y(a + b), [y(a * b), y(a - b), t * t + us(a + b), y(a + b + 1)], "Tabanlar aynı, çarpmada üsler toplanır: " + yaz(a) + " + " + b + " = " + yaz(a + b)); },
      function () { return metinSor(y(a) + " ÷ " + y(b) + " işleminin sonucu hangisidir?", y(a - b), [y(a + b), y(b - a), "1" + us(a - b), y(a - b - 1)], "Tabanlar aynı, bölmede üsler çıkarılır: " + yaz(a) + " − " + b + " = " + yaz(a - b)); },
      function () { return metinSor("(" + y(a) + ")" + us(b) + " ifadesi hangisine eşittir?", y(a * b), [y(a + b), y(a - b), t * b + us(a), y(a * b + 1)], "Üssün üssü alınırken üsler çarpılır: " + ay(a) + " × " + b + " = " + yaz(a * b)); },
      function () { var k = r(2, 5), m = bir([2, 3, 5, 7].filter(function (x) { return x !== t; })); return metinSor(y(k) + " × " + m + us(k) + " işleminin sonucu hangisidir?", t * m + us(k), [t * m + us(2 * k), t + m + us(k), t * m + us(k + 1)], "Üsler aynı, tabanlar çarpılır: (" + t + " × " + m + ")" + us(k)); }
    ])();
  }
  function bilimsel() {
    var a, n = r(4, 8), kr = r(0, 1), N = kr ? -n : n, g = function (x, k) { return yaz(x) + " × 10" + us(k); }; do { a = r(11, 99) / 10; } while (a === Math.round(a));
    var duz = kr ? "0," + Array(n).join("0") + String(a).replace(".", "") : yaz(Math.round(a * Math.pow(10, n)));
    if (r(0, 2)) return metinSor(duz + " sayısının **bilimsel gösterimi** hangisidir?", g(a, N), [g(a * 10, N - 1), g(a / 10, N + 1), g(a, -N), g(a, N + 1)], "İlk çarpan 1 ile 10 arasında olmalı: " + yaz(a) + ". Virgül " + n + " basamak kayar" + (kr ? "; sayı küçük olduğu için üs eksidir." : "."));
    return metinSor(g(a, n) + " sayısında 10’un kuvveti " + (n + 2) + " yapılırsa, sayı değişmesin diye ilk çarpan ne olmalıdır?", yaz(a / 100), [yaz(a * 100), yaz(a / 10), yaz(a * 10)], "Üs 2 artınca o çarpan 100 kat büyür; ilk çarpan 100 ile bölünür.");
  }
  function karekok() {
    var n = r(5, 30), k = r(4, 19), s = r(k * k + 1, (k + 1) * (k + 1) - 1), u = (k + 1) * (k + 1);
    return bir([
      function () { return sor("√" + n * n + " kaçtır?", n, [n * 2, n + 1, n - 1, n * n / 2], n + " × " + n + " = " + n * n); },
      function () { return metinSor("√" + s + " hangi iki ardışık doğal sayının arasındadır?", k + " ile " + (k + 1), [(k - 1) + " ile " + k, (k + 1) + " ile " + (k + 2), (k + 2) + " ile " + (k + 3)], k + "² = " + k * k + ", " + (k + 1) + "² = " + u + "; " + s + " ikisinin arasındadır."); },
      function () { return sor("Alanı " + n * n + " m² olan kare bahçenin çevresi kaç metredir?", 4 * n, [n, 2 * n, n * n / 4, 4 * n + 4], "Kenar √" + n * n + " = " + n + " m. Çevre 4 × " + n + " = " + 4 * n, "m"); },
      function () { return sor(s + " sayısına en az kaç eklenirse bir tam kare sayı elde edilir?", u - s, [s - k * k, u - s + 1, k + 1, u], "Sonraki tam kare " + (k + 1) + "² = " + u + ". " + u + " − " + s + " = " + (u - s)); }
    ])();
  }
  function kokIci() {
    var b = bir([2, 3, 5, 6, 7]), a = r(2, 9), n = a * a * b;
    if (r(0, 1)) return metinSor("√" + n + " ifadesinin a√b biçimindeki en sade hâli hangisidir?", kok(a, b), [a === b ? null : kok(b, a), kok(a * a, b), kok(a + 1, b), kok(a + 2, b)].filter(Boolean), n + " = " + a * a + " × " + b + ". √" + a * a + " = " + a + " dışarı çıkar: " + kok(a, b));
    return metinSor(kok(a, b) + " ifadesi tek karekök olarak nasıl yazılır?", "√" + n, ["√" + a * b, "√" + a * a * b * b, "√" + a * b * 2, "√" + (n + b)], "Katsayı içeri karesiyle girer: " + a * a + " × " + b + " = " + n);
  }
  function kokCarp() {
    var a = r(2, 6), c = r(2, 6), b = bir([2, 3, 5, 6, 7]), d = bir([2, 3, 5, 6, 7]), s, t;
    if (r(0, 1)) { s = kokSade(b * d); t = a * c * s[0]; return metinSor(kok(a, b) + " × " + kok(c, d) + " işleminin sonucu hangisidir?", kok(t, s[1]), [kok((a + c) * s[0], s[1]), kok(t + a, s[1]), kok(t + c, s[1]), kok(t * 2, s[1])], "Katsayılar kendi arasında, kök içleri kendi arasında çarpılır: " + a * c + "√" + b * d + (s[0] > 1 ? " = " + kok(t, s[1]) : "")); }
    d = bir([2, 3, 5]); while (d === b) d = bir([2, 3, 5]);
    s = kokSade(b * d); t = a * c * s[0];
    return metinSor(kok(t, s[1]) + " ÷ " + kok(c, d) + " işleminin sonucu hangisidir?", kok(a, b), [kok(a, b + 1), kok(a * c, b), kok(a + 1, b), kok(a, d)], "Sağlama: " + kok(a, b) + " × " + kok(c, d) + " = " + a * c + "√" + b * d + (s[0] > 1 ? " = " + kok(t, s[1]) : ""));
  }
  function kokTop() {
    var b = bir([2, 3, 5, 6, 7]), a = r(2, 9), c = r(2, 9); while (a === c) c = r(2, 9);
    var x = Math.max(a, c), y = Math.min(a, c);
    return bir([
      function () { return metinSor(kok(a, b) + " + " + kok(c, b) + " işleminin sonucu hangisidir?", kok(a + c, b), [kok(a + c, 2 * b), kok(a * c, b), kok(a + c + 1, b), kok(a + c, b + 1)], "Kök içleri aynı, katsayılar toplanır: " + a + " + " + c + " = " + (a + c)); },
      function () { return metinSor("√" + x * x * b + " − √" + y * y * b + " işleminin sonucu hangisidir?", kok(x - y, b), ["√" + (x * x - y * y) * b, kok(x + y, b), kok(x * y, b), kok(x - y + 1, b)], "Önce sadeleştir: " + kok(x, b) + " − " + kok(y, b) + " = " + kok(x - y, b)); },
      function () { return metinSor("Kenarları " + kok(a, b) + " cm ve " + kok(c, b) + " cm olan dikdörtgenin çevresi kaç santimetredir?", kok(2 * (a + c), b), [kok(a + c, b), String(a * c * b), kok(2 * (a + c), 2 * b), kok(a * c, b)], "2 × (" + kok(a, b) + " + " + kok(c, b) + ") = " + kok(2 * (a + c), b)); }
    ])();
  }
  function ondKok() {
    var b = r(0, 1) ? 10 : 100, n = r(2, 15); if (n === 10) n = 11;
    if (r(0, 1)) return sor("√" + yaz(n * n / (b * b)) + " kaçtır?", n / b, [n / b / 10, n / b * 10, (n + 1) / b, (n - 1) / b], yaz(n / b) + " × " + yaz(n / b) + " = " + yaz(n * n / (b * b)));
    return metinSor("Hangisi **irrasyonel** sayıdır?", "√" + bir([2, 3, 5, 6, 7, 8, 10, 11, 12, 15]), ["√" + bir([4, 9, 16, 25, 36]), bir(["√0,49", "√0,81", "√1,44", "√0,04"]), bir(["0,3333...", "−2,5", "7/9", "0,121212..."])], "Tam kare olmayan sayının karekökü iki tam sayının oranı olarak yazılamaz. Öteki sayılar rasyoneldir.");
  }
  function grafikD() {
    var ad = bir(["Kitap", "Spor", "Müzik", "Oyun"]), d = bir([45, 54, 60, 72, 90, 108, 120, 144, 150]), N = 120 * r(1, 6), m = N * d / 360;
    if (r(0, 1)) return sor("Daire grafiği " + N + " öğrencinin en sevdiği etkinliği gösteriyor. “" + ad + "” diliminin açısı " + d + "°. Bu etkinliği kaç öğrenci seçmiştir?", m, [d, N - m, m * 2, m + 2], N + " × " + d + " ÷ 360 = " + m, "öğrenci");
    return sor(N + " öğrenciden " + m + " kişi “" + ad + "” demiş. Daire grafiğinde bu dilimin açısı kaç derece olur?", d, [d / 2, 360 - d, m, d + 10], "360 × " + m + " ÷ " + N + " = " + d, "°");
  }
  function olas() {
    var k = r(2, 9), m = r(2, 9), y = r(2, 6), t = k + m + y, u = r(2, 5), p = bir([4, 5, 8, 10, 20]), x = r(1, p - 1); while (2 * x === p) x = r(1, p - 1);
    return bir([
      function () { return kesirSor("Bir kutuda " + k + " kırmızı, " + m + " mavi, " + y + " sarı eş kalem var. Rastgele alınan kalemin kırmızı olma olasılığı kaçtır?", k, t, [[k, m + y], [1, 3], [t - k, t], [1, k]], "İstenen " + k + ", bütün kalemler " + t + ": " + sade(k, t)); },
      function () { return metinSor("Bir olayın olma olasılığı " + yaz(x / p) + ". Olmama olasılığı kaçtır?", yaz(1 - x / p), [yaz(x / p), "0", "1", yaz(x / p / 10)], "İki olasılığın toplamı 1’dir: 1 − " + yaz(x / p) + " = " + yaz(1 - x / p)); },
      function () { return kesirSor("Bir zar atılıyor. Üste gelen sayının " + u + " sayısından **büyük** olma olasılığı kaçtır?", 6 - u, 6, [[7 - u, 6], [u, 6], [1, 6], [u - 1, 6]], "Zarda " + u + " sayısından büyük " + (6 - u) + " yüz var: " + sade(6 - u, 6)); },
      function () { return metinSor("Hangi sayı bir olayın olasılığı **olamaz**?", bir(["1,2", "−0,3", "5/4", "%130"]), [bir(["0", "1"]), bir(["0,05", "0,8"]), bir(["3/7", "%40"])], "Olasılık 0 ile 1 arasındadır; 0 ve 1 de olabilir."); }
    ])();
  }
  function cebCarp() {
    var a = r(2, 6), b = rs(2, 9), p = rs(1, 9), q = rs(1, 9); while (p === -q) q = rs(1, 9);
    return bir([
      function () { return metinSor(a + "x · (x" + ts(b) + ") ifadesi hangisine eşittir?", terim2(a, a * b, 0), [terim2(a, b, 0), terim2(a, -a * b, 0), terim2(a, 0, a * b), terim2(1, a * b, 0)], a + "x iki terimle de çarpılır: " + a + "x · x = " + a + "x², " + a + "x · " + ay(b) + " = " + tx(a * b)); },
      function () { return metinSor("(x" + ts(p) + ") · (x" + ts(q) + ") çarpımı hangisine eşittir?", terim2(1, p + q, p * q), [terim2(1, p * q, p + q), terim2(1, 0, p * q), terim2(1, p + q, -p * q), terim2(1, -(p + q), p * q)], "Her terim her terimle çarpılır. x’li terimler " + tx(p) + " ve " + tx(q) + ", toplamı " + tx(p + q) + ". Sayılar: " + ay(p) + " × " + ay(q) + " = " + yaz(p * q)); },
      function () { return tsor("x = " + yaz(p) + " için x² " + (b < 0 ? "− " : "+ ") + Math.abs(b) + "x ifadesinin değeri kaçtır?", p * p + b * p, [-p * p + b * p, p * p - b * p, 2 * p + b * p], ay(p) + "² = " + p * p + ", " + ay(b) + " × " + ay(p) + " = " + yaz(b * p) + ". Toplam " + yaz(p * p + b * p)); }
    ])();
  }
  function ozdes() {
    var a = r(2, 9), e = bir([1, -1]), n = bir([20, 30, 40, 50, 60, 100]), k = r(1, 3), x = r(31, 90), f = r(2, 9), y = x - f;
    return bir([
      function () { return metinSor("(x" + ts(e * a) + ")² ifadesinin açılımı hangisidir?", terim2(1, 2 * e * a, a * a), [terim2(1, 0, a * a), terim2(1, e * a, a * a), terim2(1, 2 * e * a, -a * a), terim2(1, -2 * e * a, a * a)], "İlkin karesi, iki katlı çarpım, sonuncunun karesi. Ortadaki: 2 · x · " + a + " = " + 2 * a + "x" + (e < 0 ? ", işareti eksi." : ".")); },
      function () { return metinSor("(x − " + a + ") · (x + " + a + ") çarpımı hangisine eşittir?", "x² − " + a * a, ["x² + " + a * a, terim2(1, -2 * a, a * a), terim2(1, 2 * a, a * a), terim2(1, 2 * a, -a * a)], "İki kare farkı: x² − " + a + "² = x² − " + a * a); },
      function () { return sor(x + "² − " + y + "² işleminin sonucu kaçtır?", f * (x + y), [f * f, x + y, f * (x + y) + f], "(" + x + " − " + y + ") × (" + x + " + " + y + ") = " + f + " × " + (x + y) + " = " + yaz(f * (x + y))); },
      function () { return sor((n - k) + " × " + (n + k) + " işleminin sonucunu iki kare farkıyla bul. Sonuç kaçtır?", n * n - k * k, [n * n + k * k, n * n, (n - k) * (n - k)], "(" + n + " − " + k + ") × (" + n + " + " + k + ") = " + yaz(n * n) + " − " + k * k + " = " + yaz(n * n - k * k)); }
    ])();
  }
  function carpanA() {
    var a = r(2, 7), b, c = r(2, 10), e = bir([1, -1]), o = r(2, 6); do { b = rs(1, 8); } while (obeb(a, b) > 1);
    return bir([
      function () { return metinSor(tx(o * a) + ts(o * b) + " ifadesinin ortak çarpan ayracına alınmış hâli hangisidir?", o + " · (" + ifade(a, b) + ")", [o + " · (" + ifade(a, o * b) + ")", o + " · (" + ifade(a, -b) + ")", o * a + " · (x" + ts(b) + ")"].concat(a === o ? [] : [a + " · (" + ifade(o, b) + ")"]), "İki terim de " + o + " ile bölünür: " + tx(a) + " ve " + yaz(b)); },
      function () { return metinSor("x² − " + c * c + " ifadesinin çarpanlara ayrılmış hâli hangisidir?", "(x − " + c + ") · (x + " + c + ")", ["(x − " + c + ") · (x − " + c + ")", "(x + " + c + ") · (x + " + c + ")", "x · (x − " + c * c + ")"], "İki kare farkı: " + c * c + " = " + c + "²"); },
      function () { return metinSor(terim2(1, 2 * e * c, c * c) + " ifadesinin çarpanlara ayrılmış hâli hangisidir?", "(x" + ts(e * c) + ")²", ["(x" + ts(-e * c) + ")²", "(x − " + c + ") · (x + " + c + ")", "(x" + ts(e * 2 * c) + ")²"], "Tam kare: " + c * c + " = " + c + "², ortadaki terim 2 · x · " + c + " = " + 2 * c + "x" + (e < 0 ? ", işareti eksi." : ".")); }
    ])();
  }
  function rasDenk() {
    var p = r(2, 6), q = r(2, 6), x, b = rs(1, 9), s, m = rs(2, 12); while (p === q) q = r(2, 6);
    s = okek(p, q); x = s * rs(1, 4);
    return bir([
      function () { return tsor("x/" + p + ts(b) + " = " + yaz(x / p + b) + " denkleminde x kaçtır?", x, [x / p, -x, x + b, x + p * b], "x/" + p + " = " + yaz(x / p) + ". İki taraf " + p + " ile çarpılır: x = " + yaz(x)); },
      function () { return tsor("x/" + p + " + x/" + q + " = " + yaz(x / p + x / q) + " denkleminde x kaçtır?", x, [x / p + x / q, -x, x + s, x / 2], "Her terim " + s + " ile çarpılır: " + tx(s / p) + " + " + tx(s / q) + " = " + yaz(s * (x / p + x / q)) + ". " + (s / p + s / q) + "x = " + yaz((s / p + s / q) * x) + ", x = " + yaz(x)); },
      function () { return tsor("(x" + ts(b) + ") ÷ " + p + " = " + yaz(m) + " denkleminde x kaçtır?", p * m - b, [p * m + b, m - b, p * m, p * (m - b)], "İki taraf " + p + " ile çarpılır: x" + ts(b) + " = " + yaz(p * m) + ". x = " + yaz(p * m - b)); }
    ])();
  }
  function koord() {
    var x = rs(1, 4), y = rs(1, 4), B, e = r(0, 1); while (Math.abs(x) === Math.abs(y)) y = rs(1, 4);
    B = x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3;
    return bir([
      function () { var q = metinSor("K noktasının koordinatları hangisidir?", nk(x, y), [nk(y, x), nk(-x, y), nk(x, -y)], "Önce sağ-sol: " + yaz(x) + ". Sonra yukarı-aşağı: " + yaz(y)); q.r = { tur: "koordinat", x: [-5, 5], y: [-5, 5], nokta: [["K", x, y]] }; return q; },
      function () { return metinSor(nk(x, y) + " noktası kaçıncı bölgededir?", B + ". bölge", [1, 2, 3, 4].filter(function (i) { return i !== B; }).map(function (i) { return i + ". bölge"; }), "x " + (x > 0 ? "pozitif" : "negatif") + ", y " + (y > 0 ? "pozitif" : "negatif") + ". Bölgeler sağ üstten başlayıp saatin tersi yönünde sayılır."); },
      function () { return sor(nk(x, y) + " noktasının **x eksenine** uzaklığı kaç birimdir?", Math.abs(y), [Math.abs(x), Math.abs(x) + Math.abs(y), Math.abs(x * y)], "x eksenine uzaklık y koordinatından okunur: |" + yaz(y) + "| = " + Math.abs(y), "birim"); },
      function () { return metinSor("Hangi nokta **" + (e ? "x" : "y") + " ekseninin** üzerindedir?", e ? nk(x, 0) : nk(0, y), [e ? nk(0, y) : nk(x, 0), nk(x, y), nk(y, x)], (e ? "x ekseninde y" : "y ekseninde x") + " koordinatı 0’dır."); }
    ])();
  }
  function tabloD() {
    var a = r(2, 9), b = rs(1, 9), n = r(6, 15), l = [1, 2, 3, 4].map(function (i) { return a * i + b; });
    if (r(0, 1)) return metinSor("x = 1, 2, 3, 4 için y sırasıyla " + l.map(yaz).join("; ") + " oluyor. x ile y arasındaki ilişki hangisidir?", "y = " + ifade(a, b), ["y = " + ifade(a, -b), "y = " + ifade(1, l[0] - 1), "y = " + ifade(a + 1, b), "y = " + ifade(a, b + 1)], "x 1 artınca y " + a + " artıyor, katsayı " + a + ". x = 1 için " + a + ts(b) + " = " + yaz(l[0]));
    return tsor("y = " + ifade(a, b) + " ilişkisinde x = " + n + " için y kaçtır?", a * n + b, [a * (n + b), a * n - b, a + n + b], a + " × " + n + ts(b) + " = " + yaz(a * n + b));
  }
  function dogruG() {
    var a = rs(1, 4), k = rs(1, 5), b = -a * k, x = rs(1, 5), y = a * x + b;
    return bir([
      function () { return metinSor("y = " + ifade(a, b) + " doğrusu **y eksenini** hangi noktada keser?", nk(0, b), [nk(b, 0), nk(k, 0), nk(0, -b), nk(0, a)], "y ekseninde x = 0’dır: y = " + yaz(b)); },
      function () { return metinSor("y = " + ifade(a, b) + " doğrusu **x eksenini** hangi noktada keser?", nk(k, 0), [nk(0, k), nk(0, b), nk(-k, 0), nk(b, 0)], "x ekseninde y = 0’dır: " + tx(a) + " = " + yaz(-b) + (a === 1 ? "" : ", x = " + yaz(k))); },
      function () { return metinSor("Hangi nokta y = " + ifade(a, b) + " doğrusunun üzerindedir?", nk(x, y), [nk(x, y + 1), nk(x + 1, y), nk(x, y - 2)], "x = " + yaz(x) + " yazılır: y = " + yaz(a * x) + ts(b) + " = " + yaz(y)); }
    ])();
  }
  function gercekD() {
    var s = 5 * r(4, 20), k = r(3, 15), n = r(4, 20), t = s + k * n;
    return bir([
      function () { return sor("Bir taksi açılışta " + s + " TL, sonra her kilometre için " + k + " TL yazıyor. " + n + " km’lik yolculuk kaç TL tutar?", t, [k * n, (s + k) * n, s + k + n, t + k], s + " + " + k + " × " + n + " = " + yaz(t), "TL"); },
      function () { return sor("Bir bisiklet kiralama yeri " + s + " TL sabit ücret, saat başına " + k + " TL alıyor. " + yaz(t) + " TL ödeyen kişi bisikleti kaç saat kullanmıştır?", n, [n + 1, n - 1, n * 2], yaz(t) + " − " + s + " = " + k * n + ". " + k * n + " ÷ " + k + " = " + n, "saat"); },
      function () { return metinSor("Depoda " + yaz(t) + " litre su var, her dakika " + k + " litre boşalıyor. x dakika sonra kalan su (y) hangi denklemle bulunur?", "y = " + yaz(t) + " − " + k + "x", ["y = " + yaz(t) + " + " + k + "x", "y = " + k + "x", "y = " + k + " − " + yaz(t) + "x"], "Başlangıç " + yaz(t) + ", her dakika " + k + " azalır."); }
    ])();
  }
  function egim() {
    var d, y, a = rs(1, 6), b = rs(1, 9), h = r(2, 9), p = bir([5, 10, 20, 25, 50]), L = h * 100 / p; do { d = r(1, 5); y = r(2, 6); } while (d === y || obeb(d, y) > 1);
    return bir([
      function () { var q = kesirSor("K noktasından M noktasına çıkan yolun eğimi kaçtır?", d, y, [[y, d], [d, d + y], [y, d + y], [1, y + d]], "Dikey uzunluk ÷ yatay uzunluk = " + d + "/" + y); q.r = { tur: "geo", k: [["K", 0, 0], ["L", y, 0], ["M", y, d]], aci: ["", "90°", ""], kenar: [y + " m", d + " m", ""] }; return q; },
      function () { return tsor("y = " + ifade(a, b) + " doğrusunun eğimi kaçtır?", a, [b, -a, a + b], "y = mx + n biçiminde eğim, x’in katsayısıdır: " + yaz(a)); },
      function () { return sor("Eğimi %" + p + " olan yokuşta yatayda " + L + " m ilerleyen araç kaç metre yükselir?", h, [h * 2, p, L - h, h + 1], L + " × " + p + " ÷ 100 = " + h, "m"); }
    ])();
  }
  function esitsiz() {
    var s = rs(1, 8), a = r(2, 6), b = rs(1, 12), z = r(0, 1), m = 10 * r(5, 20), n = r(7, 20);
    return bir([
      function () { return metinSor(yaz(b) + " − " + a + "x " + (z ? "<" : "≥") + " " + yaz(b - a * s) + " eşitsizliğinin çözümü hangisidir?", "x " + (z ? ">" : "≤") + " " + yaz(s), ["x " + (z ? "<" : "≥") + " " + yaz(s), "x " + (z ? ">" : "≤") + " " + yaz(-s), "x " + (z ? "<" : "≥") + " " + yaz(-s)], "−" + a + "x " + (z ? "<" : "≥") + " " + yaz(-a * s) + ". Eksi sayıyla bölününce yön değişir."); },
      function () { return tsor(ifade(a, b) + " < " + yaz(a * s + b) + " eşitsizliğini sağlayan **en büyük tam sayı** kaçtır?", s - 1, [s, s + 1, -s], a + "x < " + yaz(a * s) + ", x < " + yaz(s) + ". " + yaz(s) + " dahil değildir, en büyük tam sayı " + yaz(s - 1)); },
      function () { return metinSor("“Asansöre en çok " + m + " kg yük konabilir.” Yük x kilogramsa hangi eşitsizlik yazılır?", "x ≤ " + m, ["x < " + m, "x ≥ " + m, "x > " + m], "“En çok” sözü sınırdaki sayıyı da içine alır, bu yüzden ≤ kullanılır."); },
      function () { return metinSor("“Yaşı " + n + " ve üzeri olanlar katılabilir.” Yaş x ile gösterilirse hangi eşitsizlik yazılır?", "x ≥ " + n, ["x > " + n, "x ≤ " + n, "x < " + n], "“Ve üzeri” sözüne " + n + " yaş da girer, bu yüzden ≥ kullanılır."); }
    ])();
  }
  function yardimci() {
    var n = r(3, 20), a = 2 * r(15, 70), b = r(25, 80), D = r(6, 40), k = r(3, 6); if (b === 45) b = 50;
    return bir([
      function () { return sor("ABC üçgeninde AD kenarortaydır (D, BC üzerinde). BD = " + n + " cm ise BC kaç santimetredir?", 2 * n, [n, 3 * n, 2 * n + 2], "Kenarortay kenarı iki eş parçaya böler: 2 × " + n + " = " + 2 * n, "cm"); },
      function () { return sor("ABC üçgeninde AD kenarortaydır (D, BC üzerinde). ABC üçgeninin alanı " + 2 * D + " cm² ise ABD üçgeninin alanı kaç santimetrekaredir?", D, [2 * D, 4 * D, D + 2], "Tabanlar eşit, yükseklik aynı; kenarortay alanı ikiye böler: " + D, "cm²"); },
      function () { return sor("ABC üçgeninde A açısının açıortayı çiziliyor. Oluşan açılardan biri " + a / 2 + "° ise A açısı kaç derecedir?", a, [a / 2, 180 - a, a + 10], "2 × " + a / 2 + " = " + a, "°"); },
      function () { return sor("Dar açılı ABC üçgeninde AH yüksekliktir (H, BC üzerinde). C açısı " + b + "° ise HAC açısı kaç derecedir?", 90 - b, [b, 180 - b, 90 + b], "AHC dik üçgendir: 90 − " + b + " = " + (90 - b), "°"); },
      function () { return metinSor("Hangi bilgilerle **tek bir** üçgen çizilebilir?", "İki kenar " + k + " cm, " + (k + 2) + " cm; aradaki açı " + 10 * r(4, 12) + "°", ["Üç açı 50°, 60°, 70°", "Üç kenar " + k + " cm, " + (k + 1) + " cm, " + (2 * k + 3) + " cm", "Yalnız iki kenar " + k + " cm, " + (k + 1) + " cm"], "İki kenar ve aradaki açı üçgeni tek biçimde belirler. Üç açı büyüklüğü belirlemez; üç kenarda iki kısa kenarın toplamı uzun kenardan büyük olmalıdır."); }
    ])();
  }
  function ucEsit() {
    var a = r(4, 12), b = a + r(2, 5), f = b - a, t = a + b;
    return bir([
      function () { return sor("İki kenarı " + a + " cm ve " + b + " cm olan üçgenin üçüncü kenarı **en çok** kaç santimetre olabilir? (Kenar tam sayıdır.)", t - 1, [t, t + 1, f + 1], "Üçüncü kenar " + t + " santimetreden kısa olmalı: en çok " + (t - 1), "cm"); },
      function () { return sor("İki kenarı " + a + " cm ve " + b + " cm olan üçgenin üçüncü kenarı **en az** kaç santimetre olabilir? (Kenar tam sayıdır.)", f + 1, [f, 1, f + 2], "Üçüncü kenar " + f + " santimetreden uzun olmalı: en az " + (f + 1), "cm"); },
      function () { return metinSor("Hangi uzunluklarla üçgen **çizilemez**?", a + " cm, " + b + " cm, " + (t + r(0, 3)) + " cm", [a + " cm, " + b + " cm, " + (t - 1) + " cm", a + " cm, " + b + " cm, " + b + " cm", a + " cm, " + a + " cm, " + (a + 1) + " cm"], "İki kısa kenarın toplamı en uzun kenardan büyük olmalıdır."); },
      function () {
        var A, B, C, s; do { A = r(70, 100); B = r(40, 60); C = 180 - A - B; } while (B === C || A === C);
        var ad = kar([["A", "BC"], ["B", "AC"], ["C", "AB"]]); s = [A, B, C].map(function (d, i) { return { d: d, k: ad[i][0], e: ad[i][1] }; });
        var en = s.slice().sort(function (p, q) { return q.d - p.d; })[0];
        return metinSor("ABC üçgeninde " + s[0].k + " açısı " + A + "°, " + s[1].k + " açısı " + B + "°. En uzun kenar hangisidir?", en.e, s.filter(function (x) { return x !== en; }).map(function (x) { return x.e; }).concat(["Üçü de eşittir"]), "Üçüncü açı " + C + "°. En uzun kenar, en büyük açının (" + en.k + ") karşısındadır: " + en.e);
      }
    ])();
  }
  function pisagor() {
    var u = bir(DIK), a = u[0], b = u[1], c = u[2], x = r(1, 6), y = r(1, 6); while (x === y || x * x + y * y === 25) { x = r(1, 6); y = r(1, 6); }
    return bir([
      function () { var q = sor("Dik üçgenin hipotenüsü kaç santimetredir?", c, [a + b, c + 1, c - 1, b + 2], a + "² + " + b + "² = " + a * a + " + " + b * b + " = " + c * c + " = " + c + "²", "cm"); q.r = { tur: "geo", k: [["", 0, 0], ["", b, 0], ["", 0, a]], aci: ["90°", "", ""], kenar: [b + " cm", "?", a + " cm"] }; return q; },
      function () { return sor("Hipotenüsü " + c + " cm, bir dik kenarı " + b + " cm olan dik üçgenin öteki dik kenarı kaç santimetredir?", a, [c - b, a + 1, c + b, a + 2], c + "² − " + b + "² = " + c * c + " − " + b * b + " = " + a * a + " = " + a + "²", "cm"); },
      function () { return metinSor("Dik kenarları " + x + " cm ve " + y + " cm olan dik üçgenin hipotenüsü kaç santimetredir?", "√" + (x * x + y * y), [String(x + y), "√" + (x + y), String(x * x + y * y)], x + "² + " + y + "² = " + (x * x + y * y)); },
      function () { return metinSor("Hangi kenar uzunlukları bir **dik üçgene** aittir?", a + ", " + b + ", " + c, [[a, b, c + 1], [a + 1, b, c + 1], [a, b + 1, c + 2], [a + 1, b + 1, c + 1]].filter(function (z) { return z[0] * z[0] + z[1] * z[1] !== z[2] * z[2]; }).map(function (z) { return z.join(", "); }), a + "² + " + b + "² = " + c * c + " = " + c + "²"); }
    ])();
  }
  function pisagorP() {
    var u = bir(DIK), a = u[0], b = u[1], c = u[2], x = r(-4, 0), y = r(-4, 0), v = bir([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]);
    return bir([
      function () { return sor("Duvara dayalı " + c + " m boyundaki merdivenin ayağı duvardan " + a + " m uzakta. Merdiven kaç metre yüksekliğe ulaşır?", b, [c - a, b - 1, c + a, b + 1], c + "² − " + a + "² = " + b * b + " = " + b + "²", "m"); },
      function () { return sor("Kenarları " + a + " m ve " + b + " m olan dikdörtgen bahçede bir köşeden karşı köşeye düz yürüyen kişi, kenarlardan gidene göre kaç metre az yürür?", a + b - c, [c, a + b, a + b - c + 1], "Köşegen " + c + " m, kenarlar " + (a + b) + " m. Fark " + (a + b - c), "m"); },
      function () { return sor(nk(x, y) + " ile " + nk(x + v[0], y + v[1]) + " noktaları arasındaki uzaklık kaç birimdir?", v[2], [v[0] + v[1], v[0], v[1], v[2] + 1], "Yatay fark " + v[0] + ", dikey fark " + v[1] + ". " + v[0] + "² + " + v[1] + "² = " + v[2] + "²", "birim"); }
    ])();
  }
  function benzer() {
    var k = r(2, 5), a = r(2, 9), b = r(3, 12), c = r(3, 12), A = r(40, 59), B = r(71, 85), C = 180 - A - B, g = r(4, 9) / 10; while (b === a) b = r(3, 12);
    return bir([
      function () { return sor("ABC ve KLM üçgenleri benzer. AB = " + a + " cm, karşılığı KL = " + a * k + " cm. BC = " + b + " cm ise karşılığı LM kaç santimetredir?", b * k, [b + a * k - a, b * k + k, b, b * k - k], "Benzerlik oranı " + a * k + " ÷ " + a + " = " + k + ". " + b + " × " + k + " = " + b * k, "cm"); },
      function () { return sor(yaz(2 * g) + " m boyundaki çocuğun gölgesi " + yaz(g) + " m. Aynı anda gölgesi " + c + " m olan ağacın boyu kaç metredir?", 2 * c, [c, yuv(c + g), 3 * c], "Boy, gölgenin 2 katı: 2 × " + c + " = " + 2 * c, "m"); },
      function () { return sor("İki üçgen benzer. Birincinin iki açısı " + A + "° ve " + B + "°. İkincinin kenarları " + k + " kat uzun. İkincinin **üçüncü** açısı kaç derecedir?", C, [C * k, A, B], "Benzer üçgenlerde açılar değişmez: 180 − " + A + " − " + B + " = " + C, "°"); },
      function () { return sor("Benzer iki dikdörtgenin karşılıklı kenarları " + a + " cm ve " + a * k + " cm. Küçüğün çevresi " + 2 * (a + b) + " cm ise büyüğün çevresi kaç santimetredir?", 2 * (a + b) * k, [2 * (a + b) * k * k, 2 * (a + b) + k, 2 * (a + b) + a * k], "Çevre de " + k + " kat olur: " + 2 * (a + b) + " × " + k + " = " + 2 * (a + b) * k, "cm"); }
    ])();
  }
  function otele() {
    var x = rs(1, 5), y = rs(1, 5), a = rs(1, 6), b = rs(1, 6); while (Math.abs(a) === Math.abs(b)) b = rs(1, 6);
    var yol = Math.abs(a) + " birim " + (a > 0 ? "sağa" : "sola") + ", " + Math.abs(b) + " birim " + (b > 0 ? "yukarı" : "aşağı");
    if (r(0, 1)) return metinSor("A" + nk(x, y) + " noktası " + yol + " öteleniyor. Yeni noktanın koordinatları hangisidir?", nk(x + a, y + b), [nk(x - a, y - b), nk(x + b, y + a), nk(x + a, y - b), nk(x - a, y + b)], "Sağ-sol x’i, yukarı-aşağı y’yi değiştirir: " + yaz(x) + ts(a) + " = " + yaz(x + a) + ", " + yaz(y) + ts(b) + " = " + yaz(y + b));
    return metinSor("Bir nokta " + yol + " ötelenince " + nk(x + a, y + b) + " noktasına geliyor. Başlangıçta neredeydi?", nk(x, y), [nk(x + 2 * a, y + 2 * b), nk(x + a, y), nk(x, y + b), nk(x + 2 * a, y)], "Ters yönde geri gidilir: " + yaz(x + a) + ts(-a) + " = " + yaz(x) + ", " + yaz(y + b) + ts(-b) + " = " + yaz(y));
  }
  function yansit() {
    var x = rs(1, 6), y = rs(1, 6), e = r(0, 1), b = rs(1, 5); while (Math.abs(x) === Math.abs(y)) y = rs(1, 6);
    var E = e ? "x" : "y", X = e ? x : -x, W = e ? -y : y;
    if (r(0, 1)) return metinSor("A" + nk(x, y) + " noktasının **" + E + " eksenine** göre yansıması hangisidir?", nk(X, W), [nk(-X, -W), nk(-x, -y), nk(y, x)], E + " eksenine göre yansımada " + E + " koordinatı aynı kalır, ötekinin işareti değişir.");
    return metinSor("A" + nk(x, y) + " noktası önce " + E + " eksenine göre yansıtılıyor, sonra " + Math.abs(b) + " birim " + (b > 0 ? "sağa" : "sola") + " öteleniyor. Son nokta hangisidir?", nk(X + b, W), [nk(X - b, W), nk(X, W + b), nk(x + b, y), nk(-X + b, -W)], "Yansıma: " + nk(X, W) + ". Öteleme: " + nk(X + b, W));
  }
  function cisimler() {
    var n = r(3, 8), z = r(0, 1), ad = "Tabanı " + { 3: "üçgen", 4: "kare", 5: "beşgen", 6: "altıgen", 7: "yedigen", 8: "sekizgen" }[n] + " olan bir " + (z ? "dik prizmanın" : "piramidin"), y = z ? n + 2 : n + 1, a = z ? 3 * n : 2 * n, k = z ? 2 * n : n + 1;
    return bir([
      function () { return sor(ad + " kaç **ayrıtı** vardır?", a, [y, z ? 2 * n : 3 * n, a + 1], (z ? "Alt tabanda " + n + ", üst tabanda " + n : "Tabanda " + n) + ", yanlarda " + n + " ayrıt: " + a, "ayrıt"); },
      function () { return sor(ad + " kaç **yüzü** vardır?", y, [n, a, z ? n + 1 : n + 2], n + " yan yüz ve " + (z ? 2 : 1) + " taban: " + y, "yüz"); },
      function () { return sor(ad + " kaç **köşesi** vardır?", k, [n, a, z ? n + 2 : 2 * n], z ? "Altta " + n + ", üstte " + n + " köşe: " + k : "Tabanda " + n + ", bir de tepe: " + k, "köşe"); },
      function () { var t = bir(DIK.slice(0, 3).concat([[6, 8, 10], [9, 12, 15]])), i = r(0, 1), Y = t[i], H = t[1 - i], q = sor("Dik koninin ana doğrusu kaç santimetredir?", t[2], [Y + H, t[2] + 1, t[2] - 1], Y + "² + " + H + "² = " + t[2] * t[2] + " = " + t[2] + "²", "cm"); q.r = { tur: "cisim", ad: "koni", r: Y, h: H, yazi: { r: Y + " cm", h: H + " cm" }, goster: ["r", "h"] }; return q; }
    ])();
  }
  function silindir() {
    var y = r(2, 9), h = r(3, 12), V = 3 * y * y * h, Y = 6 * y * h, T = Y + 6 * y * y, S = { tur: "cisim", ad: "silindir", r: y, h: h, yazi: { r: y + " cm", h: h + " cm" }, goster: ["r", "h"] };
    return bir([
      function () { var q = sor("Silindirin hacmi kaç santimetreküptür? (π yerine 3 alınız.)", V, [Y, 4 * V, 3 * y * h, V / 3], "3 × " + y + " × " + y + " × " + h + " = " + yaz(V), "cm³"); q.r = S; return q; },
      function () { var q = sor("Silindirin **yan yüzünün** alanı kaç santimetrekaredir? (π yerine 3 alınız.)", Y, [V, Y / 2, T], "Yan yüz açılınca dikdörtgen olur: 2 × 3 × " + y + " × " + h + " = " + yaz(Y), "cm²"); q.r = S; return q; },
      function () { return sor("Yarıçapı " + y + " cm, yüksekliği " + h + " cm olan **kapaklı** silindir kutunun yüzey alanı kaç santimetrekaredir? (π yerine 3 alınız.)", T, [Y, Y + 3 * y * y, V], "Yan yüz " + yaz(Y) + ", iki taban " + 6 * y * y + ". Toplam " + yaz(T), "cm²"); },
      function () { return sor("Taban çapı " + 2 * y + " cm, hacmi " + yaz(V) + " cm³ olan silindirin yüksekliği kaç santimetredir? (π yerine 3 alınız.)", h, [h * 2, h + 1, h * y, h / 4], "Taban alanı 3 × " + y + " × " + y + " = " + 3 * y * y + ". " + yaz(V) + " ÷ " + 3 * y * y + " = " + h, "cm"); }
    ])();
  }
  [carpan, ebobEkok, ebobP, kuvvet, usKural, bilimsel, karekok, kokIci, kokCarp, kokTop, ondKok, grafikD, olas, cebCarp, ozdes, carpanA, rasDenk, koord, tabloD, dogruG, gercekD, egim, esitsiz, yardimci, ucEsit, pisagor, pisagorP, benzer, otele, yansit, cisimler, silindir]
    .forEach(function (f, i) { window.URETEC["8mat-" + (i < 9 ? "0" : "") + (i + 1)] = yine(f); });
})();
