/* Hareketli anlatımlar. Her konu kısa bir hikâye: sahneler, altyazı ve bir "sıra sende" sorusu. */
(function () {
  var o = HA.o, kutu = HA.kutu, top = HA.top, e = HA.e;
  var A = window.ANLATIM = {};
  function baslik(m) { return o("baslik", 50, 9, kutu(m, "", 3.2)); }
  function kes(p, n, fs) { fs = fs || 5; return '<span style="display:inline-flex;flex-direction:column;align-items:center;font-weight:900;font-size:' + fs + 'cqw;line-height:1.05;vertical-align:middle"><span>' + p + '</span><span style="border-top:.5cqw solid currentColor;padding:0 .8cqw">' + n + "</span></span>"; }
  function yildizlar() { return [o("y1", 7, 30, e("⭐", 5), { g: "nabiz" }), o("y2", 93, 34, e("⭐", 5), { g: "nabiz", d: 0.3 }), o("y3", 12, 12, e("✨", 4), { g: "nabiz", d: 0.6 }), o("y4", 88, 12, e("✨", 4), { g: "nabiz", d: 0.9 })]; }

  /* ---------- 3. sınıf: Üç basamaklı sayılar ---------- */
  function ev(renk, ad) {
    return '<div style="width:22cqw"><div style="width:0;height:0;margin:0 auto;border-left:12cqw solid transparent;border-right:12cqw solid transparent;border-bottom:5.5cqw solid ' + renk + '"></div><div style="height:12.5cqw;background:#fff8e8;border:.5cqw solid ' + renk + ';border-top:0;border-radius:0 0 1.5cqw 1.5cqw"></div><div style="margin:.6cqw auto 0;display:inline-block;background:' + renk + ';color:#fff;font-weight:800;font-size:2.1cqw;padding:.4cqw 1.4cqw;border-radius:1cqw">' + ad + "</div></div>";
  }
  var MOR = "#7a4fd6", YSL = "#1f9d8b", TRN = "#e0732b";
  function evler() { return [o("evY", 22, 68, ev(MOR, "Yüzler Sokağı")), o("evO", 50, 68, ev(YSL, "Onlar Sokağı"), { d: 0.2 }), o("evB", 78, 68, ev(TRN, "Birler Sokağı"), { d: 0.4 })]; }
  function bos(renk) { return '<div class="ha-top" style="background:transparent;border:.6cqw dashed ' + renk + ";color:" + renk + '">?</div>'; }
  A["3mat-01"] = { ad: "Sayılar Kasabası", sahneler: [
    { t: "Sayılar Kasabası'na hoş geldin! Bugün kasabaya yeni biri geldi: üç yüz kırk yedi. Ama nerede oturacağını bilmiyor!", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 42, kutu("347", "turuncu", 10)), o("soru", 70, 36, e("❓", 7), { g: "salla" })] },
    { t: "Kasabada üç sokak var: Yüzler Sokağı, Onlar Sokağı ve Birler Sokağı. Her rakam kendi sokağında oturur.", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 26, kutu("347", "turuncu", 5))].concat(evler()) },
    { t: "Önce 7 geldi. En sağdaki Birler Sokağı'na yerleşti. Buradaki değeri sadece yedi.", s: 8, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 26, kutu("347", "turuncu", 5))].concat(evler(), [o("rB", 78, 71, top("7", TRN), { g: "dus" }), o("dB", 78, 46, kutu("7", "koyu", 3.2), { d: 0.7 })]) },
    { t: "Sonra 4 geldi. Ortadaki Onlar Sokağı'na yerleşti. Burada her ev on sayılır. Dördün değeri kırk oldu!", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 26, kutu("347", "turuncu", 5))].concat(evler(), [o("rB", 78, 71, top("7", TRN)), o("dB", 78, 46, kutu("7", "koyu", 3.2)), o("rO", 50, 71, top("4", YSL), { g: "dus" }), o("dO", 50, 46, kutu("40", "koyu", 3.2), { d: 0.7 })]) },
    { t: "En son 3 geldi. En soldaki Yüzler Sokağı'na yerleşti. Burada her ev yüz sayılır. Üçün değeri tam üç yüz!", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 26, kutu("347", "turuncu", 5))].concat(evler(), [o("rB", 78, 71, top("7", TRN)), o("dB", 78, 46, kutu("7", "koyu", 3.2)), o("rO", 50, 71, top("4", YSL)), o("dO", 50, 46, kutu("40", "koyu", 3.2)), o("rY", 22, 71, top("3", MOR), { g: "dus" }), o("dY", 22, 46, kutu("300", "koyu", 3.2), { d: 0.7 })]) },
    { t: "Şimdi toplayalım: üç yüz, artı kırk, artı yedi… Eşittir üç yüz kırk yedi! Herkes evini buldu.", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("toplam", 50, 27, kutu('<b style="color:#7a4fd6">300</b> + <b style="color:#1f9d8b">40</b> + <b style="color:#e0732b">7</b> = 347', "", 4.2))].concat(evler(), [o("rB", 78, 71, top("7", TRN)), o("dB", 78, 46, kutu("7", "koyu", 3.2)), o("rO", 50, 71, top("4", YSL)), o("dO", 50, 46, kutu("40", "koyu", 3.2)), o("rY", 22, 71, top("3", MOR)), o("dY", 22, 46, kutu("300", "koyu", 3.2))], yildizlar()) },
    { t: "Sıra sende! 508 sayısı kasabaya geldi. Onlar Sokağı'ndaki eve hangi rakam yazılır?", s: 10, sor: { sec: ["5", "0", "8"], d: 1, iyi: "Evet! Onlar Sokağı'nda kimse yok. Boş eve sıfır yazarız.", kotu: "Bir daha bak: 5 yüzlerde, 8 birlerde. Ortadaki ev boş kalıyor." }, o: [baslik("🏘️ Sayılar Kasabası"), o("konuk", 50, 26, kutu("Yeni konuk: 508", "turuncu", 4))].concat(evler(), [o("rB", 78, 71, top("8", TRN)), o("dB", 78, 46, kutu("8", "koyu", 3.2)), o("rO", 50, 71, bos(YSL), { g: "nabiz" }), o("rY", 22, 71, top("5", MOR)), o("dY", 22, 46, kutu("500", "koyu", 3.2))]) },
    { t: "Beş, sıfır, sekiz: beş yüz sekiz. Unutma: rakamın oturduğu sokak, onun değerini belirler. Görüşmek üzere!", s: 9, o: [baslik("🏘️ Sayılar Kasabası"), o("toplam", 50, 27, kutu('<b style="color:#7a4fd6">500</b> + <b style="color:#1f9d8b">0</b> + <b style="color:#e0732b">8</b> = 508', "", 4.2))].concat(evler(), [o("rB", 78, 71, top("8", TRN)), o("dB", 78, 46, kutu("8", "koyu", 3.2)), o("rO", 50, 71, top("0", YSL)), o("dO", 50, 46, kutu("0", "koyu", 3.2)), o("rY", 22, 71, top("5", MOR)), o("dY", 22, 46, kutu("500", "koyu", 3.2))], yildizlar()) }
  ] };

  /* ---------- 3. sınıf: Kesirler ---------- */
  var MASA = "linear-gradient(#ffe9c7 0%,#ffe9c7 70%,#d9a066 70%,#c98b4e 100%)";
  A["3mat-04"] = { ad: "Pizza Dükkânı", arka: MASA, sahneler: [
    { t: "Pizza dükkânına hoş geldin! Fırından sıcacık bir pizza çıktı. Hiç kesilmemiş: buna bütün deriz.", s: 8, o: [baslik("🍕 Pizza Dükkânı"), o("p", 50, 50, HA.pizza(1, 1, 260)), o("ad", 50, 86, kutu("1 bütün", "sari", 3.4), { d: 0.5 })] },
    { t: "Pizzayı tam ortadan ikiye böldük. İki eş parça oldu. Parçalar birbirine eşit olmalı!", s: 8, o: [baslik("🍕 Pizza Dükkânı"), o("p", 50, 50, HA.pizza(2, 2, 260, "", true)), o("ad", 50, 86, kutu("2 eş parça", "sari", 3.4))] },
    { t: "Parçalardan birini aldık. Buna yarım deriz. İki eş parçadan biri: bir bölü iki diye yazılır.", s: 9, o: [baslik("🍕 Pizza Dükkânı"), o("p", 36, 50, HA.pizza(2, 1, 260, "", true)), o("kesir", 72, 44, kutu(kes(1, 2, 9), "", 9), { d: 0.5 }), o("ad", 72, 76, kutu("yarım", "mor", 3.6), { d: 0.9 })] },
    { t: "Şimdi pizzayı dört eş parçaya böldük. Bir parçası çeyrektir: dört eş parçadan biri, bir bölü dört.", s: 9, o: [baslik("🍕 Pizza Dükkânı"), o("p", 36, 50, HA.pizza(4, 1, 260, "", true)), o("kesir", 72, 44, kutu(kes(1, 4, 9), "", 9)), o("ad", 72, 76, kutu("çeyrek", "mor", 3.6))] },
    { t: "Alttaki sayı payda: pizzayı kaç eş parçaya böldük? Üstteki sayı pay: kaç parça aldık?", s: 10, o: [baslik("🍕 Pizza Dükkânı"), o("kesir", 50, 48, kutu(kes(1, 4, 11), "", 11)), o("pay", 22, 36, kutu("pay ➜<br>kaç parça aldık", "yesil", 2.6), { g: "sol", d: 0.5 }), o("payda", 79, 62, kutu("⬅ payda<br>kaç eş parça var", "sari", 2.6), { g: "sag", d: 1.2 })] },
    { t: "Pizzayı ne kadar çok parçaya bölersek dilimler o kadar küçülür. Yarım, çeyrekten büyüktür!", s: 10, o: [baslik("🍕 Pizza Dükkânı"), o("p", 18, 46, HA.pizza(2, 1, 190)), o("p4", 50, 46, HA.pizza(4, 1, 190), { d: 0.4 }), o("p8", 82, 46, HA.pizza(8, 1, 190), { d: 0.8 }), o("k2", 18, 82, kutu(kes(1, 2, 4), "", 4)), o("k4", 50, 82, kutu(kes(1, 4, 4), "", 4), { d: 0.4 }), o("k8", 82, 82, kutu(kes(1, 8, 4), "", 4), { d: 0.8 })] },
    { t: "Sıra sende! Çok açsın. Hangi dilimi istersin, hangisi daha büyük?", s: 10, sor: { sec: ["1/2 dilim", "1/8 dilim"], d: 0, iyi: "Doğru! Payda küçüldükçe dilim büyür. Yarım pizza çok daha büyük.", kotu: "Resme bak: sekize bölünen pizzanın dilimi incecik." }, o: [baslik("🍕 Pizza Dükkânı"), o("p", 28, 48, HA.pizza(2, 1, 230)), o("p8", 72, 48, HA.pizza(8, 1, 230)), o("k2", 28, 86, kutu(kes(1, 2, 4), "", 4)), o("k8", 72, 86, kutu(kes(1, 8, 4), "", 4))] },
    { t: "Unutma: parçalar eş olmalı. Payda kaç parçaya böldüğümüzü, pay kaç parça aldığımızı söyler. Afiyet olsun!", s: 9, o: [baslik("🍕 Pizza Dükkânı"), o("p", 50, 50, HA.pizza(4, 4, 250, "", true))].concat(yildizlar()) }
  ] };

  /* ---------- 3. sınıf: Çarpma ---------- */
  var CIFTLIK = "linear-gradient(#bfe8ff 0%,#e6f6ff 55%,#f6dfa4 55%,#eecb7e 100%)";
  A["3mat-11"] = { ad: "Yumurta Çiftliği", arka: CIFTLIK, sahneler: [
    { t: "Yumurta çiftliğine hoş geldin! Tavuklar bugün çok yumurtladı. Hepsini saymamız gerekiyor.", s: 8, o: [baslik("🥚 Yumurta Çiftliği"), o("tavuk", 30, 52, e("🐔", 16), { g: "salla" }), o("tavuk2", 68, 56, e("🐔", 12), { g: "salla", d: 0.4 })] },
    { t: "Yumurtaları koliye dizdik. Her sırada 4 yumurta var. Tam 3 sıra oldu.", s: 9, o: [baslik("🥚 Yumurta Çiftliği"), o("dizi", 34, 54, HA.dizi(3, 4, "🥚", 7)), o("s1", 74, 40, kutu("her sırada 4", "sari", 3), { g: "sag", d: 0.6 }), o("s2", 74, 62, kutu("3 sıra", "yesil", 3), { g: "sag", d: 1.1 })] },
    { t: "Tek tek toplayalım: dört, dört daha sekiz, dört daha on iki. Toplam 12 yumurta.", s: 9, o: [baslik("🥚 Yumurta Çiftliği"), o("dizi", 34, 54, HA.dizi(3, 4, "🥚", 7)), o("top", 74, 50, kutu("4 + 4 + 4 = 12", "", 3.8))] },
    { t: "Aynı sayıyı tekrar tekrar toplamak yerine kısaca yazarız: 3 kere 4. Çarpma, tekrarlı toplamanın kısa yoludur.", s: 10, o: [baslik("🥚 Yumurta Çiftliği"), o("dizi", 34, 54, HA.dizi(3, 4, "🥚", 7)), o("top", 74, 38, kutu("4 + 4 + 4 = 12", "", 3.2)), o("carp", 74, 62, kutu("3 × 4 = 12", "mor", 5), { d: 0.6 })] },
    { t: "Koliyi çevirelim. Şimdi 4 sıra var, her sırada 3 yumurta. Yine 12! Çarpmada sayıların yeri değişse de sonuç değişmez.", s: 11, o: [baslik("🥚 Yumurta Çiftliği"), o("dizi", 30, 56, HA.dizi(4, 3, "🥚", 6)), o("carp", 72, 44, kutu("3 × 4 = 12", "mor", 4.4)), o("carp2", 72, 66, kutu("4 × 3 = 12", "turuncu", 4.4), { d: 0.6 })] },
    { t: "Sıra sende! 2 sırada 5'er elma var. Toplam kaç elma eder?", s: 10, sor: { sec: ["7", "10", "25"], d: 1, iyi: "Doğru! 2 kere 5, on eder. 5 + 5 = 10.", kotu: "Sıraları say: 2 sıra var, her sırada 5 elma. 5 + 5 kaç eder?" }, o: [baslik("🍎 Elma Kasası"), o("dizi", 50, 52, HA.dizi(2, 5, "🍎", 8)), o("carp", 50, 86, kutu("2 × 5 = ?", "mor", 4.4))] },
    { t: "Unutma: sıra sayısı çarpı her sıradaki sayı. Çarpım tablosunu öğrenince saymaya gerek kalmaz!", s: 8, o: [baslik("🥚 Yumurta Çiftliği"), o("tavuk", 50, 50, e("🐔", 18), { g: "salla" })].concat(yildizlar()) }
  ] };

  /* ---------- 3. sınıf: Bölme ---------- */
  var MUTFAK = "linear-gradient(#fff1d6 0%,#fff1d6 62%,#f3c98b 62%,#e7b56c 100%)";
  function cocuklar() { return [o("c1", 20, 80, e("👧", 9)), o("c2", 50, 80, e("👦", 9), { d: 0.2 }), o("c3", 80, 80, e("🧒", 9), { d: 0.4 })]; }
  function paylar(sim) { return [o("t1", 20, 54, HA.dizi(2, 2, sim, 5.5), { g: "dus" }), o("t2", 50, 54, HA.dizi(2, 2, sim, 5.5), { g: "dus", d: 0.3 }), o("t3", 80, 54, HA.dizi(2, 2, sim, 5.5), { g: "dus", d: 0.6 })]; }
  A["3mat-12"] = { ad: "Kurabiye Paylaşımı", arka: MUTFAK, sahneler: [
    { t: "Fırından 12 kurabiye çıktı! Mis gibi kokuyor. Üç arkadaş bunları paylaşacak.", s: 8, o: [baslik("🍪 Kurabiye Paylaşımı"), o("hepsi", 50, 44, HA.dizi(2, 6, "🍪", 7)), o("say", 50, 76, kutu("12 kurabiye", "sari", 3.4), { d: 0.5 })] },
    { t: "Ama kimse üzülmesin: herkes aynı sayıda kurabiye almalı. Buna eşit paylaşma deriz.", s: 8, o: [baslik("🍪 Kurabiye Paylaşımı"), o("hepsi", 50, 34, HA.dizi(2, 6, "🍪", 5))].concat(cocuklar()) },
    { t: "Birer birer dağıttık: sana bir, sana bir, sana bir… Kurabiyeler bitti. Herkese 4 kurabiye düştü.", s: 10, o: [baslik("🍪 Kurabiye Paylaşımı")].concat(cocuklar(), paylar("🍪")) },
    { t: "Bunu bölme işlemiyle yazarız: 12 bölü 3 eşittir 4. On iki kurabiye, üç kişi, kişi başı dört.", s: 10, o: [baslik("🍪 Kurabiye Paylaşımı"), o("bol", 50, 27, kutu("12 ÷ 3 = 4", "mor", 5))].concat(cocuklar(), paylar("🍪")) },
    { t: "Doğru mu yaptık? Kontrol edelim: 3 kişi, her birinde 4 kurabiye. 3 kere 4, on iki. Bölme, çarpmanın tersidir.", s: 10, o: [baslik("🍪 Kurabiye Paylaşımı"), o("bol", 30, 27, kutu("12 ÷ 3 = 4", "mor", 4)), o("carp", 72, 27, kutu("3 × 4 = 12 ✔", "yesil", 4), { g: "sag", d: 0.5 })].concat(cocuklar(), paylar("🍪")) },
    { t: "Peki 13 kurabiye olsaydı? Herkese yine 4 düşer, bir kurabiye artar. Artan bu kurabiyeye kalan denir.", s: 11, o: [baslik("🍪 Kurabiye Paylaşımı"), o("bol", 36, 27, kutu("13 ÷ 3 = 4, kalan 1", "mor", 3.6)), o("kalan", 80, 27, kutu("🍪 arttı", "turuncu", 3.6), { g: "nabiz", d: 0.5 })].concat(cocuklar(), paylar("🍪")) },
    { t: "Sıra sende! 10 çileği 2 arkadaş eşit paylaşıyor. Her birine kaç çilek düşer?", s: 10, sor: { sec: ["2", "5", "8"], d: 1, iyi: "Doğru! 10 bölü 2, beş eder. Kontrol: 2 kere 5, on.", kotu: "Çilekleri iki eşit gruba ayır. Her grupta kaç tane olur?" }, o: [baslik("🍓 Çilek Paylaşımı"), o("hepsi", 50, 42, HA.dizi(2, 5, "🍓", 7)), o("c1", 32, 82, e("👧", 8)), o("c2", 68, 82, e("👦", 8))] },
    { t: "Unutma: bölme eşit paylaştırmaktır. Sonucu çarpma ile kontrol edebilirsin. Afiyet olsun!", s: 8, o: [baslik("🍪 Kurabiye Paylaşımı")].concat(cocuklar(), paylar("🍪"), yildizlar()) }
  ] };
})();
