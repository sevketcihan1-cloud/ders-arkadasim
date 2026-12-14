/* Farklı türde sorular: konunun kendi anlatımından ve sorularından üç tür soru üretir.
   - dy:     bir sorunun cevabı verilir, "doğru mu yanlış mı" diye sorulur
   - bosluk: anlatımdaki kalın yazılmış kavram cümleden çıkarılır
   - tablo:  anlatımdaki tablonun iki sütunu eşleştirilir
   window.CESIT.uret(konu, komsular, adet) -> test motorunun anladığı sorular ({s, sec, d, a, sabit}) */
(function () {
  function kar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function duz(m) { return String(m).replace(/\*\*/g, "").replace(/\s+/g, " ").trim(); }
  function kucuk(m) { return duz(m).toLocaleLowerCase("tr"); }
  function kelime(m) { return duz(m).split(" ").length; }

  /* ---- doğru / yanlış ---- */
  function dy(konu) {
    var l = [];
    konu.sorular.forEach(function (q) {
      if (!q.sec || q.sec.length < 2) return;
      var dogruMu = Math.random() < 0.5, yanlislar = [];
      q.sec.forEach(function (s, i) { if (i !== q.d && !/hepsi|hiçbiri|yalnız|ve [IVX]+\b|^[IVX]+\b/i.test(s)) yanlislar.push(s); });
      if (!dogruMu && !yanlislar.length) dogruMu = true;
      if (/hepsi|hiçbiri/i.test(q.sec[q.d]) && dogruMu) return;
      var verilen = dogruMu ? q.sec[q.d] : yanlislar[Math.floor(Math.random() * yanlislar.length)];
      l.push({ tur: "dy", s: q.s + "\n\n👉 Verilen cevap: **" + duz(verilen) + "**\n\nBu cevap doğru mu?", r: q.r && q.r.tur === "emoji" ? null : q.r, sec: ["✔ Doğru", "✘ Yanlış"], d: dogruMu ? 0 : 1, sabit: true,
        a: (dogruMu ? "" : "Doğru cevap: " + duz(q.sec[q.d]) + ". ") + (q.a || "") });
    });
    return l;
  }

  /* ---- boşluk doldurma ---- */
  function kavramlar(konu) {
    var l = [], gor = {};
    (konu.anlatim || []).forEach(function (b) {
      if (typeof b.m !== "string") return;
      (b.m.match(/\*\*[^*]+\*\*/g) || []).forEach(function (x) { var k = x.slice(2, -2).trim(), kk = kucuk(k); if (!gor[kk]) { gor[kk] = 1; l.push(k); } });
    });
    return l;
  }
  function uygun(k) { return k.length >= 2 && k.length <= 28 && kelime(k) <= 3 && !/[.:;!?(),]/.test(k); }
  function bosluk(konu, komsular) {
    var kendi = kavramlar(konu).filter(uygun), havuz = kendi.slice(), l = [];
    (komsular || []).forEach(function (kk) { kavramlar(kk).filter(uygun).forEach(function (x) { if (havuz.every(function (h) { return kucuk(h) !== kucuk(x); })) havuz.push(x); }); });
    (konu.anlatim || []).forEach(function (b) {
      if (typeof b.m !== "string" || ["p", "ornek", "ipucu", "bilgi", "not"].indexOf(b.t) < 0) return;
      (b.m.match(/[^.!?]+[.!?]+/g) || []).forEach(function (cumle) {
        var bul = cumle.match(/\*\*[^*]+\*\*/g); if (!bul) return;
        var hedef = bul[Math.floor(Math.random() * bul.length)], kav = hedef.slice(2, -2).trim();
        if (!uygun(kav)) return;
        var sade = duz(cumle); if (sade.length < 35 || sade.length > 190 || /[:?]$/.test(sade) || /^(İşte|Bu|Bunlar|Bunu|Buna|O|Onlar|Böylece|Çünkü|Ama|Yani|Şimdi|Sonra)[ ,]/.test(sade)) return;
        // kavram cümlede bir kez geçmeli, yoksa boşluk cevabı ele verir
        if (kucuk(sade).split(kucuk(kav)).length !== 2) return;
        var buyuk = /^[A-ZÇĞİÖŞÜ]/.test(kav), n = kelime(kav), ck = kucuk(sade);
        var cel = kar(havuz.filter(function (h) { return kucuk(h) !== kucuk(kav) && ck.indexOf(kucuk(h)) < 0 && kucuk(kav).indexOf(kucuk(h)) < 0 && kucuk(h).indexOf(kucuk(kav)) < 0 && Math.abs(kelime(h) - n) <= 1 && /^[A-ZÇĞİÖŞÜ]/.test(h) === buyuk && /\d/.test(h) === /\d/.test(kav); })).slice(0, 3);
        if (cel.length < 2) return;
        var sec = kar([kav].concat(cel));
        l.push({ tur: "bosluk", s: "Boşluğa hangisi gelmeli?\n\n" + duz(cumle.replace(hedef, "＿＿＿＿")), sec: sec, d: sec.indexOf(kav), sabit: true, a: sade });
      });
    });
    return l;
  }

  /* ---- tablo eşleştirme ---- */
  function tablo(konu) {
    var l = [];
    (konu.anlatim || []).forEach(function (b) {
      if (b.t !== "tablo" || !b.bas || !b.sat || b.sat.length < 3 || b.bas.length < 2) return;
      for (var c = 1; c < b.bas.length; c++) {
        var sat = b.sat.filter(function (r) { return r[0] && r[c] && duz(r[c]).length <= 110 && duz(r[0]).length <= 60; });
        var ayri = {}; sat.forEach(function (r) { ayri[kucuk(r[c])] = 1; ayri["0" + kucuk(r[0])] = 1; });
        if (sat.length < 3 || Object.keys(ayri).length !== sat.length * 2) continue;
        sat.forEach(function (r) {
          var cel = kar(sat.filter(function (x) { return x !== r; })).slice(0, 3), ters = Math.random() < 0.4;
          var sec = kar([r].concat(cel));
          l.push({ tur: "tablo", s: ters ? duz(b.bas[c]) + ": **" + duz(r[c]) + "**\n\nBu, aşağıdakilerden hangisine aittir? (" + duz(b.bas[0]) + ")" : duz(b.bas[0]) + ": **" + duz(r[0]) + "**\n\n" + (/\?$/.test(duz(b.bas[c])) ? duz(b.bas[c]) : "Bunun karşılığı hangisi? (" + duz(b.bas[c]) + ")"),
            sec: sec.map(function (x) { return duz(ters ? x[0] : x[c]); }), d: sec.indexOf(r), sabit: true, a: duz(r[0]) + " → " + duz(r[c]) });
        });
      }
    });
    return l;
  }

  function uret(konu, komsular, adet) {
    adet = adet || 10;
    var d = kar(dy(konu)), b = kar(bosluk(konu, komsular)), t = kar(tablo(konu)), l = [], gor = {};
    function al(kaynak, n) { while (n > 0 && kaynak.length) { var q = kaynak.shift(); if (!gor[q.s]) { gor[q.s] = 1; l.push(q); n--; } } }
    al(b, 3); al(t, 3); al(d, adet - l.length); al(b, adet - l.length); al(t, adet - l.length);
    return kar(l).slice(0, adet);
  }
  window.CESIT = { uret: uret, dy: dy, bosluk: bosluk, tablo: tablo };
})();
