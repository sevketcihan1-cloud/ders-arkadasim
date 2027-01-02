/* "Yeni sorularla alıştır": konunun sorularından, sık hatalarından ve çözümlü örneklerinden her seferinde değişen yeni sorular kurar.
   3-8. sınıf (../ders) ve lise (../lise) birlikte kullanır. Sayısı değişen matematik soruları uretec*.js'tedir; onlar varsa önce onlar kullanılır.
   - es:     dört soru-cevap eşinden yanlış olanı bulma        - oncul: I, II, III eşlerinden doğru olanlar
   - ters:   cevabı verilen soruyu bulma                       - hata:  sık yapılan bir hatayı düzelten açıklamayı bulma
   - adim:   çözümde eksik bırakılan adımı bulma
   window.YENI.uret({sorular:[{s,sec,d,a,r}], hatalar:[{yanlis,dogru}], ornekler:[{soru,adimlar,sonuc}]}, adet) -> [{s, sec, d, a, sabit}] */
(function () {
  function kar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function duz(m) { return String(m).replace(/\*\*/g, "").replace(/\s+/g, " ").trim(); }
  function kucuk(m) { return duz(m).toLocaleLowerCase("tr"); }
  // şıklarını görmeden de anlaşılan, tek cümlelik sorular
  function uygun(q) {
    var s = duz(q.s), c = duz(q.sec[q.d]);
    return !q.r && q.sec.length > 2 && s.length <= 125 && c.length <= 70 && /\?$/.test(s) && !/\n/.test(String(q.s).trim()) && !/(_|＿|…|\.\.\.)/.test(s) &&
      !/değildir|değil\b|yanlış|hata|söylenemez|olamaz|yoktur|yapılmaz|beklenmez|getirilemez|ulaşılamaz|dışında|farklıdır|farklı olan/i.test(s) &&
      !/(^|[\s“])en [a-zçğıöşü]+/i.test(s) && !/(yukarıda|tablo|grafik|görsel|şekil|şekl|resim|resm|harita|çizim|parça|metin|metn|paragraf|dize|bu cümle|altı çizili|öncül|sıralama|hangileri|eşleş)/i.test(s) && !/\bI{1,3}\b/.test(s + c) && !/hepsi|hiçbiri/i.test(q.sec.join(" "));
  }
  function es(q, dogruMu) { var y = q.sec.filter(function (x, i) { return i !== q.d && duz(x).length <= 90; }); return duz(q.s) + " → **" + duz(dogruMu ? q.sec[q.d] : kar(y)[0]) + "**"; }
  function kisaes(q, d) { return es(q, d).replace(/\*\*/g, ""); }
  function dogrusu(q) { return duz(q.s) + " → " + duz(q.sec[q.d]).replace(/\.$/, ""); }
  function yanlisEs(u) {
    var g = kar(u).slice(0, 4); if (g.length < 4) return null;
    var l = g.map(function (q, i) { return { m: kisaes(q, i > 0), y: i === 0 }; }), k = kar(l);
    return { s: "Hangi sorunun yanında **yanlış** cevap var?", sec: k.map(function (x) { return x.m; }), d: k.indexOf(l[0]), sabit: true, a: "Doğrusu: " + dogrusu(g[0]) + ". Öteki üç eş doğrudur.", k: "es" + g.map(function (q) { return q.s; }).sort().join() };
  }
  var SEC = [["Yalnız I", 1], ["Yalnız II", 2], ["Yalnız III", 4], ["I ve II", 3], ["I ve III", 5], ["II ve III", 6], ["I, II ve III", 7]];
  function oncul(u, adet) {
    var g = kar(u).slice(0, 3); if (g.length < 3) return null;
    var m = 1 + Math.floor(Math.random() * 7), dog = SEC.filter(function (x) { return x[1] === m; })[0], R = ["I", "II", "III"];
    var sec = [dog].concat(kar(SEC.filter(function (x) { return x !== dog; })).slice(0, adet - 1)).sort(function (a, b) { return SEC.indexOf(a) - SEC.indexOf(b); });
    var yan = g.filter(function (q, i) { return !(m >> i & 1); }).map(dogrusu);
    return { s: "Hangi sorulara **doğru** cevap verilmiş?\n\n" + g.map(function (q, i) { return R[i] + ". " + es(q, m >> i & 1); }).join("\n"), sec: sec.map(function (x) { return x[0]; }), d: sec.indexOf(dog), sabit: true, a: yan.length ? "Yanlış verilenlerin doğrusu: " + yan.join("; ") + "." : "Üç cevap da doğrudur.", k: "on" + g.map(function (q) { return q.s; }).sort().join() };
  }
  function ters(u) {
    var l = kar(u);
    for (var i = 0; i < l.length; i++) {
      var q = l[i], c = duz(q.sec[q.d]), ck = kucuk(c); if (c.length < 2) continue;
      var o = l.filter(function (x) { return x !== q && kucuk(x.s).indexOf(ck) < 0 && x.sec.every(function (y) { var k = kucuk(y); return k.indexOf(ck) < 0 && ck.indexOf(k) < 0; }); }).slice(0, 3);
      if (o.length < 3 || kucuk(q.s).indexOf(ck) >= 0) continue;
      var k = kar([q].concat(o));
      return { s: "Cevabı “" + c + "” olan soru hangisidir?", sec: k.map(function (x) { return duz(x.s); }), d: k.indexOf(q), sabit: true, a: duz(q.a || dogrusu(q)), k: "te" + q.s };
    }
    return null;
  }
  function hata(h) {
    var g = kar(h).slice(0, 4); if (g.length < 3) return null;
    var k = kar(g);
    return { s: "Sık yapılan bir hata: " + (/[“”]/.test(g[0].yanlis) ? duz(g[0].yanlis) : "“" + duz(g[0].yanlis) + "”") + "\n\nBu hatayı hangi açıklama düzeltir?", sec: k.map(function (x) { return duz(x.dogru); }), d: k.indexOf(g[0]), sabit: true, a: duz(g[0].dogru), k: "ha" + g[0].yanlis };
  }
  function adim(o) {
    var l = kar(o.filter(function (x) { return x.adimlar && x.adimlar.length >= 2; }));
    for (var i = 0; i < l.length; i++) {
      var x = l[i], n = Math.floor(Math.random() * x.adimlar.length), c = duz(x.adimlar[n]), havuz = [];
      o.forEach(function (y) { if (y !== x) (y.adimlar || []).forEach(function (a) { a = duz(a); if (a !== c && havuz.indexOf(a) < 0) havuz.push(a); }); });
      havuz = kar(havuz.filter(function (a) { return a.length > 5; })).slice(0, 3); if (havuz.length < 3 || c.length < 6) continue;
      var k = kar([c].concat(havuz));
      return { s: duz(x.soru) + "\n\n" + x.adimlar.map(function (a, j) { return j + 1 + ". " + (j === n ? "**?**" : duz(a)); }).join("\n") + "\n\nSoru işaretinin yerine çözümün hangi adımı gelmeli?", sec: k, d: k.indexOf(c), sabit: true, a: (n + 1) + ". adım: " + c + (x.sonuc ? " Sonuç: " + duz(x.sonuc) : ""), k: "ad" + x.soru + n };
    }
    return null;
  }
  function uret(konu, adet, sik) {
    adet = adet || 10; var u = (konu.sorular || []).filter(uygun), h = konu.hatalar || [], o = konu.ornekler || [], gor = {}, l = [];
    var T = [function () { return yanlisEs(u); }, function () { return hata(h); }, function () { return oncul(u, sik || 4); }, function () { return ters(u); }, function () { return adim(o); }];
    for (var i = 0; i < adet * 12 && l.length < adet; i++) { var q = T[i % 5](); if (q && !gor[q.k]) { gor[q.k] = 1; l.push(q); } }
    return kar(l);
  }
  window.YENI = { uret: uret, uygun: uygun };
})();
