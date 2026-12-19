/* Hem ders programı hem yönetim sayfası kullanır: ikisi aynı soruyu aynı anahtarla tanısın, testleri aynı bölsün. */
(function () {
  "use strict";
  // Sorunun kısa anahtarı: soru metni + resmi + doğru cevabı. Sorunun sırası değişse de anahtar değişmez.
  window.SORU_ANAHTAR = function (q) {
    var s = q.s + "|" + JSON.stringify(q.r || 0) + "|" + q.sec[q.d], h1 = 5381, h2 = 52711;
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = (h1 * 33 ^ c) >>> 0; h2 = (h2 * 31 + c) >>> 0; }
    return h1.toString(36) + (h2 % 46656).toString(36);
  };
  window.TESTLERE_BOL = function (sorular) {
    if (!sorular.length) return []; // testi olmayan konu (Rehberlik)
    var n = Math.max(1, Math.round(sorular.length / 12)), boy = Math.ceil(sorular.length / n), l = [];
    for (var i = 0; i < n; i++) l.push(sorular.slice(i * boy, (i + 1) * boy));
    return l;
  };
})();
